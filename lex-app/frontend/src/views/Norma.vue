<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { obtenerNormaPorId, obtenerTiposNorma, crearNorma, editarNorma } from '@/api';

const route = useRoute();
const router = useRouter();
const isEdit = ref(!!route.params.id);

const tiposNorma = ref([]);
const loading = ref(true);
const error = ref('');
const normaForm = ref({
  titulo: '',
  codigo: '',
  tipoId: '',
  descripcion: '',
  cantidadArticulos: 1,
  articulos: [
    { titulo: '', descripcion: '', entregable: '', contenido_entregable: '' }
  ]
});

const guardando = ref(false);
const mensaje = ref('');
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

onMounted(async () => {
  try {
    tiposNorma.value = await obtenerTiposNorma();
    if (isEdit.value) {
      const data = await obtenerNormaPorId(route.params.id);
      if (!data) throw new Error('No se encontró la norma');
      normaForm.value = {
        titulo: data.titulo,
        codigo: data.codigo,
        tipoId: data.tipoId,
        descripcion: data.descripcion || '',
        cantidadArticulos: data.articulos?.length || 1,
        articulos: (data.articulos || []).map(a => ({
          titulo: a.titulo || '',
          descripcion: a.texto || '',
          entregable: a.modo_verificacion || '',
          contenido_entregable: a.contenido_entregable || ''
        }))
      };
      if (!normaForm.value.articulos.length) {
        normaForm.value.articulos = [{ titulo: '', descripcion: '', entregable: '', contenido_entregable: '' }];
      }
    }
  } catch (e) {
    showError(e.message || 'Error cargando datos');
  }
  loading.value = false;
});

function setCantidadArticulos() {
  let n = parseInt(normaForm.value.cantidadArticulos) || 1;
  if (n < 1) n = 1;
  if (n > 50) n = 50;
  normaForm.value.cantidadArticulos = n;
  while (normaForm.value.articulos.length < n) {
    normaForm.value.articulos.push({ titulo: '', descripcion: '', entregable: '', contenido_entregable: '' });
  }
  while (normaForm.value.articulos.length > n) {
    normaForm.value.articulos.pop();
  }
}

async function guardar() {
  guardando.value = true;
  error.value = '';
  mensaje.value = '';
  try {
    if (!normaForm.value.titulo || !normaForm.value.codigo || !normaForm.value.tipoId) {
      showError('Debes diligenciar todos los campos obligatorios');
      guardando.value = false;
      return;
    }
    const payload = {
      titulo: normaForm.value.titulo,
      codigo: normaForm.value.codigo,
      tipoId: Number(normaForm.value.tipoId),
      descripcion: normaForm.value.descripcion,
      articulos: normaForm.value.articulos.map(a => ({
        titulo: a.titulo,
        texto: a.descripcion, // Backend espera campo 'texto'
        modo_verificacion: a.entregable,
        contenido_entregable: a.contenido_entregable
      }))
    };
    let result;
    if (isEdit.value) {
      result = await editarNorma(route.params.id, payload);
      if (result.error) throw new Error(result.error);
      showSuccess('¡Norma actualizada!');
    } else {
      result = await crearNorma(payload);
      if (result.error) throw new Error(result.error);
      showSuccess('¡Norma creada!');
      setTimeout(() => router.replace(`/lex/norma/${result.id}`), 800);
    }
  } catch (e) {
    showError(e.message || 'Error al guardar');
  }
  guardando.value = false;
}

function volver() {
  router.push('/lex/requisito');
}
</script>

<template>
  <div class="form-norma" v-if="!loading">
    <button @click="volver" class="btn-back">⬅ Volver</button>
    <h2>{{ isEdit ? 'Editar Norma' : 'Nueva Norma' }}</h2>
    <transition name="fade">
      <div v-if="error" class="error-msg">{{ error }}</div>
    </transition>
    <transition name="fade">
      <div v-if="showMsg" class="success-msg">{{ mensaje }}</div>
    </transition>
    <div class="form-row">
      <label>Nombre:</label>
      <input v-model="normaForm.titulo" class="input-form" placeholder="Nombre de la norma" />
    </div>
    <div class="form-row">
      <label>ID:</label>
      <input v-model="normaForm.codigo" class="input-form" placeholder="Código o ID" />
    </div>
    <div class="form-row">
      <label>Tipo:</label>
      <select v-model="normaForm.tipoId" class="input-form">
        <option value="">Seleccione...</option>
        <option v-for="t in tiposNorma" :key="t.id" :value="t.id">{{ t.nombre }}</option>
      </select>
    </div>
    <div class="form-row">
      <label>Descripción:</label>
      <textarea v-model="normaForm.descripcion" class="input-form" placeholder="Descripción completa..." rows="3" />
    </div>
    <div class="form-row">
      <label>Cantidad de artículos:</label>
      <input type="number" min="1" max="50" v-model.number="normaForm.cantidadArticulos" class="input-form" @change="setCantidadArticulos" />
      <button @click="setCantidadArticulos" type="button" class="btn-apply">Aplicar</button>
    </div>
    <h4 style="margin-top:2rem">Artículos</h4>
    <div class="tabla-edit-contenedor">
      <table class="tabla-editable">
        <thead>
          <tr>
            <th>#</th>
            <th>Título</th>
            <th>Descripción</th>
            <th>Entregable</th>
            <th>Contenido entregable</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(art, idx) in normaForm.articulos" :key="idx">
            <td>{{ idx + 1 }}</td>
            <td>
              <input v-model="art.titulo" class="input-celda" placeholder="Título" />
            </td>
            <td>
              <textarea v-model="art.descripcion" class="textarea-celda" placeholder="Descripción"></textarea>
            </td>
            <td>
              <input v-model="art.entregable" class="input-celda" placeholder="Entregable" />
            </td>
            <td>
              <input v-model="art.contenido_entregable" class="input-celda" placeholder="Contenido entregable" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="form-actions">
      <button :disabled="guardando" @click="guardar">{{ isEdit ? 'Actualizar' : 'Guardar' }}</button>
    </div>
  </div>
  <div v-else class="cargando">Cargando...</div>
