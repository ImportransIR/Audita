<script setup>
import { ref, computed, onMounted, watch, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';
import {
  obtenerClientes,
  obtenerNormas,
  obtenerEvaluadores,
  obtenerEstadisticasDashboard,
  obtenerAsignaciones,
} from '@/api';
import { getUser } from '@/auth';
import { recordar, guardarEnMemoria } from '@/components/memoria';
import { horaEscena, saludo } from '@/components/escenaHora';

const router = useRouter();

const cargando = ref(true);
const primeraCarga = ref(true);
const error = ref('');

const clientes = ref([]);
const normas = ref([]);
const evaluadores = ref([]);
const asignaciones = ref([]);

const clienteId = ref('');
const normaId = ref('');
const evaluadorId = ref('');

const stats = ref({
  kpis: { cumplimientoGlobal: 0, cobertura: 0, riesgoNormativo: 0, backlogCritico: 0 },
  conteos: { totalRequisitos: 0, evaluados: 0, cumple: 0, parcial: 0, noCumple: 0, sinResponder: 0, noAplica: 0 },
  porNorma: [],
});

const nombre = (getUser()?.nombre || '').trim().split(/\s+/)[0] || '';
const textoSaludo = saludo(horaEscena());

/* ---------- Carga de datos ---------- */
onMounted(async () => {
  // Lo de la vez anterior aparece al instante; lo nuevo llega por detrás
  clientes.value = recordar('panel:clientes') || [];
  asignaciones.value = recordar('panel:asignaciones') || [];
  // Indicadores y listas se piden al mismo tiempo
  await Promise.all([
    (async () => {
      try {
        const [cli, asig] = await Promise.all([
          obtenerClientes(),
          obtenerAsignaciones().catch(() => asignaciones.value),
        ]);
        clientes.value = cli;
        asignaciones.value = asig;
        guardarEnMemoria('panel:clientes', cli);
        guardarEnMemoria('panel:asignaciones', asig);
      } catch (e) {
        console.error(e);
      }
    })(),
    cargarDashboard(),
  ]);
});

watch(clienteId, async () => {
  normaId.value = '';
  evaluadorId.value = '';
  normas.value = clienteId.value ? await obtenerNormas(clienteId.value) : [];
  evaluadores.value = [];
  await cargarDashboard();
});

watch(normaId, async () => {
  evaluadorId.value = '';
  evaluadores.value =
    clienteId.value && normaId.value ? await obtenerEvaluadores(clienteId.value, normaId.value) : [];
  await cargarDashboard();
});

watch(evaluadorId, () => cargarDashboard());

let pedido = 0;
async function cargarDashboard() {
  const mio = ++pedido;
  const clave = `panel:stats:${clienteId.value}:${normaId.value}:${evaluadorId.value}`;
  cargando.value = true;
  error.value = '';
  const anterior = recordar(clave);
  if (anterior) {
    stats.value = anterior;
    animarNumeros();
    primeraCarga.value = false;
  }
  try {
    const nuevos = await obtenerEstadisticasDashboard(clienteId.value, normaId.value, evaluadorId.value);
    if (mio !== pedido) return; // llegó tarde: ya se cambiaron los filtros
    guardarEnMemoria(clave, nuevos);
    if (JSON.stringify(nuevos) !== JSON.stringify(stats.value)) {
      stats.value = nuevos;
      animarNumeros();
    }
  } catch (e) {
    console.error(e);
    if (mio === pedido) error.value = 'No se pudieron cargar los indicadores. Intenta de nuevo en unos segundos.';
  } finally {
    if (mio === pedido) {
      cargando.value = false;
      primeraCarga.value = false;
    }
  }
}

const hayFiltros = computed(() => !!(clienteId.value || normaId.value || evaluadorId.value));
function limpiarFiltros() {
  clienteId.value = '';
}

/* ---------- Números que suben al cargar ---------- */
const vista = ref({ cumplimiento: 0, cobertura: 0, riesgo: 0, criticos: 0 });
let animacion = 0;
function animarNumeros() {
  cancelAnimationFrame(animacion);
  const desde = { ...vista.value };
  const hasta = {
    cumplimiento: stats.value.kpis.cumplimientoGlobal,
    cobertura: stats.value.kpis.cobertura,
    riesgo: stats.value.kpis.riesgoNormativo,
    criticos: stats.value.kpis.backlogCritico,
  };
  const reducir = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const inicio = performance.now();
  const dur = reducir ? 1 : 900;
  const paso = (t) => {
    const k = Math.min(1, (t - inicio) / dur);
    const e = 1 - Math.pow(1 - k, 3);
    for (const c of Object.keys(hasta)) vista.value[c] = desde[c] + (hasta[c] - desde[c]) * e;
    if (k < 1) animacion = requestAnimationFrame(paso);
  };
  animacion = requestAnimationFrame(paso);
}
onBeforeUnmount(() => cancelAnimationFrame(animacion));

const fmt1 = (n) => Number(n).toLocaleString('es-CO', { maximumFractionDigits: 1, minimumFractionDigits: 1 });
const fmt0 = (n) => Math.round(n).toLocaleString('es-CO');

/* ---------- Medidor de cumplimiento ---------- */
const R = 74;
const CIRC = 2 * Math.PI * R;
const offsetMedidor = computed(() => CIRC * (1 - Math.min(100, vista.value.cumplimiento) / 100));

const nivelCumplimiento = computed(() => {
  const v = stats.value.kpis.cumplimientoGlobal;
  if (!stats.value.conteos.evaluados) return { texto: 'Sin datos', clase: 'pendiente' };
  if (v >= 85) return { texto: 'Bueno', clase: 'cumple' };
  if (v >= 60) return { texto: 'Por mejorar', clase: 'parcial' };
  return { texto: 'Crítico', clase: 'nocumple' };
});

const nivelRiesgo = computed(() => {
  const v = stats.value.kpis.riesgoNormativo;
  if (!stats.value.conteos.evaluados) return { texto: 'Sin datos', clase: 'pendiente' };
  if (v < 10) return { texto: 'Bajo', clase: 'cumple' };
  if (v < 25) return { texto: 'Moderado', clase: 'parcial' };
  return { texto: 'Alto', clase: 'nocumple' };
});

/* ---------- Distribución por estado ---------- */
const segmentos = computed(() => {
  const c = stats.value.conteos;
  const total = c.cumple + c.parcial + c.noCumple + c.sinResponder;
  const filas = [
    { clave: 'cumple', texto: 'Cumple', valor: c.cumple },
    { clave: 'parcial', texto: 'Parcial', valor: c.parcial },
    { clave: 'nocumple', texto: 'No cumple', valor: c.noCumple },
    { clave: 'pendiente', texto: 'Sin responder', valor: c.sinResponder },
  ];
  return filas.map((f) => ({ ...f, pct: total ? (f.valor / total) * 100 : 0 }));
});

/* ---------- Cumplimiento por requisito ---------- */
const porNorma = computed(() =>
  (stats.value.porNorma || []).map((n) => ({
    ...n,
    clase: n.cumplimiento >= 85 ? 'cumple' : n.cumplimiento >= 60 ? 'parcial' : 'nocumple',
  }))
);

/* ---------- Asignaciones ---------- */
const asignacionesFiltradas = computed(() => {
  const cli = clientes.value.find((c) => String(c.id) === String(clienteId.value))?.nombre;
  const nor = normas.value.find((n) => String(n.id) === String(normaId.value))?.titulo;
  return asignaciones.value.filter((a) => (!cli || a.cliente === cli) && (!nor || a.norma === nor));
});

const conteoEstados = computed(() => {
  const r = { 'Sin iniciar': 0, 'En proceso': 0, Terminado: 0 };
  for (const a of asignacionesFiltradas.value) r[a.estado] = (r[a.estado] || 0) + 1;
  return r;
});

const recientes = computed(() =>
  [...asignacionesFiltradas.value]
    .sort((a, b) => {
      // Primero lo que está en curso, luego lo más nuevo.
      const pa = a.estado === 'En proceso' ? 0 : a.estado === 'Sin iniciar' ? 1 : 2;
      const pb = b.estado === 'En proceso' ? 0 : b.estado === 'Sin iniciar' ? 1 : 2;
      return pa - pb || new Date(b.fecha) - new Date(a.fecha);
    })
    .slice(0, 6)
);

const claseEstado = (e) => (e === 'Terminado' ? 'cumple' : e === 'En proceso' ? 'proceso' : 'pendiente');
const fechaCorta = (f) =>
  f ? new Date(f).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

function abrirAsignacion(id) {
  router.push(`/lex/evaluacion/${id}`);
}
</script>

<template>
  <section class="panel">
    <!-- Encabezado -->
    <header class="cabecera">
      <div>
        <h2>{{ textoSaludo }}<span v-if="nombre">, {{ nombre }}</span></h2>
        <p>Así va el cumplimiento normativo de tus clientes.</p>
      </div>

      <div class="filtros" role="group" aria-label="Filtros">
        <label class="filtro">
          <font-awesome-icon :icon="['fas', 'building']" class="filtro-icono" />
          <select v-model="clienteId" aria-label="Cliente">
            <option value="">Todos los clientes</option>
            <option v-for="c in clientes" :key="c.id" :value="c.id">{{ c.nombre }}</option>
          </select>
          <font-awesome-icon :icon="['fas', 'chevron-down']" class="filtro-flecha" />
        </label>
        <label class="filtro" :class="{ apagado: !clienteId }" :title="!clienteId ? 'Elige primero un cliente' : ''">
          <font-awesome-icon :icon="['fas', 'gavel']" class="filtro-icono" />
          <select v-model="normaId" :disabled="!clienteId" aria-label="Requisito">
            <option value="">Todos los requisitos</option>
            <option v-for="n in normas" :key="n.id" :value="n.id">{{ n.titulo }}</option>
          </select>
          <font-awesome-icon :icon="['fas', 'chevron-down']" class="filtro-flecha" />
        </label>
        <label class="filtro" :class="{ apagado: !normaId }" :title="!normaId ? 'Elige primero un requisito' : ''">
          <font-awesome-icon :icon="['fas', 'user']" class="filtro-icono" />
          <select v-model="evaluadorId" :disabled="!normaId" aria-label="Evaluador">
            <option value="">Todos los evaluadores</option>
            <option v-for="e in evaluadores" :key="e.id" :value="e.id">{{ e.nombre }}</option>
          </select>
          <font-awesome-icon :icon="['fas', 'chevron-down']" class="filtro-flecha" />
        </label>
        <button v-if="hayFiltros" class="a-btn a-btn-fantasma limpiar" @click="limpiarFiltros">
          <font-awesome-icon :icon="['fas', 'rotate-left']" /> Limpiar
        </button>
      </div>
    </header>

    <p v-if="error" class="aviso-error" role="alert">
      <font-awesome-icon :icon="['fas', 'triangle-exclamation']" /> {{ error }}
    </p>

    <!-- Fila principal -->
    <div class="fila-hero" :class="{ actualizando: cargando && !primeraCarga }">
      <!-- Cumplimiento global -->
      <article class="a-tarjeta hero">
        <div class="hero-medidor">
          <div v-if="primeraCarga" class="a-esqueleto medidor-esqueleto"></div>
          <svg v-else viewBox="0 0 180 180" class="medidor" role="img"
               :aria-label="`Cumplimiento global ${fmt1(stats.kpis.cumplimientoGlobal)} por ciento`">
            <defs>
              <linearGradient id="dash-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" :style="{ stopColor: `var(--${nivelCumplimiento.clase})`, stopOpacity: 0.7 }" />
                <stop offset="1" :style="{ stopColor: `var(--${nivelCumplimiento.clase})` }" />
              </linearGradient>
            </defs>
            <circle cx="90" cy="90" :r="R" class="medidor-fondo" />
            <circle cx="90" cy="90" :r="R" class="medidor-valor" stroke="url(#dash-grad)"
                    :stroke-dasharray="CIRC" :stroke-dashoffset="offsetMedidor" />
          </svg>
          <div class="medidor-centro" v-if="!primeraCarga">
            <strong>{{ fmt1(vista.cumplimiento) }}<small>%</small></strong>
            <span :class="`a-chip a-chip-${nivelCumplimiento.clase}`">{{ nivelCumplimiento.texto }}</span>
          </div>
        </div>

        <div class="hero-detalle">
          <p class="etiqueta">Cumplimiento global</p>
          <p class="hero-explica">
            <template v-if="stats.conteos.evaluados">
              <b>{{ fmt0(stats.conteos.cumple) }}</b> de <b>{{ fmt0(stats.conteos.evaluados) }}</b> criterios evaluados cumplen.
            </template>
            <template v-else>Aún no hay criterios evaluados con estos filtros.</template>
          </p>

          <div class="distribucion" v-if="stats.conteos.totalRequisitos">
            <div class="barra-apilada" role="img" aria-label="Distribución de criterios por estado">
              <div v-for="s in segmentos" :key="s.clave" v-show="s.valor > 0"
                   class="segmento" :class="s.clave" :style="{ flexGrow: s.valor }" tabindex="0">
                <span class="globo">{{ s.texto }} · {{ fmt0(s.valor) }} ({{ fmt1(s.pct) }}%)</span>
              </div>
            </div>
            <ul class="leyenda">
              <li v-for="s in segmentos" :key="s.clave">
                <i :class="s.clave"></i>
                <span>{{ s.texto }}</span>
                <b>{{ fmt0(s.valor) }}</b>
              </li>
            </ul>
            <p class="nota" v-if="stats.conteos.noAplica">
              {{ fmt0(stats.conteos.noAplica) }} criterios marcados como «No aplica» no se cuentan.
            </p>
          </div>
        </div>
      </article>

      <!-- Indicadores -->
      <div class="kpis">
        <article class="a-tarjeta kpi">
          <div class="kpi-cabeza">
            <span class="kpi-icono azul"><font-awesome-icon :icon="['fas', 'clipboard-check']" /></span>
            <p class="etiqueta">Cobertura de evaluación</p>
          </div>
          <strong class="kpi-valor">{{ fmt1(vista.cobertura) }}<small>%</small></strong>
          <div class="progreso"><span :style="{ width: Math.min(100, vista.cobertura) + '%' }"></span></div>
          <p class="kpi-nota">{{ fmt0(stats.conteos.sinResponder) }} criterios sin responder</p>
        </article>

        <article class="a-tarjeta kpi">
          <div class="kpi-cabeza">
            <span class="kpi-icono" :class="nivelRiesgo.clase"><font-awesome-icon :icon="['fas', 'gauge-high']" /></span>
            <p class="etiqueta">Riesgo normativo</p>
          </div>
          <strong class="kpi-valor">{{ fmt1(vista.riesgo) }}<small>%</small></strong>
          <span :class="`a-chip a-chip-${nivelRiesgo.clase}`">Riesgo {{ nivelRiesgo.texto.toLowerCase() }}</span>
          <p class="kpi-nota">No cumple + la mitad de los parciales</p>
        </article>

        <article class="a-tarjeta kpi">
          <div class="kpi-cabeza">
            <span class="kpi-icono nocumple"><font-awesome-icon :icon="['fas', 'triangle-exclamation']" /></span>
            <p class="etiqueta">Hallazgos críticos</p>
          </div>
          <strong class="kpi-valor">{{ fmt0(vista.criticos) }}</strong>
          <p class="kpi-nota">Criterios marcados como «No cumple» que requieren acción</p>
        </article>
      </div>
    </div>

    <!-- Segunda fila -->
    <div class="fila-dos" :class="{ actualizando: cargando && !primeraCarga }">
      <article class="a-tarjeta bloque">
        <header class="bloque-cabeza">
          <h3 class="a-titulo-seccion">Cumplimiento por requisito</h3>
          <span class="bloque-ayuda">Del más bajo al más alto</span>
        </header>

        <div v-if="primeraCarga" class="lista-esqueleto">
          <div v-for="i in 5" :key="i" class="a-esqueleto" style="height: 34px"></div>
        </div>
        <p v-else-if="!porNorma.length" class="vacio">No hay requisitos evaluados con estos filtros.</p>
        <ul v-else class="barras">
          <li v-for="n in porNorma" :key="n.nombre" class="barra-fila" tabindex="0">
            <span class="barra-nombre" :title="n.nombre">{{ n.nombre }}</span>
            <div class="barra-pista">
              <span class="barra-relleno" :class="n.clase" :style="{ width: Math.max(n.cumplimiento, 1.5) + '%' }"></span>
            </div>
            <span class="barra-valor">{{ fmt1(n.cumplimiento) }}%</span>
          </li>
        </ul>
        <p class="umbrales" v-if="porNorma.length">
          <span><i class="cumple"></i>85% o más</span>
          <span><i class="parcial"></i>60 a 84%</span>
          <span><i class="nocumple"></i>menos de 60%</span>
        </p>
      </article>

      <article class="a-tarjeta bloque">
        <header class="bloque-cabeza">
          <h3 class="a-titulo-seccion">Asignaciones</h3>
          <router-link to="/lex/asignaciones" class="ver-todo">
            Ver todas <font-awesome-icon :icon="['fas', 'arrow-right']" />
          </router-link>
        </header>

        <div class="estados">
          <div class="estado">
            <strong>{{ conteoEstados['Sin iniciar'] }}</strong>
            <span class="a-chip a-chip-pendiente">Sin iniciar</span>
          </div>
          <div class="estado">
            <strong>{{ conteoEstados['En proceso'] }}</strong>
            <span class="a-chip a-chip-proceso">En proceso</span>
          </div>
          <div class="estado">
            <strong>{{ conteoEstados['Terminado'] }}</strong>
            <span class="a-chip a-chip-cumple">Terminado</span>
          </div>
        </div>

        <p v-if="!recientes.length" class="vacio">No hay asignaciones con estos filtros.</p>
        <ul v-else class="recientes">
          <li v-for="a in recientes" :key="a.id">
            <button class="reciente" @click="abrirAsignacion(a.id)">
              <span class="reciente-inicial">{{ (a.cliente || '?').charAt(0) }}</span>
              <span class="reciente-texto">
                <strong>{{ a.cliente }}</strong>
                <small :title="a.norma">{{ a.norma }}</small>
              </span>
              <span class="reciente-lado">
                <span :class="`a-chip a-chip-${claseEstado(a.estado)}`">{{ a.estado }}</span>
                <small>{{ fechaCorta(a.fecha) }}</small>
              </span>
              <font-awesome-icon :icon="['fas', 'chevron-right']" class="reciente-flecha" />
            </button>
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>

<style scoped>
.panel {
  padding: 1.75rem 2rem 2.5rem;
  max-width: 1480px;
  margin: 0 auto;
}

/* ---------- Encabezado y filtros ---------- */
.cabecera {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-bottom: 1.4rem;
}
.cabecera h2 {
  margin: 0;
  font-family: var(--fuente-titulos);
  font-size: 1.65rem;
  font-weight: 600;
  color: var(--texto);
}
.cabecera p {
  margin: 0.25rem 0 0;
  color: var(--texto-3);
}
.filtros {
  display: flex;
  gap: 0.55rem;
  flex-wrap: wrap;
  align-items: center;
}
.filtro {
  position: relative;
  display: flex;
  align-items: center;
}
.filtro select {
  appearance: none;
  -webkit-appearance: none;
  width: 210px;
  padding: 0.6rem 2.1rem 0.6rem 2.25rem;
  border: 1px solid var(--borde);
  border-radius: 999px;
  background: var(--superficie);
  color: var(--texto);
  font-size: 0.86rem;
  font-weight: 500;
  cursor: pointer;
  box-shadow: var(--sombra);
  text-overflow: ellipsis;
  transition: border-color 0.15s ease;
}
.filtro select:hover:not(:disabled) { border-color: var(--azul-500); }
.filtro-icono,
.filtro-flecha {
  position: absolute;
  pointer-events: none;
  color: var(--texto-3);
  font-size: 0.8rem;
}
.filtro-icono { left: 0.9rem; }
.filtro-flecha { right: 0.85rem; font-size: 0.7rem; }
.filtro.apagado select { cursor: not-allowed; background: #f8f9fc; color: var(--texto-3); box-shadow: none; }
.limpiar { padding: 0.5rem 0.8rem; }

.aviso-error {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  padding: 0.8rem 1rem;
  margin: 0 0 1rem;
  border-radius: var(--radio-sm);
  background: var(--nocumple-suave);
  color: #a51d1d;
  font-weight: 500;
}

.actualizando { opacity: 0.55; transition: opacity 0.2s ease; }

.etiqueta {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--texto-3);
}

/* ---------- Fila principal ---------- */
.fila-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  gap: 1.1rem;
  transition: opacity 0.2s ease;
}

