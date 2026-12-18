<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { abrirArchivo } from "../api/archivos";

const route = useRoute();
const router = useRouter();
const evaluacionId = route.params.id;

const articulos = ref([]);
const current = ref(0);
const cargando = ref(true);
const error = ref(null);
const mostrarAyuda = ref(false);
const mostrarMenu = ref(false);
const evaluacionFinalizada = ref(false);

const articuloActual = computed(() => articulos.value[current.value] || {});

// ---- progreso por grupo ----
const grupoActual = computed(() => articuloActual.value?.grupo || null);

const itemsDelGrupoActual = computed(() => {
  if (!grupoActual.value) return [];
  return articulos.value.filter(
    (a) =>
      (a.grupo?.id ?? a.grupo?.orden) ===
      (grupoActual.value.id ?? grupoActual.value.orden)
  );
});

const indiceEnGrupo = computed(() => {
  if (!grupoActual.value) return 0;
  const ids = itemsDelGrupoActual.value.map((a) => a.idEA);
  return Math.max(0, ids.indexOf(articuloActual.value?.idEA));
});

const opcionesResultado = [
  { value: "CUMPLE", label: "Cumple" },
  { value: "PARCIAL", label: "Cumple parcialmente" },
  { value: "NO_CUMPLE", label: "No cumple" },
  { value: "NO_APLICA", label: "No aplica" },
];

async function cargarFinalizada() {
  try {
    const resEval = await fetch(
      `/api/evaluacion/${evaluacionId}/auditoria/finalizada`,
      { cache: "no-store" }
    );
    if (resEval.ok) {
      const data = await resEval.json();
      evaluacionFinalizada.value = data.finalizada === true;
    }
  } catch {
    /* ignore */
  }
}

onMounted(async () => {
  cargando.value = true;
  error.value = null;

  try {
    // finalizada?
    await cargarFinalizada();

    // artículos auditoría
    const res = await fetch(
      `/api/evaluacion/${evaluacionId}/auditoria/articulos`,
      { cache: "no-store" }
    );
    if (!res.ok)
      throw new Error("No se pudieron cargar los artículos de auditoría");

    const data = await res.json();
    // 👇 asegúrate que el backend incluya articuloId
    articulos.value = data.map((a) => ({
      idEA: a.idEA,
      articuloId: a.articuloId, // <-- necesario para recibir ?a=<articuloId>
      grupo: a.grupo || null,
      numero: a.numero || "",
      titulo: a.titulo || "",
      texto: a.texto || "",
      modoVerificacion: a.modoVerificacion || "",
      contenidoEntregable: a.contenidoEntregable || "",
      resultado3: a.resultado3 ?? null,
      documento: a.documento || "",
      observaciones: a.observaciones || "",
      imagenUrl: a.imagenUrl || "",
      tieneImagenBinaria: Boolean(a.tieneImagenBinaria),
      adjuntoUrl: a.adjuntoUrl || null,
      adjuntoNombre: a.adjuntoNombre || null,
      archivoImagen: null,
      archivoAdjunto: null,
    }));

    // posicionamiento por query (?a=<articuloId>)
    const qArt = route.query.a ? Number(route.query.a) : null;
    if (qArt) {
      const idx = articulos.value.findIndex((x) => x.articuloId === qArt);
      if (idx >= 0) current.value = idx;
    }
  } catch (err) {
    console.error(err);
    error.value = "Error cargando datos de auditoría";
  } finally {
    cargando.value = false;
  }
});

function validarCampos() {
  const art = articuloActual.value;
  if (
    !art ||
    (art.documento || "").trim() === "" ||
    art.resultado3 === null ||
    (art.observaciones || "").trim() === ""
  ) {
    alert("Por favor completa todos los campos antes de continuar.");
    return false;
  }
  return true;
}

// guardar (PUT auditoría por idEA)
async function guardarArticulo() {
  const art = articuloActual.value;
  try {
    const resultado3 =
      art.resultado3 === "null" ? null : art.resultado3 ?? null;

    const fd = new FormData();
    if (resultado3 !== null) fd.append("resultado3", resultado3);
    if (art.documento) fd.append("documento", art.documento);
    if (art.observaciones) fd.append("observaciones", art.observaciones);
    if (art.imagenUrl) fd.append("imagen_url", art.imagenUrl);
    if (art.archivoImagen) fd.append("imagen", art.archivoImagen); // <input type="file">
    if (art.archivoAdjunto) fd.append("adjunto", art.archivoAdjunto);

    const res = await fetch(
      `/api/evaluacion/auditoria/item/${art.idEA}`,
      { method: "PUT", body: fd } // NO pongas Content-Type manualmente
    );

    if (!res.ok) {
      let msg = "Error al guardar el ítem de auditoría";
      try {
        const j = await res.json();
        if (j?.error) msg = j.error;
      } catch {}
      throw new Error(msg);
    }

    await res.json();
    if (art.archivoImagen) art.tieneImagenBinaria = true;
    if (art.archivoAdjunto) {
      art.adjuntoUrl = `/api/evaluacion/auditoria/item/${art.idEA}/adjunto`;
      art.adjuntoNombre = art.archivoAdjunto.name || "Adjunto";
      art.archivoAdjunto = null;
    }
    if (art.archivoImagen) art.archivoImagen = null;
    await cargarFinalizada();
  } catch (e) {
    console.error("Error guardando artículo:", e);
    alert(e.message || "No se pudo guardar el ítem. Intenta de nuevo.");
    throw e;
  }
}

