<script setup>
// Cargar una auditoría desde una lista de chequeo en Excel, para cualquier requisito
// 1) Se elige el archivo y el requisito → vista previa (no guarda)  2) Se confirma → se crea la auditoría  3) Se descarga el informe
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { getUser } from "../auth";
import { descargarArchivo } from "../api/archivos";

const router = useRouter();

const archivo = ref(null);
const arrastrando = ref(false);
const leyendo = ref(false);
const guardando = ref(false);
const error = ref("");
const vista = ref(null); // respuesta de la vista previa
const guardada = ref(null); // respuesta al confirmar
const clientes = ref([]);
const evaluadores = ref([]);
const clienteId = ref("");
const evaluadorId = ref("");
const permitirDuplicado = ref(false);
const generandoPdf = ref(false);
const filtro = ref("");
const normas = ref([]);
const tipos = ref([]);
const normaId = ref(""); // id del requisito o "nueva"
const nuevaTitulo = ref("");
const nuevaCodigo = ref("");
const nuevaTipoId = ref("");
const agregarNuevos = ref(true);
const cruzando = ref(false);
const abiertos = ref(new Set()); // hallazgos expandidos
function alternar(id) {
  const s = new Set(abiertos.value);
  s.has(id) ? s.delete(id) : s.add(id);
  abiertos.value = s;
}

const RESULTADOS = {
  CUMPLE: { texto: "Cumple", clase: "r-cumple" },
  PARCIAL: { texto: "Parcial", clase: "r-parcial" },
  NO_CUMPLE: { texto: "No cumple", clase: "r-nocumple" },
  NO_APLICA: { texto: "No aplica", clase: "r-noaplica" },
  PENDIENTE: { texto: "Pendiente", clase: "r-pendiente" },
};

onMounted(async () => {
  try {
    const r = await fetch("/api/importacion/opciones");
    const d = await r.json();
    clientes.value = d.clientes || [];
    evaluadores.value = d.evaluadores || [];
    normas.value = d.normas || [];
    tipos.value = d.tipos || [];
    const yo = getUser();
    if (yo && evaluadores.value.some((e) => e.id === yo.id)) evaluadorId.value = yo.id;
  } catch {
    error.value = "No se pudieron cargar los clientes y evaluadores.";
  }
});

function elegir(e) {
  const f = e.target.files?.[0];
  if (f) leer(f);
  e.target.value = "";
}

function soltar(e) {
  arrastrando.value = false;
  const f = e.dataTransfer.files?.[0];
  if (f) leer(f);
}

async function leer(f) {
  error.value = "";
  vista.value = null;
  guardada.value = null;
  permitirDuplicado.value = false;
  if (!/\.xlsx$/i.test(f.name)) {
    error.value = "El archivo debe ser un Excel .xlsx (la lista de chequeo diligenciada).";
    return;
  }
  archivo.value = f;
  leyendo.value = true;
  try {
    const fd = new FormData();
    fd.append("archivo", f);
    const r = await fetch("/api/importacion/vista-previa", { method: "POST", body: fd });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || "No se pudo leer el Excel");
    vista.value = d;
    normaId.value = d.sugerida || "";
    prellenarNueva(d);
    sugerirCliente(d);
  } catch (e) {
    error.value = e.message;
    archivo.value = null;
  } finally {
    leyendo.value = false;
  }
}

// Sugiere el cliente si su nombre aparece en la sede o el título del Excel
function sugerirCliente(d) {
  if (clienteId.value) return;
  const norm = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const texto = norm(`${d.encabezado?.sede} ${d.encabezado?.subtituloLista}`);
  const coinciden = clientes.value.filter((c) => {
    const nombre = norm(c.nombre).trim();
    return nombre && texto.includes(nombre);
  });
  if (coinciden.length === 1) clienteId.value = coinciden[0].id;
}

function prellenarNueva(d) {
  const e = d.encabezado || {};
  nuevaTitulo.value = (e.tituloLista || e.subtituloLista || "").replace(/\s+/g, " ").trim().slice(0, 200);
  const num = d.numerosNorma?.[0];
  const anio = /\b(20\d{2})\b/.exec(`${e.tituloLista} ${e.subtituloLista}`)?.[1];
  nuevaCodigo.value = num ? `RES-${num}${anio ? "-" + anio : ""}` : "";
  const auditoria = tipos.value.find((t) => /auditor/i.test(t.nombre));
  nuevaTipoId.value = auditoria?.id || "";
}

