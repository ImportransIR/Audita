<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import { 
  obtenerClientes, 
  obtenerNormas, 
  obtenerEvaluadores, 
  crearAsignacion 
} from '@/api'; // ajusta la ruta según tu estructura

const router = useRouter();

const clientes = ref([]);
const normas = ref([]);
const evaluadores = ref([]);

const evaluacionForm = ref({
  clienteId: '',
  requisitoId: '',
  evaluadorId: '',
  lugar: '',
  fecha: ''
});

const guardando = ref(false);
const mensaje = ref('');
const error = ref('');
const showMsg = ref(false);

function showSuccess(msg) {
  mensaje.value = msg;
  showMsg.value = true;
  setTimeout(() => { showMsg.value = false; }, 3000);
}

function showError(msg) {
  error.value = msg;
  setTimeout(() => { error.value = ''; }, 3500);
}

// Cargar clientes y normas al iniciar
onMounted(async () => {
  try {
    clientes.value = await obtenerClientes();
    normas.value = await obtenerNormas();
    // Prueba directa (borra luego)
    evaluadores.value = await obtenerEvaluadores(1, 1);
    console.log('Evaluadores de prueba:', evaluadores.value);
  } catch (e) {
    showError('Error cargando datos iniciales');
  }
});

// Actualiza evaluadores cuando cambia cliente o requisito
watch(
  [() => evaluacionForm.value.clienteId, () => evaluacionForm.value.requisitoId],
  async ([clienteId, requisitoId]) => {
    console.log('Watcher disparado:', clienteId, requisitoId);
    evaluacionForm.value.evaluadorId = '';
    if (clienteId && requisitoId) {
      evaluadores.value = await obtenerEvaluadores(clienteId, requisitoId);
      console.log('Evaluadores cargados:', evaluadores.value);
    } else {
      evaluadores.value = [];
      console.log('Evaluadores vaciados');
    }
  }
);


async function guardar() {
  guardando.value = true;
  error.value = '';
  mensaje.value = '';
  // Validar campos obligatorios
  if (
    !evaluacionForm.value.clienteId ||
    !evaluacionForm.value.requisitoId ||
    !evaluacionForm.value.evaluadorId ||
    !evaluacionForm.value.lugar ||
    !evaluacionForm.value.fecha
  ) {
    showError('Todos los campos son obligatorios');
    guardando.value = false;
    return;
  }

  try {
    const payload = {
      clienteId: Number(evaluacionForm.value.clienteId),
      requisitoId: Number(evaluacionForm.value.requisitoId),
      evaluadorId: Number(evaluacionForm.value.evaluadorId),
      lugar: evaluacionForm.value.lugar,
      fecha: evaluacionForm.value.fecha
    };
    const result = await crearAsignacion(payload);
    if (result.error) throw new Error(result.error);
    showSuccess('¡Asignación creada!');
    setTimeout(() => router.replace('/lex/asignaciones'), 1000);
  } catch (e) {
    showError(e.message || 'Error al guardar');
  }
  guardando.value = false;
}

function volver() {
  router.push('/lex/asignaciones');
}
</script>

<template>
  <div class="form-asignacion">
    <button @click="volver" class="btn-back">⬅ Volver</button>
    <h2>Nueva Asignación</h2>
    <transition name="fade">
      <div v-if="error" class="error-msg">{{ error }}</div>
    </transition>
    <transition name="fade">
      <div v-if="showMsg" class="success-msg">{{ mensaje }}</div>
    </transition>

    <div class="form-row">
      <label>Cliente:</label>
      <select v-model="evaluacionForm.clienteId" class="input-form" required>
        <option value="">Seleccione...</option>
        <option v-for="c in clientes" :key="c.id" :value="c.id">{{ c.nombre }}</option>
      </select>
    </div>
    <div class="form-row">
      <label>Requisito (Norma):</label>
      <select v-model="evaluacionForm.requisitoId" class="input-form" required>
        <option value="">Seleccione...</option>
        <option v-for="n in normas" :key="n.id" :value="n.id">{{ n.titulo }}</option>
      </select>
    </div>
    <div class="form-row">
      <label>Evaluador:</label>
      <select v-model="evaluacionForm.evaluadorId" class="input-form" required>
        <option value="">Seleccione...</option>
        <option v-for="e in evaluadores" :key="e.id" :value="e.id">{{ e.nombre }}</option>
      </select>
    </div>
    <div class="form-row">
      <label>Lugar:</label>
      <input v-model="evaluacionForm.lugar" class="input-form" placeholder="Lugar de evaluación" required />
    </div>
    <div class="form-row">
      <label>Fecha:</label>
      <input v-model="evaluacionForm.fecha" type="date" class="input-form" required />
    </div>
    <div class="form-actions">
      <button :disabled="guardando" @click="guardar" style="background: #8dc63f">Crear</button>
    </div>
  </div>
</template>

<style scoped>
.form-asignacion {
  max-width: 900px;
  margin: 0 auto;
  background: #fff;
  border-radius: 18px;
  padding: 2.3rem 2.8rem 2.7rem 2.8rem;
  box-shadow: 0 2px 13px rgba(44, 62, 80, 0.12);
  font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
h2 {
  margin-top: 0.5rem;
  font-size: 2.1rem;
  color: #233c7a;
}
.form-row {
  margin-bottom: 1.3rem;
  display: flex;
  align-items: flex-start;
  gap: 16px;
}
.form-row label {
  flex: none;
  width: 145px;
  font-weight: 600;
  margin-top: 0.3rem;
  color: #2c3e50;
  font-size: 1.1rem;
}
.input-form, .form-row select {
  flex: 1;
  min-width: 0;
  padding: 0.67rem 1.1rem;
  border-radius: 10px;
  border: 1.5px solid #bfcbe7;
  background: #f8fbff;
  color: #233c7a;
  font-size: 1.11rem;
  font-family: inherit;
  transition: border-color 0.15s, box-shadow 0.13s;
}
.input-form:focus, .form-row select:focus {
  border-color: #4469c8;
  box-shadow: 0 0 0 2px #b3c8fa33;
}
.form-actions {
  margin-top: 1.8rem;
  text-align: right;
}
button {
  background: #212f55;
  color: #fff;
  border: none;
  border-radius: 9px;
  padding: 0.57rem 2.2rem;
  font-size: 1.08rem;
  cursor: pointer;
  font-family: inherit;
}
button[disabled] {
  background: #b4b4b4;
  cursor: not-allowed;
}
.btn-back {
  margin-bottom: 0.6rem;
  background: #233c7a;
  color: #fff;
  padding: 0.53rem 1.35rem;
}
.error-msg {
  color: #c0392b;
  margin-bottom: 0.7rem;
  font-weight: bold;
}
.success-msg {
  color: #2ecc71;
  margin-bottom: 0.7rem;
  font-weight: bold;
}
.fade-enter-active, .fade-leave-active { transition: opacity .5s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