.hero {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 1.8rem 2rem;
}
.hero::after {
  content: '';
  position: absolute;
  right: -80px;
  top: -80px;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(141, 198, 63, 0.12), transparent 70%);
  pointer-events: none;
}

.hero-medidor {
  position: relative;
  flex: none;
  width: 190px;
  height: 190px;
}
.medidor-esqueleto { width: 100%; height: 100%; border-radius: 50%; }
.medidor { width: 100%; height: 100%; transform: rotate(-90deg); }
.medidor-fondo { fill: none; stroke: #edf0f6; stroke-width: 15; }
.medidor-valor {
  fill: none;
  stroke-width: 15;
  stroke-linecap: round;
  filter: drop-shadow(0 4px 8px rgba(22, 163, 74, 0.18));
}
.medidor-centro {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
}
.medidor-centro strong {
  font-family: var(--fuente-titulos);
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1;
  color: var(--texto);
  font-variant-numeric: tabular-nums;
}
.medidor-centro small { font-size: 1.2rem; margin-left: 2px; color: var(--texto-2); }

.hero-detalle { flex: 1; min-width: 0; position: relative; z-index: 1; }
.hero-explica { margin: 0.45rem 0 1.2rem; font-size: 1.02rem; color: var(--texto-2); }
.hero-explica b { color: var(--texto); }

.barra-apilada {
  display: flex;
  gap: 3px;
  height: 14px;
  border-radius: 999px;
}
.segmento {
  position: relative;
  min-width: 6px;
  border-radius: 999px;
  cursor: default;
  outline: none;
  transition: transform 0.15s ease, filter 0.15s ease;
}
.segmento:hover,
.segmento:focus-visible { transform: scaleY(1.35); filter: brightness(1.05); }
.cumple { background: var(--cumple); }
.parcial { background: var(--parcial); }
.nocumple { background: var(--nocumple); }
.pendiente { background: var(--pendiente); }

.globo {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%) scaleY(0.74);
  padding: 0.35rem 0.6rem;
  border-radius: 8px;
  background: var(--azul-900);
  color: #fff;
  font-size: 0.78rem;
  font-weight: 500;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.12s ease;
  z-index: 5;
}
.segmento:hover .globo,
.segmento:focus-visible .globo { opacity: 1; }

