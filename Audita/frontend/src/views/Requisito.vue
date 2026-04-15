<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { obtenerRequisitos, obtenerResumenRequisitos } from '@/api';
import { Chart, PieController, ArcElement, Tooltip, Legend } from 'chart.js';
import { useRouter } from 'vue-router';

Chart.register(PieController, ArcElement, Tooltip, Legend);

const router = useRouter();
const requisitos = ref([]);
const totalNormas = ref(0);
const dataPorTipo = ref([]);
const chartInstance = ref(null);

async function cargarDatos() {
  try {
    requisitos.value = await obtenerRequisitos();
    const resumen = await obtenerResumenRequisitos();
    totalNormas.value = resumen.totalNormas;
    dataPorTipo.value = resumen.detalleTipos;

    // Gráfico
    if (chartInstance.value) {
      chartInstance.value.data.labels = dataPorTipo.value.map(d => d.nombre);
      chartInstance.value.data.datasets[0].data = dataPorTipo.value.map(d => d.cantidad);
      chartInstance.value.update();
    } else {
      const ctx = document.getElementById('graficoTipoRequisito').getContext('2d');
      chartInstance.value = new Chart(ctx, {
        type: 'pie',
        data: {
          labels: dataPorTipo.value.map(d => d.nombre),
          datasets: [{
            data: dataPorTipo.value.map(d => d.cantidad),
            backgroundColor: ['#f39c12', '#3498db', '#2ecc71', '#9b59b6', '#1abc9c'],
          }],
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: '#333', font: { size: 14 } }
            },
          },
        },
      });
    }
  } catch (error) {
    console.error("Error al cargar datos:", error);
  }
}

let intervalo = null;
onMounted(() => {
  cargarDatos();
  intervalo = setInterval(cargarDatos, 30000);
});
onUnmounted(() => {
  if (intervalo) clearInterval(intervalo);
});

function irADetalleNorma(req) {
  const esAuditoria = Boolean(req.esAuditoria) || req.tipoId === 3 || req.tipo?.nombre === 'Auditoría';
  if (esAuditoria) {
    router.push(`/lex/requisito/${req.id}`);
    return;
  }
  router.push(`/lex/requisito/${req.id}`);
}

</script>

<template>
  <div class="contenedor">
    <div class="encabezado">
      <div class="encabezado-izq">
        <h2>Requisito</h2>
      </div>
      <div class="panel-graficos">
        <div class="grafico">
          <canvas id="graficoTipoRequisito" width="180" height="180"></canvas>
        </div>
        <div class="kpi-card">
          <p>N° Normas</p>
          <strong>{{ totalNormas }}</strong>
        </div>
      </div>
    </div>

    <button class="btn-nueva" @click="$router.push('/lex/requisito/nueva')">Nueva</button>
    <button class="btn-buscar">Buscar</button>

    <div class="tabla-contenedor">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Tipo</th>
            <th>ID</th>
            <th>Descripción</th>
            <th># Requisitos</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(req, i) in requisitos"
            :key="req.uniqueKey || req.id"
            @click="irADetalleNorma(req)"
          >
            <td>{{ i + 1 }}</td>
            <td>{{ req.tipo?.nombre || req.tipo || 'Sin tipo' }}</td>
            <td>{{ req.codigo || '-' }}</td>
            <td>{{ req.descripcion || '-' }}</td>
            <td>{{ req.cantidad ?? 0 }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.contenedor {
  padding: 2rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #fdfdfd;
  min-height: 100vh;
}

h2 {
  font-size: 26px;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.encabezado {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 2rem;
  margin-bottom: 2rem;
}

.encabezado-izq {
  flex: 1;
  display: flex;
  align-items: flex-start;
}

.panel-graficos {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.kpi-card {
  background-color: #e0e5e9;
  padding: 1rem 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.07);
  text-align: center;
  font-size: 18px;
  color: #2c3e50;
  min-width: 100px;
}

.kpi-card strong {
  font-size: 28px;
  display: block;
  margin-top: 0.25rem;
  color: #2c3e50;
}

.grafico {
  background-color: #fff;
  border-radius: 10px;
  padding: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.tabla-contenedor {
  margin-top: 1.5rem;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  background-color: #fff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.10);
}

th, td {
  text-align: center;
  padding: 0.75rem;
}

th {
  background-color: #e0e5e9;
  font-weight: bold;
  border-bottom: 1px solid #ddd;
}

td {
  border-bottom: 1px solid #eee;
}

tbody tr {
  transition: background-color 0.2s ease;
  cursor: pointer;
}

tbody tr:hover {
  background-color: #eef4ff;
}

.btn-nueva, .btn-buscar {
  margin: 0.5rem 1rem 1.5rem 0;
  padding: 0.5rem 1.2rem;
  border-radius: 16px;
  border: none;
  background-color: #212f55;
  color: #fff;
  font-weight: 600;
  transition: background 0.2s;
  cursor: pointer;
}

.btn-buscar {
  background-color: #ffe66d;
  color: #222;
  border: 1px solid #d8c200;
}
</style>