// Al cambiar el requisito se recalcula el cruce de criterios
async function cambiarNorma() {
  if (!vista.value) return;
  if (!normaId.value || normaId.value === "nueva") {
    vista.value = { ...vista.value, cruce: null };
    return;
  }
  cruzando.value = true;
  try {
    const fd = new FormData();
    fd.append("archivo", archivo.value);
    fd.append("normaId", normaId.value);
    const r = await fetch("/api/importacion/vista-previa", { method: "POST", body: fd });
    const d = await r.json();
    if (r.ok) vista.value = { ...vista.value, cruce: d.cruce };
  } finally {
    cruzando.value = false;
  }
}

const normaElegida = computed(() => normas.value.find((n) => n.id === normaId.value));
const cruce = computed(() => vista.value?.cruce);
const esNueva = computed(() => normaId.value === "nueva");
// Cuántos criterios quedarán en la auditoría
const incluidos = computed(() => {
  if (esNueva.value) return vista.value?.criterios.length || 0;
  if (!cruce.value) return 0;
  if (cruce.value.criteriosRequisito === 0) return vista.value.criterios.length;
  return cruce.value.coinciden + (agregarNuevos.value ? cruce.value.nuevos.length : 0);
});
function listaCorta(arr, max = 12) {
  return arr.length > max ? `${arr.slice(0, max).join(", ")} y ${arr.length - max} más` : arr.join(", ");
}

const enc = computed(() => vista.value?.encabezado || {});
const res = computed(() => vista.value?.resumen || {});
const fechaTexto = computed(() => {
  const f = enc.value.fecha;
  if (!f) return "—";
  const [y, m, d] = f.split("-");
  return `${d}/${m}/${y}`;
});
const auditores = computed(() => [enc.value.auditor, enc.value.auditora].filter(Boolean).join(" · ") || "—");

const capitulos = computed(() => {
  const q = filtro.value.trim().toLowerCase();
  const grupos = new Map();
  for (const c of vista.value?.criterios || []) {
    if (q && !`${c.id} ${c.componente} ${c.pregunta} ${c.hallazgo} ${c.resultadoTexto}`.toLowerCase().includes(q)) continue;
    if (!grupos.has(c.capitulo)) grupos.set(c.capitulo, []);
    grupos.get(c.capitulo).push(c);
  }
  return [...grupos.entries()].map(([nombre, items]) => ({ nombre, items }));
});

const hayDuplicado = computed(() => (vista.value?.duplicadas || []).length > 0);
const puedeGuardar = computed(
  () =>
    vista.value && clienteId.value && evaluadorId.value && !guardando.value && !cruzando.value &&
    (!hayDuplicado.value || permitirDuplicado.value) &&
    (esNueva.value ? nuevaTitulo.value.trim() && nuevaCodigo.value.trim() && nuevaTipoId.value : normaId.value && incluidos.value > 0)
);

