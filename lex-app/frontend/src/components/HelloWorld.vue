<script setup>
import { ref, onMounted } from "vue";
import { getTestDB } from "../api";

const resultado = ref(null);

onMounted(async () => {
  resultado.value = await getTestDB();
});
</script>

<template>
  <div>
    <h2>Prueba de conexión con Backend</h2>
    <pre>{{ resultado }}</pre>
  </div>
</template>
