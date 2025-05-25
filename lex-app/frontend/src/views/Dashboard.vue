

// src/views/Dashboard.vue
<script setup>
import { ref, onMounted } from 'vue';
import { obtenerResumenAsignaciones } from '@/api';

const totalAsignaciones = ref(0);
const dataPorTipo = ref([]);

onMounted(async () => {
  try {
    const resumen = await obtenerResumenAsignaciones();
    totalAsignaciones.value = resumen.total;
    dataPorTipo.value = resumen.detalle;
  } catch (error) {
    console.error(error);
  }
});
</script>

<template>
  <div>
    <h2>Asignaciones</h2>
    <div class="resumen-container">
      <div class="total-box">
        <h3>N° Asignaciones</h3>
        <p>{{ totalAsignaciones }}</p>
      </div>
      <div class="grafico-box">
        <canvas id="graficoTipo"></canvas>
      </div>
    </div>
  </div>
</template>

<style scoped>
.resumen-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.total-box {
  background-color: #e0ece4;
  padding: 1rem;
  border: 1px solid #aaa;
  border-radius: 10px;
  text-align: center;
}
.grafico-box {
  width: 250px;
  height: 250px;
}
</style>

