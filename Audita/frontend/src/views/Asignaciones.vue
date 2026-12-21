<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { obtenerAsignaciones } from "@/api";
import { useTabla } from "@/components/useTabla";

const router = useRouter();
const asignaciones = ref([]);
const cargando = ref(true);
const error = ref("");
const filtroEstado = ref("");

async function cargarDatos() {
  try {
    asignaciones.value = await obtenerAsignaciones();
    error.value = "";
  } catch (e) {
    console.error("Error al cargar datos:", e);
    error.value = "No se pudieron cargar las asignaciones. Intenta de nuevo en unos segundos.";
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

const ESTADOS = ["Sin iniciar", "En proceso", "Terminado"];
const conteo = computed(() => {
  const r = { "": asignaciones.value.length };
  for (const e of ESTADOS) r[e] = 0;
  for (const a of asignaciones.value) r[a.estado] = (r[a.estado] || 0) + 1;
  return r;
});

const { busqueda, orden, ordenarPor, resultado, iconoOrden } = useTabla(
  asignaciones,
  (a) => [a.cliente, a.norma, a.evaluador, a.estado],
  { campo: "fecha", dir: -1, extraFiltro: () => (a) => !filtroEstado.value || a.estado === filtroEstado.value }
);

const COLUMNAS = [
  { campo: "cliente", texto: "Cliente" },
  { campo: "norma", texto: "Requisito" },
  { campo: "evaluador", texto: "Evaluador" },
  { campo: "fecha", texto: "Fecha" },
  { campo: "estado", texto: "Estado" },
];

const claseEstado = (e) => (e === "Terminado" ? "cumple" : e === "En proceso" ? "proceso" : "pendiente");
const fecha = (f) =>
  f ? new Date(f).toLocaleDateString("es-CO", { day: "numeric", month: "short", year: "numeric" }) : "—";

async function irAEvaluacion(id) {
  try {
    const res = await fetch(`/api/evaluacion/${id}/progreso`);
    if (!res.ok) throw new Error("No se pudo obtener el progreso");
    const { articuloId } = await res.json();
    router.push({ path: `/lex/evaluacion/${id}`, query: { a: articuloId } });
  } catch (e) {
    console.error("Error obteniendo el progreso:", e);
    router.push(`/lex/evaluacion/${id}`);
  }
}
</script>

<template>
  <section class="a-pagina">
    <header class="a-cabecera">
      <div>
        <h2>Asignaciones</h2>
        <p>Auditorías asignadas a cada cliente. Haz clic en una para abrirla.</p>
      </div>
      <div class="a-cabecera-acciones">
        <button class="a-btn a-btn-secundario" @click="router.push('/lex/importar')">
          <font-awesome-icon :icon="['fas', 'file-arrow-up']" /> Cargar Excel
        </button>
        <button class="a-btn a-btn-primario" @click="router.push('/lex/asignaciones/nueva')">
          <font-awesome-icon :icon="['fas', 'plus']" /> Nueva asignación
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
          <input v-model="busqueda" type="search" placeholder="Buscar cliente, requisito o evaluador…" aria-label="Buscar" />
          <button v-if="busqueda" class="a-buscador-borrar" @click="busqueda = ''" aria-label="Borrar búsqueda">
            <font-awesome-icon :icon="['fas', 'xmark']" />
          </button>
        </label>
        <div class="a-segmentos" role="group" aria-label="Filtrar por estado">
          <button :class="{ activo: !filtroEstado }" @click="filtroEstado = ''">Todas<small>{{ conteo[''] }}</small></button>
          <button v-for="e in ESTADOS" :key="e" :class="{ activo: filtroEstado === e }" @click="filtroEstado = e">
            {{ e }}<small>{{ conteo[e] }}</small>
          </button>
        </div>
      </div>

      <div class="a-tabla-scroll">
        <table class="a-tabla">
          <thead>
            <tr>
              <th v-for="c in COLUMNAS" :key="c.campo" class="ordenable"
                  :class="{ ordenado: orden.campo === c.campo }" @click="ordenarPor(c.campo)"
                  :aria-sort="orden.campo === c.campo ? (orden.dir === 1 ? 'ascending' : 'descending') : 'none'">
                {{ c.texto }} <font-awesome-icon :icon="['fas', iconoOrden(c.campo)]" class="orden" />
              </th>
              <th aria-label="Abrir"></th>
            </tr>
          </thead>
          <tbody v-if="cargando">
            <tr v-for="i in 6" :key="i">
              <td colspan="6"><div class="a-esqueleto" style="height: 22px"></div></td>
            </tr>
          </tbody>
          <tbody v-else>
            <tr v-for="a in resultado" :key="a.id" class="clic" tabindex="0"
                @click="irAEvaluacion(a.id)" @keydown.enter="irAEvaluacion(a.id)">
              <td data-etiqueta="Cliente" class="principal">{{ a.cliente }}</td>
              <td data-etiqueta="Requisito" class="requisito">{{ a.norma }}</td>
              <td data-etiqueta="Evaluador">{{ a.evaluador || "—" }}</td>
              <td data-etiqueta="Fecha" class="sin-salto">{{ fecha(a.fecha) }}</td>
              <td data-etiqueta="Estado"><span :class="`a-chip a-chip-${claseEstado(a.estado)}`">{{ a.estado }}</span></td>
              <td class="acciones solo-escritorio"><font-awesome-icon :icon="['fas', 'chevron-right']" class="flecha" /></td>
            </tr>
          </tbody>
        </table>
        <div v-if="!cargando && !resultado.length" class="a-vacio">
          <font-awesome-icon :icon="['fas', 'inbox']" />
          <p><b>No hay asignaciones</b> {{ busqueda || filtroEstado ? "con esos filtros." : "todavía." }}</p>
        </div>
      </div>
      <div class="a-pie-tabla" v-if="!cargando">
        Mostrando {{ resultado.length }} de {{ asignaciones.length }} asignaciones
      </div>
    </div>
  </section>
</template>

<style scoped>
.requisito { max-width: 420px; }
.sin-salto { white-space: nowrap; }
</style>
