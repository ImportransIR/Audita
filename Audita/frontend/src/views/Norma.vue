<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { useRoute, useRouter, onBeforeRouteLeave } from 'vue-router';
import { obtenerNormaPorId, obtenerTiposNorma, crearNorma, editarNorma, duplicarNorma } from '@/api';
import { normalizar } from '@/components/useTabla';

const route = useRoute();
const router = useRouter();
// 'nueva' (o cualquier valor no numérico) = crear; un número = editar esa norma
const normaId = ref(/^\d+$/.test(String(route.params.id || '')) ? Number(route.params.id) : null);
const isEdit = computed(() => normaId.value !== null);

const articuloVacio = () => ({ titulo: '', numero: '', descripcion: '', entregable: '', contenido_entregable: '' });
const grupoVacio = () => ({ nombre: '', descripcion: '', articulos: [articuloVacio()] });

const tiposNorma = ref([]);
const loading = ref(true);
const normaForm = ref({ titulo: '', codigo: '', tipoId: '', descripcion: '', grupos: [grupoVacio()] });

// ---------- Avisos ----------
const guardando = ref(false);
const aviso = ref(null); // { tipo: 'ok' | 'error', texto }
let avisoTimer = null;
function avisar(tipo, texto, ms) {
  clearTimeout(avisoTimer);
  aviso.value = { tipo, texto };
  avisoTimer = setTimeout(() => (aviso.value = null), ms ?? (tipo === 'error' ? 6000 : 4500));
}
const showSuccess = (msg) => avisar('ok', msg);
const showError = (msg) => avisar('error', msg);

// ---------- Cambios sin guardar ----------
const original = ref('');
const marcarGuardado = () => (original.value = JSON.stringify(normaForm.value));
const sucio = computed(() => !loading.value && JSON.stringify(normaForm.value) !== original.value);

function alCerrarPestana(e) {
  if (sucio.value) { e.preventDefault(); e.returnValue = ''; }
}
onBeforeRouteLeave(() => {
  if (sucio.value && !window.confirm('Tienes cambios sin guardar. ¿Salir sin guardarlos?')) return false;
});
onBeforeUnmount(() => window.removeEventListener('beforeunload', alCerrarPestana));

// ---------- Carga ----------
const mapArticulo = (a) => ({
  id: a.id,
  numero: a.numero || '',
  titulo: a.titulo || '',
  descripcion: a.texto || '',
  entregable: a.modo_verificacion || '',
  contenido_entregable: a.contenido_entregable || ''
});

async function cargarNorma() {
  const data = await obtenerNormaPorId(normaId.value);
  if (!data || data.error) throw new Error(data?.error || 'No se encontró el requisito');

  const grupos = (data.grupos || []).map(g => ({
    id: g.id,
    nombre: g.nombre || '',
    descripcion: g.descripcion || '',
    articulos: (g.articulos || []).map(mapArticulo)
  }));
  // Criterios sin capítulo (datos antiguos)
  if (data.articulos?.length) {
    grupos.push({ nombre: 'Criterios generales', descripcion: '', articulos: data.articulos.map(mapArticulo) });
  }

  normaForm.value = {
    titulo: data.titulo,
    codigo: data.codigo,
    tipoId: data.tipoId,
    descripcion: data.descripcion || '',
    grupos: grupos.length ? grupos : [grupoVacio()]
  };
  marcarGuardado();
}

onMounted(async () => {
  window.addEventListener('beforeunload', alCerrarPestana);
  try {
    tiposNorma.value = await obtenerTiposNorma();
    if (isEdit.value) await cargarNorma();
    else marcarGuardado();
  } catch (e) {
    showError(e.message || 'Error cargando datos');
  }
  loading.value = false;
});

// ---------- Resumen ----------
const totalCriterios = computed(() => normaForm.value.grupos.reduce((n, g) => n + g.articulos.length, 0));
const nombreTipo = computed(() => tiposNorma.value.find(t => t.id === normaForm.value.tipoId)?.nombre || '');

// ---------- Búsqueda y capítulos plegables ----------
const busqueda = ref('');
const cerrados = ref(new Set());
const buscando = computed(() => normalizar(busqueda.value).trim().length > 0);

