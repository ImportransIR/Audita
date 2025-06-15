<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { obtenerNormaPorId, obtenerTiposNorma, crearNorma, editarNorma } from '@/api';

// Estado general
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

// Carga tipos y datos (si es edición)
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
      // Si no tiene artículos, mínimo uno
      if (!normaForm.value.articulos.length) {
        normaForm.value.articulos = [{ titulo: '', descripcion: '', entregable: '', contenido_entregable: '' }];
      }
    }
  } catch (e) {
    error.value = e.message || 'Error cargando datos';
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

const guardando = ref(false);
const mensaje = ref('');

async function guardar() {
  guardando.value = true;
  error.value = '';
  mensaje.value = '';
  try {
    // Validaciones mínimas
    if (!normaForm.value.titulo || !normaForm.value.codigo || !normaForm.value.tipoId) {
      error.value = 'Debes diligenciar todos los campos obligatorios';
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
        texto: a.descripcion,
        modo_verificacion: a.entregable,
        contenido_entregable: a.contenido_entregable
      }))
    };
    let result;
    if (isEdit.value) {
      result = await editarNorma(route.params.id, payload);
      mensaje.value = '¡Norma actualizada!';
    } else {
      result = await crearNorma(payload);
      mensaje.value = '¡Norma creada!';
      router.replace(`/lex/norma/${result.id}`); // Redirecciona a edición
    }
  } catch (e) {
    error.value = e.message || 'Error al guardar';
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
    <h2 style="margin-top:1rem">{{ isEdit ? 'Editar Norma' : 'Nueva Norma' }}</h2>
    <div v-if="error" class="error-msg">{{ error }}</div>
    <div v-if="mensaje" class="success-msg">{{ mensaje }}</div>
    <div class="form-row">
      <label>Nombre:</label>
      <input v-model="normaForm.titulo" placeholder="Nombre de la norma" />
    </div>
    <div class="form-row">
      <label>ID:</label>
      <input v-model="normaForm.codigo" placeholder="Código o ID" />
    </div>
    <div class="form-row">
      <label>Tipo:</label>
      <select v-model="normaForm.tipoId">
        <option value="">Seleccione...</option>
        <option v-for="t in tiposNorma" :key="t.id" :value="t.id">{{ t.nombre }}</option>
      </select>
    </div>
    <div class="form-row">
      <label>Descripción:</label>
      <textarea v-model="normaForm.descripcion" placeholder="Descripción completa..." rows="3" />
    </div>
    <div class="form-row">
      <label>Cantidad de artículos:</label>
      <input type="number" min="1" max="50" v-model.number="normaForm.cantidadArticulos" @change="setCantidadArticulos" />
      <button @click="setCantidadArticulos" type="button">Aplicar</button>
    </div>
    <h4 style="margin-top:2rem">Artículos</h4>
    <table>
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
          <td><input v-model="art.titulo" /></td>
          <td><textarea v-model="art.descripcion" rows="2" /></td>
          <td><input v-model="art.entregable" /></td>
          <td><input v-model="art.contenido_entregable" /></td>
        </tr>
      </tbody>
    </table>
    <div class="form-actions">
      <button :disabled="guardando" @click="guardar">{{ isEdit ? 'Actualizar' : 'Guardar' }}</button>
    </div>
  </div>
  <div v-else class="cargando">Cargando...</div>
</template>

<style scoped>
.form-norma {
  max-width: 900px;
  margin: 0 auto;
  background: #fff;
  border-radius: 14px;
  padding: 2rem 2.5rem 2.5rem 2.5rem;
  box-shadow: 0 2px 12px rgba(44, 62, 80, 0.07);
}
.form-row {
  margin-bottom: 1.15rem;
  display: flex;
  align-items: flex-start;
  gap: 14px;
}
.form-row label {
  width: 110px;
  font-weight: 500;
  margin-top: 0.3rem;
}
.form-row input, .form-row select, .form-row textarea {
  flex: 1;
  padding: 0.6rem 1rem;
  border-radius: 8px;
  border: 1px solid #ccd6df;
  font-size: 1rem;
}
.form-row textarea {
  min-height: 38px;
}
.form-actions {
  margin-top: 1.3rem;
  text-align: right;
}
button {
  background: #212f55;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1.5rem;
  font-size: 1rem;
  cursor: pointer;
}
.btn-back {
  margin-bottom: 0.4rem;
  background: #222b;
  color: #fff;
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
  font-size: 1.1rem;
}
table {
  margin-top: 1rem;
  width: 100%;
  border-collapse: collapse;
  font-size: 1rem;
}
th, td {
  text-align: left;
  padding: 0.5rem;
  border-bottom: 1px solid #eaeaea;
}
th { background: #f6f8fa; }
</style>
