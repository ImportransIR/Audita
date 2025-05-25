<script setup>
import { ref, onMounted, watch } from "vue";
import { obtenerFiltros, obtenerEstadisticasDashboard } from "@/api";
import { Chart, DoughnutController, ArcElement, Tooltip, Legend } from "chart.js";

Chart.register(DoughnutController, ArcElement, Tooltip, Legend);

const clientes = ref([]);
const normas = ref([]);
const evaluadores = ref([]);
const lugares = ref([]);

const clienteId = ref("");
const normaId = ref("");
const evaluadorId = ref("");
const lugar = ref("");

const kpi = ref({
  totalArticulos: 0,
  sinIniciar: 0,
  enProceso: 0,
  cumplido: 0,
  revisados: 0,
  cumplidos: 0,
});

let donutChart = null;

onMounted(async () => {
  await cargarFiltros();
});

watch([clienteId, normaId, evaluadorId, lugar], cargarDatos);

async function cargarFiltros() {
  const filtros = await obtenerFiltros();
  clientes.value = filtros.clientes;
  normas.value = filtros.normas;
  evaluadores.value = filtros.evaluadores;
  lugares.value = filtros.lugares;
}

async function cargarDatos() {
  if (clienteId.value && normaId.value && evaluadorId.value && lugar.value) {
    const data = await obtenerEstadisticasDashboard(
      clienteId.value,
      normaId.value,
      evaluadorId.value,
      lugar.value
    );
    kpi.value = data;
    actualizarDonut();
  } else {
    kpi.value = {
      totalArticulos: 0,
      sinIniciar: 0,
      enProceso: 0,
      cumplido: 0,
      revisados: 0,
      cumplidos: 0,
    };
    if (donutChart) donutChart.destroy();
  }
}

function actualizarDonut() {
  if (donutChart) donutChart.destroy();
  const ctx = document.getElementById("donutChart").getContext("2d");
  donutChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Revisados", "Cumplidos"],
      datasets: [
        {
          data: [kpi.value.revisados, kpi.value.cumplidos],
          backgroundColor: ["#FFD966", "#7DD87D"],
        },
      ],
    },
    options: {
      cutout: "70%",
      plugins: {
        legend: { display: false },
      },
    },
  });
}
</script>

<template>
  <div class="dashboard-bg">
    <!-- Barra de Info -->
    <div class="barra-info">
      <div>
        Cliente: <strong>{{ clientes.find(c => c.id == clienteId)?.nombre || "-----" }}</strong>
      </div>
      <div>
        Requisito: <strong>{{ normas.find(n => n.id == normaId)?.titulo || "-----" }}</strong>
      </div>
      <div>
        Evaluador: <strong>{{ evaluadores.find(e => e.id == evaluadorId)?.nombre || "-----" }}</strong>
      </div>
      <div>
        Lugar: <strong>{{ lugar || "-----" }}</strong>
      </div>
    </div>
    <!-- Panel principal -->
    <div class="dashboard-main">
      <!-- Filtros -->
      <div class="filtros-card">
        <div class="filtros-titulo">Filtros</div>
        <div class="filtro-item">
          <select v-model="clienteId">
            <option value="">Seleccione Cliente</option>
            <option v-for="c in clientes" :value="c.id">{{ c.nombre }}</option>
          </select>
        </div>
        <div class="filtro-item">
          <select v-model="normaId">
            <option value="">Seleccione Norma</option>
            <option v-for="n in normas" :value="n.id">{{ n.titulo }}</option>
          </select>
        </div>
        <div class="filtro-item">
          <select v-model="evaluadorId">
            <option value="">Seleccione Evaluador</option>
            <option v-for="e in evaluadores" :value="e.id">{{ e.nombre }}</option>
          </select>
        </div>
        <div class="filtro-item">
          <select v-model="lugar">
            <option value="">Seleccione Lugar</option>
            <option v-for="l in lugares" :key="l" :value="l">{{ l }}</option>
          </select>
        </div>
      </div>
      <!-- KPIs y gráficos -->
      <div class="panel-central">
        <!-- KPIs -->
        <div class="kpi-panel">
          <div class="kpi-title-main">KPIs</div>
          <div class="kpis-row">
            <div class="kpi-box gris">
              <div class="kpi-title">N° Artículos</div>
              <div class="kpi-value">{{ kpi.totalArticulos }}</div>
            </div>
            <div class="kpi-box amarillo">
              <div class="kpi-title">% Revisión</div>
              <div class="kpi-value">
                {{
                  Math.round(
                    kpi.totalArticulos
                      ? (kpi.enProceso / kpi.totalArticulos) * 100
                      : 0
                  )
                }}%
              </div>
            </div>
            <div class="kpi-box verde">
              <div class="kpi-title">% Cumplido</div>
              <div class="kpi-value">
                {{
                  Math.round(
                    kpi.totalArticulos
                      ? (kpi.cumplido / kpi.totalArticulos) * 100
                      : 0
                  )
                }}%
              </div>
            </div>
          </div>
        </div>
        <!-- Graficas abajo, alineadas a KPIs -->
        <div class="graficas-row">
          <div class="kpi-semaforo">
            <div class="semaforo-rect">
              <div class="semaforo-light rojo"></div>
              <div class="semaforo-light amarillo"></div>
              <div class="semaforo-light verde"></div>
            </div>
            <div class="semaforo-labels">
              <span class="dot rojo"></span>Sin Iniciar<br>
              <span class="dot amarillo"></span>En Proceso<br>
              <span class="dot verde"></span>Cumplido
            </div>
          </div>
          <div class="grafico-donut">
            <canvas id="donutChart" width="160" height="160"></canvas>
            <div class="grafico-label">
              <div>
                <b>{{ kpi.revisados }}</b> Revisados
              </div>
              <div>
                <b>{{ kpi.cumplidos }}</b> Cumplidos
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard-bg {
  background: #f3f5f7;
  min-height: 100vh;
  padding: 2rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* Barra superior de info seleccionada */
.barra-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #c9dbc7;
  padding: 1rem 2rem;
  margin-bottom: 2rem;
  border-radius: 15px;
  font-size: 1.13rem;
  box-shadow: 0 1px 6px #0002;
}
.barra-info > div {
  min-width: 170px;
  text-align: center;
}

