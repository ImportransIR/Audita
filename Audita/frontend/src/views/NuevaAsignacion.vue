<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { obtenerClientes, obtenerRequisitos, crearAsignacion } from '@/api';
import { normalizar } from '@/components/useTabla';

const router = useRouter();

const clientes = ref([]);
const requisitos = ref([]);
const evaluadores = ref([]);
const asignaciones = ref([]);
const cargando = ref(true);
const guardando = ref(false);
const intentado = ref(false);
const error = ref('');
const busqueda = ref('');

const hoy = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const form = ref({ clienteId: '', requisitoId: null, evaluadorId: '', lugar: '', fecha: hoy() });

onMounted(async () => {
  try {
    const [c, r, e, a] = await Promise.all([
      obtenerClientes(),
      obtenerRequisitos(),
      // Todos los evaluadores (sin filtrar por quien ya evaluó antes)
      fetch('/api/dashboard/filtros/evaluadores', { cache: 'no-store' }).then((x) => (x.ok ? x.json() : [])).catch(() => []),
      fetch('/api/asignaciones', { cache: 'no-store' }).then((x) => (x.ok ? x.json() : [])).catch(() => []),
    ]);
    clientes.value = [...c].sort((x, y) => x.nombre.localeCompare(y.nombre, 'es'));
    requisitos.value = r;
    evaluadores.value = [...e].sort((x, y) => x.nombre.localeCompare(y.nombre, 'es'));
    asignaciones.value = Array.isArray(a) ? a : [];
  } catch {
    error.value = 'No se pudieron cargar los datos. Recarga la página.';
  } finally {
    cargando.value = false;
  }
});

const requisitosVisibles = computed(() => {
  const q = normalizar(busqueda.value);
  const lista = q
    ? requisitos.value.filter((r) => normalizar(`${r.titulo} ${r.codigo} ${r.tipo}`).includes(q))
    : requisitos.value;
  // Primero los que tienen criterios
  return [...lista].sort((a, b) => (b.cantidad > 0) - (a.cantidad > 0) || a.titulo.localeCompare(b.titulo, 'es'));
});

const cliente = computed(() => clientes.value.find((c) => c.id === Number(form.value.clienteId)));
const requisito = computed(() => requisitos.value.find((r) => r.id === form.value.requisitoId));
const evaluador = computed(() => evaluadores.value.find((e) => e.id === Number(form.value.evaluadorId)));

// ¿Ya hay una asignación igual sin terminar?
const repetida = computed(() => {
  if (!cliente.value || !requisito.value) return null;
  const c = normalizar(cliente.value.nombre), n = normalizar(requisito.value.titulo);
  return asignaciones.value.find(
    (a) => normalizar(a.cliente) === c && normalizar(a.norma) === n && a.estado !== 'Terminado'
  ) || null;
});

const faltan = computed(() => {
  const f = [];
  if (!form.value.clienteId) f.push('cliente');
  if (!form.value.requisitoId) f.push('requisito');
  if (!form.value.evaluadorId) f.push('evaluador');
  if (!form.value.lugar.trim()) f.push('lugar');
  if (!form.value.fecha) f.push('fecha');
  return f;
});

function elegirRequisito(r) {
  if (!r.cantidad) return;
  form.value.requisitoId = r.id;
}

const fechaBonita = computed(() => {
  if (!form.value.fecha) return '';
  const [y, m, d] = form.value.fecha.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
});

async function guardar() {
  if (guardando.value) return;
  intentado.value = true;
  error.value = '';
  if (faltan.value.length) return;
  guardando.value = true;
  try {
    const result = await crearAsignacion({
      clienteId: Number(form.value.clienteId),
      requisitoId: Number(form.value.requisitoId),
      evaluadorId: Number(form.value.evaluadorId),
      lugar: form.value.lugar.trim(),
      fecha: form.value.fecha,
    });
    if (result.error) throw new Error(result.error);
    router.replace('/lex/asignaciones');
  } catch (e) {
    error.value = e.message || 'No se pudo crear la asignación.';
    guardando.value = false;
  }
}
</script>

