<script setup>
import { ref, computed, onMounted } from 'vue';
import { API_URL } from '../config/api';
import { descargarArchivo } from '../api/archivos';
import { useTabla } from '@/components/useTabla';

const reportes = ref([]);
const cargando = ref(true);
const error = ref('');
const generando = ref(null); // id del reporte que se está generando
const filtroCliente = ref('');

onMounted(async () => {
  try {
    const res = await fetch(`${API_URL}/api/reportes`);
    if (!res.ok) throw new Error('No se pudieron obtener los reportes');
    const data = await res.json();
    reportes.value = data.map((r) => ({
      id: r.id,
      cliente: r.cliente?.nombre ?? '',
      requisito: r.requisito?.nombre ?? '',
      fecha: r.fecha,
    }));
  } catch (e) {
    console.error('Error cargando reportes:', e);
    error.value = 'No se pudieron cargar los reportes. Intenta de nuevo en unos segundos.';
  } finally {
    cargando.value = false;
  }
});

const clientes = computed(() => [...new Set(reportes.value.map((r) => r.cliente))].sort((a, b) => a.localeCompare(b, 'es')));

const { busqueda, orden, ordenarPor, resultado, iconoOrden } = useTabla(
  reportes,
  (r) => [r.cliente, r.requisito],
  { campo: 'fecha', dir: -1, extraFiltro: () => (r) => !filtroCliente.value || r.cliente === filtroCliente.value }
);

const COLUMNAS = [
  { campo: 'cliente', texto: 'Cliente' },
  { campo: 'requisito', texto: 'Requisito evaluado' },
  { campo: 'fecha', texto: 'Fecha' },
];

const fecha = (f) =>
  f ? new Date(f).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

// El PDF se descarga con la sesión del usuario (la API ya no es pública)
async function descargar(id) {
  if (generando.value) return;
  generando.value = id;
  try {
    await descargarArchivo(`/api/reportes/${id}/descargar`, `informe-evaluacion-${id}.pdf`);
  } finally {
    generando.value = null;
  }
}
</script>

<template>
  <section class="a-pagina">
    <header class="a-cabecera">
      <div>
        <h2>Reportes</h2>
        <p>Informes de evaluación listos para descargar en PDF.</p>
      </div>
    </header>

    <p v-if="error" class="a-error" role="alert">
      <font-awesome-icon :icon="['fas', 'triangle-exclamation']" /> {{ error }}
    </p>

    <div class="a-tarjeta a-tabla-caja">
      <div class="a-herramientas">
        <label class="a-buscador">
          <font-awesome-icon :icon="['fas', 'magnifying-glass']" />
          <input v-model="busqueda" type="search" placeholder="Buscar cliente o requisito…" aria-label="Buscar" />
          <button v-if="busqueda" class="a-buscador-borrar" @click="busqueda = ''" aria-label="Borrar búsqueda">
            <font-awesome-icon :icon="['fas', 'xmark']" />
          </button>
        </label>
        <div class="a-campo filtro-cliente">
          <select v-model="filtroCliente" aria-label="Filtrar por cliente">
            <option value="">Todos los clientes</option>
            <option v-for="c in clientes" :key="c" :value="c">{{ c }}</option>
          </select>
        </div>
      </div>

      <div class="a-tabla-scroll">
        <table class="a-tabla">
          <thead>
            <tr>
              <th v-for="c in COLUMNAS" :key="c.campo" class="ordenable"
                  :class="{ ordenado: orden.campo === c.campo }" @click="ordenarPor(c.campo)">
                {{ c.texto }} <font-awesome-icon :icon="['fas', iconoOrden(c.campo)]" class="orden" />
              </th>
              <th class="acciones">Informe</th>
            </tr>
          </thead>
          <tbody v-if="cargando">
            <tr v-for="i in 6" :key="i"><td colspan="4"><div class="a-esqueleto" style="height: 22px"></div></td></tr>
          </tbody>
          <tbody v-else>
            <tr v-for="r in resultado" :key="r.id">
              <td data-etiqueta="Cliente" class="principal">{{ r.cliente }}</td>
              <td data-etiqueta="Requisito evaluado" class="requisito">
                <span class="doc">
                  <font-awesome-icon :icon="['fas', 'file-pdf']" class="doc-icono" />
                  {{ r.requisito }}
                </span>
              </td>
              <td data-etiqueta="Fecha" class="sin-salto">{{ fecha(r.fecha) }}</td>
              <td class="acciones">
                <button class="a-btn a-btn-secundario a-btn-chico" :disabled="generando !== null" @click="descargar(r.id)">
                  <font-awesome-icon :icon="['fas', generando === r.id ? 'spinner' : 'download']" :spin="generando === r.id" />
                  {{ generando === r.id ? 'Generando…' : 'Descargar PDF' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="!cargando && !resultado.length" class="a-vacio">
          <font-awesome-icon :icon="['fas', 'inbox']" />
          <p><b>No hay reportes</b> {{ busqueda || filtroCliente ? 'con esos filtros.' : 'todavía.' }}</p>
        </div>
      </div>
      <div class="a-pie-tabla" v-if="!cargando">Mostrando {{ resultado.length }} de {{ reportes.length }} reportes</div>
    </div>
  </section>
</template>

<style scoped>
.requisito { max-width: 520px; }
.sin-salto { white-space: nowrap; }
.doc { display: inline-flex; gap: 0.6rem; align-items: flex-start; }
.doc-icono { color: #d14343; margin-top: 0.15rem; flex: none; }
.filtro-cliente select { min-width: 220px; padding: 0.55rem 0.8rem; }
@media (max-width: 760px) {
  .filtro-cliente, .filtro-cliente select { width: 100%; }
}
</style>