.dashboard-main {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
  background: #dadada;
  padding: 2rem 2.5rem 2.5rem 2.5rem;
  border-radius: 18px;
  box-shadow: 0 1px 10px #0002;
}

/* Filtros */
.filtros-card {
  background: #fff;
  border-radius: 15px;
  box-shadow: 0 1px 12px #0001;
  padding: 2rem 2.3rem 2rem 2.3rem;
  min-width: 280px;
  display: flex;
  flex-direction: column;
  gap: 1.3rem;
  align-items: center;
  justify-content: flex-start;
  margin-top: 0;
}
.filtros-titulo {
  font-size: 1.5rem;
  font-weight: bold;
  color: #456253;
  margin-bottom: 12px;
  align-self: center;
}
.filtro-item {
  width: 100%;
}
.filtro-item label {
  font-size: 1rem;
  font-weight: bold;
  margin-bottom: 4px;
}
.filtro-item select {
  width: 100%;
  border: 1px solid #ccc;
  border-radius: 6px;
  padding: 8px 12px;
  background: #fff;
}

/* Panel de KPIs y gráficos */
.panel-central {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.3rem;
  align-items: stretch;
  justify-content: flex-start;
}

/* KPIs */
.kpi-panel {
  background: #b6cabc;
  border-radius: 18px;
  padding: 1.2rem 2.2rem 1.2rem 2.2rem;
  box-shadow: 0 2px 14px #0001;
  margin-bottom: 0;
  position: relative;
}
.kpi-title-main {
  font-weight: bold;
  font-size: 1.28rem;
  color: #244a39;
  margin-bottom: 1.1rem;
}
.kpis-row {
  display: flex;
  gap: 2rem;
  justify-content: center;
  margin-top: 0.3rem;
}
.kpi-box {
  background: #f8f8f8;
  border-radius: 15px;
  padding: 1.2rem 2.3rem;
  box-shadow: 0 2px 10px #0001;
  text-align: center;
  min-width: 100px;
}
.kpi-title {
  font-size: 1.13rem;
  color: #555;
  margin-bottom: 0.5rem;
}
.kpi-value {
  font-size: 2rem;
  font-weight: bold;
}
.kpi-box.gris {
  background: #f5f5f5;
  color: #222;
}
.kpi-box.amarillo {
  background: #fff8e1;
  color: #bc8600;
}
.kpi-box.verde {
  background: #e8f7eb;
  color: #358950;
}

/* Graficas y semaforo */
.graficas-row {
  display: flex;
  gap: 3rem;
  align-items: flex-start;
  justify-content: flex-start;
  margin-top: 1.3rem;
}
.kpi-semaforo {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 130px;
}
.semaforo-rect {
  background: #fff;
  border-radius: 36px;
  padding: 19px 31px;
  box-shadow: 0 2px 14px #0001;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  margin-bottom: 9px;
}
.semaforo-light {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin: 7px 0;
  box-shadow: 0 0 13px #0002;
}
.semaforo-light.rojo {
  background: #f44236;
}
.semaforo-light.amarillo {
  background: #ffc107;
}
.semaforo-light.verde {
  background: #43a047;
}
.semaforo-labels {
  font-size: 1.04rem;
  text-align: center;
  color: #555;
}
.dot {
  display: inline-block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  margin-right: 7px;
  vertical-align: middle;
}
.dot.rojo { background: #f44236; }
.dot.amarillo { background: #ffc107; }
.dot.verde { background: #43a047; }

.grafico-donut {
  background: #fff;
  border-radius: 20px;
  padding: 1.3rem 2rem 1.5rem 2rem;
  box-shadow: 0 2px 10px #0001;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 220px;
  justify-content: center;
}
.grafico-label {
  text-align: center;
  margin-top: 12px;
  color: #444;
  font-size: 1.16rem;
}
.grafico-label b {
  color: #43a047;
  font-size: 1.22rem;
  margin-right: 3px;
}

/* Responsive */
@media (max-width: 1200px) {
  .dashboard-main {
    flex-direction: column;
    align-items: stretch;
    gap: 2rem;
  }
  .panel-central { align-items: stretch; }
  .kpis-row { flex-direction: column; gap: 1.5rem; }
  .graficas-row { justify-content: center; }
}
</style>