function coincide(art) {
  const q = normalizar(busqueda.value).trim();
  if (!q) return true;
  return normalizar([art.numero, art.titulo, art.descripcion, art.entregable, art.contenido_entregable].join(' ')).includes(q);
}
const visibles = computed(() =>
  normaForm.value.grupos.map(g => g.articulos.map((a, i) => (coincide(a) ? i : -1)).filter(i => i >= 0))
);
const coincidencias = computed(() => visibles.value.reduce((n, v) => n + v.length, 0));

const estaAbierto = (gIdx) => buscando.value || !cerrados.value.has(gIdx);
function alternar(gIdx) {
  const s = new Set(cerrados.value);
  s.has(gIdx) ? s.delete(gIdx) : s.add(gIdx);
  cerrados.value = s;
}
const todosAbiertos = computed(() => cerrados.value.size === 0);
function alternarTodos() {
  cerrados.value = todosAbiertos.value ? new Set(normaForm.value.grupos.map((_, i) => i)) : new Set();
}

// ---------- Edición ----------
const tieneContenido = (a) => [a.numero, a.titulo, a.descripcion, a.entregable, a.contenido_entregable].some(v => String(v || '').trim());
// Criterio nuevo sin título ni texto (aunque traiga el número sugerido): no se guarda
const nuevoVacio = (a) => !a.id && ![a.titulo, a.descripcion, a.entregable, a.contenido_entregable].some(v => String(v || '').trim());

async function agregarGrupo() {
  normaForm.value.grupos.push(grupoVacio());
  const idx = normaForm.value.grupos.length - 1;
  await nextTick();
  document.querySelector(`[data-capitulo="${idx}"] .capitulo-nombre`)?.focus();
}

function eliminarGrupo(index) {
  const g = normaForm.value.grupos[index];
  const conDatos = g.articulos.filter(tieneContenido).length;
  const nombre = g.nombre || `Capítulo ${index + 1}`;
  const msg = conDatos
    ? `¿Eliminar «${nombre}» y sus ${conDatos} criterio(s)? Los criterios que ya tengan respuestas en auditorías se archivan y se conservan allí. El cambio se aplica al guardar.`
    : `¿Eliminar «${nombre}»?`;
  if (!window.confirm(msg)) return;
  normaForm.value.grupos.splice(index, 1);
  cerrados.value = new Set();
  if (normaForm.value.grupos.length === 0) normaForm.value.grupos.push(grupoVacio());
}

// Sugiere el siguiente número: 3.9 -> 3.10, 12 -> 13
function siguienteNumero(articulos) {
  const ultimo = [...articulos].reverse().find(a => String(a.numero || '').trim());
  const m = String(ultimo?.numero || '').trim().match(/^(.*?)(\d+)$/);
  return m ? m[1] + (Number(m[2]) + 1) : '';
}

