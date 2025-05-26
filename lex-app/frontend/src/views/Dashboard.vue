<script setup>
import { ref, onMounted, watch, nextTick, computed } from "vue";
import {
  obtenerClientes,
  obtenerNormas,
  obtenerEvaluadores,
  obtenerEstadisticasDashboard,
  obtenerArticulosNorma,
} from "@/api";
import {
  Chart,
  DoughnutController,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
Chart.register(DoughnutController, ArcElement, Tooltip, Legend);

const clientes = ref([]);
const normas = ref([]);
const evaluadores = ref([]);

const clienteId = ref("");
const normaId = ref("");
const evaluadorId = ref("");

const kpi = ref({
  total: 0, // total de artículos de la norma
  revisados: 0, // revisados (evaluados)
  cumplidos: 0, // revisados que cumplen
  noCumplidos: 0, // revisados que NO cumplen
});

const donutRef = ref(null);
let donutChart = null;

// Semáforo: Rojo=sin iniciar, Amarillo=En proceso, Verde=Todo revisado
const semaforoColor = computed(() => {
  if (!kpi.value.total || kpi.value.revisados === 0) return "rojo";
  if (kpi.value.revisados < kpi.value.total) return "amarillo";
  if (kpi.value.revisados === kpi.value.total) return "verde";
  return "rojo";
});

// % Revisión = revisados / total
const porcentajeRevision = computed(() => {
  if (!kpi.value.total) return 0;
  return Math.round((kpi.value.revisados / kpi.value.total) * 100);
});

// % Cumplimiento = cumplidos / revisados (si revisados==0 => 0)
const porcentajeCumplimiento = computed(() => {
  if (!kpi.value.revisados) return 0;
  return Math.round((kpi.value.cumplidos / kpi.value.revisados) * 100);
});

onMounted(async () => {
  clientes.value = await obtenerClientes();
});

watch(clienteId, async () => {
  normaId.value = "";
  evaluadorId.value = "";
  normas.value = clienteId.value ? await obtenerNormas(clienteId.value) : [];
  evaluadores.value = [];
  await cargarDatos();
});
watch(normaId, async () => {
  evaluadorId.value = "";
  evaluadores.value =
    normaId.value && clienteId.value
      ? await obtenerEvaluadores(clienteId.value, normaId.value)
      : [];
  await cargarDatos();
});
watch(evaluadorId, cargarDatos);

async function cargarDatos() {
  if (clienteId.value && normaId.value && evaluadorId.value) {
    const data = await obtenerEstadisticasDashboard(
      clienteId.value,
      normaId.value,
      evaluadorId.value
    );
    // Asegúrate de mapear correctamente según el backend
    kpi.value = {
      total: data.totalArticulos ?? data.total ?? 0,
      revisados: data.revisados ?? 0,
      cumplidos: data.cumplidos ?? 0,
      noCumplidos: data.noCumplidos ?? 0,
    };
  } else if (normaId.value) {
    const articulosNorma = await obtenerArticulosNorma(normaId.value);
    kpi.value = {
      total: articulosNorma.length,
      revisados: 0,
      cumplidos: 0,
      noCumplidos: 0,
    };
  } else {
    kpi.value = {
      total: 0,
      revisados: 0,
      cumplidos: 0,
      noCumplidos: 0,
    };
  }
  await nextTick();
  renderDonut();
}

// Render gráfico donut (cumplidos / no cumplidos)
function renderDonut() {
  if (!donutRef.value) return;
  if (donutChart) donutChart.destroy();
  let cumplidos = kpi.value.cumplidos ?? 0;
  let noCumplidos = kpi.value.noCumplidos ?? 0;
  // Para que siempre se muestre el gráfico aunque todo esté en 0
  if (cumplidos === 0 && noCumplidos === 0) {
    cumplidos = 1;
    noCumplidos = 0;
  }
  donutChart = new Chart(donutRef.value.getContext("2d"), {
    type: "doughnut",
    data: {
      labels: ["Cumplidos", "No Cumplidos"],
      datasets: [
        {
          data: [cumplidos, noCumplidos],
          backgroundColor: ["#43a047", "#f44236"], // Verde, Rojo
        },
      ],
    },
    options: {
      cutout: "70%",
      plugins: { legend: { display: false } },
      responsive: false,
      maintainAspectRatio: false,
    },
  });
}
</script>

<template>
  <div class="dashboard-bg">
    <div class="barra-info">
      <div>
        Cliente:
        <strong>{{
          clientes.find((c) => c.id == clienteId)?.nombre || "-----"
        }}</strong>
      </div>
      <div>
        Requisito:
        <strong>{{
          normas.find((n) => n.id == normaId)?.titulo || "-----"
        }}</strong>
      </div>
      <div>
        Evaluador:
        <strong>{{
          evaluadores.find((e) => e.id == evaluadorId)?.nombre || "-----"
        }}</strong>
      </div>
    </div>

    <div class="dashboard-main">
      <!-- Filtros -->
      <div class="filtros-card">
        <div class="filtros-titulo">Filtros</div>
        <div class="filtro-item">
          <select v-model="clienteId">
            <option value="">Seleccione Cliente</option>
            <option v-for="c in clientes" :key="c.id" :value="c.id">
              {{ c.nombre }}
            </option>
          </select>
        </div>
        <div class="filtro-item">
          <select v-model="normaId">
            <option value="">Seleccione Norma</option>
            <option v-for="n in normas" :key="n.id" :value="n.id">
              {{ n.titulo }}
            </option>
          </select>
        </div>
        <div class="filtro-item">
          <select v-model="evaluadorId">
            <option value="">Seleccione Evaluador</option>
            <option v-for="e in evaluadores" :key="e.id" :value="e.id">
              {{ e.nombre }}
            </option>
          </select>
        </div>
      </div>
      <!-- KPIs y Graficas -->
      <div class="panel-central">
        <!-- KPIs -->
        <div class="kpi-panel">
          <div class="kpi-title-main">KPIs</div>
          <div class="kpis-row">
            <div class="kpi-box gris">
              <div class="kpi-title">N° Artículos</div>
              <div class="kpi-value">{{ kpi.total }}</div>
            </div>
            <div class="kpi-box amarillo">
              <div class="kpi-title">% Revisión</div>
              <div class="kpi-value">{{ porcentajeRevision }}%</div>
            </div>
            <div class="kpi-box verde">
              <div class="kpi-title">%Cumplimiento</div>
              <div class="kpi-value">{{ porcentajeCumplimiento }}%</div>
            </div>
          </div>
        </div>
        <!-- Graficas y semaforo -->
        <div class="graficas-row">
          <div class="kpi-semaforo">
            <div class="semaforo-rect">
              <div
                class="semaforo-light"
                :class="{ rojo: semaforoColor === 'rojo' }"
                :style="{ opacity: semaforoColor === 'rojo' ? 1 : 0.2 }"
              ></div>
              <div
                class="semaforo-light"
                :class="{ amarillo: semaforoColor === 'amarillo' }"
                :style="{ opacity: semaforoColor === 'amarillo' ? 1 : 0.2 }"
              ></div>
              <div
                class="semaforo-light"
                :class="{ verde: semaforoColor === 'verde' }"
                :style="{ opacity: semaforoColor === 'verde' ? 1 : 0.2 }"
              ></div>
            </div>

            <div class="semaforo-labels">
              <span class="dot rojo"></span>Sin Iniciar<br />
              <span class="dot amarillo"></span>En Proceso<br />
              <span class="dot verde"></span>Finalizado
            </div>
          </div>
          <div class="grafico-donut">
            <canvas
              ref="donutRef"
              width="200"
              height="200"
              style="display: block"
            ></canvas>
            <div class="grafico-label" style="text-align: center">
              <div class="donut-leyenda">
                <span class="color-box" style="background: #43a047"></span>
                <span class="donut-label">Cumplidos</span>
                <span class="donut-value">{{ kpi.cumplidos ?? 0 }}</span>
              </div>
              <div class="donut-leyenda">
                <span class="color-box" style="background: #f44236"></span>
                <span class="donut-label">No Cumplidos</span>
                <span class="donut-value">{{ kpi.noCumplidos ?? 0 }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.color-box {
  width: 16px;
  height: 16px;
  display: inline-block;
  border-radius: 4px;
  margin-right: 8px;
  border: 1px solid #ccc;
  vertical-align: middle;
}
.donut-leyenda {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 6px 0;
}
.donut-label {
  font-size: 1.09rem;
  margin-right: 5px;
  margin-left: 2px;
}
.donut-value {
  font-weight: bold;
  font-size: 1.12rem;
  color: #444;
  margin-left: 5px;
}
.kpi-box.verde {
  background: #e8f7eb;
  color: #358950;
}
.kpi-box.rojo {
  background: #ffeaea;
  color: #f44236;
}
.kpi-box.amarillo {
  background: #fff8e1;
  color: #bc8600;
}
/* ...el resto igual... */
.dashboard-bg {
  background: #f3f5f7;
  min-height: 100vh;
  padding: 2rem;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}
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
.filtro-item select {
  width: 100%;
  border: 1px solid #ccc;
  border-radius: 6px;
  padding: 8px 12px;
  background: #fff;
}
.panel-central {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.3rem;
  align-items: stretch;
  justify-content: flex-start;
}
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
  background: #f44236; /* default rojo */
  opacity: 1;
  transition: background 0.3s, opacity 0.3s;
}
.semaforo-light.rojo {
  background: #f44236 !important;
  opacity: 1;
}
.semaforo-light.amarillo {
  background: #ffc107 !important;
  opacity: 1;
}
.semaforo-light.verde {
  background: #43a047 !important;
  opacity: 1;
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
.dot.rojo {
  background: #f44236;
}
.dot.amarillo {
  background: #ffc107;
}
.dot.verde {
  background: #43a047;
}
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
@media (max-width: 1200px) {
  .dashboard-main {
    flex-direction: column;
    align-items: stretch;
    gap: 2rem;
  }
  .panel-central {
    align-items: stretch;
  }
  .kpis-row {
    flex-direction: column;
    gap: 1.5rem;
  }
  .graficas-row {
    justify-content: center;
  }
}
</style>
