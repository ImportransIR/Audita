<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { obtenerNormaPorId, obtenerTiposNorma, crearNorma, editarNorma, duplicarNorma } from '@/api';

const route = useRoute();
const router = useRouter();
// 'nueva' (o cualquier valor no numérico) = crear; un número = editar esa norma
const normaId = ref(/^\d+$/.test(String(route.params.id || '')) ? Number(route.params.id) : null);
const isEdit = computed(() => normaId.value !== null);

const tiposNorma = ref([]);
const loading = ref(true);
const error = ref('');
const normaForm = ref({
  titulo: '',
  codigo: '',
  tipoId: '',
  descripcion: '',
  grupos: [
    {
      nombre: '',
      descripcion: '',
      articulos: [{ titulo: '', numero: '', descripcion: '', entregable: '', contenido_entregable: '' }]
    }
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

async function cargarNorma() {
      const data = await obtenerNormaPorId(normaId.value);
      if (!data || data.error) throw new Error(data?.error || 'No se encontró la norma');

      const gruposFormateados = data.grupos?.length > 0
        ? data.grupos.map(g => ({
            id: g.id,
            nombre: g.nombre || '',
            descripcion: g.descripcion || '',
            articulos: (g.articulos || []).map(a => ({
              id: a.id,
              numero: a.numero || '',
              titulo: a.titulo || '',
              descripcion: a.texto || '',
              entregable: a.modo_verificacion || '',
              contenido_entregable: a.contenido_entregable || ''
            }))
          }))
        : [];

      // Mapear artículos sin grupo si los hubiese (old data)
      if (data.articulos && data.articulos.length > 0) {
          gruposFormateados.push({
            nombre: 'Artículos generales',
            descripcion: '',
            articulos: data.articulos.map(a => ({
              id: a.id,
              numero: a.numero || '',
              titulo: a.titulo || '',
              descripcion: a.texto || '',
              entregable: a.modo_verificacion || '',
              contenido_entregable: a.contenido_entregable || ''
            }))
          })
      }

      normaForm.value = {
        titulo: data.titulo,
        codigo: data.codigo,
        tipoId: data.tipoId,
        descripcion: data.descripcion || '',
        grupos: gruposFormateados.length > 0 ? gruposFormateados : [{
          nombre: '', descripcion: '', articulos: [{ titulo: '', numero: '', descripcion: '', entregable: '', contenido_entregable: '' }]
        }]
      };
}

onMounted(async () => {
  try {
    tiposNorma.value = await obtenerTiposNorma();
    if (isEdit.value) await cargarNorma();
  } catch (e) {
    showError(e.message || 'Error cargando datos');
  }
  loading.value = false;
});

function agregarGrupo() {
  normaForm.value.grupos.push({
    nombre: '',
    descripcion: '',
    articulos: [{ titulo: '', numero: '', descripcion: '', entregable: '', contenido_entregable: '' }]
  });
}

function eliminarGrupo(index) {
  normaForm.value.grupos.splice(index, 1);
  if (normaForm.value.grupos.length === 0) {
    agregarGrupo();
  }
}

function agregarArticulo(grupoIndex) {
  normaForm.value.grupos[grupoIndex].articulos.push({
    titulo: '', numero: '', descripcion: '', entregable: '', contenido_entregable: ''
  });
}

function eliminarArticulo(grupoIndex, articuloIndex) {
  normaForm.value.grupos[grupoIndex].articulos.splice(articuloIndex, 1);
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
      grupos: normaForm.value.grupos.map((g, gi) => ({
         id: g.id,
         nombre: g.nombre || `Grupo ${gi + 1}`,
         orden: gi + 1,
         descripcion: g.descripcion,
         articulos: g.articulos.map(a => ({
           id: a.id,
           numero: a.numero,
           titulo: a.titulo,
           texto: a.descripcion,
           modo_verificacion: a.entregable,
           contenido_entregable: a.contenido_entregable
         }))
      }))
    };
    
    let result;
    if (isEdit.value) {
      result = await editarNorma(normaId.value, payload);
      if (result.error) throw new Error(result.error);
      const r = result.resumen || {};
      const partes = ['¡Norma actualizada!'];
      if (r.creados) partes.push(`${r.creados} criterio(s) nuevo(s)`);
      if (r.archivados) partes.push(`${r.archivados} criterio(s) archivado(s): tenían respuestas en auditorías anteriores y se conservan allí`);
      if (r.eliminados) partes.push(`${r.eliminados} eliminado(s)`);
      showSuccess(partes.join(' · '));
      // Recargar para obtener los ids de los criterios nuevos
      await cargarNorma();
    } else {
      result = await crearNorma(payload);
      if (result.error) throw new Error(result.error);
      showSuccess('¡Norma creada!');
      // Pasar a modo edición de la norma recién creada
      normaId.value = result.id;
      router.replace(`/lex/requisito/${result.id}`);
      await cargarNorma();
    }
  } catch (e) {
    showError(e.message || 'Error al guardar');
  }
  guardando.value = false;
}

async function duplicar() {
  const sugerido = `${normaForm.value.titulo || 'Norma'} (copia)`;
  const titulo = window.prompt(
    'Nombre de la copia. Se copian los grupos y criterios vigentes, sin auditorías ni respuestas.',
    sugerido
  );
  if (titulo === null) return; // cancelado
  guardando.value = true;
  try {
    const copia = await duplicarNorma(normaId.value, { titulo: titulo.trim() || sugerido });
    if (!copia?.id) throw new Error(copia?.error || 'No se pudo duplicar la norma');
    normaId.value = copia.id;
    router.replace(`/lex/requisito/${copia.id}`);
    await cargarNorma();
    showSuccess('Copia creada. Ajusta el código y los criterios para el cliente y guarda.');
  } catch (e) {
    showError(e.message || 'Error al duplicar');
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

    <!-- Grupos de norma -->
    <div class="grupos-container">
      <div class="grupos-header">
        <h4>Estructura (Grupos y Artículos)</h4>
        <button @click="agregarGrupo" type="button" class="btn-apply btn-add-grupo">+ Agregar Grupo</button>
      </div>

      <div v-for="(grupo, gIdx) in normaForm.grupos" :key="gIdx" class="grupo-card">
        <div class="grupo-header-row">
          <input v-model="grupo.nombre" class="input-form grupo-title" :placeholder="`Nombre del Grupo ${gIdx + 1}`" />
          <button @click="eliminarGrupo(gIdx)" class="btn-delete" title="Eliminar Grupo">🗑</button>
        </div>
        
        <table class="tabla-editable">
          <thead>
            <tr>
              <th width="80px">Número</th>
              <th>Título</th>
              <th>Descripción</th>
              <th>Entregable</th>
              <th>Contenido entregable</th>
              <th width="50px"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(art, aIdx) in grupo.articulos" :key="aIdx">
              <td>
                <input v-model="art.numero" class="input-celda" placeholder="Ej: 1.1" />
              </td>
              <td>
                <input v-model="art.titulo" class="input-celda" placeholder="Título" />
              </td>
              <td>
                <textarea v-model="art.descripcion" class="textarea-celda" placeholder="Descripción detallada"></textarea>
              </td>
              <td>
                <input v-model="art.entregable" class="input-celda" placeholder="Entregable" />
              </td>
              <td>
                <input v-model="art.contenido_entregable" class="input-celda" placeholder="Contenido esperado" />
              </td>
              <td style="text-align:center;">
                <button @click="eliminarArticulo(gIdx, aIdx)" class="btn-delete btn-sm" title="Eliminar artículo">✕</button>
              </td>
            </tr>
          </tbody>
        </table>
        
        <button @click="agregarArticulo(gIdx)" type="button" class="btn-apply btn-add-articulo">+ Agregar Artículo</button>
      </div>
    </div>

    <div class="form-actions">
      <button v-if="isEdit" :disabled="guardando" @click="duplicar" class="btn-secundario" title="Crear una copia para ajustarla a otro cliente">Duplicar</button>
      <button :disabled="guardando" @click="guardar">{{ isEdit ? 'Actualizar Norma' : 'Guardar Norma' }}</button>
    </div>
  </div>
  <div v-else class="cargando">Cargando...</div>
</template>

<style scoped>
/* .. existing base styles .. */
.form-norma {
  max-width: 1000px;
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

/* Nuevos Estilos de Grupos y Articulos */
.grupos-container {
  margin-top: 2rem;
}
.grupos-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}
.grupos-header h4 {
  font-size: 1.3rem;
  color: #2c3e50;
  margin: 0;
}
.grupo-card {
  background: #f4f7fc;
  border: 1px solid #dce4f0;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
}
.grupo-header-row {
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
}
.grupo-title {
  font-weight: 600;
  font-size: 1.15rem;
}
.btn-delete {
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  padding: 0.5rem 1rem;
  font-weight: bold;
}
.btn-delete:hover {
  background: #c0392b;
}
.btn-delete.btn-sm {
  padding: 0.3rem 0.6rem;
}

.btn-apply {
  background: #2d53a6;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.52rem 1.2rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.14s;
}
.btn-apply:hover { background: #29458a; }
.btn-add-grupo { background: #27ae60; }
.btn-add-grupo:hover { background: #2ecc71; }
.btn-add-articulo { background: #8e44ad; margin-top: 0.8rem;}
.btn-add-articulo:hover { background: #9b59b6; }

/* Styles tabla */
.tabla-editable {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 15px 0 #3c4b6215;
  font-size: 0.95rem;
}
.tabla-editable th, .tabla-editable td {
  padding: 0.6rem;
  text-align: left;
}
.tabla-editable th {
  background: #e4ebf5;
  color: #233c7a;
  font-weight: 700;
  border-bottom: 2px solid #dce4f0;
}
.tabla-editable td {
  border-bottom: 1px solid #ecf1f7;
  vertical-align: top;
}
.input-celda, .textarea-celda {
  width: 100%;
  font-size: 0.95rem;
  padding: 0.4rem;
  border-radius: 6px;
  border: 1px solid #bfcbe7;
  background: #f8fbff;
  outline: none;
  box-sizing: border-box;
}
.textarea-celda {
  min-height: 40px;
  max-height: 100px;
  resize: vertical;
}

.form-actions { margin-top: 2rem; display: flex; justify-content: flex-end; gap: 0.8rem; }
.btn-secundario { background: #fff; color: #233c7a; border: 1.5px solid #233c7a; border-radius: 8px; padding: 0.5rem 1.3rem; cursor: pointer; font-weight: 600; }
.btn-secundario:hover { background: #eef2ff; }
button { font-family: inherit; }
.btn-back { background: #233c7a; color: #fff; padding: 0.5rem 1.3rem; border: none; border-radius: 8px; cursor: pointer; margin-bottom: 1rem; }

.error-msg { color: #c0392b; margin-bottom: 0.7rem; font-weight: bold; }
.success-msg { color: #2ecc71; margin-bottom: 0.7rem; font-weight: bold; }
.fade-enter-active, .fade-leave-active { transition: opacity .5s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