.leyenda {
  list-style: none;
  padding: 0;
  margin: 0.9rem 0 0;
  display: grid;
  grid-template-columns: repeat(4, auto);
  justify-content: space-between;
  gap: 0.5rem 1rem;
}
.leyenda li {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 0.95rem;
  position: relative;
  font-size: 0.8rem;
  color: var(--texto-3);
  white-space: nowrap;
}
.leyenda i {
  position: absolute;
  left: 0;
  top: 0.3rem;
  width: 9px;
  height: 9px;
  border-radius: 3px;
}
.leyenda b {
  font-size: 1.15rem;
  color: var(--texto);
  font-variant-numeric: tabular-nums;
}
.nota { margin: 0.8rem 0 0; font-size: 0.78rem; color: var(--texto-3); }

/* KPIs */
.kpis {
  display: grid;
  grid-template-rows: repeat(3, 1fr);
  gap: 1.1rem;
}
.kpi {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas:
    'cabeza valor'
    'extra  extra'
    'nota   nota';
  align-items: center;
  gap: 0.35rem 1rem;
  padding: 1rem 1.25rem;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.kpi:hover { transform: translateY(-2px); box-shadow: var(--sombra-alta); }
.kpi-cabeza { grid-area: cabeza; display: flex; align-items: center; gap: 0.7rem; }
.kpi-icono {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  font-size: 0.9rem;
  color: #fff;
}
.kpi-icono.azul { background: var(--azul-500); }
.kpi-valor {
  grid-area: valor;
  font-family: var(--fuente-titulos);
  font-size: 1.8rem;
  font-weight: 700;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.kpi-valor small { font-size: 1rem; color: var(--texto-2); margin-left: 1px; }
.kpi .a-chip,
.progreso { grid-area: extra; justify-self: start; }
.progreso {
  justify-self: stretch;
  height: 7px;
  border-radius: 999px;
  background: #edf0f6;
  overflow: hidden;
}
.progreso span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--azul-500), #5b8def);
}
.kpi-nota { grid-area: nota; margin: 0; font-size: 0.8rem; color: var(--texto-3); }

