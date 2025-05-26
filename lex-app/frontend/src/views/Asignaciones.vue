<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { obtenerAsignaciones, obtenerResumenAsignaciones } from '@/api';
import { Chart, PieController, ArcElement, Tooltip, Legend } from 'chart.js';

Chart.register(PieController, ArcElement, Tooltip, Legend);

const asignaciones = ref([]);
const totalAsignaciones = ref(0);
const dataPorTipo = ref([]);
const chartInstance = ref(null);
const router = useRouter();

async function cargarDatos() {
  try {
    asignaciones.value = await obtenerAsignaciones();

    const resumen = await obtenerResumenAsignaciones();
    totalAsignaciones.value = resumen.total;
    dataPorTipo.value = resumen.detalle;

    // Actualiza el gráfico si ya existe
    if (chartInstance.value) {
      chartInstance.value.data.labels = dataPorTipo.value.map(d => d.nombre);
      chartInstance.value.data.datasets[0].data = dataPorTipo.value.map(d => d.cantidad);
      chartInstance.value.update();
    } else {
      const ctx = document.getElementById('graficoTipo').getContext('2d');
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
              labels: {
                color: '#333',
                font: { size: 14 }
              }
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
  intervalo = setInterval(cargarDatos, 30000); // cada 30 segundos
});

onUnmounted(() => {
  if (intervalo) clearInterval(intervalo);
});

function irAEvaluacion(id) {
  router.push(`/lex/evaluacion/${id}`);
}
</script>

<template>
  <div class="contenedor">
    <div class="encabezado">
      <h2>Asignaciones</h2>

      <div class="panel-graficos">
        <div class="kpi-card">
          <p>N° Asignaciones</p>
          <strong>{{ totalAsignaciones }}</strong>
        </div>

        <div class="grafico">
          <canvas id="graficoTipo" width="220" height="220"></canvas>
        </div>
      </div>
    </div>

    <div class="tabla-contenedor">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Cliente</th>
            <th>Requisito</th>
            <th>Evaluador</th>
            <th>Fecha</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(asig, index) in asignaciones"
            :key="asig.id"
            @click="irAEvaluacion(asig.id)"
          >
            <td>{{ index + 1 }}</td>
            <td>{{ asig.cliente }}</td>
            <td>{{ asig.norma }}</td>
            <td>{{ asig.evaluador }}</td>
            <td>{{ new Date(asig.fecha).toLocaleDateString() }}</td>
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
  color:#2c3e50;
}

.encabezado {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 2rem;
  margin-bottom: 2rem;
}

.panel-graficos {
  display: flex;
  gap: 2rem;
  align-items: center;
  flex-wrap: wrap;
}

.kpi-card {
  background-color: #b6cabc;
  padding: 1rem 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  text-align: center;
  font-size: 18px;
  color: #2c3e50;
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
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  background-color: #fff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

th {
  background-color: #b6cabc;
  font-weight: bold;
  padding: 0.75rem;
  border-bottom: 1px solid #ddd;
  text-align: left;
}

td {
  padding: 0.75rem;
  border-bottom: 1px solid #eee;
}

tbody tr {
  transition: background-color 0.2s ease;
  cursor: pointer;
}

tbody tr:hover {
  background-color: #eef4ff;
}
</style>
