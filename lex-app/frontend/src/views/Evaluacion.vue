<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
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
        observaciones: a.observaciones || ""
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

function validarCampos() {
  const art = articuloActual.value;
  if (
    art.documento.trim() === "" ||
    art.cumple === null ||
    art.observaciones.trim() === ""
  ) {
    alert("Por favor completa todos los campos antes de continuar.");
    return false;
  }
  return true;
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
        observaciones: articulo.observaciones
      }),
    }
  );
}

async function siguiente() {
  if (!validarCampos()) return;
  await guardarArticulo();
  if (current.value < articulos.value.length - 1) current.value++;
}

async function anterior() {
  if (current.value > 0) current.value--;
}

function toggleAyuda() {
  mostrarAyuda.value = !mostrarAyuda.value;
}

async function finalizar() {
  if (!validarCampos()) return;
  await guardarArticulo();
  alert("La evaluación se ha finalizado correctamente. Serás redirigido a la página de asignaciones.");
  router.push("/lex/asignaciones");
}
</script>

<template>
  <div class="form-norma-eval">
    <div v-if="cargando" class="cargando">Cargando evaluación...</div>
    <div v-else-if="error" class="error-msg">{{ error }}</div>
    <div v-else-if="articulos.length === 0" class="error-msg">No hay artículos asignados.</div>
    <div v-else>
      <div class="header-eval">
        <h2 class="titulo-eval">
          Evaluación #{{ evaluacionId }}
        </h2>
        <div class="progreso-art">
          {{ current + 1 }} / {{ articulos.length }}
        </div>
      </div>

      <!-- Artículo -->
      <div class="titulo-articulo-eval">
        <span class="articulo-label">Artículo</span>
        <span class="articulo-titulo-eval">{{ articuloActual.titulo }}</span>
      </div>
      <div class="articulo-descripcion-eval">
        {{ articuloActual.texto }}
      </div>

      <!-- Campo Modo de verificación con botón ayuda -->
      <div class="campo-modo-eval">
        <label class="label-modo-eval">
          <span>Modo de verificación:</span>
          <button class="btn-ayuda-eval" @click="toggleAyuda" type="button">
            {{ mostrarAyuda ? "Ocultar ayuda" : "Ver ayuda" }}
          </button>
        </label>
        <transition name="fade">
          <div v-if="mostrarAyuda" class="modo-verif-ayuda-eval">
            {{ articuloActual.modoVerificacion }}
          </div>
        </transition>
      </div>

      <!-- Fila de campos -->
      <div class="row-eval">
        <div class="col-eval">
          <label>Nombre del documento:</label>
          <input
            v-model="articuloActual.documento"
            type="text"
            class="input-eval"
            placeholder="Ej: Manual de seguridad física"
          />
        </div>
        <div class="col-eval">
          <label>¿Cumple?</label>
          <select v-model="articuloActual.cumple" class="input-eval">
            <option :value="null">Seleccione</option>
            <option :value="true">Sí cumple</option>
            <option :value="false">No cumple</option>
          </select>
        </div>
      </div>

      <!-- Observación -->
      <div class="observacion-row">
        <label>Observación:</label>
        <textarea
          v-model="articuloActual.observaciones"
          class="textarea-eval"
          placeholder="Observaciones o comentarios relevantes"
        ></textarea>
      </div>

      <!-- Botones navegación -->
      <div class="form-actions-eval">
        <button @click="anterior" :disabled="current === 0">Anterior</button>
        <button
          v-if="current < articulos.length - 1"
          @click="siguiente"
          class="btn-primario"
        >Siguiente</button>
        <button
          v-else
          @click="finalizar"
          class="btn-primario"
        >Finalizar</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.form-norma-eval {
  max-width: 950px;
  margin: 2.5rem auto 0 auto;
  background: #fff;
  border-radius: 16px;
  padding: 2.2rem 2.7rem 2.5rem 2.7rem;
  box-shadow: 0 2px 12px rgba(44, 62, 80, 0.10);
  font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
.header-eval {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.titulo-eval {
  font-size: 2rem;
  color: #233c7a;
  font-weight: 700;
}
.progreso-art {
  font-size: 1.2rem;
  color: #233c7a;
  background: #e9eefc;
  padding: 6px 18px;
  border-radius: 12px;
  font-weight: 600;
  min-width: 68px;
  text-align: center;
}
.titulo-articulo-eval {
  margin-top: 2rem;
  margin-bottom: 0.8rem;
  display: flex;
  align-items: baseline;
  gap: 1.2rem;
}
.articulo-label {
  color: #487659;
  font-weight: bold;
  font-size: 1.23rem;
}
.articulo-titulo-eval {
  color: #222;
  font-weight: bold;
  font-size: 1.28rem;
}
.articulo-descripcion-eval {
  font-size: 1.12rem;
  margin-bottom: 1.7rem;
  color: #222;
  background: #f5f8fa;
  padding: 1.1rem 1.2rem;
  border-radius: 9px;
  box-shadow: 0 1px 6px #0001;
}
.campo-modo-eval {
  margin-bottom: 1.6rem;
}
.label-modo-eval {
  font-weight: bold;
  color: #487659;
  font-size: 1.13rem;
  display: flex;
  align-items: center;
  margin-bottom: 0.5rem;
  gap: 14px;
}
.btn-ayuda-eval {
  background: #e1eaff;
  border: 1px solid #496ac8;
  color: #496ac8;
  border-radius: 6px;
  padding: 2px 13px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.2s;
}
.btn-ayuda-eval:hover {
  background: #c8d8fd;
}
.modo-verif-ayuda-eval {
  white-space: pre-line;     
  word-break: break-word;    
  font-family: inherit; 
  background: #eaf7e8;
  color: #225d34;
  border-radius: 9px;
  padding: 0.9rem 1.3rem;
  margin: 0.3rem 0 0.7rem 0;
  font-size: 1.08rem;
  border: 1px solid #c9ebd4;
  box-shadow: 0 1px 3px #0001;
  max-width: 98%;
}
.row-eval {
  display: flex;
  gap: 2.2rem;
  margin-bottom: 0.6rem;
  align-items: flex-end;
}
.col-eval {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.col-eval label {
  font-weight: 500;
  color: #223a6b;
  margin-bottom: 0.6rem;
  font-size: 1.06rem;
}
.input-eval {
  font-size: 1.08rem;
  padding: 0.62rem 1rem;
  border-radius: 8px;
  border: 1.5px solid #bfcbe7;
  background: #f8fbff;
  margin-bottom: 0.15rem;
  transition: border-color 0.15s, box-shadow 0.13s;
}
.input-eval:focus {
  outline: none;
  border-color: #4469c8;
  box-shadow: 0 0 0 2px #b3c8fa33;
}
.observacion-row {
  margin-bottom: 2.1rem;
}
.observacion-row label {
  font-weight: 500;
  color: #223a6b;
  margin-bottom: 0.6rem;
  font-size: 1.06rem;
  display: block;
}
.textarea-eval {
  width: 100%;
  font-size: 1.09rem;
  padding: 0.74rem 1rem;
  border-radius: 8px;
  border: 1.5px solid #bfcbe7;
  background: #f8fbff;
  min-height: 60px;
  max-height: 120px;
  margin-bottom: 0.2rem;
  transition: border-color 0.15s, box-shadow 0.13s;
  resize: vertical;
}
.textarea-eval:focus {
  border-color: #4469c8;
  box-shadow: 0 0 0 2px #b3c8fa33;
}
.form-actions-eval {
  margin-top: 1.1rem;
  text-align: right;
  display: flex;
  gap: 1.2rem;
  justify-content: flex-end;
}
button {
  background: #212f55;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1.7rem;
  font-size: 1.04rem;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.18s;
}
button[disabled] {
  background: #b4b4b4;
  cursor: not-allowed;
}
.btn-primario {
  background: #639765;
  color: #fff;
}
.cargando {
  text-align: center;
  padding: 2rem;
  font-size: 1.15rem;
  color: #2c3e50;
}
.error-msg {
  color: #c0392b;
  margin-bottom: 0.7rem;
  font-weight: bold;
  text-align: center;
}
.fade-enter-active, .fade-leave-active { transition: opacity .4s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
@media (max-width: 900px) {
  .form-norma-eval { padding: 1.4rem 0.7rem; }
  .row-eval { flex-direction: column; gap: 1.2rem; }
}
</style>
