<template>
  <div class="contenedor">
    <div class="encabezado">
      <h2>Usuarios y Seguridad</h2>
      <button class="btn-nueva" @click="openCreate">Nuevo usuario</button>
    </div>

    <div class="tabla-contenedor">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(u, i) in usuarios" :key="u.id">
            <td>{{ i + 1 }}</td>
            <td>{{ u.nombre }}</td>
            <td>{{ u.email }}</td>
            <td>{{ u.rol }}</td>
            <td>
              <span :class="['pill', u.activo ? 'ok' : 'off']">
                {{ u.activo ? 'Activo' : 'Inactivo' }}
              </span>
            </td>
            <td>
              <button class="btn-action" @click="openEdit(u)">Editar</button>
              <button class="btn-action secondary" @click="toggleEstado(u)">
                {{ u.activo ? 'Desactivar' : 'Activar' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="showModal" class="modal-overlay">
      <div class="modal-content">
        <h3>{{ editing ? 'Editar usuario' : 'Crear usuario' }}</h3>

        <div class="form-group">
          <label>Nombre</label>
          <input v-model="form.nombre" />
        </div>
        <div class="form-group">
          <label>Email</label>
          <input v-model="form.email" type="email" />
        </div>
        <div class="form-group">
          <label>Rol</label>
          <select v-model.number="form.rolId">
            <option v-for="r in roles" :key="r.id" :value="r.id">{{ r.nombre }}</option>
          </select>
        </div>
        <div class="form-group">
          <label>Contraseña {{ editing ? '(opcional)' : '' }}</label>
          <input v-model="form.password" type="password" />
        </div>

        <p v-if="error" class="error">{{ error }}</p>

        <div class="actions">
          <button class="btn-action secondary" @click="closeModal">Cancelar</button>
          <button class="btn-action" @click="saveUser">Guardar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getToken } from '../auth';

const API_URL = import.meta.env.MODE === 'production'
  ? 'https://lex-backend-production.up.railway.app'
  : 'http://localhost:3000';

const usuarios = ref([]);
const roles = ref([]);
const showModal = ref(false);
const editing = ref(false);
const selectedId = ref(null);
const error = ref('');

const form = ref({
  nombre: '',
  email: '',
  password: '',
  rolId: null,
});

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${getToken()}`,
  };
}

async function cargar() {
  try {
    const [uRes, rRes] = await Promise.all([
      fetch(`${API_URL}/api/usuarios`, { headers: authHeaders() }),
      fetch(`${API_URL}/api/usuarios/roles`, { headers: authHeaders() }),
    ]);

    if (!uRes.ok) throw new Error('No se pudieron cargar usuarios');
    if (!rRes.ok) throw new Error('No se pudieron cargar roles');

    usuarios.value = await uRes.json();
    roles.value = await rRes.json();
  } catch (e) {
    error.value = e.message;
  }
}

function openCreate() {
  editing.value = false;
  selectedId.value = null;
  error.value = '';
  form.value = { nombre: '', email: '', password: '', rolId: roles.value[0]?.id || null };
  showModal.value = true;
}

function openEdit(u) {
  editing.value = true;
  selectedId.value = u.id;
  error.value = '';
  form.value = { nombre: u.nombre, email: u.email, password: '', rolId: u.rolId };
  showModal.value = true;
}

function closeModal() {
  showModal.value = false;
}

async function saveUser() {
  try {
    error.value = '';
    if (!form.value.nombre || !form.value.email || !form.value.rolId) {
      throw new Error('Completa nombre, email y rol');
    }
    if (!editing.value && !form.value.password) {
      throw new Error('La contraseña es obligatoria al crear usuario');
    }

    const payload = {
      nombre: form.value.nombre,
      email: form.value.email,
      rolId: form.value.rolId,
      ...(form.value.password ? { password: form.value.password } : {}),
    };

    const url = editing.value
      ? `${API_URL}/api/usuarios/${selectedId.value}`
      : `${API_URL}/api/usuarios`;
    const method = editing.value ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Error guardando usuario');

    closeModal();
    await cargar();
  } catch (e) {
    error.value = e.message;
  }
}

async function toggleEstado(u) {
  try {
    const nextActivo = !u.activo;
    const res = await fetch(`${API_URL}/api/usuarios/${u.id}/estado`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({
        activo: nextActivo,
        rolId: u.rolId,
      }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Error al cambiar estado');

    await cargar();
  } catch (e) {
    error.value = e.message;
  }
}

onMounted(cargar);
</script>

<style scoped>
.contenedor { padding: 2rem; background: #fdfdfd; min-height: 100vh; }
.encabezado { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
h2 { color: #2c3e50; }
.btn-nueva { background: #212f55; color: #fff; border: none; border-radius: 16px; padding: 0.5rem 1.2rem; cursor: pointer; }
.tabla-contenedor { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.1); border-radius: 10px; overflow: hidden; }
th, td { text-align: center; padding: 0.75rem; border-bottom: 1px solid #eee; }
th { background: #e0e5e9; }
.btn-action { background: #212f55; color: #fff; border: none; border-radius: 10px; padding: 0.35rem 0.8rem; margin: 0 .2rem; cursor: pointer; }
.btn-action.secondary { background: #ffe66d; color: #222; border: 1px solid #d8c200; }
.pill { padding: .25rem .6rem; border-radius: 999px; font-size: .82rem; }
.pill.ok { background: #d8f3dc; color: #1b5e20; }
.pill.off { background: #fde2e4; color: #8b1e1e; }
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.4); display: flex; justify-content: center; align-items: center; }
.modal-content { background: #fff; width: 92%; max-width: 520px; border-radius: 10px; padding: 1.25rem; }
.form-group { margin-bottom: .9rem; }
.form-group label { display: block; margin-bottom: .3rem; font-weight: 600; }
.form-group input, .form-group select { width: 100%; padding: .6rem; border: 1px solid #ccc; border-radius: 8px; }
.actions { display: flex; justify-content: flex-end; gap: .5rem; margin-top: 1rem; }
.error { color: #b42318; }
</style>