async function agregarArticulo(gIdx) {
  const arts = normaForm.value.grupos[gIdx].articulos;
  arts.push({ ...articuloVacio(), numero: siguienteNumero(arts) });
  busqueda.value = '';
  const s = new Set(cerrados.value); s.delete(gIdx); cerrados.value = s;
  await nextTick();
  const el = document.querySelector(`[data-criterio="${gIdx}-${arts.length - 1}"] .criterio-titulo`);
  el?.focus();
  el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function eliminarArticulo(gIdx, aIdx) {
  const a = normaForm.value.grupos[gIdx].articulos[aIdx];
  if (tieneContenido(a)) {
    const nombre = [a.numero, a.titulo].filter(Boolean).join(' ') || 'este criterio';
    if (!window.confirm(`¿Eliminar «${nombre}»? Si ya tiene respuestas en auditorías, se archiva y se conserva allí. El cambio se aplica al guardar.`)) return;
  }
  normaForm.value.grupos[gIdx].articulos.splice(aIdx, 1);
}

// Textareas que crecen con el texto, para leerlo completo
const vAutoalto = {
  mounted: (el) => ajustar(el),
  updated: (el) => ajustar(el)
};
function ajustar(el) {
  el.style.height = 'auto';
  el.style.height = el.scrollHeight + 2 + 'px';
}

// ---------- Guardar ----------
async function guardar() {
  if (guardando.value) return;
  if (!normaForm.value.titulo || !normaForm.value.codigo || !normaForm.value.tipoId) {
    showError('Completa el nombre, el código y el tipo del requisito.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  guardando.value = true;
  try {
    const payload = {
      titulo: normaForm.value.titulo,
      codigo: normaForm.value.codigo,
      tipoId: Number(normaForm.value.tipoId),
      descripcion: normaForm.value.descripcion,
      grupos: normaForm.value.grupos
        .map(g => ({ ...g, articulos: g.articulos.filter(a => !nuevoVacio(a)) }))
        .filter(g => g.id || String(g.nombre || '').trim() || g.articulos.length)
        .map((g, gi) => ({
        id: g.id,
        nombre: g.nombre || `Grupo ${gi + 1}`,
        orden: gi + 1,
        descripcion: g.descripcion,
        articulos: g.articulos.map(a => ({
          id: a.id,
          numero: a.numero,
          titulo: a.titulo,
          texto: a.descripcion,
          modo_verificacion: a.entregable,
          contenido_entregable: a.contenido_entregable
        }))
      }))
    };

    if (isEdit.value) {
      const result = await editarNorma(normaId.value, payload);
      if (result.error) throw new Error(result.error);
      const r = result.resumen || {};
      const partes = ['Cambios guardados'];
      if (r.creados) partes.push(`${r.creados} criterio(s) nuevo(s)`);
      if (r.archivados) partes.push(`${r.archivados} criterio(s) archivado(s): tenían respuestas en auditorías anteriores y se conservan allí`);
      if (r.eliminados) partes.push(`${r.eliminados} eliminado(s)`);
      await cargarNorma(); // obtiene los ids de los criterios nuevos
      showSuccess(partes.join(' · '));
    } else {
      const result = await crearNorma(payload);
      if (result.error) throw new Error(result.error);
      normaId.value = result.id;
      await cargarNorma();
      router.replace(`/lex/requisito/${result.id}`);
      showSuccess('Requisito creado');
    }
  } catch (e) {
    showError(e.message || 'Error al guardar');
  }
  guardando.value = false;
}

// Ctrl + S guarda
function atajo(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); guardar(); }
}
onMounted(() => window.addEventListener('keydown', atajo));
onBeforeUnmount(() => window.removeEventListener('keydown', atajo));

// ---------- Duplicar ----------
const modalDuplicar = ref(false);
const tituloCopia = ref('');
function abrirDuplicar() {
  if (sucio.value) {
    showError('Guarda los cambios antes de duplicar: la copia se hace de lo que está guardado.');
    return;
  }
  tituloCopia.value = `${normaForm.value.titulo || 'Requisito'} (copia)`;
  modalDuplicar.value = true;
}
async function duplicar() {
  guardando.value = true;
  try {
    const copia = await duplicarNorma(normaId.value, { titulo: tituloCopia.value.trim() || `${normaForm.value.titulo} (copia)` });
    if (!copia?.id) throw new Error(copia?.error || 'No se pudo duplicar el requisito');
    modalDuplicar.value = false;
    normaId.value = copia.id;
    await cargarNorma();
    router.replace(`/lex/requisito/${copia.id}`);
    showSuccess('Copia creada. Ajusta el código y los criterios para el cliente y guarda.');
  } catch (e) {
    showError(e.message || 'Error al duplicar');
  }
  guardando.value = false;
}

function volver() {
  router.push('/lex/requisito');
}
</script>

<template>
  <section class="a-pagina norma">
    <button class="a-btn a-btn-fantasma a-btn-chico volver" @click="volver">
      <font-awesome-icon :icon="['fas', 'arrow-left']" /> Requisitos
    </button>

    <template v-if="loading">
      <div class="a-esqueleto" style="height: 46px; width: 40%; margin-bottom: 1rem"></div>
      <div class="a-esqueleto" style="height: 180px; margin-bottom: 1rem"></div>
      <div class="a-esqueleto" style="height: 320px"></div>
    </template>

    <template v-else>
      <header class="a-cabecera">
        <div class="cabeza-texto">
          <h2>{{ isEdit ? (normaForm.titulo || 'Requisito sin nombre') : 'Nuevo requisito' }}</h2>
          <p>
            <span v-if="normaForm.codigo" class="codigo">{{ normaForm.codigo }}</span>
            <span v-if="nombreTipo" class="tipo">{{ nombreTipo }}</span>
            <span>{{ normaForm.grupos.length }} capítulo(s) · {{ totalCriterios }} criterio(s)</span>
          </p>
        </div>
        <div class="a-cabecera-acciones">
          <button v-if="isEdit" class="a-btn a-btn-secundario" :disabled="guardando" @click="abrirDuplicar"
                  title="Crear una copia para ajustarla a otro cliente">
            <font-awesome-icon :icon="['fas', 'copy']" /> Duplicar
          </button>
        </div>
      </header>

      <!-- Datos generales -->
      <div class="a-tarjeta bloque">
        <h3 class="bloque-titulo">Datos generales</h3>
        <div class="a-campos generales">
          <div class="a-campo ancho">
            <label for="n-titulo">Nombre del requisito <b>*</b></label>
            <input id="n-titulo" v-model="normaForm.titulo" placeholder="Ej: Resolución 1811 de 2025 – Protección radiológica" />
          </div>
          <div class="a-campo">
            <label for="n-codigo">Código <b>*</b></label>
            <input id="n-codigo" v-model="normaForm.codigo" placeholder="Ej: RES-1811-2025" />
          </div>
          <div class="a-campo">
            <label for="n-tipo">Tipo <b>*</b></label>
            <select id="n-tipo" v-model="normaForm.tipoId">
              <option value="">Seleccione…</option>
              <option v-for="t in tiposNorma" :key="t.id" :value="t.id">{{ t.nombre }}</option>
            </select>
          </div>
          <div class="a-campo ancho">
            <label for="n-desc">Descripción</label>
            <textarea id="n-desc" v-model="normaForm.descripcion" v-autoalto rows="2"
                      placeholder="De qué trata el requisito y a quién aplica…"></textarea>
          </div>
        </div>
      </div>

      <!-- Capítulos y criterios -->
      <div class="estructura-cabeza">
        <h3 class="bloque-titulo">Capítulos y criterios</h3>
        <div class="estructura-herramientas">
          <label class="a-buscador">
            <font-awesome-icon :icon="['fas', 'magnifying-glass']" />
            <input v-model="busqueda" type="search" placeholder="Buscar criterio por número o texto…" aria-label="Buscar criterio" />
            <button v-if="busqueda" class="a-buscador-borrar" @click="busqueda = ''" aria-label="Borrar búsqueda">
              <font-awesome-icon :icon="['fas', 'xmark']" />
            </button>
          </label>
          <button class="a-btn a-btn-fantasma a-btn-chico" @click="alternarTodos" :disabled="buscando">
            <font-awesome-icon :icon="['fas', todosAbiertos ? 'angles-up' : 'angles-down']" />
            {{ todosAbiertos ? 'Contraer todo' : 'Expandir todo' }}
          </button>
        </div>
      </div>
      <p v-if="buscando" class="nota-busqueda">
        {{ coincidencias }} criterio(s) coinciden con «{{ busqueda }}».
      </p>

      <div v-for="(grupo, gIdx) in normaForm.grupos" :key="gIdx" class="a-tarjeta capitulo"
           :data-capitulo="gIdx" v-show="!buscando || visibles[gIdx].length">
        <div class="capitulo-cabeza">
          <button class="plegar" @click="alternar(gIdx)" :aria-expanded="estaAbierto(gIdx)"
                  :title="estaAbierto(gIdx) ? 'Contraer' : 'Expandir'">
            <font-awesome-icon :icon="['fas', 'chevron-down']" :class="{ girado: !estaAbierto(gIdx) }" />
          </button>
          <span class="capitulo-num">{{ gIdx + 1 }}</span>
          <input v-model="grupo.nombre" class="capitulo-nombre" :placeholder="`Nombre del capítulo ${gIdx + 1}`"
                 aria-label="Nombre del capítulo" />
          <span class="capitulo-cuenta">{{ grupo.articulos.length }} criterio(s)</span>
          <button class="a-btn-icono peligro" @click="eliminarGrupo(gIdx)" title="Eliminar capítulo">
            <font-awesome-icon :icon="['fas', 'trash']" />
          </button>
        </div>

        <div v-show="estaAbierto(gIdx)" class="capitulo-cuerpo">
          <article v-for="(art, aIdx) in grupo.articulos" :key="aIdx" class="criterio"
                   :data-criterio="`${gIdx}-${aIdx}`" v-show="!buscando || visibles[gIdx].includes(aIdx)">
            <div class="criterio-lado">
              <input v-model="art.numero" class="criterio-numero" placeholder="N.º" aria-label="Número del criterio" />
            </div>
            <div class="criterio-cuerpo">
              <div class="criterio-fila">
                <input v-model="art.titulo" class="criterio-titulo" placeholder="Título del criterio (ej.: Alcance e inventario)"
                       aria-label="Título del criterio" />
                <button class="a-btn-icono peligro" @click="eliminarArticulo(gIdx, aIdx)" title="Eliminar criterio">
                  <font-awesome-icon :icon="['fas', 'xmark']" />
                </button>
              </div>
              <label class="mini">Pregunta o descripción</label>
              <textarea v-model="art.descripcion" v-autoalto rows="2" class="criterio-texto"
                        placeholder="¿Qué se verifica en este criterio?"></textarea>
              <div class="criterio-entregables">
                <div>
                  <label class="mini">Entregable</label>
                  <textarea v-model="art.entregable" v-autoalto rows="1" placeholder="Opcional"></textarea>
                </div>
                <div>
                  <label class="mini">Contenido del entregable</label>
                  <textarea v-model="art.contenido_entregable" v-autoalto rows="1" placeholder="Opcional"></textarea>
                </div>
              </div>
            </div>
          </article>

          <p v-if="!grupo.articulos.length" class="vacio-capitulo">Este capítulo aún no tiene criterios.</p>

          <button class="agregar agregar-criterio" @click="agregarArticulo(gIdx)">
            <font-awesome-icon :icon="['fas', 'plus']" /> Agregar criterio
          </button>
        </div>
      </div>

      <p v-if="buscando && !coincidencias" class="nota-busqueda">Ningún criterio coincide con la búsqueda.</p>

      <button v-if="!buscando" class="agregar agregar-capitulo" @click="agregarGrupo">
        <font-awesome-icon :icon="['fas', 'layer-group']" /> Agregar capítulo
      </button>

      <p class="ayuda">
        <font-awesome-icon :icon="['fas', 'circle-info']" />
        El <b>entregable</b> y su <b>contenido</b> los ve el evaluador en «Ver ayuda» durante la evaluación.
        Los criterios que ya tienen respuestas no se borran: se archivan y se conservan en esas auditorías.
      </p>
    </template>

    <!-- Barra fija de guardado -->
    <div v-if="!loading" class="barra-guardar" :class="{ activa: sucio }">
      <span class="estado">
        <template v-if="sucio"><span class="punto"></span> Tienes cambios sin guardar</template>
        <template v-else><font-awesome-icon :icon="['fas', 'circle-check']" class="ok" /> Todo guardado</template>
      </span>
      <button class="a-btn a-btn-primario" :disabled="guardando || (isEdit && !sucio)" @click="guardar">
        <font-awesome-icon :icon="['fas', guardando ? 'spinner' : 'floppy-disk']" :spin="guardando" />
        {{ guardando ? 'Guardando…' : (isEdit ? 'Guardar cambios' : 'Crear requisito') }}
      </button>
    </div>

    <!-- Aviso flotante -->
    <transition name="aviso">
      <div v-if="aviso" class="aviso" :class="aviso.tipo" role="status" @click="aviso = null">
        <font-awesome-icon :icon="['fas', aviso.tipo === 'ok' ? 'circle-check' : 'triangle-exclamation']" />
        <span>{{ aviso.texto }}</span>
      </div>
    </transition>

    <!-- Ventana para duplicar -->
    <div v-if="modalDuplicar" class="a-modal-fondo" @click.self="modalDuplicar = false">
      <form class="a-modal" role="dialog" aria-modal="true" @submit.prevent="duplicar">
        <div class="a-modal-cabeza">
          <h3>Duplicar requisito</h3>
          <button type="button" class="a-btn-icono" @click="modalDuplicar = false" aria-label="Cerrar">
            <font-awesome-icon :icon="['fas', 'xmark']" />
          </button>
        </div>
        <div class="a-modal-cuerpo">
          <p class="texto-modal">Se copian los capítulos y criterios vigentes, sin auditorías ni respuestas. Úsalo para ajustar el requisito a otro cliente.</p>
          <div class="a-campo">
            <label for="n-copia">Nombre de la copia</label>
            <input id="n-copia" v-model="tituloCopia" autofocus />
          </div>
        </div>
        <div class="a-modal-pie">
          <button type="button" class="a-btn a-btn-fantasma" @click="modalDuplicar = false">Cancelar</button>
          <button type="submit" class="a-btn a-btn-primario" :disabled="guardando">
            <font-awesome-icon :icon="['fas', guardando ? 'spinner' : 'copy']" :spin="guardando" /> Crear copia
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<style scoped>
.norma { padding-bottom: 6.5rem; max-width: 1180px; }
.volver { margin-bottom: 0.9rem; }

.cabeza-texto { min-width: 0; }
.cabeza-texto h2 { overflow-wrap: anywhere; }
.cabeza-texto p { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; }
.codigo {
  font-family: ui-monospace, "Cascadia Code", Consolas, monospace;
  font-size: 0.8rem;
  padding: 0.12rem 0.5rem;
  border-radius: 6px;
  background: var(--azul-100);
  color: var(--azul-600);
}
.tipo {
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.12rem 0.55rem;
  border-radius: 999px;
  background: #eef2f7;
  color: var(--texto-2);
}

.bloque { padding: 1.25rem 1.4rem 1.4rem; margin-bottom: 1.6rem; }
.bloque-titulo {
  margin: 0 0 0.9rem;
  font-family: var(--fuente-titulos);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--texto);
}
.generales { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.9rem 1rem; }
.a-campo label b { color: var(--nocumple); font-weight: 600; }
.a-campo textarea { resize: vertical; line-height: 1.5; }