async function siguiente() {
  if (!validarCampos()) return;
  try {
    await guardarArticulo();
    if (current.value < articulos.value.length - 1) current.value++;
  } catch {
    // ya se notificó arriba
  }
}

function anterior() {
  if (current.value > 0) current.value--;
}

function toggleAyuda() {
  mostrarAyuda.value = !mostrarAyuda.value;
}

async function finalizar() {
  if (!validarCampos()) return;
  try {
    await guardarArticulo();
    alert(
      "La evaluación se ha finalizado correctamente. Serás redirigido a la página de asignaciones."
    );
    router.push("/lex/asignaciones");
  } catch {
    // error ya mostrado
  }
}

function cambiarArticulo(index) {
  current.value = index;
  mostrarMenu.value = false;
}

watch(mostrarMenu, (val) => {
  // hook opcional
});
</script>

<template>
  <div class="form-norma-eval">
    <div v-if="cargando" class="cargando">Cargando evaluación...</div>
    <div v-else-if="error" class="error-msg">{{ error }}</div>
    <div v-else-if="articulos.length === 0" class="error-msg">
      No hay artículos asignados.
    </div>
    <div v-else>
      <div class="header-eval">
        <h2 class="titulo-eval">Evaluación #{{ evaluacionId }}</h2>
        <div class="progreso-art">
          {{ current + 1 }} / {{ articulos.length }}
        </div>
        <!-- 👇 siempre visible -->
        <button class="menu-toggle-eval" @click="mostrarMenu = true">☰</button>
      </div>

      <transition name="fade">
        <!-- 👇 sin el check de finalizada -->
        <aside
          v-if="mostrarMenu"
          class="sidebar-eval"
          @click.self="mostrarMenu = false"
        >
          <div class="sidebar-content">
            <div class="sidebar-header">
              <span>Artículos</span>
              <button class="cerrar-sidebar" @click="mostrarMenu = false">
                ✕
              </button>
            </div>
            <ul class="sidebar-list">
              <li
                v-for="(art, index) in articulos"
                :key="art.idEA"
                :class="{ activo: index === current }"
                @click="cambiarArticulo(index)"
              >
                {{ art.numero }} — {{ art.titulo }}
              </li>
            </ul>
          </div>
        </aside>
      </transition>

      <div class="grupo-top">
        <span class="badge-grupo">
          Grupo
          {{ articuloActual.grupo?.nombre ?? articuloActual.grupo?.orden }}
        </span>
        <span class="contador">
          {{ indiceEnGrupo + 1 }} / {{ itemsDelGrupoActual.length }}
        </span>
      </div>

      <div class="titulo-articulo-eval">
        <span class="articulo-numero">{{ articuloActual.numero }}</span>
        <span class="articulo-titulo-eval">{{ articuloActual.titulo }}</span>
      </div>

      <div class="articulo-descripcion-eval">
        {{ articuloActual.texto }}
      </div>

      <div class="campo-modo-eval">
        <label class="label-modo-eval">
          <span>Modo de verificación:</span>
          <button class="btn-ayuda-eval" @click="toggleAyuda" type="button">
            {{ mostrarAyuda ? "Ocultar ayuda" : "Ver ayuda" }}
          </button>
        </label>
        <transition name="fade">
          <div v-if="mostrarAyuda" class="modo-verif-ayuda-eval">
            <div>
              <strong>Entregable:</strong><br />
              {{ articuloActual.modoVerificacion }}
            </div>
            <div
              v-if="articuloActual.contenidoEntregable"
              style="margin-top: 1rem"
            >
              <strong>Contenido entregable:</strong><br />
              {{ articuloActual.contenidoEntregable }}
            </div>
          </div>
        </transition>
      </div>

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
          <select v-model="articuloActual.resultado3" class="input-eval">
            <option :value="null">Seleccione</option>
            <option
              v-for="op in opcionesResultado"
              :key="op.value"
              :value="op.value"
            >
              {{ op.label }}
            </option>
          </select>
        </div>
      </div>

      <div class="observacion-row">
        <label>Observación:</label>
        <textarea
          v-model="articuloActual.observaciones"
          class="textarea-eval"
          placeholder="Observaciones o comentarios relevantes"
        ></textarea>
      </div>

      <!-- Evidencia: URL y/o archivo -->
      <div class="row-eval" style="margin-top: -0.5rem">
        <div class="col-eval">
          <label>URL de imagen (opcional):</label>
          <input
            v-model="articuloActual.imagenUrl"
            type="url"
            class="input-eval"
            placeholder="https://…"
          />
        </div>
        <div class="col-eval">
          <label>Subir imagen (opcional):</label>
          <input
            type="file"
            accept="image/*"
            class="input-eval"
            @change="
              (e) =>
                (articuloActual.archivoImagen = e.target.files?.[0] || null)
            "
          />
        </div>
      </div>

      <div class="row-eval" style="margin-top: 0.4rem">
        <div class="col-eval">
          <label>Subir documento adjunto (opcional):</label>
          <input
            type="file"
            class="input-eval"
            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv"
            @change="
              (e) =>
                (articuloActual.archivoAdjunto = e.target.files?.[0] || null)
            "
          />
        </div>
        <div class="col-eval" v-if="articuloActual.adjuntoUrl">
          <label>Documento adjunto actual:</label>
          <a
            class="adjunto-link"
            href="#"
            @click.prevent="abrirArchivo(articuloActual.adjuntoUrl)"
          >
            Abrir adjunto {{ articuloActual.adjuntoNombre || "documento" }}
          </a>
        </div>
      </div>

      <!-- Vista previa si hay URL -->
      <div v-if="articuloActual.imagenUrl" style="margin: 0.4rem 0 1rem">
        <img
          :src="articuloActual.imagenUrl"
          alt="Evidencia URL"
          style="max-width: 260px; border-radius: 8px; border: 1px solid #ddd"
        />
      </div>

      <!-- Enlace a la imagen binaria guardada en DB (si existe) -->
      <div v-if="articuloActual.tieneImagenBinaria" style="margin: 0.2rem 0 1rem">
        <a
          href="#"
          @click.prevent="abrirArchivo(`/api/evaluacion/auditoria/item/${articuloActual.idEA}/imagen`)"
        >
          Ver imagen guardada en la base de datos
        </a>
      </div>

      <div class="form-actions-eval">
        <button @click="anterior" :disabled="current === 0">Anterior</button>
        <button
          v-if="current < articulos.length - 1"
          @click="siguiente"
          class="btn-primario"
        >
          Siguiente
        </button>
        <button v-else @click="finalizar" class="btn-primario">
          Finalizar
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Drawer */
.sidebar-eval {
  position: fixed;
  top: 0;
  right: 0;
  width: 320px;
  height: 100%;
  background: #fdfdfd;
  box-shadow: -2px 0 10px rgba(0, 0, 0, 0.1);
  z-index: 999;
  display: flex;
  flex-direction: column;
  animation: slideIn 0.25s ease-out forwards;
}
@keyframes slideIn {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0%);
  }
}
.sidebar-content {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1.3rem;
}
.sidebar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
  font-size: 1.2rem;
  margin-bottom: 1rem;
}
.cerrar-sidebar {
  background: none;
  border: none;
  font-size: 1.3rem;
  cursor: pointer;
}
.sidebar-list {
  flex-grow: 1;
  overflow-y: auto;
  padding-right: 0.5rem;
}
.sidebar-list li {
  padding: 0.55rem 0.75rem;
  margin-bottom: 6px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
  font-weight: 500;
}
.sidebar-list li:hover {
  background: #e9efff;
}
.sidebar-list li.activo {
  background: #c3d6ff;
  font-weight: bold;
  color: #233c7a;
}