<template>
  <div class="a-pagina nueva">
    <button class="a-btn a-btn-fantasma a-btn-chico volver" @click="router.push('/lex/asignaciones')">
      <font-awesome-icon icon="arrow-left" /> Asignaciones
    </button>

    <header class="a-cabecera">
      <div>
        <h2>Nueva asignación</h2>
        <p>Elige el cliente, el requisito que se va a evaluar y quién hace la evaluación.</p>
      </div>
    </header>

    <div v-if="cargando" class="rejilla">
      <div class="a-tarjeta"><div class="a-esqueleto" style="height: 420px"></div></div>
      <div class="a-tarjeta"><div class="a-esqueleto" style="height: 260px"></div></div>
    </div>

    <div v-else class="rejilla">
      <div class="pasos">
        <!-- 1. Cliente -->
        <section class="a-tarjeta paso">
          <h3><span class="num">1</span> Cliente</h3>
          <div class="a-campo" :class="{ falta: intentado && !form.clienteId }">
            <select v-model="form.clienteId" aria-label="Cliente">
              <option value="">Selecciona el cliente…</option>
              <option v-for="c in clientes" :key="c.id" :value="c.id">{{ c.nombre }}</option>
            </select>
          </div>
        </section>

        <!-- 2. Requisito -->
        <section class="a-tarjeta paso">
          <div class="paso-cabeza">
            <h3><span class="num">2</span> Requisito a evaluar</h3>
            <div class="a-buscador">
              <font-awesome-icon icon="magnifying-glass" />
              <input v-model="busqueda" type="search" placeholder="Buscar requisito…" aria-label="Buscar requisito" />
            </div>
          </div>
          <div class="requisitos" role="radiogroup" aria-label="Requisito" :class="{ falta: intentado && !form.requisitoId }">
            <button
              v-for="r in requisitosVisibles"
              :key="r.id"
              type="button"
              role="radio"
              class="requisito"
              :class="{ elegido: form.requisitoId === r.id, vacio: !r.cantidad }"
              :aria-checked="form.requisitoId === r.id"
              :disabled="!r.cantidad"
              :title="r.cantidad ? r.titulo : 'Este requisito no tiene criterios todavía'"
              @click="elegirRequisito(r)"
            >
              <span class="marca"><font-awesome-icon v-if="form.requisitoId === r.id" icon="circle-check" /></span>
              <span class="req-texto">
                <strong>{{ r.titulo }}</strong>
                <small>
                  <span class="tipo">{{ (r.tipo || '').trim() }}</span>
                  <span v-if="r.codigo" class="codigo">{{ r.codigo }}</span>
                  <span v-if="r.cantidad">{{ r.cantidad }} criterios</span>
                  <span v-else class="sin">Sin criterios</span>
                </small>
              </span>
            </button>
            <p v-if="!requisitosVisibles.length" class="nada">No hay requisitos que coincidan con «{{ busqueda }}».</p>
          </div>
        </section>

        <!-- 3. Evaluador, lugar y fecha -->
        <section class="a-tarjeta paso">
          <h3><span class="num">3</span> Evaluación</h3>
          <div class="a-campos campos">
            <div class="a-campo" :class="{ falta: intentado && !form.evaluadorId }">
              <label for="n-eval">Evaluador</label>
              <select id="n-eval" v-model="form.evaluadorId">
                <option value="">Selecciona quién evalúa…</option>
                <option v-for="e in evaluadores" :key="e.id" :value="e.id">{{ e.nombre }}</option>
              </select>
            </div>
            <div class="a-campo" :class="{ falta: intentado && !form.fecha }">
              <label for="n-fecha">Fecha</label>
              <input id="n-fecha" v-model="form.fecha" type="date" />
            </div>
            <div class="a-campo ancho" :class="{ falta: intentado && !form.lugar.trim() }">
              <label for="n-lugar">Lugar</label>
              <input id="n-lugar" v-model="form.lugar" placeholder="Ej.: Planta Duitama, Boyacá" />
            </div>
          </div>
        </section>
      </div>

      <!-- Resumen -->
      <aside class="a-tarjeta resumen">
        <h3>Resumen</h3>
        <dl>
          <div><dt>Cliente</dt><dd :class="{ vacio: !cliente }">{{ cliente?.nombre || 'Sin elegir' }}</dd></div>
          <div>
            <dt>Requisito</dt>
            <dd :class="{ vacio: !requisito }">
              {{ requisito?.titulo || 'Sin elegir' }}
              <small v-if="requisito">{{ requisito.cantidad }} criterios a evaluar</small>
            </dd>
          </div>
          <div><dt>Evaluador</dt><dd :class="{ vacio: !evaluador }">{{ evaluador?.nombre || 'Sin elegir' }}</dd></div>
          <div><dt>Lugar</dt><dd :class="{ vacio: !form.lugar.trim() }">{{ form.lugar.trim() || 'Sin escribir' }}</dd></div>
          <div><dt>Fecha</dt><dd :class="{ vacio: !form.fecha }">{{ fechaBonita || 'Sin elegir' }}</dd></div>
        </dl>

        <div v-if="repetida" class="nota aviso-amarillo">
          <font-awesome-icon icon="triangle-exclamation" />
          <span>
            Este cliente ya tiene este requisito asignado ({{ repetida.estado.toLowerCase() }}, asignación #{{ repetida.id }}).
            Puedes crear otra si es una evaluación nueva.
          </span>
        </div>
        <div v-if="intentado && faltan.length" class="nota aviso-rojo">
          <font-awesome-icon icon="triangle-exclamation" />
          <span>Falta: {{ faltan.join(', ') }}.</span>
        </div>
        <div v-if="error" class="nota aviso-rojo">
          <font-awesome-icon icon="triangle-exclamation" />
          <span>{{ error }}</span>
        </div>

        <button class="a-btn a-btn-primario crear" :disabled="guardando" @click="guardar">
          <font-awesome-icon :icon="guardando ? 'spinner' : 'plus'" :spin="guardando" />
          {{ guardando ? 'Creando…' : 'Crear asignación' }}
        </button>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.nueva { max-width: 1180px; }
.volver { margin-bottom: 0.9rem; }

.rejilla { display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 1.25rem; align-items: start; }
.pasos { display: grid; gap: 1.1rem; min-width: 0; }
.paso { padding: 1.2rem 1.4rem 1.35rem; }
.paso h3, .resumen h3 {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin: 0 0 0.9rem;
  font-family: var(--fuente-titulos);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--texto);
}
.num {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 0.82rem;
  font-weight: 700;
  color: #fff;
  background: var(--azul-600);
}
.paso-cabeza { display: flex; justify-content: space-between; align-items: center; gap: 0.8rem; flex-wrap: wrap; margin-bottom: 0.9rem; }
.paso-cabeza h3 { margin: 0; }
.paso-cabeza .a-buscador { width: 280px; max-width: 100%; }

