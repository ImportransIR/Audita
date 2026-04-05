<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { obtenerAsignaciones, obtenerResumenAsignaciones } from "@/api";
import { Chart, PieController, ArcElement, Tooltip, Legend } from "chart.js";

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

    // Donut
    if (chartInstance.value) {
      chartInstance.value.data.labels = dataPorTipo.value.map((d) => d.nombre);
      chartInstance.value.data.datasets[0].data = dataPorTipo.value.map(
        (d) => d.cantidad
      );
      chartInstance.value.update();
    } else {
      const ctx = document
        .getElementById("graficoTipoAsignacion")
        .getContext("2d");
      chartInstance.value = new Chart(ctx, {
        type: "pie",
        data: {
          labels: dataPorTipo.value.map((d) => d.nombre),
          datasets: [
            {
              data: dataPorTipo.value.map((d) => d.cantidad),
              backgroundColor: [
                "#f39c12",
                "#3498db",
                "#2ecc71",
                "#9b59b6",
                "#1abc9c",
              ],
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: "bottom",
              labels: { color: "#333", font: { size: 14 } },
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

async function irAEvaluacion(id) {
  try {
    const res = await fetch(`http://localhost:3000/api/evaluacion/${id}/progreso`);
    if (!res.ok) throw new Error("No se pudo obtener el progreso");

    const { articuloId } = await res.json();
    router.push({
      path: `/lex/evaluacion/${id}`,
      query: { a: articuloId }, // redirige al artículo en progreso
    });
  } catch (error) {
    console.error("Error obteniendo el progreso:", error);
    router.push(`/lex/evaluacion/${id}`); // si falla, redirige al inicio
  }
}

</script>

<template>
  <div class="contenedor">
    <div class="encabezado">
      <div class="encabezado-izq">
        <h2>Asignaciones</h2>
      </div>
      <div class="panel-graficos">
        <div class="grafico">
          <canvas id="graficoTipoAsignacion" width="180" height="180"></canvas>
        </div>
        <div class="kpi-card">
          <p>N° Asignaciones</p>
          <strong>{{ totalAsignaciones }}</strong>
        </div>
      </div>
    </div>
    <div class="acciones">
      <button
        class="btn-nueva"
        @click="$router.push('/lex/asignaciones/nueva')"
      >
        Nueva
      </button>
      <button class="btn-buscar">Buscar</button>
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
            <th>Estado</th>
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
            <td>
              <span
                class="estado-pill"
                :style="{
                  backgroundColor:
                    asig.estado === 'Terminado'
                      ? '#b6e9cc'
                      : asig.estado === 'En proceso'
                      ? '#fff8cc'
                      : '#e7e7e7',
                  color:
                    asig.estado === 'Terminado'
                      ? '#217a4b'
                      : asig.estado === 'En proceso'
                      ? '#ab8800'
                      : '#333',
                }"
                >{{ asig.estado }}</span
              >
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.contenedor {
  padding: 2rem;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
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
.grafico {
  background-color: #fff;
  border-radius: 10px;
  padding: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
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
.acciones {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  margin-left: 0.2rem;
}
.btn-nueva,
.btn-buscar {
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

.btn-nueva {
  background-color: #212f55;
  color: #fff;
}
.btn-buscar {
  background-color: #ffe66d;
  color: #222;
  border: 1px solid #d8c200;
}
.tabla-contenedor {
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 7px rgba(0, 0, 0, 0.09);
}
th,
td {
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
  transition: background-color 0.15s;
  cursor: pointer;
}
tbody tr:hover td {
  background-color: #eef4ff;
}
.estado-pill {
  padding: 0.36em 1.1em;
  border-radius: 17px;
  font-size: 1rem;
  font-weight: bold;
  display: inline-block;
  min-width: 88px;
}
</style>