/* ---------- Segunda fila ---------- */
.fila-dos {
  margin-top: 1.1rem;
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  gap: 1.1rem;
  transition: opacity 0.2s ease;
}
.bloque { padding: 1.3rem 1.4rem; }
.bloque-cabeza {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.1rem;
}
.bloque-ayuda { font-size: 0.8rem; color: var(--texto-3); }
.vacio { margin: 1.5rem 0; text-align: center; color: var(--texto-3); }
.lista-esqueleto { display: grid; gap: 0.7rem; }

.barras { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.35rem; }
.barra-fila {
  display: grid;
  grid-template-columns: minmax(0, 15rem) minmax(0, 1fr) 3.6rem;
  align-items: center;
  gap: 0.9rem;
  padding: 0.45rem 0.5rem;
  border-radius: 8px;
  outline: none;
  transition: background-color 0.12s ease;
}
.barra-fila:hover,
.barra-fila:focus-visible { background: #f5f7fb; }
.barra-nombre {
  font-size: 0.86rem;
  color: var(--texto);
  font-weight: 500;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.3;
}
.barra-pista {
  height: 12px;
  border-radius: 999px;
  background: #edf0f6;
  overflow: hidden;
}
.barra-relleno {
  display: block;
  height: 100%;
  border-radius: 999px;
  transform-origin: left;
  animation: crecer 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes crecer { from { transform: scaleX(0); } }
.barra-valor {
  text-align: right;
  font-weight: 700;
  font-size: 0.9rem;
  font-variant-numeric: tabular-nums;
}
.umbrales {
  display: flex;
  gap: 1.1rem;
  flex-wrap: wrap;
  margin: 1rem 0 0;
  padding-top: 0.8rem;
  border-top: 1px dashed var(--borde);
  font-size: 0.76rem;
  color: var(--texto-3);
}
.umbrales span { display: inline-flex; align-items: center; gap: 0.4rem; }
.umbrales i { width: 9px; height: 9px; border-radius: 3px; }

.ver-todo {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--azul-500);
  text-decoration: none;
}
.ver-todo:hover { text-decoration: underline; }
@media (pointer: coarse) {
  .ver-todo { padding: 0.65rem 0 0.65rem 0.6rem; margin: -0.65rem 0; }
}

.estados {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.6rem;
  margin-bottom: 1rem;
}
.estado {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.35rem;
  padding: 0.75rem 0.85rem;
  border-radius: 12px;
  background: #f7f9fc;
  border: 1px solid var(--borde);
}
.estado strong {
  font-family: var(--fuente-titulos);
  font-size: 1.5rem;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.recientes { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.25rem; }
.reciente {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.6rem 0.55rem;
  border: none;
  border-radius: 10px;
  background: transparent;
  text-align: left;
  cursor: pointer;
  color: inherit;
  transition: background-color 0.12s ease;
}
.reciente:hover { background: #f5f7fb; }
.reciente:hover .reciente-flecha { transform: translateX(3px); color: var(--azul-500); }
.reciente-inicial {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  font-weight: 700;
  color: var(--azul-600);
  background: var(--azul-100);
}
.reciente-texto { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.reciente-texto strong { font-size: 0.9rem; font-weight: 600; }
.reciente-texto small,
.reciente-lado small {
  font-size: 0.78rem;
  color: var(--texto-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.reciente-lado { flex: none; display: flex; flex-direction: column; align-items: flex-end; gap: 0.25rem; }
.reciente-flecha { color: var(--texto-3); font-size: 0.75rem; transition: transform 0.15s ease, color 0.15s ease; }

/* ---------- Adaptación a pantallas menores ---------- */
@media (max-width: 1200px) {
  .fila-hero,
  .fila-dos { grid-template-columns: minmax(0, 1fr); }
  .kpis { grid-template-rows: none; grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .kpi { grid-template-columns: 1fr; grid-template-areas: 'cabeza' 'valor' 'extra' 'nota'; }
}
@media (max-width: 760px) {
  .panel { padding: 1.2rem 1rem 2rem; }
  .cabecera h2 { font-size: 1.35rem; }
  .filtros, .filtro, .filtro select { width: 100%; }
  .hero { flex-direction: column; align-items: stretch; padding: 1.4rem; gap: 1.2rem; }
  .hero-medidor { align-self: center; width: 170px; height: 170px; }
  .leyenda { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .kpis { grid-template-columns: minmax(0, 1fr); }
  .bloque-cabeza { flex-wrap: wrap; }
  .estado { padding: 0.65rem 0.6rem; }
  .estado .a-chip { font-size: 0.7rem; padding: 0.2rem 0.45rem; }
  .estado .a-chip::before { display: none; }
  .bloque { padding: 1.1rem 1rem; }
  .barra-fila { grid-template-columns: minmax(0, 1fr) 3.4rem; }
  .barra-nombre { grid-column: 1 / -1; }
  .reciente-lado small { display: none; }
}
</style>