.requisitos { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.6rem; border-radius: 12px; }
.requisito {
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  padding: 0.8rem 0.9rem;
  border: 1.5px solid var(--borde-fuerte);
  border-radius: 12px;
  background: var(--superficie);
  text-align: left;
  font: inherit;
  color: var(--texto);
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
}
.requisito:hover:not(:disabled) { border-color: var(--azul-500); }
.requisito.elegido { border-color: var(--azul-600); background: var(--azul-100); box-shadow: 0 0 0 3px rgba(47, 91, 183, 0.12); }
.requisito.vacio { opacity: 0.55; cursor: not-allowed; background: #f8f9fb; }
.marca {
  flex: none;
  width: 20px;
  height: 20px;
  margin-top: 0.1rem;
  border-radius: 50%;
  border: 2px solid var(--borde-fuerte);
  display: grid;
  place-items: center;
  color: var(--azul-600);
  font-size: 1.15rem;
}
.elegido .marca { border-color: transparent; }
.req-texto { min-width: 0; display: grid; gap: 0.3rem; }
.req-texto strong { font-size: 0.92rem; font-weight: 600; line-height: 1.35; overflow-wrap: anywhere; }
.req-texto small { display: flex; flex-wrap: wrap; gap: 0.35rem 0.6rem; align-items: center; font-size: 0.78rem; color: var(--texto-3); }
.tipo { font-weight: 600; padding: 0.05rem 0.5rem; border-radius: 999px; background: #eef2f7; color: var(--texto-2); }
.codigo { font-family: ui-monospace, Consolas, monospace; }
.sin { color: var(--nocumple); font-weight: 600; }
.nada { grid-column: 1 / -1; margin: 0.5rem 0; color: var(--texto-3); }

.campos { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.9rem 1rem; }
.falta select, .falta input { border-color: var(--nocumple) !important; box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.12); }
.requisitos.falta { box-shadow: 0 0 0 2px var(--nocumple-suave); }

/* ---------- Resumen ---------- */
.resumen { position: sticky; top: 84px; padding: 1.2rem 1.3rem 1.3rem; }
.resumen dl { margin: 0 0 1rem; display: grid; gap: 0.75rem; }
.resumen dt { font-size: 0.74rem; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: var(--texto-3); }
.resumen dd { margin: 0.15rem 0 0; font-weight: 600; color: var(--texto); overflow-wrap: anywhere; }
.resumen dd::first-letter { text-transform: uppercase; }
.resumen dd.vacio { font-weight: 400; color: var(--texto-3); font-style: italic; }
.resumen dd small { display: block; font-weight: 400; color: var(--texto-3); font-size: 0.8rem; margin-top: 0.1rem; }
.nota { display: flex; gap: 0.5rem; align-items: flex-start; padding: 0.7rem 0.8rem; margin-bottom: 0.8rem; border-radius: 10px; font-size: 0.85rem; line-height: 1.45; }
.nota svg { margin-top: 0.15rem; flex: none; }
.aviso-amarillo { background: var(--parcial-suave); color: #8a4b05; }
.aviso-rojo { background: #fef2f2; color: #991b1b; }
.crear { width: 100%; justify-content: center; padding-top: 0.75rem; padding-bottom: 0.75rem; }
.crear:disabled { opacity: 0.6; cursor: wait; }

@media (max-width: 960px) {
  .rejilla { grid-template-columns: minmax(0, 1fr); }
  .resumen { position: static; }
}
@media (max-width: 700px) {
  .requisitos, .campos { grid-template-columns: minmax(0, 1fr); }
  .paso { padding: 1rem; }
  .paso-cabeza .a-buscador { width: 100%; }
}
</style>
