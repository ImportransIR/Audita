<template>
  <section class="a-pagina">
    <header class="a-cabecera">
      <div>
        <h2>Usuarios</h2>
        <p>Personas que pueden entrar a AUDITA y lo que pueden hacer.</p>
      </div>
      <div class="a-cabecera-acciones">
        <button class="a-btn a-btn-primario" @click="openCreate">
          <font-awesome-icon :icon="['fas', 'user-plus']" /> Nuevo usuario
        </button>
      </div>
    </header>

    <p v-if="error" class="a-error" role="alert">
      <font-awesome-icon :icon="['fas', 'triangle-exclamation']" /> {{ error }}
    </p>

    <div class="a-tarjeta a-tabla-caja">
      <div class="a-herramientas">
        <label class="a-buscador">
          <font-awesome-icon :icon="['fas', 'magnifying-glass']" />
          <input v-model="busqueda" type="search" placeholder="Buscar por nombre, correo o rol…" aria-label="Buscar" />
          <button v-if="busqueda" class="a-buscador-borrar" @click="busqueda = ''" aria-label="Borrar búsqueda">
            <font-awesome-icon :icon="['fas', 'xmark']" />
          </button>
        </label>
        <div class="a-segmentos" role="group" aria-label="Filtrar por estado">
          <button :class="{ activo: !filtroEstado }" @click="filtroEstado = ''">Todos<small>{{ usuarios.length }}</small></button>
          <button :class="{ activo: filtroEstado === 'activo' }" @click="filtroEstado = 'activo'">Activos<small>{{ activos }}</small></button>
          <button :class="{ activo: filtroEstado === 'inactivo' }" @click="filtroEstado = 'inactivo'">Inactivos<small>{{ usuarios.length - activos }}</small></button>
        </div>
      </div>

      <div class="a-tabla-scroll">
        <table class="a-tabla">
          <thead>
            <tr>
              <th v-for="c in COLUMNAS" :key="c.campo" class="ordenable" :class="{ ordenado: orden.campo === c.campo }"
                  @click="ordenarPor(c.campo)">
                {{ c.texto }} <font-awesome-icon :icon="['fas', iconoOrden(c.campo)]" class="orden" />
              </th>
              <th class="acciones">Acciones</th>
            </tr>
          </thead>
          <tbody v-if="cargando">
            <tr v-for="i in 4" :key="i"><td colspan="4"><div class="a-esqueleto" style="height: 22px"></div></td></tr>
          </tbody>
          <tbody v-else>
            <tr v-for="u in resultado" :key="u.id" :class="{ inactivo: !u.activo }">
              <td data-etiqueta="Usuario">
                <span class="persona">
                  <span class="avatar">{{ iniciales(u.nombre) }}</span>
                  <span>
                    <span class="principal">{{ u.nombre }} <small v-if="yo && yo.email === u.email" class="tu">Tú</small></span>
                    <span class="secundario">{{ u.email }}</span>
                  </span>
                </span>
              </td>
              <td data-etiqueta="Rol"><span class="rol">{{ u.rol }}</span></td>
              <td data-etiqueta="Estado">
                <span :class="['a-chip', u.activo ? 'a-chip-cumple' : 'a-chip-pendiente']">{{ u.activo ? 'Activo' : 'Inactivo' }}</span>
              </td>
              <td class="acciones">
                <button class="a-btn a-btn-secundario a-btn-chico" @click="openEdit(u)">
                  <font-awesome-icon :icon="['fas', 'pen']" /> Editar
                </button>
                <button class="a-btn a-btn-fantasma a-btn-chico" :class="{ peligro: u.activo }" @click="toggleEstado(u)">
                  <font-awesome-icon :icon="['fas', u.activo ? 'user-slash' : 'user-check']" />
                  {{ u.activo ? 'Desactivar' : 'Activar' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="!cargando && !resultado.length" class="a-vacio">
          <font-awesome-icon :icon="['fas', 'inbox']" />
          <p><b>No hay usuarios</b> con esos filtros.</p>
        </div>
      </div>
      <div class="a-pie-tabla" v-if="!cargando">Mostrando {{ resultado.length }} de {{ usuarios.length }} usuarios</div>
    </div>

    <div v-if="showModal" class="a-modal-fondo" @click.self="closeModal">
      <form class="a-modal" @submit.prevent="saveUser" role="dialog" aria-modal="true">
        <div class="a-modal-cabeza">
          <h3>{{ editing ? 'Editar usuario' : 'Nuevo usuario' }}</h3>
          <button type="button" class="a-btn-icono" @click="closeModal" aria-label="Cerrar">
            <font-awesome-icon :icon="['fas', 'xmark']" />
          </button>
        </div>
        <div class="a-modal-cuerpo">
          <div class="a-campos">
            <div class="a-campo ancho">
              <label for="usu-nombre">Nombre completo</label>
              <input id="usu-nombre" v-model="form.nombre" />
            </div>
            <div class="a-campo ancho">
              <label for="usu-email">Correo</label>
              <input id="usu-email" v-model="form.email" type="email" autocomplete="off" />
            </div>
            <div class="a-campo">
              <label for="usu-rol">Rol</label>
              <select id="usu-rol" v-model.number="form.rolId">
                <option v-for="r in roles" :key="r.id" :value="r.id">{{ r.nombre }}</option>
              </select>
            </div>
            <div class="a-campo">
              <label for="usu-clave">Contraseña {{ editing ? '(opcional)' : '' }}</label>
              <input id="usu-clave" v-model="form.password" type="password" autocomplete="new-password"
                     :placeholder="editing ? 'Déjala vacía para no cambiarla' : ''" />
            </div>
          </div>
          <p v-if="errorForm" class="a-error" role="alert">
            <font-awesome-icon :icon="['fas', 'triangle-exclamation']" /> {{ errorForm }}
          </p>
        </div>
        <div class="a-modal-pie">
          <button type="button" class="a-btn a-btn-secundario" @click="closeModal">Cancelar</button>
          <button type="submit" class="a-btn a-btn-primario" :disabled="guardando">
            <font-awesome-icon v-if="guardando" :icon="['fas', 'spinner']" spin />
            {{ guardando ? 'Guardando…' : 'Guardar' }}
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { getToken } from '../auth';
import { API_URL } from '../config/api';
import { useTabla } from '@/components/useTabla';
import { getUser } from '../auth';

const usuarios = ref([]);
const roles = ref([]);
const showModal = ref(false);
const editing = ref(false);
const selectedId = ref(null);
const error = ref('');
const errorForm = ref('');
const cargando = ref(true);
const guardando = ref(false);
const filtroEstado = ref('');
const yo = getUser();

const { busqueda, orden, ordenarPor, resultado, iconoOrden } = useTabla(
  usuarios,
  (u) => [u.nombre, u.email, u.rol],
  { campo: 'nombre', extraFiltro: () => (u) => !filtroEstado.value || (filtroEstado.value === 'activo') === !!u.activo }
);
const COLUMNAS = [
  { campo: 'nombre', texto: 'Usuario' },
  { campo: 'rol', texto: 'Rol' },
  { campo: 'activo', texto: 'Estado' },
];
const activos = computed(() => usuarios.value.filter((u) => u.activo).length);
const iniciales = (n) => {
  const p = String(n || '').trim().split(/\s+/).filter(Boolean);
  return ((p[0]?.[0] || '') + (p[1]?.[0] || '')).toUpperCase() || '?';
};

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
  } finally {
    cargando.value = false;
  }
}

