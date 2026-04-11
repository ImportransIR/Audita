<template>
  <div class="contenedor">
    <div class="encabezado">
      <div class="encabezado-izq">
        <h2>Clientes</h2>
      </div>
    </div>

    <div class="acciones">
      <button class="btn-nueva" @click="abrirModal(null)">Nueva</button>
      <button class="btn-buscar">Buscar</button>
    </div>

    <div class="tabla-contenedor">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>NIT</th>
            <th>Email Contacto</th>
            <th>Teléfono</th>
            <th>Usuario Asoc.</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(cliente, index) in clientes" :key="cliente.id">
            <td>{{ index + 1 }}</td>
            <td>{{ cliente.nombre }}</td>
            <td>{{ cliente.nit || '-' }}</td>
            <td>{{ cliente.contactoEmail || '-' }}</td>
            <td>{{ cliente.contactoTel || '-' }}</td>
            <td>
              <span v-if="cliente.usuarios && cliente.usuarios.length">
                {{ cliente.usuarios[0].email }}
              </span>
              <span v-else class="text-muted">Sin usuario</span>
            </td>
            <td>
              <button class="btn-icon edit" @click="abrirModal(cliente)" title="Editar">✏️</button>
              <button class="btn-icon delete" @click="confirmarEliminar(cliente.id)" title="Eliminar">🗑️</button>
            </td>
          </tr>
          <tr v-if="clientes.length === 0">
            <td colspan="7" class="text-center">No hay clientes registrados.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal Formulario -->
    <div v-if="mostrarModal" class="modal-overlay">
      <div class="modal-content">
        <h2>{{ editando ? 'Editar Cliente' : 'Nuevo Cliente' }}</h2>
        
        <form @submit.prevent="guardar">
          <div class="form-section">
            <h3>Información General</h3>
            <div class="form-group">
              <label>Nombre del Cliente *</label>
              <input v-model="form.nombre" required placeholder="Ej: Acerías S.A." />
            </div>
            <div class="form-group">
              <label>NIT</label>
              <input v-model="form.nit" placeholder="900.123.456-1" />
            </div>
            <div class="form-group">
              <label>Dirección</label>
              <input v-model="form.direccion" placeholder="Calle 123 # 45-67" />
            </div>
          </div>

          <div class="form-section">
            <h3>Contacto</h3>
            <div class="form-group">
              <label>Nombre del Contacto</label>
              <input v-model="form.contactoNombre" placeholder="Nombre completo" />
            </div>
            <div class="form-group">
              <label>Email del Contacto</label>
              <input v-model="form.contactoEmail" type="email" placeholder="correo@ejemplo.com" />
            </div>
            <div class="form-group">
              <label>Teléfono del Contacto</label>
              <input v-model="form.contactoTel" placeholder="+57 321..." />
            </div>
          </div>

          <!-- SECCIÓN SEGURIDAD (Solo Admin) -->
          <div v-if="isAdmin" class="form-section security-section">
            <h3>Seguridad (Acceso al Sistema)</h3>
            <p class="section-desc">Credenciales para que el cliente acceda a la plataforma.</p>
            <div class="form-group">
              <label>Usuario (Email de acceso)</label>
              <input v-model="form.usuario" type="email" placeholder="usuario@audita.com" />
            </div>
            <div class="form-group">
              <label>Contraseña {{ editando ? '(dejar en blanco para no cambiar)' : '' }}</label>
              <input v-model="form.clave" type="password" placeholder="********" />
            </div>
          </div>

          <div class="modal-actions">
            <button type="button" class="btn-cancel" @click="cerrarModal">Cancelar</button>
            <button type="submit" class="btn-save" :disabled="cargando">
              {{ cargando ? 'Guardando...' : 'Guardar Cliente' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { listarClientesAPI, crearClienteAPI, actualizarClienteAPI, eliminarClienteAPI } from '../api';
import { getRole } from '../auth';

const clientes = ref([]);
const mostrarModal = ref(false);
const editando = ref(false);
const cargando = ref(false);
const clienteIdEdit = ref(null);

const isAdmin = computed(() => {
  return getRole() === 'admin';
});

const form = ref({
  nombre: '',
  nit: '',
  direccion: '',
  contactoNombre: '',
  contactoEmail: '',
  contactoTel: '',
  usuario: '',
  clave: ''
});

const cargarClientes = async () => {
    try {
        clientes.value = await listarClientesAPI();
    } catch (e) {
        console.error(e);
    }
};

const abrirModal = (cliente = null) => {
  if (cliente) {
    editando.value = true;
    clienteIdEdit.value = cliente.id;
    form.value = {
      nombre: cliente.nombre,
      nit: cliente.nit || '',
      direccion: cliente.direccion || '',
      contactoNombre: cliente.contactoNombre || '',
      contactoEmail: cliente.contactoEmail || '',
      contactoTel: cliente.contactoTel || '',
      usuario: cliente.usuarios && cliente.usuarios.length ? cliente.usuarios[0].email : '',
      clave: '' // No mostramos el hash
    };
  } else {
    editando.value = false;
    clienteIdEdit.value = null;
    form.value = {
      nombre: '', nit: '', direccion: '',
      contactoNombre: '', contactoEmail: '', contactoTel: '',
      usuario: '', clave: ''
    };
  }
  mostrarModal.value = true;
};

const cerrarModal = () => {
  mostrarModal.value = false;
};

const guardar = async () => {
  try {
    cargando.value = true;
    if (editando.value) {
      await actualizarClienteAPI(clienteIdEdit.value, form.value);
    } else {
      await crearClienteAPI(form.value);
    }
    await cargarClientes();
    cerrarModal();
  } catch (error) {
    alert('Error: ' + error.message);
  } finally {
    cargando.value = false;
  }
};

const confirmarEliminar = async (id) => {
  if (confirm('¿Estás seguro de eliminar este cliente? Esta acción no se puede deshacer.')) {
    try {
      await eliminarClienteAPI(id);
      await cargarClientes();
    } catch (error) {
      alert('Error al eliminar');
    }
  }
};

onMounted(() => {
    cargarClientes();
});
</script>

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

.btn-buscar {
  background-color: #ffe66d;
  color: #222;
  border: 1px solid #d8c200;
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
  transition: background-color 0.2s ease;
}

tbody tr:hover td {
  background-color: #eef4ff;
}

.btn-icon {
  background: none;
  border: none;
  font-size: 1.1rem;
  cursor: pointer;
  margin-right: 0.5rem;
  transition: transform 0.2s;
}

.btn-icon:hover {
    transform: scale(1.2);
}

/* Modales */
.modal-overlay {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.4);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
}

.modal-content {
  background: white;
  padding: 2.5rem;
  border-radius: 10px;
  width: 95%;
  max-width: 700px;
  max-height: 85vh;
  overflow-y: auto;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}

.modal-content h2 {
    margin-bottom: 2rem;
    color: #2c3e50;
}

.form-section {
  margin-bottom: 2rem;
  background: #fff;
}

.form-section h3 {
  font-size: 1rem;
  margin-bottom: 1.25rem;
  color: #2c3e50;
  border-left: 4px solid #212f55;
  padding-left: 0.75rem;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.4rem;
  font-weight: 600;
  font-size: 0.9rem;
  color: #555;
}

.form-group input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 1rem;
}

.security-section {
  background: #f7f9fc;
  padding: 1.5rem;
  border: 1px dashed #212f55;
  border-radius: 10px;
}

.section-desc {
  font-size: 0.85rem;
  color: #777;
  margin-bottom: 1.25rem;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2.5rem;
  border-top: 1px solid #eee;
  padding-top: 1.5rem;
}

.btn-cancel {
  background: #e9ecef;
  color: #495057;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
}

.btn-save {
  background: #212f55;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 16px;
  cursor: pointer;
  font-weight: 600;
}

.text-muted { color: #aaa; }
.text-center { text-align: center; padding: 3rem; }
</style>