/* ---------- Cabecera de la estructura ---------- */
.estructura-cabeza {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  flex-wrap: wrap;
  margin-bottom: 0.8rem;
}
.estructura-cabeza .bloque-titulo { margin: 0; }
.estructura-herramientas { display: flex; gap: 0.6rem; align-items: center; flex-wrap: wrap; }
.estructura-herramientas .a-buscador { width: 320px; max-width: 100%; }
.nota-busqueda { margin: -0.2rem 0 0.8rem; color: var(--texto-3); font-size: 0.88rem; }

/* ---------- Capítulo ---------- */
.capitulo { margin-bottom: 1rem; overflow: hidden; }
.capitulo-cabeza {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.7rem 0.9rem;
  background: linear-gradient(180deg, #f8faff, #f1f5fc);
  border-bottom: 1px solid var(--borde);
}
.plegar {
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--texto-3);
  cursor: pointer;
}
.plegar:hover { background: var(--azul-100); color: var(--azul-600); }
.plegar svg { transition: transform 0.2s ease; }
.plegar .girado { transform: rotate(-90deg); }
.capitulo-num {
  flex: none;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 0.85rem;
  color: #fff;
  background: var(--azul-600);
}
.capitulo-nombre {
  flex: 1;
  min-width: 0;
  padding: 0.45rem 0.6rem;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  font-family: var(--fuente-titulos);
  font-size: 1.02rem;
  font-weight: 600;
  color: var(--texto);
}
.capitulo-nombre:hover { border-color: var(--borde); background: #fff; }
.capitulo-nombre:focus { outline: none; border-color: var(--azul-500); background: #fff; box-shadow: 0 0 0 3px rgba(47, 91, 183, 0.15); }
.capitulo-cuenta {
  flex: none;
  font-size: 0.8rem;
  color: var(--texto-3);
  white-space: nowrap;
}
.capitulo-cuerpo { padding: 0.4rem 0.9rem 0.9rem; }

/* ---------- Criterio ---------- */
.criterio {
  display: flex;
  gap: 0.8rem;
  padding: 0.9rem 0.2rem;
  border-bottom: 1px dashed var(--borde);
}
.criterio:last-of-type { border-bottom: none; }
.criterio-lado { flex: none; width: 76px; }
.criterio-numero {
  width: 100%;
  padding: 0.5rem 0.4rem;
  text-align: center;
  font-weight: 700;
  color: var(--azul-600);
  border: 1px solid var(--borde-fuerte);
  border-radius: 8px;
  background: var(--azul-100);
}
.criterio-cuerpo { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 0.3rem; }
.criterio-fila { display: flex; gap: 0.5rem; align-items: center; }
.criterio-titulo {
  flex: 1;
  min-width: 0;
  padding: 0.5rem 0.7rem;
  border: 1px solid var(--borde-fuerte);
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--texto);
}
.mini {
  margin-top: 0.35rem;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--texto-3);
}
.criterio textarea {
  width: 100%;
  padding: 0.55rem 0.7rem;
  border: 1px solid var(--borde-fuerte);
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.92rem;
  line-height: 1.5;
  color: var(--texto);
  resize: none;
  overflow: hidden;
}
.criterio-texto { background: #fbfcfe; }
.criterio-entregables { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.4rem 0.8rem; }
.criterio-entregables > div { display: flex; flex-direction: column; gap: 0.3rem; min-width: 0; }
.criterio input:focus,
.criterio textarea:focus {
  outline: none;
  border-color: var(--azul-500);
  box-shadow: 0 0 0 3px rgba(47, 91, 183, 0.15);
}
.criterio ::placeholder, .capitulo-nombre::placeholder { color: #a3aec2; font-weight: 400; }

.vacio-capitulo { margin: 0.8rem 0; color: var(--texto-3); font-size: 0.9rem; }

/* ---------- Botones de agregar ---------- */
.agregar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.7rem;
  border: 1.5px dashed var(--borde-fuerte);
  border-radius: 10px;
  background: transparent;
  color: var(--azul-600);
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}
.agregar:hover { background: var(--azul-100); border-color: var(--azul-500); }
.agregar-criterio { margin-top: 0.6rem; }
.agregar-capitulo { padding: 0.95rem; font-size: 0.95rem; background: #fff; }

.ayuda {
  display: flex;
  gap: 0.5rem;
  align-items: flex-start;
  margin: 1.2rem 0 0;
  font-size: 0.85rem;
  color: var(--texto-3);
  line-height: 1.5;
}
.ayuda svg { margin-top: 0.2rem; color: var(--azul-500); }

/* ---------- Barra fija de guardado ---------- */
.barra-guardar {
  position: fixed;
  left: calc(76px + 1.5rem);
  right: 1.5rem;
  bottom: 1rem;
  z-index: 80;
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.7rem 0.8rem 0.7rem 1.2rem;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(8px);
  border: 1px solid var(--borde);
  box-shadow: 0 10px 30px rgba(10, 22, 48, 0.12);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.barra-guardar.activa {
  border-color: rgba(217, 119, 6, 0.45);
  box-shadow: 0 10px 30px rgba(217, 119, 6, 0.16);
}
.estado { display: flex; align-items: center; gap: 0.5rem; font-size: 0.9rem; color: var(--texto-2); font-weight: 500; }
.estado .ok { color: var(--cumple); }
.punto {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--parcial);
  box-shadow: 0 0 0 4px var(--parcial-suave);
}

/* ---------- Aviso flotante ---------- */
.aviso {
  position: fixed;
  top: 76px;
  right: 1.5rem;
  z-index: 200;
  max-width: 460px;
  display: flex;
  gap: 0.6rem;
  align-items: flex-start;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  font-size: 0.9rem;
  line-height: 1.45;
  box-shadow: 0 12px 30px rgba(10, 22, 48, 0.18);
  cursor: pointer;
}
.aviso svg { margin-top: 0.15rem; flex: none; }
.aviso.ok { background: #ecfdf3; color: #166534; border: 1px solid #bbf7d0; }
.aviso.error { background: #fef2f2; color: #991b1b; border: 1px solid #fecaca; }
.aviso-enter-active, .aviso-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.aviso-enter-from, .aviso-leave-to { opacity: 0; transform: translateY(-8px); }

.texto-modal { margin: 0 0 0.9rem; color: var(--texto-2); font-size: 0.92rem; line-height: 1.5; }

/* ---------- Celular y tableta ---------- */
@media (max-width: 960px) {
  .barra-guardar { left: 1rem; right: 1rem; }
}
@media (max-width: 700px) {
  .generales { grid-template-columns: minmax(0, 1fr); }
  .criterio { flex-direction: column; gap: 0.4rem; }
  .criterio-lado { width: 90px; }
  .criterio-entregables { grid-template-columns: minmax(0, 1fr); }
  .capitulo-cuenta { display: none; }
  .estructura-herramientas, .estructura-herramientas .a-buscador { width: 100%; }
  .barra-guardar { bottom: 0.6rem; padding-left: 0.9rem; }
  .estado { font-size: 0.82rem; }
  .aviso { left: 1rem; right: 1rem; top: 70px; }
}
</style>
