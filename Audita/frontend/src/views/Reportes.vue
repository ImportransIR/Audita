<script setup>
import { ref, onMounted } from 'vue';
import { API_URL } from '../config/api';
import { descargarArchivo } from '../api/archivos';

const reportes = ref([]);
const generando = ref(null); // id del reporte que se está generando

onMounted(async () => {
  try {
    const res = await fetch(`${API_URL}/api/reportes`);
    if (!res.ok) throw new Error('No se pudieron obtener los reportes');
    reportes.value = await res.json();
  } catch (error) {
    console.error('Error cargando reportes:', error);
  }
});

// El PDF se descarga con la sesión del usuario (la API ya no es pública)
async function descargar(id) {
  if (generando.value) return;
  generando.value = id;
  try {
    await descargarArchivo(`/api/reportes/${id}/descargar`, `informe-evaluacion-${id}.pdf`);
  } finally {
    generando.value = null;
  }
}
</script>

<template>
  <div class="contenedor">
    <h2>Reportes</h2>
    <div class="tabla-contenedor">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Cliente</th>
            <th>Requisito Evaluado</th>
            <th>Fecha</th>
            <th>Descargar</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(reporte, index) in reportes" :key="reporte.id">
            <td>{{ index + 1 }}</td>
            <td>{{ reporte.cliente.nombre }}</td>
            <td>{{ reporte.requisito.nombre }}</td>
            <td>{{ new Date(reporte.fecha).toLocaleDateString() }}</td>
            <td>
              <button class="btn-descargar" :disabled="generando !== null" @click="descargar(reporte.id)">
                {{ generando === reporte.id ? 'Generando…' : 'Descargar' }}
              </button>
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
  margin-bottom: 1.5rem;
  color: #2c3e50;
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
  cursor: default;
}

tbody tr:hover td {
  background-color: #eef4ff;
}

.btn-descargar {
  background-color: #212f55;
  color: #fff;
  border: none;
  border-radius: 16px;
  padding: 0.4rem 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-descargar:hover {
  background-color: #1a2543;
}
</style>
