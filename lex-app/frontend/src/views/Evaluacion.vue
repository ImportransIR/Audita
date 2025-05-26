<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const evaluacionId = route.params.id;

const articulos = ref([]);
const current = ref(0);
const cargando = ref(true);
const error = ref(null);
const mostrarAyuda = ref(false);

onMounted(async () => {
  cargando.value = true;
  error.value = null;
  try {
    // Cambia URL si usas producción
    const res = await fetch(
      `http://localhost:3000/api/evaluacion/${evaluacionId}/articulos`
    );
    if (res.ok) {
      const data = await res.json();
      articulos.value = data.map((a) => ({
        ...a,
        cumple: a.cumple ?? null,
        documento: a.documento || "",
        modoVerificacion: a.modoVerificacion || "",
      }));
      cargando.value = false;
    } else {
      throw new Error("No se pudieron cargar los artículos");
    }
  } catch (err) {
    error.value = "Error cargando datos";
    cargando.value = false;
  }
});

const articuloActual = computed(() => articulos.value[current.value] || {});

function siguiente() {
  if (current.value < articulos.value.length - 1) current.value++;
}
function anterior() {
  if (current.value > 0) current.value--;
}

async function guardarArticulo() {
  const articulo = articuloActual.value;
  await fetch(
    `http://localhost:3000/api/evaluacion/${evaluacionId}/articulo/${articulo.id}/guardar`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        cumple: articulo.cumple,
        documento: articulo.documento,
      }),
    }
  );
}

function toggleAyuda() {
  mostrarAyuda.value = !mostrarAyuda.value;
}
</script>

<template>
  <div class="evaluacion-bg">
    <div class="evaluacion-card">
      <div v-if="cargando" class="loading">Cargando evaluación...</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      <div v-else-if="articulos.length === 0">No hay artículos asignados.</div>
      <div v-else>
        <h2 class="titulo-evaluacion">Evaluación #{{ evaluacionId }}</h2>
        <!-- Artículo -->
        <div class="titulo-articulo">
          <span class="articulo-num">Artículo {{ articuloActual.numero }}</span>
          <span class="articulo-titulo">{{ articuloActual.titulo }}</span>
        </div>
        <div class="articulo-descripcion">
          {{ articuloActual.texto }}
        </div>

        <!-- Campo Modo de verificación con botón ayuda -->
        <div class="campo-modo">
          <label class="label-modo">
            Modo de verificación:
            <button class="btn-ayuda" @click="toggleAyuda" type="button">
              {{ mostrarAyuda ? "Ocultar ayuda" : "Ver ayuda" }}
            </button>
          </label>
          <transition name="fade">
            <div v-if="mostrarAyuda" class="modo-verif-ayuda">
              {{ articuloActual.modoVerificacion }}
            </div>
          </transition>
        </div>

        <!-- Datos del documento y cumplimiento, en dos columnas -->
        <div class="row-datos">
          <div class="col">
            <label>Nombre del documento:</label>
            <input
              v-model="articuloActual.documento"
              @blur="guardarArticulo"
              type="text"
              placeholder="Ej: Manual de seguridad física"
            />
          </div>
          <div class="col">
            <label>¿Cumple?</label>
            <select v-model="articuloActual.cumple" @change="guardarArticulo">
              <option :value="null">Seleccione</option>
              <option :value="true">Sí cumple</option>
              <option :value="false">No cumple</option>
            </select>
          </div>
        </div>

        <!-- Botones navegación -->
        <div class="botones-nav">
          <button @click="anterior" :disabled="current === 0" class="btn-nav">
            Anterior
          </button>
          <button
            @click="siguiente"
            :disabled="current === articulos.length - 1"
            class="btn-nav btn-principal"
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>


.evaluacion-bg {
  min-height: 100vh;
  background: #f3f6fa;
  padding: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
.evaluacion-card {
  max-width: 950px;
  margin: 2.5rem auto 0 0;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 18px #0001;
  padding: 2.5rem 3.5rem 2.2rem 3.5rem;
  min-height: 60vh;
}
.titulo-evaluacion {
  text-align: left;
  color: #2c3e50;
  margin-bottom: 1.7rem;
  font-size: 26px;
  font-weight: bold;
}
.titulo-articulo {
  margin-bottom: 0.6rem;
  display: flex;
  align-items: baseline;
  gap: 1.2rem;
}
.articulo-num {
  color: #456253;
  font-weight: bold;
  font-size: 1.23rem;
}
.articulo-titulo {
  color: #333;
  font-weight: bold;
  font-size: 1.32rem;
}
.articulo-descripcion {
  font-size: 1.12rem;
  margin-bottom: 2.2rem;
  color: #222;
  background: #f5f8fa;
  padding: 1.1rem 1.2rem;
  border-radius: 9px;
  box-shadow: 0 1px 6px #0001;
}
.campo-modo {
  margin-bottom: 2rem;
}
.label-modo {
  font-weight: bold;
  color: #456253;
  font-size: 1.11rem;
  display: flex;
  align-items: center;
  margin-bottom: 0.6rem;
}
.btn-ayuda {
  margin-left: 14px;
  background: #e1eaff;
  border: 1px solid #496ac8;
  color: #496ac8;
  border-radius: 6px;
  padding: 2px 13px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.2s;
}
.btn-ayuda:hover {
  background: #c8d8fd;
}
.modo-verif-ayuda {
  white-space: pre-line;     
  word-break: break-word;    
  font-family: inherit; 
  background: #eaf7e8;
  color: #225d34;
  border-radius: 9px;
  padding: 0.9rem 1.3rem;
  margin: 0.3rem 0 0.7rem 0;
  font-size: 1.11rem;
  border: 1px solid #c9ebd4;
  box-shadow: 0 1px 3px #0001;
  max-width: 90%;
}

.row-datos {
  display: flex;
  gap: 2.2rem;
  margin-bottom: 2.5rem;
  align-items: flex-end;
}
.col {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.col label {
  font-weight: 500;
  color: #223a6b;
  margin-bottom: 0.6rem;
  font-size: 1.06rem;
}
.col input,
.col select {
  font-size: 1.09rem;
  padding: 0.7rem 1rem;
  border-radius: 8px;
  border: 1px solid #bccbe4;
  background: #f6faff;
  margin-bottom: 0.2rem;
}
.col input:focus,
.col select:focus {
  outline: none;
  border-color: #496ac8;
}
.botones-nav {
  display: flex;
  gap: 1.2rem;
  justify-content: flex-end;
  margin-top: 1.2rem;
}
.btn-nav {
  background: #bccbe4;
  color: #1c3458;
  border: none;
  border-radius: 8px;
  padding: 0.7rem 2.2rem;
  font-size: 1.09rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-principal {
  background: #639765;
  color: #fff;
}
.btn-nav:disabled {
  background: #e3e7ef;
  color: #a2a2a2;
  cursor: not-allowed;
}
.loading,
.error {
  text-align: center;
  font-size: 1.5rem;
  margin-top: 2rem;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.22s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
@media (max-width: 900px) {
  .evaluacion-card {
    padding: 1.4rem 0.7rem;
  }
  .row-datos {
    flex-direction: column;
    gap: 1.2rem;
  }
}
</style>