/* Contenedor */
.form-norma-eval {
  max-width: 950px;
  margin: 2.5rem auto 0 auto;
  background: #fff;
  border-radius: 16px;
  padding: 2.2rem 2.7rem 2.5rem 2.7rem;
  box-shadow: 0 2px 12px rgba(44, 62, 80, 0.1);
  font-family: "Inter", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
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

/* Grupo + contador superior */
.grupo-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 1.1rem;
}
.badge-grupo {
  background: #eef2ff;
  color: #1f3a8a;
  border-radius: 999px;
  padding: 6px 12px;
  font-weight: 700;
}
.contador {
  color: #6b7280;
  font-weight: 600;
}

/* Título del artículo con número primero */
.titulo-articulo-eval {
  margin-top: 1rem;
  margin-bottom: 0.8rem;
  display: flex;
  align-items: baseline;
  gap: 12px;
}
.articulo-numero {
  background: #111827;
  color: #fff;
  border-radius: 8px;
  padding: 2px 8px;
  font-weight: 800;
}
.articulo-titulo-eval {
  color: #222;
  font-weight: 800;
  font-size: 1.28rem;
}

/* Texto */
.articulo-descripcion-eval {
  font-size: 1.12rem;
  margin-bottom: 1.7rem;
  color: #222;
  background: #f5f8fa;
  padding: 1.1rem 1.2rem;
  border-radius: 9px;
  box-shadow: 0 1px 6px #0001;
}

/* Modo verificación */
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

/* Form */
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

.adjunto-link {
  display: inline-flex;
  align-items: center;
  min-height: 42px;
  color: #1d4ed8;
  text-decoration: underline;
}

/* Estado */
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

/* Animaciones */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Responsive */
@media (max-width: 900px) {
  .form-norma-eval {
    padding: 1.4rem 0.7rem;
  }
  .row-eval {
    flex-direction: column;
    gap: 1.2rem;
  }
}
</style>
