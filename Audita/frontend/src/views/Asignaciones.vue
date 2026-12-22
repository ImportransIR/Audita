<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { obtenerAsignaciones } from "@/api";
import { useTabla } from "@/components/useTabla";
import { recordar, guardarEnMemoria } from "@/components/memoria";

const router = useRouter();
// Lo de la vez anterior aparece al instante; lo nuevo llega por detrás
const anteriores = recordar("asignaciones");
const asignaciones = ref(anteriores || []);
const cargando = ref(!anteriores);
const error = ref("");
const filtroEstado = ref("");

async function cargarDatos() {
  try {
    asignaciones.value = await obtenerAsignaciones();
    guardarEnMemoria("asignaciones", asignaciones.value);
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
        <!-- Celular: tarjetas compactas -->
        <ul class="fichas">
          <template v-if="cargando">
            <li v-for="i in 5" :key="'e' + i" class="ficha-esqueleto"><div class="a-esqueleto" style="height: 58px"></div></li>
          </template>
          <template v-else>
          <li v-for="a in resultado" :key="'f' + a.id">
            <button class="ficha" @click="irAEvaluacion(a.id)">
              <span class="ficha-inicial" :class="claseEstado(a.estado)">{{ (a.cliente || "?").charAt(0).toUpperCase() }}</span>
              <span class="ficha-cuerpo">
                <span class="ficha-arriba">
                  <strong>{{ a.cliente }}</strong>
                  <span :class="`a-chip a-chip-${claseEstado(a.estado)}`">{{ a.estado }}</span>
                </span>
                <span class="ficha-req">{{ a.norma }}</span>
                <span class="ficha-meta">
                  <span><font-awesome-icon :icon="['fas', 'user']" /> {{ a.evaluador || "Sin evaluador" }}</span>
                  <span><font-awesome-icon :icon="['fas', 'calendar-days']" /> {{ fecha(a.fecha) }}</span>
                </span>
              </span>
              <font-awesome-icon :icon="['fas', 'chevron-right']" class="ficha-flecha" />
            </button>
          </li>
          </template>
        </ul>
        <div v-if="!cargando && !resultado.length" class="a-vacio">
          <font-awesome-icon :icon="['fas', 'inbox']" />
          <p><b>No hay asignaciones</b> {{ busqueda || filtroEstado ? "con esos filtros." : "todavía." }}</p>
        </div>
      </div>
      <div class="a-pie-tabla" v-if="!cargando">
        Mostrando {{ resultado.length }} de {{ asignaciones.length }} asignaciones
      </div>
    </div>

    <button class="fab" @click="router.push('/lex/asignaciones/nueva')" aria-label="Nueva asignación">
      <font-awesome-icon :icon="['fas', 'plus']" />
    </button>
  </section>
</template>

<style scoped>
.requisito { max-width: 420px; }
.sin-salto { white-space: nowrap; }
.fichas, .fab { display: none; }

@media (max-width: 960px) {
  .a-cabecera-acciones { display: none; }
  .a-cabecera p { display: none; }
  .a-tabla { display: none; }
  .fichas { display: block; list-style: none; margin: 0; padding: 0.3rem 0.5rem; }
  .ficha-esqueleto { padding: 0.4rem 0.5rem; }
  .ficha {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 0.8rem;
    padding: 0.85rem 0.6rem;
    border: none;
    border-bottom: 1px solid var(--borde);
    background: none;
    text-align: left;
    font: inherit;
    color: var(--texto);
    cursor: pointer;
    border-radius: 12px;
    -webkit-tap-highlight-color: transparent;
    transition: background-color 0.15s ease;
  }
  .fichas li:last-child .ficha { border-bottom: none; }
  .ficha:active { background: var(--azul-100, #eef3fc); }
  .ficha-inicial {
    flex: none;
    width: 42px;
    height: 42px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    font-weight: 700;
    font-size: 1.05rem;
    color: var(--pendiente);
    background: var(--pendiente-suave);
  }
  .ficha-inicial.cumple { color: var(--cumple); background: var(--cumple-suave); }
  .ficha-inicial.proceso { color: var(--azul-500, #2f5bb7); background: var(--azul-100, #eef3fc); }
  .ficha-cuerpo { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 0.18rem; }
  .ficha-arriba { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; }
  .ficha-arriba strong {
    font-size: 0.98rem;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .ficha-arriba .a-chip { flex: none; font-size: 0.7rem; }
  .ficha-req {
    font-size: 0.86rem;
    color: var(--texto-2);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .ficha-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.15rem 0.9rem;
    font-size: 0.76rem;
    color: var(--texto-3);
  }
  .ficha-meta svg { font-size: 0.7rem; margin-right: 0.15rem; opacity: 0.8; }
  .ficha-flecha { flex: none; font-size: 0.8rem; color: var(--borde-fuerte); }

  .fab {
    display: grid;
    place-items: center;
    position: fixed;
    right: 1.1rem;
    bottom: calc(64px + env(safe-area-inset-bottom) + 1rem);
    z-index: 100;
    width: 58px;
    height: 58px;
    border: none;
    border-radius: 18px;
    background: var(--azul-900);
    color: var(--lima);
    font-size: 1.35rem;
    box-shadow: 0 10px 24px rgba(10, 22, 48, 0.32);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition: transform 0.15s ease;
  }
  .fab:active { transform: scale(0.92); }
  .a-pie-tabla { padding-bottom: 4.6rem; }
}
/* Celulares angostos: el estado baja debajo del requisito para que el nombre se lea entero */
@media (max-width: 400px) {
  .ficha-arriba { display: contents; }
  .ficha-arriba strong { order: 1; white-space: normal; }
  .ficha-req { order: 2; }
  .ficha-arriba .a-chip { order: 3; align-self: flex-start; margin: 0.15rem 0 0.05rem; }
  .ficha-meta { order: 4; }
}
</style>