function openCreate() {
  editing.value = false;
  selectedId.value = null;
  errorForm.value = '';
  form.value = { nombre: '', email: '', password: '', rolId: roles.value[0]?.id || null };
  showModal.value = true;
}

function openEdit(u) {
  editing.value = true;
  selectedId.value = u.id;
  errorForm.value = '';
  form.value = { nombre: u.nombre, email: u.email, password: '', rolId: u.rolId };
  showModal.value = true;
}

function closeModal() {
  showModal.value = false;
}

async function saveUser() {
  if (guardando.value) return;
  guardando.value = true;
  try {
    errorForm.value = '';
    if (!form.value.nombre || !form.value.email || !form.value.rolId) {
      throw new Error('Completa nombre, correo y rol.');
    }
    if (!editing.value && !form.value.password) {
      throw new Error('La contraseña es obligatoria al crear un usuario.');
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
    errorForm.value = e.message;
  } finally {
    guardando.value = false;
  }
}

async function toggleEstado(u) {
  const accion = u.activo ? 'desactivar' : 'activar';
  if (!confirm(`¿Seguro que quieres ${accion} a ${u.nombre}?`)) return;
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
.persona { display: flex; align-items: center; gap: 0.75rem; }
.avatar {
  flex: none;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 0.82rem;
  color: var(--azul-900);
  background: linear-gradient(135deg, #c9ec8f, var(--lima));
}
.inactivo .avatar { background: #e5e9f0; color: var(--texto-3); }
.inactivo .principal { color: var(--texto-3); }
.tu {
  margin-left: 0.3rem;
  padding: 0.05rem 0.4rem;
  border-radius: 5px;
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--azul-600);
  background: var(--azul-100);
}
.rol {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--texto-2);
}
.acciones .a-btn + .a-btn { margin-left: 0.35rem; }
.a-btn-fantasma.peligro:hover { background: var(--nocumple-suave); color: var(--nocumple); }
</style>
