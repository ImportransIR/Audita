<script setup>
import { ref, onMounted, watch, nextTick } from 'vue';
import {
  obtenerClientes,
  obtenerNormas,
  obtenerEvaluadores,
  obtenerEstadisticasDashboard,
} from '@/api';
import {
  Chart,
  DoughnutController,
  BarController,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';

Chart.register(
  DoughnutController,
  BarController,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

const cargando = ref(false);
const error = ref('');

const clientes = ref([]);
const normas = ref([]);
const evaluadores = ref([]);

const clienteId = ref('');
const normaId = ref('');
const evaluadorId = ref('');

const stats = ref({
  kpis: {
    cumplimientoGlobal: 0,
    cobertura: 0,
    riesgoNormativo: 0,
    backlogCritico: 0,
  },
  conteos: {
    totalRequisitos: 0,
    evaluados: 0,
    cumple: 0,
    parcial: 0,
    noCumple: 0,
    sinResponder: 0,
  },
  porNorma: [],
});

const donutRef = ref(null);
const barsRef = ref(null);
let donutChart = null;
let barsChart = null;

onMounted(async () => {
  try {
    clientes.value = await obtenerClientes();
    await cargarDashboard();
  } catch (e) {
    error.value = 'No se pudieron cargar filtros iniciales';
    console.error(e);
  }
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
    clienteId.value && normaId.value
      ? await obtenerEvaluadores(clienteId.value, normaId.value)
      : [];
  await cargarDashboard();
});

watch(evaluadorId, async () => {
  await cargarDashboard();
});

async function cargarDashboard() {
  cargando.value = true;
  error.value = '';

  try {
    stats.value = await obtenerEstadisticasDashboard(
      clienteId.value,
      normaId.value,
      evaluadorId.value
    );

    // El canvas debe estar montado antes de dibujar las gráficas.
    cargando.value = false;
    await nextTick();
    renderCharts();
  } catch (e) {
    error.value = 'No se pudieron cargar indicadores';
    console.error(e);
    cargando.value = false;
  } finally {
    // noop: manejado dentro de try/catch para controlar el momento de pintado.
  }
}

function renderCharts() {
  const c = stats.value.conteos;

  if (donutRef.value) {
    if (donutChart) donutChart.destroy();

    donutChart = new Chart(donutRef.value.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: ['Cumple', 'Parcial', 'No cumple', 'Sin responder'],
        datasets: [
          {
            data: [c.cumple, c.parcial, c.noCumple, c.sinResponder],
            backgroundColor: ['#1f9d55', '#f4b740', '#d64545', '#98a2b3'],
            borderWidth: 0,
          },
        ],
      },
      options: {
        cutout: '70%',
        plugins: {
          legend: { position: 'bottom' },
        },
        maintainAspectRatio: false,
      },
    });
  }

  if (barsRef.value) {
    if (barsChart) barsChart.destroy();

    barsChart = new Chart(barsRef.value.getContext('2d'), {
      type: 'bar',
      data: {
        labels: stats.value.porNorma.map((n) => n.nombre),
        datasets: [
          {
            label: '% Cumplimiento',
            data: stats.value.porNorma.map((n) => n.cumplimiento),
            backgroundColor: '#1f4d8f',
            borderRadius: 8,
          },
        ],
      },
      options: {
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            ticks: { callback: (v) => `${v}%` },
          },
        },
        maintainAspectRatio: false,
      },
    });
  }
}
</script>

