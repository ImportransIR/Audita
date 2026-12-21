<template>
  <section class="a-pagina">
    <header class="a-cabecera">
      <div>
        <h2>Clientes</h2>
        <p>Empresas a las que se les hacen auditorías y sus datos de contacto.</p>
      </div>
      <div class="a-cabecera-acciones">
        <button class="a-btn a-btn-primario" @click="abrirModal(null)">
          <font-awesome-icon :icon="['fas', 'plus']" /> Nuevo cliente
        </button>
      </div>
    </header>

    <div class="a-tarjeta a-tabla-caja">
      <div class="a-herramientas">
        <label class="a-buscador">
          <font-awesome-icon :icon="['fas', 'magnifying-glass']" />
          <input v-model="busqueda" type="search" placeholder="Buscar por nombre, NIT, correo o teléfono…" aria-label="Buscar" />
          <button v-if="busqueda" class="a-buscador-borrar" @click="busqueda = ''" aria-label="Borrar búsqueda">
            <font-awesome-icon :icon="['fas', 'xmark']" />
          </button>
        </label>
      </div>

      <div class="a-tabla-scroll">
        <table class="a-tabla">
          <thead>
            <tr>
              <th v-for="c in COLUMNAS" :key="c.campo" class="ordenable" :class="{ ordenado: orden.campo === c.campo }"
                  @click="ordenarPor(c.campo)">
                {{ c.texto }} <font-awesome-icon :icon="['fas', iconoOrden(c.campo)]" class="orden" />
              </th>
              <th>Acceso al sistema</th>
              <th class="acciones">Acciones</th>
            </tr>
          </thead>
          <tbody v-if="cargandoLista">
            <tr v-for="i in 5" :key="i"><td colspan="6"><div class="a-esqueleto" style="height: 22px"></div></td></tr>
          </tbody>
          <tbody v-else>
            <tr v-for="cliente in resultado" :key="cliente.id">
              <td data-etiqueta="Cliente">
                <span class="cliente">
                  <span class="inicial">{{ (cliente.nombre || '?').charAt(0) }}</span>
                  <span>
                    <span class="principal">{{ cliente.nombre }}</span>
                    <span class="secundario" v-if="cliente.contactoNombre">{{ cliente.contactoNombre }}</span>
                  </span>
                </span>
              </td>
              <td data-etiqueta="NIT" :class="{ apagado: !cliente.nit }">{{ cliente.nit || '—' }}</td>
              <td data-etiqueta="Contacto">
                <span v-if="cliente.contactoEmail" class="dato">
                  <font-awesome-icon :icon="['fas', 'envelope']" /> {{ cliente.contactoEmail }}
                </span>
                <span v-if="cliente.contactoTel" class="dato">
                  <font-awesome-icon :icon="['fas', 'phone']" /> {{ cliente.contactoTel }}
                </span>
                <span v-if="!cliente.contactoEmail && !cliente.contactoTel" class="apagado">—</span>
              </td>
              <td data-etiqueta="Acceso al sistema">
                <span v-if="cliente.usuarios && cliente.usuarios.length" class="a-chip a-chip-cumple">
                  {{ cliente.usuarios[0].email }}
                </span>
                <span v-else class="a-chip a-chip-pendiente">Sin usuario</span>
              </td>
              <td class="acciones">
                <button class="a-btn-icono" @click="abrirModal(cliente)" title="Editar" aria-label="Editar cliente">
                  <font-awesome-icon :icon="['fas', 'pen']" />
                </button>
                <button class="a-btn-icono peligro" @click="confirmarEliminar(cliente)" title="Eliminar" aria-label="Eliminar cliente">
                  <font-awesome-icon :icon="['fas', 'trash']" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="!cargandoLista && !resultado.length" class="a-vacio">
          <font-awesome-icon :icon="['fas', 'inbox']" />
          <p><b>No hay clientes</b> {{ busqueda ? 'que coincidan con la búsqueda.' : 'registrados.' }}</p>
        </div>
      </div>
      <div class="a-pie-tabla" v-if="!cargandoLista">Mostrando {{ resultado.length }} de {{ clientes.length }} clientes</div>
    </div>

    <!-- Formulario -->
    <div v-if="mostrarModal" class="a-modal-fondo" @click.self="cerrarModal">
      <form class="a-modal" @submit.prevent="guardar" role="dialog" aria-modal="true">
        <div class="a-modal-cabeza">
          <h3>{{ editando ? 'Editar cliente' : 'Nuevo cliente' }}</h3>
          <button type="button" class="a-btn-icono" @click="cerrarModal" aria-label="Cerrar">
            <font-awesome-icon :icon="['fas', 'xmark']" />
          </button>
        </div>

        <div class="a-modal-cuerpo">
          <p class="a-grupo-form">Información general</p>
          <div class="a-campos">
            <div class="a-campo ancho">
              <label for="cli-nombre">Nombre del cliente *</label>
              <input id="cli-nombre" v-model="form.nombre" required placeholder="Ej: Acerías S.A." />
            </div>
            <div class="a-campo">
              <label for="cli-nit">NIT</label>
              <input id="cli-nit" v-model="form.nit" placeholder="900.123.456-1" />
            </div>
            <div class="a-campo">
              <label for="cli-dir">Dirección</label>
              <input id="cli-dir" v-model="form.direccion" placeholder="Calle 123 # 45-67" />
            </div>
          </div>

          <p class="a-grupo-form">Contacto</p>
          <div class="a-campos">
            <div class="a-campo ancho">
              <label for="cli-contacto">Nombre del contacto</label>
              <input id="cli-contacto" v-model="form.contactoNombre" placeholder="Nombre completo" />
            </div>
            <div class="a-campo">
              <label for="cli-email">Correo</label>
              <input id="cli-email" v-model="form.contactoEmail" type="email" placeholder="correo@ejemplo.com" />
            </div>
            <div class="a-campo">
              <label for="cli-tel">Teléfono</label>
              <input id="cli-tel" v-model="form.contactoTel" placeholder="+57 321…" />
            </div>
          </div>

          <template v-if="isAdmin">
            <p class="a-grupo-form">
              Acceso al sistema
              <small>Credenciales para que el cliente entre a la plataforma.</small>
            </p>
            <div class="a-campos">
              <div class="a-campo">
                <label for="cli-usuario">Correo de acceso</label>
                <input id="cli-usuario" v-model="form.usuario" type="email" placeholder="usuario@empresa.com" autocomplete="off" />
              </div>
              <div class="a-campo">
                <label for="cli-clave">Contraseña {{ editando ? '(opcional)' : '' }}</label>
                <input id="cli-clave" v-model="form.clave" type="password" placeholder="••••••••" autocomplete="new-password" />
              </div>
            </div>
          </template>

          <p v-if="errorForm" class="a-error" role="alert">
            <font-awesome-icon :icon="['fas', 'triangle-exclamation']" /> {{ errorForm }}
          </p>
        </div>

        <div class="a-modal-pie">
          <button type="button" class="a-btn a-btn-secundario" @click="cerrarModal">Cancelar</button>
          <button type="submit" class="a-btn a-btn-primario" :disabled="cargando">
            <font-awesome-icon v-if="cargando" :icon="['fas', 'spinner']" spin />
            {{ cargando ? 'Guardando…' : 'Guardar cliente' }}
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { listarClientesAPI, crearClienteAPI, actualizarClienteAPI, eliminarClienteAPI } from '../api';
import { getRole } from '../auth';
import { useTabla } from '@/components/useTabla';