async function guardar() {
  if (!puedeGuardar.value) return;
  guardando.value = true;
  error.value = "";
  try {
    const fd = new FormData();
    fd.append("archivo", archivo.value);
    fd.append("clienteId", clienteId.value);
    fd.append("evaluadorId", evaluadorId.value);
    fd.append("permitirDuplicado", String(permitirDuplicado.value));
    fd.append("normaId", normaId.value);
    fd.append("agregarNuevos", String(agregarNuevos.value));
    if (esNueva.value) {
      fd.append("nuevaTitulo", nuevaTitulo.value.trim());
      fd.append("nuevaCodigo", nuevaCodigo.value.trim());
      fd.append("nuevaTipoId", nuevaTipoId.value);
    }
    const r = await fetch("/api/importacion", { method: "POST", body: fd });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || "No se pudo guardar la auditoría");
    guardada.value = d;
    if (esNueva.value || d.criteriosAgregados) {
      // refrescar la lista de requisitos para la próxima carga
      fetch("/api/importacion/opciones").then((x) => x.json()).then((o) => (normas.value = o.normas || normas.value)).catch(() => {});
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (e) {
    error.value = e.message;
  } finally {
    guardando.value = false;
  }
}

async function descargarPdf() {
  generandoPdf.value = true;
  try {
    await descargarArchivo(`/api/reportes/${guardada.value.id}/descargar`, `informe-evaluacion-${guardada.value.id}.pdf`);
  } catch {
    error.value = "No se pudo generar el informe. Intente de nuevo en un momento.";
  } finally {
    generandoPdf.value = false;
  }
}

function reiniciar() {
  archivo.value = null;
  vista.value = null;
  guardada.value = null;
  error.value = "";
  filtro.value = "";
  permitirDuplicado.value = false;
  normaId.value = "";
  agregarNuevos.value = true;
}
</script>

<template>
  <div class="a-pagina importar">
    <header class="a-cabecera">
      <div>
        <h2>Cargar Excel</h2>
        <p>
          Sube la lista de chequeo ya diligenciada (.xlsx) de cualquier requisito. Antes de guardar verás lo que se leyó
          del archivo y cómo coincide con el requisito.
        </p>
      </div>
    </header>

    <!-- Pasos -->
    <ol class="pasos">
      <li :class="{ hecho: archivo || guardada, actual: !archivo && !guardada }"><span>1</span> Subir Excel</li>
      <li :class="{ hecho: guardada, actual: vista && !guardada }"><span>2</span> Revisar</li>
      <li :class="{ hecho: guardada, actual: false }"><span>3</span> Guardar</li>
    </ol>

    <div v-if="error" class="nota-caja nota-roja">
      <font-awesome-icon icon="triangle-exclamation" /> <span>{{ error }}</span>
    </div>

    <!-- 3. GUARDADA -->
    <section v-if="guardada" class="a-tarjeta exito">
      <div class="exito-icono"><font-awesome-icon icon="circle-check" /></div>
      <div class="exito-texto">
        <h3>Auditoría #{{ guardada.id }} guardada</h3>
        <p class="exito-requisito">{{ guardada.normaTitulo }}</p>
        <div class="exito-cifras">
          <span><b>{{ guardada.resumen?.cumplimiento }}%</b> cumplimiento</span>
          <span><b>{{ guardada.resumen?.total }}</b> criterios</span>
          <span class="a-chip" :class="guardada.estado === 'Terminado' ? 'a-chip-cumple' : 'a-chip-parcial'">{{ guardada.estado }}</span>
        </div>
        <p v-if="guardada.criteriosAgregados" class="nota">
          Se agregaron {{ guardada.criteriosAgregados }} criterios nuevos al requisito.
        </p>
        <p v-if="guardada.estado !== 'Terminado'" class="nota">
          Tiene criterios pendientes: complétalos en la evaluación para que aparezca en Reportes.
        </p>
      </div>
      <div class="exito-acciones">
        <button v-if="guardada.estado === 'Terminado'" class="a-btn a-btn-primario" :disabled="generandoPdf" @click="descargarPdf">
          <font-awesome-icon :icon="generandoPdf ? 'spinner' : 'file-pdf'" :spin="generandoPdf" />
          {{ generandoPdf ? "Generando informe…" : "Descargar informe PDF" }}
        </button>
        <button class="a-btn a-btn-secundario" @click="router.push(`/lex/evaluacion/${guardada.id}`)">
          <font-awesome-icon icon="eye" /> Ver la evaluación
        </button>
        <button class="a-btn a-btn-fantasma" @click="reiniciar">
          <font-awesome-icon icon="file-arrow-up" /> Cargar otro Excel
        </button>
      </div>
    </section>

    <!-- 1. ELEGIR ARCHIVO -->
    <label
      v-if="!guardada"
      class="zona"
      :class="{ arrastrando, cargado: !!archivo, leyendo }"
      @dragover.prevent="arrastrando = true"
      @dragleave.prevent="arrastrando = false"
      @drop.prevent="soltar"
    >
      <input type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" @change="elegir" hidden />
      <span class="zona-icono">
        <font-awesome-icon :icon="leyendo ? 'spinner' : archivo ? 'circle-check' : 'file-arrow-up'" :spin="leyendo" />
      </span>
      <span v-if="leyendo" class="zona-texto">
        <strong>Leyendo el Excel…</strong>
        <small>Esto tarda unos segundos</small>
      </span>
      <span v-else-if="archivo" class="zona-texto">
        <strong>{{ archivo.name }}</strong>
        <small>Haz clic o arrastra otro archivo para cambiarlo</small>
      </span>
      <span v-else class="zona-texto">
        <strong class="solo-raton">Arrastra aquí el Excel o haz clic para elegirlo</strong>
        <strong class="solo-tactil">Toca aquí para elegir el Excel</strong>
        <small>Lista de chequeo de cualquier requisito · formato .xlsx</small>
      </span>
    </label>

    <!-- 2. VISTA PREVIA -->
    <div v-if="vista && !guardada" class="rejilla">
      <div class="columna">
        <section class="a-tarjeta bloque">
          <h3 class="bloque-titulo">Datos de la auditoría</h3>
          <dl class="datos">
            <div><dt>Código</dt><dd>{{ enc.codigo || "—" }}</dd></div>
            <div><dt>Fecha</dt><dd>{{ fechaTexto }}</dd></div>
            <div class="ancho"><dt>Sede</dt><dd>{{ enc.sede || "—" }}</dd></div>
            <div><dt>Titular de la licencia</dt><dd>{{ enc.titular || "—" }}</dd></div>
            <div><dt>Categoría</dt><dd>{{ enc.categoria || "—" }}</dd></div>
            <div><dt>Proceso / área</dt><dd>{{ enc.proceso || "—" }}</dd></div>
            <div><dt>Encargado de protección radiológica</dt><dd>{{ enc.encargadoPR || "—" }}</dd></div>
            <div class="ancho"><dt>Auditor(es)</dt><dd>{{ auditores }}</dd></div>
          </dl>
        </section>

        <section class="a-tarjeta bloque">
          <div class="resultados-cabeza">
            <h3 class="bloque-titulo">Resultados</h3>
            <div class="cumplimiento"><b>{{ res.cumplimiento }}%</b> cumplimiento</div>
          </div>
          <div class="barra-res" v-if="vista.criterios.length">
            <span class="cumple" :style="{ flex: res.CUMPLE || 0 }"></span>
            <span class="parcial" :style="{ flex: res.PARCIAL || 0 }"></span>
            <span class="nocumple" :style="{ flex: res.NO_CUMPLE || 0 }"></span>
            <span class="noaplica" :style="{ flex: res.NO_APLICA || 0 }"></span>
            <span class="pendiente" :style="{ flex: res.PENDIENTE || 0 }"></span>
          </div>
          <ul class="cifras">
            <li><i class="cumple"></i><b>{{ res.CUMPLE }}</b> Cumple</li>
            <li><i class="parcial"></i><b>{{ res.PARCIAL }}</b> Parcial</li>
            <li><i class="nocumple"></i><b>{{ res.NO_CUMPLE }}</b> No cumple</li>
            <li><i class="noaplica"></i><b>{{ res.NO_APLICA }}</b> No aplica</li>
            <li v-if="res.PENDIENTE"><i class="pendiente"></i><b>{{ res.PENDIENTE }}</b> Pendiente</li>
          </ul>
          <p class="nota">Parcial cuenta la mitad; «No aplica» no entra en el cálculo.</p>
        </section>

        <div v-for="(a, i) in vista.advertencias" :key="'a' + i" class="nota-caja nota-amarilla">
          <font-awesome-icon icon="triangle-exclamation" /> <span>{{ a }}</span>
        </div>

        <section class="a-tarjeta bloque">
          <div class="tabla-cabecera">
            <h3 class="bloque-titulo">Criterios <small>{{ vista.criterios.length }}</small></h3>
            <div class="a-buscador">
              <font-awesome-icon icon="magnifying-glass" />
              <input v-model="filtro" type="search" placeholder="Buscar en criterios u observaciones…" aria-label="Buscar criterios" />
            </div>
          </div>
          <div class="criterios">
            <template v-for="cap in capitulos" :key="cap.nombre">
              <h4 class="capitulo">{{ cap.nombre }}</h4>
              <article v-for="c in cap.items" :key="c.id" class="criterio">
                <span class="crit-id">{{ c.id }}</span>
                <div class="crit-cuerpo">
                  <div class="crit-cabeza">
                    <div>
                      <div class="comp">{{ c.componente }}</div>
                      <div class="preg">{{ c.pregunta }}</div>
                      <div v-if="c.referencia" class="ref">{{ c.referencia }}</div>
                    </div>
                    <span class="badge" :class="RESULTADOS[c.resultado || 'PENDIENTE'].clase">{{ RESULTADOS[c.resultado || 'PENDIENTE'].texto }}</span>
                  </div>
                  <div v-if="c.hallazgo" class="hallazgo">
                    <div :class="{ recortado: !abiertos.has(c.id) }">{{ c.hallazgo }}</div>
                    <button v-if="c.hallazgo.length > 220" class="ver-mas" @click="alternar(c.id)">
                      {{ abiertos.has(c.id) ? "Ver menos" : "Ver más" }}
                    </button>
                  </div>
                </div>
              </article>
            </template>
            <p v-if="!capitulos.length" class="vacio">Ningún criterio coincide con la búsqueda.</p>
          </div>
        </section>
      </div>

      <!-- Panel para guardar -->
      <aside class="a-tarjeta panel">
        <h3 class="bloque-titulo">Guardar en Audita</h3>

        <div v-if="hayDuplicado" class="nota-caja nota-roja">
          <font-awesome-icon icon="triangle-exclamation" />
          <span>
            Ya existe una auditoría con el código <strong>{{ enc.codigo }}</strong>
            (#{{ vista.duplicadas.map((d) => d.id).join(", #") }}). Si guardas, quedará repetida.
            <label class="check"><input type="checkbox" v-model="permitirDuplicado" /> Guardarla de todas formas</label>
          </span>
        </div>

        <div class="a-campo">
          <label for="i-req">Requisito</label>
          <select id="i-req" v-model="normaId" @change="cambiarNorma">
            <option value="">Selecciona…</option>
            <option v-for="n in normas" :key="n.id" :value="n.id">
              {{ n.titulo }} ({{ n.codigo }}) · {{ n.criterios ? n.criterios + " criterios" : "vacío" }}{{ n.id === vista.sugerida ? " · sugerido" : "" }}
            </option>
            <option value="nueva">+ Crear requisito nuevo con este Excel</option>
          </select>
        </div>

        <div v-if="esNueva" class="nueva">
          <div class="a-campo"><label for="i-ntit">Título</label><input id="i-ntit" v-model="nuevaTitulo" /></div>
          <div class="a-campo"><label for="i-ncod">Código</label><input id="i-ncod" v-model="nuevaCodigo" /></div>
          <div class="a-campo">
            <label for="i-ntipo">Tipo</label>
            <select id="i-ntipo" v-model="nuevaTipoId">
              <option value="">Selecciona…</option>
              <option v-for="t in tipos" :key="t.id" :value="t.id">{{ t.nombre }}</option>
            </select>
          </div>
          <p class="nota">Se creará el requisito con los {{ vista.criterios.length }} criterios del Excel.</p>
        </div>

        <div v-else-if="cruzando" class="cruce"><font-awesome-icon icon="spinner" spin /> Comparando con el requisito…</div>
        <div v-else-if="cruce" class="cruce">
          <template v-if="cruce.criteriosRequisito === 0">
            El requisito <strong>{{ normaElegida?.titulo }}</strong> está vacío: se llenará con los
            <strong>{{ vista.criterios.length }}</strong> criterios del Excel.
          </template>
          <template v-else>
            <div class="cruce-cifra">
              <b>{{ cruce.coinciden }}</b> de {{ vista.criterios.length }} criterios del Excel coinciden con el requisito (por su número).
            </div>
            <div v-if="cruce.nuevos.length" class="cruce-linea">
              <strong>{{ cruce.nuevos.length }}</strong> no existen en el requisito: {{ listaCorta(cruce.nuevos) }}.
              <label class="check"><input type="checkbox" v-model="agregarNuevos" /> Agregarlos al requisito</label>
            </div>
            <div v-if="cruce.faltantes.length" class="cruce-linea">
              <strong>{{ cruce.faltantes.length }}</strong> criterios del requisito no vienen en el Excel y no se incluirán: {{ listaCorta(cruce.faltantes) }}.
            </div>
            <div v-if="cruce.textoDistinto?.length" class="cruce-alerta">
              <font-awesome-icon icon="triangle-exclamation" />
              {{ cruce.textoDistinto.length }} {{ cruce.textoDistinto.length === 1 ? "criterio tiene" : "criterios tienen" }} el mismo número pero otra pregunta
              ({{ listaCorta(cruce.textoDistinto) }}): sus resultados quedarían en criterios que no corresponden.
              Revisa que sea el requisito correcto o crea uno nuevo.
            </div>
            <div v-if="cruce.coinciden === 0" class="cruce-alerta">
              <font-awesome-icon icon="triangle-exclamation" />
              Ningún número coincide: probablemente no es el requisito correcto.
            </div>
          </template>
          <div class="nota">La auditoría tendrá <strong>{{ incluidos }}</strong> criterios.</div>
        </div>

        <div class="a-campo">
          <label for="i-cli">Cliente</label>
          <select id="i-cli" v-model="clienteId">
            <option value="">Selecciona…</option>
            <option v-for="c in clientes" :key="c.id" :value="c.id">{{ c.nombre }}</option>
          </select>
        </div>
        <div class="a-campo">
          <label for="i-eva">Evaluador</label>
          <select id="i-eva" v-model="evaluadorId">
            <option value="">Selecciona…</option>
            <option v-for="e in evaluadores" :key="e.id" :value="e.id">{{ e.nombre }}</option>
          </select>
        </div>

        <div class="acciones">
          <button class="a-btn a-btn-primario guardar" :disabled="!puedeGuardar" @click="guardar">
            <font-awesome-icon :icon="guardando ? 'spinner' : 'floppy-disk'" :spin="guardando" />
            {{ guardando ? "Guardando…" : "Guardar auditoría" }}
          </button>
          <button class="a-btn a-btn-fantasma" @click="reiniciar">Cancelar</button>
        </div>
        <p v-if="!puedeGuardar && !guardando" class="nota falta-texto">
          <template v-if="!normaId">Elige el requisito, el cliente y el evaluador para guardar.</template>
          <template v-else-if="!clienteId || !evaluadorId">Elige el cliente y el evaluador para guardar.</template>
          <template v-else-if="hayDuplicado && !permitirDuplicado">Marca «Guardarla de todas formas» para continuar.</template>
        </p>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.importar { max-width: 1280px; }
.a-cabecera p { max-width: 760px; }

/* Pasos */
.pasos { list-style: none; display: flex; gap: 0.5rem; margin: 0 0 1.1rem; padding: 0; flex-wrap: wrap; }
.pasos li {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.9rem 0.35rem 0.4rem;
  border-radius: 999px;
  background: var(--superficie);
  border: 1px solid var(--borde);
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--texto-3);
}
.pasos li span {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 0.78rem;
  background: var(--pendiente-suave);
  color: var(--texto-2);
}
.pasos li.actual { border-color: var(--azul-500); color: var(--azul-600); }
.pasos li.actual span { background: var(--azul-600); color: #fff; }
.pasos li.hecho { color: #11743a; border-color: #bbe5c9; background: #f3fbf6; }
.pasos li.hecho span { background: var(--cumple); color: #fff; }

/* Avisos */
.nota-caja { display: flex; gap: 0.55rem; align-items: flex-start; padding: 0.8rem 1rem; margin-bottom: 1rem; border-radius: 12px; font-size: 0.9rem; line-height: 1.45; }
.nota-caja > svg { margin-top: 0.15rem; flex: none; }
.nota-roja { background: #fef2f2; color: #991b1b; border: 1px solid #fecaca; }
.nota-amarilla { background: var(--parcial-suave); color: #8a4b05; border: 1px solid #f6d9a8; }
.nota { color: var(--texto-3); font-size: 0.86rem; margin: 0.7rem 0 0; line-height: 1.45; }
.check { display: flex; align-items: center; gap: 0.45rem; margin-top: 0.5rem; font-weight: 600; cursor: pointer; }

/* Zona de carga */
.zona {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 1.8rem 1.2rem;
  margin-bottom: 1.2rem;
  border: 2px dashed var(--borde-fuerte);
  border-radius: var(--radio);
  background: var(--superficie);
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease;
}
.zona:hover, .zona.arrastrando { background: #f2f9ee; border-color: #1d7a3e; }
.zona.cargado { border-style: solid; border-color: #bbe5c9; background: #f7fcf8; padding: 1rem 1.2rem; justify-content: flex-start; }
.zona-icono {
  flex: none;
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-size: 1.4rem;
  color: #fff;
  background: #1d7a3e; /* verde Excel */
  box-shadow: 0 6px 16px rgba(29, 122, 62, 0.25);
}
.zona.cargado .zona-icono { width: 42px; height: 42px; font-size: 1.15rem; }
.zona-texto { display: grid; gap: 0.2rem; min-width: 0; }
.zona-texto strong { font-size: 1.05rem; color: var(--texto); overflow-wrap: anywhere; }
.zona-texto small { color: var(--texto-3); font-size: 0.86rem; }

/* Rejilla */
.rejilla { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: 1.25rem; align-items: start; }
.columna { min-width: 0; }
.bloque { padding: 1.2rem 1.4rem 1.35rem; margin-bottom: 1.1rem; }
.bloque-titulo { margin: 0 0 0.9rem; font-family: var(--fuente-titulos); font-size: 1.05rem; font-weight: 600; color: var(--texto); }
.bloque-titulo small { margin-left: 0.35rem; font-family: var(--fuente); font-size: 0.82rem; font-weight: 600; color: var(--texto-3); }

.datos { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.8rem 1.6rem; margin: 0; }
.datos .ancho { grid-column: 1 / -1; }
.datos dt { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: var(--texto-3); }
.datos dd { margin: 0.15rem 0 0; color: var(--texto); white-space: pre-line; overflow-wrap: anywhere; }

/* Resultados */
.resultados-cabeza { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; }
.cumplimiento { color: var(--texto-2); font-size: 0.9rem; }
.cumplimiento b { font-family: var(--fuente-titulos); font-size: 1.6rem; color: var(--azul-700); margin-right: 0.2rem; }
.barra-res { display: flex; gap: 2px; height: 12px; border-radius: 999px; overflow: hidden; background: var(--pendiente-suave); margin: 0.2rem 0 0.9rem; }
.cifras { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 0.5rem; }
.cifras li { display: inline-flex; align-items: center; gap: 0.45rem; padding: 0.45rem 0.8rem; border-radius: 10px; background: #f6f8fd; font-size: 0.88rem; color: var(--texto-2); }
.cifras b { font-size: 1.05rem; color: var(--texto); }
.cifras i { width: 10px; height: 10px; border-radius: 50%; }
.cumple { background: var(--cumple); }
.parcial { background: var(--parcial); }
.nocumple { background: var(--nocumple); }
.noaplica { background: #64748b; }
.pendiente { background: var(--azul-500); }

/* Criterios */
.tabla-cabecera { display: flex; justify-content: space-between; align-items: center; gap: 0.8rem; flex-wrap: wrap; margin-bottom: 0.5rem; }
.tabla-cabecera .bloque-titulo { margin: 0; }
.tabla-cabecera .a-buscador { width: 320px; max-width: 100%; }
.capitulo {
  margin: 1rem 0 0.2rem;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  background: linear-gradient(180deg, #f8faff, #f1f5fc);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--azul-600);
}
.criterio { display: flex; gap: 0.8rem; padding: 0.85rem 0.2rem; border-bottom: 1px dashed var(--borde); }
.criterio:last-child { border-bottom: none; }
.crit-id { flex: none; min-width: 2.4rem; font-weight: 700; color: var(--azul-600); font-variant-numeric: tabular-nums; }
.crit-cuerpo { flex: 1; min-width: 0; }
.crit-cabeza { display: flex; justify-content: space-between; gap: 0.8rem; align-items: flex-start; }
.comp { font-weight: 600; color: var(--texto); }
.preg { color: var(--texto-2); margin-top: 0.2rem; line-height: 1.5; }
.ref { color: var(--texto-3); font-style: italic; font-size: 0.84rem; margin-top: 0.25rem; }
.hallazgo { margin-top: 0.55rem; padding: 0.6rem 0.8rem; border-radius: 8px; background: #fafbfe; border-left: 3px solid var(--borde-fuerte); color: var(--texto-2); font-size: 0.9rem; line-height: 1.5; white-space: pre-line; }
.recortado { display: -webkit-box; -webkit-line-clamp: 4; line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
.ver-mas { margin-top: 0.3rem; padding: 0; border: none; background: none; font: inherit; font-size: 0.84rem; font-weight: 600; color: var(--azul-500); cursor: pointer; }
.badge { flex: none; display: inline-block; padding: 0.2rem 0.65rem; border-radius: 999px; font-weight: 600; font-size: 0.8rem; white-space: nowrap; }
.r-cumple { background: var(--cumple-suave); color: #11743a; }
.r-parcial { background: var(--parcial-suave); color: #9a5405; }
.r-nocumple { background: var(--nocumple-suave); color: #a51d1d; }
.r-noaplica { background: #eef0f3; color: #4a5568; }
.r-pendiente { background: var(--azul-100); color: var(--azul-600); }
.vacio { text-align: center; color: var(--texto-3); margin: 1rem 0; }

/* Panel */
.panel { position: sticky; top: 84px; padding: 1.2rem 1.3rem 1.3rem; display: grid; gap: 0.9rem; }
.panel .bloque-titulo { margin: 0; }
.nueva { display: grid; gap: 0.75rem; padding-left: 0.9rem; border-left: 3px solid var(--azul-100); }
.nueva .nota { margin: 0; }
.cruce { padding: 0.8rem 0.95rem; border-radius: 12px; background: #f3f6fd; color: var(--texto); font-size: 0.88rem; line-height: 1.5; }
.cruce-cifra b { font-size: 1.05rem; color: var(--azul-700); }
.cruce-linea { margin-top: 0.5rem; }
.cruce-alerta { margin-top: 0.55rem; color: #991b1b; font-weight: 600; }
.cruce .nota { margin-top: 0.55rem; }
.acciones { display: grid; gap: 0.4rem; margin-top: 0.2rem; }
.guardar { justify-content: center; padding-top: 0.75rem; padding-bottom: 0.75rem; }
.guardar:disabled { opacity: 0.5; cursor: not-allowed; box-shadow: none; }
.falta-texto { margin: 0; text-align: center; }

/* Éxito */
.exito { display: flex; align-items: center; gap: 1.3rem; flex-wrap: wrap; padding: 1.4rem 1.6rem; border: 1px solid #bbe5c9; }
.exito-icono { flex: none; width: 56px; height: 56px; border-radius: 50%; display: grid; place-items: center; font-size: 1.6rem; color: #fff; background: var(--cumple); box-shadow: 0 8px 20px rgba(22, 163, 74, 0.28); }
.exito-texto { flex: 1; min-width: 240px; }
.exito-texto h3 { margin: 0; font-family: var(--fuente-titulos); font-size: 1.2rem; color: var(--texto); }
.exito-requisito { margin: 0.2rem 0 0.5rem; color: var(--texto-2); }
.exito-cifras { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1rem; color: var(--texto-2); font-size: 0.9rem; }
.exito-cifras b { font-size: 1.1rem; color: var(--texto); }
.exito-acciones { display: flex; gap: 0.6rem; flex-wrap: wrap; }

@media (max-width: 1060px) {
  .rejilla { grid-template-columns: minmax(0, 1fr); }
  .panel { position: static; order: -1; }
}
@media (max-width: 700px) {
  .datos { grid-template-columns: minmax(0, 1fr); }
  .tabla-cabecera .a-buscador { width: 100%; }
  .crit-cabeza { flex-direction: column-reverse; gap: 0.4rem; }
  .zona { flex-direction: column; text-align: center; }
  .zona.cargado { flex-direction: row; text-align: left; }
  .exito-acciones, .exito-acciones .a-btn { width: 100%; justify-content: center; }
}
.solo-tactil { display: none; }
@media (pointer: coarse) {
  .solo-raton { display: none; }
  .solo-tactil { display: block; }
}
</style>