<template>
  <section class="contenedor">
    <div class="encabezado">
      <div class="encabezado-izq">
        <h2>Dashboard</h2>
        <p class="subtitulo">Panel de riesgo normativo y seguimiento operativo.</p>
      </div>
    </div>

    <div class="filters-card">
      <select v-model="clienteId">
        <option value="">Todos los clientes</option>
        <option v-for="c in clientes" :key="c.id" :value="c.id">{{ c.nombre }}</option>
      </select>

      <select v-model="normaId">
        <option value="">Todas las normas</option>
        <option v-for="n in normas" :key="n.id" :value="n.id">{{ n.titulo }}</option>
      </select>

      <select v-model="evaluadorId">
        <option value="">Todos los evaluadores</option>
        <option v-for="e in evaluadores" :key="e.id" :value="e.id">{{ e.nombre }}</option>
      </select>
    </div>

    <p v-if="error" class="error">{{ error }}</p>

    <div class="kpi-grid">
      <article class="kpi-card good">
        <p>Cumplimiento global</p>
        <strong>{{ stats.kpis.cumplimientoGlobal }}%</strong>
      </article>

      <article class="kpi-card info">
        <p>Cobertura de evaluación</p>
        <strong>{{ stats.kpis.cobertura }}%</strong>
      </article>

      <article class="kpi-card warn">
        <p>Riesgo normativo</p>
        <strong>{{ stats.kpis.riesgoNormativo }}%</strong>
      </article>

      <article class="kpi-card bad">
        <p>Backlog crítico</p>
        <strong>{{ stats.kpis.backlogCritico }}</strong>
      </article>
    </div>

    <div class="charts-grid" :class="{ 'is-loading': cargando }">
      <div class="chart-card">
        <h3>Distribución de estado</h3>
        <div class="chart-wrap">
          <canvas ref="donutRef"></canvas>
        </div>
      </div>

      <div class="chart-card">
        <h3>Normas con menor cumplimiento</h3>
        <div class="chart-wrap bars">
          <canvas ref="barsRef"></canvas>
        </div>
      </div>
    </div>

    <div class="summary-card" :class="{ 'is-loading': cargando }">
      <h3>Resumen operativo</h3>
      <div class="summary-grid">
        <div>
          <span>Total requisitos</span>
          <strong>{{ stats.conteos.totalRequisitos }}</strong>
        </div>
        <div>
          <span>Evaluados</span>
          <strong>{{ stats.conteos.evaluados }}</strong>
        </div>
        <div>
          <span>Cumple</span>
          <strong>{{ stats.conteos.cumple }}</strong>
        </div>
        <div>
          <span>Parcial</span>
          <strong>{{ stats.conteos.parcial }}</strong>
        </div>
        <div>
          <span>No cumple</span>
          <strong>{{ stats.conteos.noCumple }}</strong>
        </div>
        <div>
          <span>Sin responder</span>
          <strong>{{ stats.conteos.sinResponder }}</strong>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contenedor {
  min-height: 100vh;
  background-color: #fdfdfd;
  padding: 2rem;
  color: #2c3e50;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.encabezado {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 2rem;
  margin-bottom: 1.3rem;
}

.encabezado-izq {
  flex: 1;
  display: flex;
  flex-direction: column;
}

h2 {
  font-size: 26px;
  margin: 0;
  color: #2c3e50;
}

.subtitulo {
  margin-top: 0.3rem;
  color: #6b7280;
}

.filters-card {
  margin-top: 0.8rem;
  display: grid;
  grid-template-columns: repeat(3, minmax(180px, 1fr));
  gap: 0.7rem;
}

.filters-card select {
  padding: 0.65rem 0.75rem;
  border: 1px solid #d0d5dd;
  border-radius: 10px;
  background: #fff;
}

.kpi-grid {
  margin-top: 1rem;
  display: grid;
  grid-template-columns: repeat(4, minmax(160px, 1fr));
  gap: 0.8rem;
}

.kpi-card {
  border-radius: 14px;
  padding: 0.95rem 1.1rem;
  background: #fff;
  border: 1px solid #e6ebf2;
  box-shadow: 0 4px 10px rgba(15, 23, 42, 0.08);
  min-height: 96px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.kpi-card p {
  margin: 0;
  font-size: 0.9rem;
  color: #5a6472;
  letter-spacing: 0.02em;
}

.kpi-card strong {
  display: block;
  margin-top: 0.3rem;
  font-size: 1.7rem;
  font-weight: 700;
  color: #1f2937;
}

.kpi-card.good { border-left: 6px solid #1f9d55; }
.kpi-card.info { border-left: 6px solid #1f4d8f; }
.kpi-card.warn { border-left: 6px solid #d38a10; }
.kpi-card.bad { border-left: 6px solid #c03737; }

.charts-grid {
  margin-top: 1rem;
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 0.9rem;
}

.chart-card {
  background: #fff;
  border-radius: 12px;
  padding: 0.9rem;
  box-shadow: 0 2px 7px rgba(0, 0, 0, 0.09);
}

.chart-card h3 {
  margin: 0 0 0.6rem;
  font-size: 1rem;
}

.chart-wrap {
  height: 270px;
}

.chart-wrap.bars {
  height: 300px;
}

.summary-card {
  margin-top: 1rem;
  background: #fff;
  border-radius: 12px;
  padding: 0.9rem;
  box-shadow: 0 2px 7px rgba(0, 0, 0, 0.09);
}

.summary-card h3 {
  margin: 0 0 0.6rem;
  font-size: 1rem;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(100px, 1fr));
  gap: 0.8rem;
}

.summary-grid span {
  display: block;
  color: #667085;
  font-size: 0.84rem;
}

.summary-grid strong {
  font-size: 1.2rem;
}

.error {
  margin-top: 0.8rem;
  color: #b42318;
}

.is-loading {
  opacity: 0.62;
  transition: opacity 0.2s ease;
}

@media (max-width: 1100px) {
  .kpi-grid { grid-template-columns: repeat(2, minmax(160px, 1fr)); }
  .charts-grid { grid-template-columns: 1fr; }
  .summary-grid { grid-template-columns: repeat(3, minmax(100px, 1fr)); }
}

@media (max-width: 700px) {
  .filters-card { grid-template-columns: 1fr; }
  .summary-grid { grid-template-columns: repeat(2, minmax(100px, 1fr)); }
}
</style>