const clientes = ref([]);
const cargandoLista = ref(true);
const mostrarModal = ref(false);
const editando = ref(false);
const cargando = ref(false);
const clienteIdEdit = ref(null);
const errorForm = ref('');

const isAdmin = computed(() => getRole() === 'admin');

const formVacio = () => ({
  nombre: '', nit: '', direccion: '',
  contactoNombre: '', contactoEmail: '', contactoTel: '',
  usuario: '', clave: '',
});
const form = ref(formVacio());

const { busqueda, orden, ordenarPor, resultado, iconoOrden } = useTabla(
  clientes,
  (c) => [c.nombre, c.nit, c.contactoNombre, c.contactoEmail, c.contactoTel, c.usuarios?.[0]?.email],
  { campo: 'nombre' }
);

const COLUMNAS = [
  { campo: 'nombre', texto: 'Cliente' },
  { campo: 'nit', texto: 'NIT' },
  { campo: 'contactoEmail', texto: 'Contacto' },
];

const cargarClientes = async () => {
  try {
    clientes.value = await listarClientesAPI();
  } catch (e) {
    console.error(e);
  } finally {
    cargandoLista.value = false;
  }
};

const abrirModal = (cliente = null) => {
  errorForm.value = '';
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
      clave: '', // No mostramos el hash
    };
  } else {
    editando.value = false;
    clienteIdEdit.value = null;
    form.value = formVacio();
  }
  mostrarModal.value = true;
};

const cerrarModal = () => {
  mostrarModal.value = false;
};

const guardar = async () => {
  try {
    cargando.value = true;
    errorForm.value = '';
    if (editando.value) {
      await actualizarClienteAPI(clienteIdEdit.value, form.value);
    } else {
      await crearClienteAPI(form.value);
    }
    await cargarClientes();
    cerrarModal();
  } catch (error) {
    errorForm.value = error.message || 'No se pudo guardar el cliente.';
  } finally {
    cargando.value = false;
  }
};

const confirmarEliminar = async (cliente) => {
  if (confirm(`¿Eliminar el cliente «${cliente.nombre}»? Esta acción no se puede deshacer.`)) {
    try {
      await eliminarClienteAPI(cliente.id);
      await cargarClientes();
    } catch (error) {
      alert('No se pudo eliminar el cliente. Puede que tenga auditorías asociadas.');
    }
  }
};

onMounted(cargarClientes);
</script>

<style scoped>
.cliente { display: flex; align-items: center; gap: 0.75rem; }
.inicial {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  font-weight: 700;
  color: var(--azul-600);
  background: var(--azul-100);
}
.dato {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.86rem;
  color: var(--texto-2);
  white-space: nowrap;
}
.dato svg { font-size: 0.72rem; color: var(--texto-3); }
</style>
