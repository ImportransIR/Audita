<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { obtenerRequisitos } from '@/api';
import { useTabla } from '@/components/useTabla';

const router = useRouter();
const requisitos = ref([]);
const cargando = ref(true);
const filtroTipo = ref('');

async function cargarDatos() {
  try {
    const data = await obtenerRequisitos();
    requisitos.value = data.map((r) => ({
      ...r,
      tipoTexto: r.tipo?.nombre || r.tipo || 'Sin tipo',
      cantidad: Number(r.cantidad ?? 0),
    }));
  } catch (error) {
    console.error('Error al cargar datos:', error);
  } finally {
    cargando.value = false;
  }
}

let intervalo = null;
onMounted(() => {
  cargarDatos();
  intervalo = setInterval(cargarDatos, 30000);
});
onUnmounted(() => {
  if (intervalo) clearInterval(intervalo);
});

const tipos = computed(() => {
  const m = new Map();
  for (const r of requisitos.value) m.set(r.tipoTexto, (m.get(r.tipoTexto) || 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
});
const totalCriterios = computed(() => requisitos.value.reduce((s, r) => s + r.cantidad, 0));

const { busqueda, orden, ordenarPor, resultado, iconoOrden } = useTabla(
  requisitos,
  (r) => [r.titulo, r.codigo, r.descripcion, r.tipoTexto],
  { extraFiltro: () => (r) => !filtroTipo.value || r.tipoTexto === filtroTipo.value }
);

const COLUMNAS = [
  { campo: 'titulo', texto: 'Requisito' },
  { campo: 'tipoTexto', texto: 'Tipo' },
  { campo: 'descripcion', texto: 'Descripción' },
  { campo: 'cantidad', texto: 'Criterios', clase: 'num' },
];

const irADetalleNorma = (req) => router.push(`/lex/requisito/${req.id}`);
</script>

<template>
  <section class="a-pagina">
    <header class="a-cabecera">
      <div>
        <h2>Requisitos</h2>
        <p>Normas, resoluciones y listas de chequeo con sus criterios de evaluación.</p>
      </div>
      <div class="a-cabecera-acciones">
        <button class="a-btn a-btn-primario" @click="router.push('/lex/requisito/nueva')">
          <font-awesome-icon :icon="['fas', 'plus']" /> Nuevo requisito
        </button>
      </div>
    </header>

    <div class="a-resumen">
      <div class="a-cifra">
        <span class="a-cifra-icono"><font-awesome-icon :icon="['fas', 'gavel']" /></span>
        <div><strong>{{ requisitos.length }}</strong><span>Requisitos</span></div>
      </div>
      <div class="a-cifra">
        <span class="a-cifra-icono"><font-awesome-icon :icon="['fas', 'layer-group']" /></span>
        <div><strong>{{ totalCriterios.toLocaleString('es-CO') }}</strong><span>Criterios en total</span></div>
      </div>
    </div>

    <div class="a-tarjeta a-tabla-caja">
      <div class="a-herramientas">
        <label class="a-buscador">
          <font-awesome-icon :icon="['fas', 'magnifying-glass']" />
          <input v-model="busqueda" type="search" placeholder="Buscar por nombre, código o descripción…" aria-label="Buscar" />
          <button v-if="busqueda" class="a-buscador-borrar" @click="busqueda = ''" aria-label="Borrar búsqueda">
            <font-awesome-icon :icon="['fas', 'xmark']" />
          </button>
        </label>
        <div class="a-segmentos" role="group" aria-label="Filtrar por tipo">
          <button :class="{ activo: !filtroTipo }" @click="filtroTipo = ''">Todos<small>{{ requisitos.length }}</small></button>
          <button v-for="[t, n] in tipos" :key="t" :class="{ activo: filtroTipo === t }" @click="filtroTipo = t">
            {{ t }}<small>{{ n }}</small>
          </button>
        </div>
      </div>

      <div class="a-tabla-scroll">
        <table class="a-tabla">
          <thead>
            <tr>
              <th v-for="c in COLUMNAS" :key="c.campo" class="ordenable" :class="[c.clase, { ordenado: orden.campo === c.campo }]"
                  @click="ordenarPor(c.campo)">
                {{ c.texto }} <font-awesome-icon :icon="['fas', iconoOrden(c.campo)]" class="orden" />
              </th>
              <th aria-label="Abrir"></th>
            </tr>
          </thead>
          <tbody v-if="cargando">
            <tr v-for="i in 6" :key="i"><td colspan="5"><div class="a-esqueleto" style="height: 22px"></div></td></tr>
          </tbody>
          <tbody v-else>
            <tr v-for="r in resultado" :key="r.uniqueKey || r.id" class="clic" tabindex="0"
                @click="irADetalleNorma(r)" @keydown.enter="irADetalleNorma(r)">
              <td data-etiqueta="Requisito" class="nombre">
                <span class="principal">{{ r.titulo || r.codigo || 'Sin nombre' }}</span>
                <span class="secundario" v-if="r.codigo">{{ r.codigo }}</span>
              </td>
              <td data-etiqueta="Tipo"><span class="tipo" :class="{ vacio: !r.cantidad }">{{ r.tipoTexto }}</span></td>
              <td data-etiqueta="Descripción" class="descripcion">
                <span :class="{ apagado: !r.descripcion }">{{ r.descripcion || 'Sin descripción' }}</span>
              </td>
              <td data-etiqueta="Criterios" class="num">
                <span :class="r.cantidad ? 'cantidad' : 'cantidad cero'">{{ r.cantidad }}</span>
              </td>
              <td class="acciones solo-escritorio"><font-awesome-icon :icon="['fas', 'chevron-right']" class="flecha" /></td>
            </tr>
          </tbody>
        </table>
        <div v-if="!cargando && !resultado.length" class="a-vacio">
          <font-awesome-icon :icon="['fas', 'inbox']" />
          <p><b>No hay requisitos</b> {{ busqueda || filtroTipo ? 'con esos filtros.' : 'todavía.' }}</p>
        </div>
      </div>
      <div class="a-pie-tabla" v-if="!cargando">Mostrando {{ resultado.length }} de {{ requisitos.length }} requisitos</div>
    </div>
  </section>
</template>

<style scoped>
.nombre { min-width: 220px; max-width: 340px; }
.descripcion { max-width: 520px; color: var(--texto-2); }
.descripcion span {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.tipo {
  display: inline-block;
  padding: 0.2rem 0.6rem;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--azul-600);
  background: var(--azul-100);
  white-space: nowrap;
}
.cantidad {
  display: inline-block;
  min-width: 2.4rem;
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
  text-align: center;
  font-weight: 700;
  background: #f1f4f9;
}
.cantidad.cero { color: var(--texto-3); font-weight: 500; }
@media (max-width: 760px) {
  .nombre, .descripcion { max-width: none; min-width: 0; }
}
</style>