</template>

<style scoped>
.form-norma {
  max-width: 950px;
  margin: 0 auto;
  background: #fff;
  border-radius: 16px;
  padding: 2.2rem 2.7rem 2.5rem 2.7rem;
  box-shadow: 0 2px 12px rgba(44, 62, 80, 0.10);
  font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
h2 {
  margin-top: 0.5rem;
  font-size: 2rem;
  color: #233c7a;
  font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
.form-row {
  margin-bottom: 1.25rem;
  display: flex;
  align-items: flex-start;
  gap: 14px;
}
.form-row label {
  width: 138px;
  font-weight: 600;
  margin-top: 0.3rem;
  color: #2c3e50;
  font-size: 1.09rem;
}
.input-form, .form-row textarea, .form-row select {
  flex: 1;
  padding: 0.65rem 1.05rem;
  border-radius: 9px;
  border: 1.5px solid #bfcbe7;
  background: #f8fbff;
  color: #233c7a;
  outline: none;
  font-size: 1.08rem;
  font-family: inherit;
  transition: border-color 0.15s, box-shadow 0.13s;
}
.input-form:focus, .form-row textarea:focus, .form-row select:focus {
  border-color: #4469c8;
  box-shadow: 0 0 0 2px #b3c8fa33;
}
.form-row textarea {
  min-height: 44px;
}
.btn-apply {
  background: #2d53a6;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.52rem 1.2rem;
  font-size: 1rem;
  font-weight: 600;
  margin-left: 0.2rem;
  cursor: pointer;
  transition: background 0.14s;
}
.btn-apply:hover {
  background: #29458a;
}
.form-actions {
  margin-top: 1.6rem;
  text-align: right;
}
button {
  background: #212f55;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1.7rem;
  font-size: 1.05rem;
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
  padding: 0.5rem 1.3rem;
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
.cargando {
  text-align: center;
  padding: 2rem;
  font-size: 1.2rem;
  color: #2c3e50;
}
.tabla-edit-contenedor {
  margin-top: 1rem;
  background: transparent;
  border-radius: 15px;
  overflow-x: auto;
}
.tabla-editable {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: #fff;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 6px 22px 0 #3c4b6220;
  font-family: inherit;
  font-size: 1.01rem;
}
.tabla-editable th, .tabla-editable td {
  padding: 0.85rem 0.7rem;
  text-align: left;
}
.tabla-editable th {
  background: #f2f6fb;
  color: #233c7a;
  font-weight: 700;
  border-bottom: 2px solid #e5eaf3;
  font-size: 1.04rem;
}
.tabla-editable td {
  border-bottom: 1px solid #ecf1f7;
  background: #fff;
  color: #232c3c;
}
.tabla-editable tr:last-child td { border-bottom: none; }
.tabla-editable tbody tr {
  transition: background 0.13s;
}
.tabla-editable tbody tr:hover td {
  background: #f7faff;
}
.input-celda, .textarea-celda {
  width: 100%;
  font-size: 1rem;
  padding: 0.48rem 0.7rem;
  border-radius: 8px;
  border: 1.5px solid #bfcbe7;
  background: #f8fbff;
  color: #232c3c;
  outline: none;
  transition: border-color 0.15s, box-shadow 0.13s;
  box-sizing: border-box;
  resize: none;
}
.input-celda:focus, .textarea-celda:focus {
  border-color: #2d53a6;
  box-shadow: 0 0 0 2px #b3c8fa44;
}
.textarea-celda {
  min-height: 44px;
  max-height: 95px;
}

.fade-enter-active, .fade-leave-active { transition: opacity .5s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
