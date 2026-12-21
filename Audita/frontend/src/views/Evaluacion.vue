<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { abrirArchivo } from "../api/archivos";

const route = useRoute();
const router = useRouter();
const evaluacionId = route.params.id;

const MAX_MB = 10;

const RESULTADOS = [
  { value: "CUMPLE", label: "Cumple", icono: "circle-check", clase: "cumple" },
  { value: "PARCIAL", label: "Cumple parcialmente", corto: "Parcial", icono: "circle-half-stroke", clase: "parcial" },
  { value: "NO_CUMPLE", label: "No cumple", icono: "circle-xmark", clase: "nocumple" },
  { value: "NO_APLICA", label: "No aplica", icono: "ban", clase: "noaplica" },
];
const infoResultado = (v) => RESULTADOS.find((r) => r.value === v);

// ---------- Estado ----------
const articulos = ref([]);
const current = ref(0);
const cargando = ref(true);
const error = ref(null);
const guardando = ref(false);
const intentado = ref(false); // muestra los campos que faltan
const mostrarAyuda = ref(true);
const indiceAbierto = ref(false); // en celular
const soloPendientes = ref(false);
const modalFinalizar = ref(false);
const datos = ref(null); // norma, cliente, estado
const aviso = ref(null);
let avisoTimer = null;

function avisar(tipo, texto) {
  aviso.value = { tipo, texto };
  clearTimeout(avisoTimer);
  avisoTimer = setTimeout(() => (aviso.value = null), tipo === "error" ? 6000 : 3000);
}

const art = computed(() => articulos.value[current.value] || {});

// Lo guardado en el servidor, para saber si hay cambios
const foto = (a) => ({
  documento: (a.documento || "").trim(),
  resultado3: a.resultado3 || null,
  observaciones: (a.observaciones || "").trim(),
});
const completo = (v) => Boolean(v.documento && v.resultado3 && v.observaciones);
const respondido = (a) => completo(a.guardado);
const sucio = (a) =>
  Boolean(a && a.guardado) &&
  (JSON.stringify(foto(a)) !== JSON.stringify(a.guardado) || Boolean(a.archivoImagen || a.archivoAdjunto));

const faltan = computed(() => {
  const a = art.value;
  const f = [];
  if (!(a.documento || "").trim()) f.push("el documento revisado");
  if (!a.resultado3) f.push("el resultado");
  if (!(a.observaciones || "").trim()) f.push("la observación");
  return f;
});

// ---------- Capítulos y avance ----------
const capitulos = computed(() => {
  const lista = [];
  const porClave = new Map();
  articulos.value.forEach((a, i) => {
    const clave = a.grupo ? String(a.grupo.id ?? a.grupo.orden) : "sin";
    if (!porClave.has(clave)) {
      const c = { clave, nombre: a.grupo?.nombre || "Criterios", items: [] };
      porClave.set(clave, c);
      lista.push(c);
    }
    porClave.get(clave).items.push(i);
  });
  return lista;
});
const capituloActual = computed(() => capitulos.value.find((c) => c.items.includes(current.value)));
const posEnCapitulo = computed(() => (capituloActual.value?.items.indexOf(current.value) ?? 0) + 1);

const conteo = computed(() => {
  const c = { CUMPLE: 0, PARCIAL: 0, NO_CUMPLE: 0, NO_APLICA: 0, pendientes: 0 };
  for (const a of articulos.value) {
    if (respondido(a)) c[a.guardado.resultado3]++;
    else c.pendientes++;
  }
  return c;
});
const total = computed(() => articulos.value.length);
const hechos = computed(() => total.value - conteo.value.pendientes);
const porcentaje = computed(() => (total.value ? Math.round((hechos.value / total.value) * 100) : 0));
const pendientes = computed(() => articulos.value.map((a, i) => i).filter((i) => !respondido(articulos.value[i])));
const terminada = computed(() => total.value > 0 && conteo.value.pendientes === 0);

const tramos = computed(() =>
  ["CUMPLE", "PARCIAL", "NO_CUMPLE", "NO_APLICA"].map((k) => ({
    clase: infoResultado(k).clase,
    ancho: total.value ? (conteo.value[k] / total.value) * 100 : 0,
  }))
);

const visibleEnIndice = (i) => !soloPendientes.value || !respondido(articulos.value[i]) || i === current.value;
const hechosCapitulo = (c) => c.items.filter((i) => respondido(articulos.value[i])).length;

// ---------- Carga ----------
async function cargar() {
  cargando.value = true;
  error.value = null;
  try {
    const [res, resDatos] = await Promise.all([
      fetch(`/api/evaluacion/${evaluacionId}/auditoria/articulos`, { cache: "no-store" }),
      fetch(`/api/evaluacion/${evaluacionId}`, { cache: "no-store" }).catch(() => null),
    ]);
    if (!res.ok) throw new Error("No se pudieron cargar los criterios de la evaluación.");
    const data = await res.json();
    if (resDatos?.ok) datos.value = await resDatos.json();

    articulos.value = data.map((a) => {
      const item = {
        idEA: a.idEA,
        articuloId: a.articuloId,
        grupo: a.grupo || null,
        numero: String(a.numero || "").trim(),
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
      };
      item.guardado = foto(item);
      return item;
    });

    // Posición: ?a=<articuloId>, o el primer criterio pendiente
    const qArt = route.query.a ? Number(route.query.a) : null;
    const idx = qArt ? articulos.value.findIndex((x) => x.articuloId === qArt) : -1;
    if (idx >= 0) current.value = idx;
    else {
      const p = articulos.value.findIndex((x) => !respondido(x));
      current.value = p >= 0 ? p : 0;
    }
  } catch (err) {
    console.error(err);
    error.value = err.message || "Error cargando la evaluación.";
  } finally {
    cargando.value = false;
  }
}

// ---------- Guardar ----------
async function guardarActual() {
  const a = art.value;
  guardando.value = true;
  try {
    const fd = new FormData();
    fd.append("resultado3", a.resultado3);
    fd.append("documento", a.documento.trim());
    fd.append("observaciones", a.observaciones.trim());
    if (a.imagenUrl) fd.append("imagen_url", a.imagenUrl); // se conserva la de evaluaciones antiguas
    if (a.archivoImagen) fd.append("imagen", a.archivoImagen);
    if (a.archivoAdjunto) fd.append("adjunto", a.archivoAdjunto);

    const res = await fetch(`/api/evaluacion/auditoria/item/${a.idEA}`, { method: "PUT", body: fd });
    if (!res.ok) {
      let msg = "No se pudo guardar el criterio. Intenta de nuevo.";
      try {
        const j = await res.json();
        if (j?.error) msg = j.error;
      } catch {}
      throw new Error(msg);
    }
    await res.json().catch(() => null);
    if (a.archivoImagen) {
      a.tieneImagenBinaria = true;
      a.archivoImagen = null;
    }
    if (a.archivoAdjunto) {
      a.adjuntoUrl = `/api/evaluacion/auditoria/item/${a.idEA}/adjunto`;
      a.adjuntoNombre = a.archivoAdjunto.name || "Adjunto";
      a.archivoAdjunto = null;
    }
    a.documento = a.documento.trim();
    a.observaciones = a.observaciones.trim();
    a.guardado = foto(a);
    return true;
  } catch (e) {
    console.error("Error guardando criterio:", e);
    avisar("error", e.message);
    return false;
  } finally {
    guardando.value = false;
  }
}

function descartarCambios(a) {
  a.documento = a.guardado.documento;
  a.resultado3 = a.guardado.resultado3;
  a.observaciones = a.guardado.observaciones;
  a.archivoImagen = null;
  a.archivoAdjunto = null;
}

// Antes de dejar el criterio actual: guarda si está completo; si no, pregunta
async function soltarActual() {
  const a = art.value;
  if (!sucio(a)) return true;
  if (faltan.value.length === 0) return await guardarActual();
  const ok = window.confirm(
    `El criterio ${a.numero} tiene cambios sin terminar (falta ${faltan.value.join(", ")}). ¿Salir y descartar esos cambios?`
  );
  if (ok) descartarCambios(a);
  return ok;
}

async function irA(index) {
  if (index === current.value || index < 0 || index >= total.value || guardando.value) return;
  if (!(await soltarActual())) return;
  current.value = index;
  indiceAbierto.value = false;
}

async function siguiente() {
  if (guardando.value) return;
  if (faltan.value.length) {
    intentado.value = true;
    return;
  }
  if (sucio(art.value) || !respondido(art.value)) {
    if (!(await guardarActual())) return;
  }
  if (current.value < total.value - 1) current.value++;
  else abrirFinalizar();
}

async function guardarAhora() {
  if (guardando.value) return;
  if (faltan.value.length) {
    intentado.value = true;
    return;
  }
  if (await guardarActual()) avisar("ok", `Criterio ${art.value.numero} guardado.`);
}

async function abrirFinalizar() {
  if (!(await soltarActual())) return;
  modalFinalizar.value = true;
}

async function irAPendiente() {
  modalFinalizar.value = false;
  if (pendientes.value.length) await irA(pendientes.value[0]);
}

function salir() {
  modalFinalizar.value = false;
  router.push("/lex/asignaciones");
}

// ---------- Evidencia ----------
const arrastrando = ref(null);
function tomarArchivo(tipo, archivo) {
  if (!archivo) return;
  if (archivo.size > MAX_MB * 1024 * 1024) {
    avisar("error", `«${archivo.name}» pesa ${(archivo.size / 1048576).toFixed(1)} MB. El máximo es ${MAX_MB} MB.`);
    return;
  }
  if (tipo === "imagen" && !archivo.type.startsWith("image/")) {
    avisar("error", "Ese archivo no es una imagen. Súbelo como documento adjunto.");
    return;
  }
  if (tipo === "imagen") art.value.archivoImagen = archivo;
  else art.value.archivoAdjunto = archivo;
}
function alSoltar(tipo, e) {
  arrastrando.value = null;
  tomarArchivo(tipo, e.dataTransfer?.files?.[0]);
}
function alElegir(tipo, e) {
  tomarArchivo(tipo, e.target.files?.[0]);
  e.target.value = "";
}
const peso = (f) => (f.size < 1048576 ? `${Math.max(1, Math.round(f.size / 1024))} KB` : `${(f.size / 1048576).toFixed(1)} MB`);

// ---------- Teclado y salida ----------
function alTeclado(e) {
  if (modalFinalizar.value || cargando.value) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
    e.preventDefault();
    guardarAhora();
    return;
  }
  const escribiendo = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "");
  if (escribiendo || e.ctrlKey || e.metaKey || e.altKey) return;
  const n = Number(e.key);
  if (n >= 1 && n <= 4) art.value.resultado3 = RESULTADOS[n - 1].value;
}
function alSalirVentana(e) {
  if (sucio(art.value)) {
    e.preventDefault();
    e.returnValue = "";
  }
}
onBeforeRouteLeave(() => {
  if (sucio(art.value)) return window.confirm("Este criterio tiene cambios sin guardar. ¿Salir sin guardarlos?");
  return true;
});

// Textareas que crecen con el texto
const vAutoalto = { mounted: (el) => ajustar(el), updated: (el) => ajustar(el) };
function ajustar(el) {
  el.style.height = "auto";
  el.style.height = el.scrollHeight + 2 + "px";
}

watch(current, async () => {
  intentado.value = false;
  await nextTick();
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.querySelector(".indice-item.activo")?.scrollIntoView({ block: "nearest" });
});

onMounted(() => {
  cargar();
  window.addEventListener("keydown", alTeclado);
  window.addEventListener("beforeunload", alSalirVentana);
});
onBeforeUnmount(() => {
  window.removeEventListener("keydown", alTeclado);
  window.removeEventListener("beforeunload", alSalirVentana);
  clearTimeout(avisoTimer);
});

const nombreCliente = computed(() => datos.value?.cliente?.nombre || datos.value?.cliente?.razonSocial || "");
const nombreNorma = computed(() => datos.value?.norma?.titulo || `Evaluación #${evaluacionId}`);
</script>

<template>
  <div class="a-pagina evaluacion">
    <button class="a-btn a-btn-fantasma a-btn-chico volver" @click="router.push('/lex/asignaciones')">
      <font-awesome-icon icon="arrow-left" /> Asignaciones
    </button>

    <!-- Cargando -->
    <div v-if="cargando" class="eval-grid">
      <div class="a-tarjeta indice"><div class="a-esqueleto" style="height: 340px"></div></div>
      <div class="a-tarjeta ficha"><div class="a-esqueleto" style="height: 420px"></div></div>
    </div>

    <div v-else-if="error" class="a-tarjeta vacio">
      <font-awesome-icon icon="triangle-exclamation" />
      <p>{{ error }}</p>
      <button class="a-btn a-btn-secundario" @click="cargar">Reintentar</button>
    </div>

    <div v-else-if="total === 0" class="a-tarjeta vacio">
      <font-awesome-icon icon="inbox" />
      <p>Esta evaluación no tiene criterios asignados.</p>
    </div>

    <template v-else>
      <!-- Cabecera -->
      <header class="a-cabecera">
        <div class="cabeza-texto">
          <h2>{{ nombreNorma }}</h2>
          <p>
            <span v-if="nombreCliente" class="cliente"><font-awesome-icon icon="building" /> {{ nombreCliente }}</span>
            <span class="num-eval">Evaluación #{{ evaluacionId }}</span>
            <span v-if="terminada" class="a-chip a-chip-cumple">Terminada</span>
            <span v-else class="a-chip a-chip-proceso">En proceso</span>
          </p>
        </div>
        <div class="a-cabecera-acciones">
          <button class="a-btn a-btn-secundario solo-movil" @click="indiceAbierto = true">
            <font-awesome-icon icon="list-ul" /> Criterios {{ hechos }}/{{ total }}
          </button>
          <button class="a-btn a-btn-secundario" @click="abrirFinalizar">
            <font-awesome-icon icon="flag-checkered" /> Finalizar
          </button>
        </div>
      </header>

      <div class="eval-grid">
        <!-- Índice de criterios -->
        <div v-if="indiceAbierto" class="velo-indice" @click="indiceAbierto = false"></div>
        <aside class="a-tarjeta indice" :class="{ abierto: indiceAbierto }">
          <div class="indice-cabeza">
            <div class="avance-texto">
              <strong>{{ hechos }} de {{ total }}</strong> respondidos
              <span class="porcentaje">{{ porcentaje }}%</span>
            </div>
            <button class="a-btn-icono solo-movil" title="Cerrar" @click="indiceAbierto = false">
              <font-awesome-icon icon="xmark" />
            </button>
          </div>
          <div class="barra-avance" :title="`${hechos} de ${total} respondidos`">
            <span v-for="t in tramos" :key="t.clase" :class="t.clase" :style="{ width: t.ancho + '%' }"></span>
          </div>
          <ul class="leyenda">
            <li><i class="cumple"></i>Cumple <b>{{ conteo.CUMPLE }}</b></li>
            <li><i class="parcial"></i>Parcial <b>{{ conteo.PARCIAL }}</b></li>
            <li><i class="nocumple"></i>No cumple <b>{{ conteo.NO_CUMPLE }}</b></li>
            <li><i class="noaplica"></i>No aplica <b>{{ conteo.NO_APLICA }}</b></li>
            <li><i class="pendiente"></i>Pendientes <b>{{ conteo.pendientes }}</b></li>
          </ul>
          <div class="a-segmentos filtro">
            <button :class="{ activo: !soloPendientes }" @click="soloPendientes = false">Todos</button>
            <button :class="{ activo: soloPendientes }" @click="soloPendientes = true">
              Pendientes <small>{{ conteo.pendientes }}</small>
            </button>
          </div>

          <nav class="indice-lista">
            <section v-for="c in capitulos" :key="c.clave" v-show="c.items.some(visibleEnIndice)">
              <h4 v-if="capitulos.length > 1 || c.clave !== 'sin'">
                <span>{{ c.nombre }}</span>
                <small>{{ hechosCapitulo(c) }}/{{ c.items.length }}</small>
              </h4>
              <button
                v-for="i in c.items"
                v-show="visibleEnIndice(i)"
                :key="articulos[i].idEA"
                class="indice-item"
                :class="{ activo: i === current }"
                :title="`${articulos[i].numero} ${articulos[i].titulo}`"
                @click="irA(i)"
              >
                <i class="punto" :class="respondido(articulos[i]) ? infoResultado(articulos[i].guardado.resultado3)?.clase : 'pendiente'"></i>
                <span class="item-num">{{ articulos[i].numero }}</span>
                <span class="item-titulo">{{ articulos[i].titulo }}</span>
                <span v-if="i === current && sucio(articulos[i])" class="item-sucio" title="Cambios sin guardar"></span>
              </button>
            </section>
            <p v-if="soloPendientes && conteo.pendientes === 0" class="indice-vacio">
              <font-awesome-icon icon="circle-check" /> No quedan criterios pendientes.
            </p>
          </nav>
        </aside>

        <!-- Criterio actual -->
        <main class="ficha-col">
          <article class="a-tarjeta ficha">
            <div class="ficha-ubicacion">
              <span class="capitulo-chip"><font-awesome-icon icon="layer-group" /> {{ capituloActual?.nombre }}</span>
              <span v-if="capitulos.length > 1">Criterio {{ posEnCapitulo }} de {{ capituloActual?.items.length }}</span>
              <span class="global">{{ current + 1 }} / {{ total }}</span>
            </div>

            <h3 class="ficha-titulo">
              <span class="ficha-num">{{ art.numero }}</span>
              <span>{{ art.titulo }}</span>
            </h3>
            <p v-if="art.texto" class="pregunta">{{ art.texto }}</p>

            <div v-if="art.modoVerificacion || art.contenidoEntregable" class="ayuda" :class="{ abierta: mostrarAyuda }">
              <button class="ayuda-boton" @click="mostrarAyuda = !mostrarAyuda" :aria-expanded="mostrarAyuda">
                <font-awesome-icon icon="circle-info" /> Qué revisar
                <font-awesome-icon icon="chevron-down" class="flecha" :class="{ girada: !mostrarAyuda }" />
              </button>
              <div v-show="mostrarAyuda" class="ayuda-cuerpo">
                <div v-if="art.modoVerificacion">
                  <span class="mini">Entregable</span>
                  <p>{{ art.modoVerificacion }}</p>
                </div>
                <div v-if="art.contenidoEntregable">
                  <span class="mini">Contenido del entregable</span>
                  <p>{{ art.contenidoEntregable }}</p>
                </div>
              </div>
            </div>

            <!-- Resultado -->
            <div class="bloque-campo" :class="{ falta: intentado && !art.resultado3 }">
              <span class="etiqueta">Resultado <b>*</b></span>
              <div class="resultados" role="radiogroup" aria-label="Resultado">
                <button
                  v-for="(r, n) in RESULTADOS"
                  :key="r.value"
                  type="button"
                  role="radio"
                  class="resultado"
                  :class="[r.clase, { elegido: art.resultado3 === r.value }]"
                  :aria-checked="art.resultado3 === r.value"
                  :title="`${r.label} (tecla ${n + 1})`"
                  @click="art.resultado3 = r.value"
                >
                  <font-awesome-icon :icon="r.icono" />
                  <span>{{ r.label }}</span>
                </button>
              </div>
            </div>

            <div class="bloque-campo a-campo" :class="{ falta: intentado && !art.documento.trim() }">
              <label for="e-doc" class="etiqueta">Documento revisado <b>*</b></label>
              <input id="e-doc" v-model="art.documento" placeholder="Ej.: Manual de seguridad física, versión 3" />
            </div>

            <div class="bloque-campo a-campo" :class="{ falta: intentado && !art.observaciones.trim() }">
              <label for="e-obs" class="etiqueta">Observación <b>*</b></label>
              <textarea id="e-obs" v-model="art.observaciones" v-autoalto rows="3"
                        placeholder="Qué se encontró, qué falta o qué se recomienda"></textarea>
            </div>

            <!-- Evidencia -->
            <div class="bloque-campo">
              <span class="etiqueta">Evidencia <small>(opcional · máximo {{ MAX_MB }} MB por archivo)</small></span>
              <div class="evidencias">
                <!-- Imagen -->
                <div class="evidencia">
                  <div v-if="art.archivoImagen" class="archivo nuevo">
                    <font-awesome-icon icon="image" />
                    <span class="archivo-nombre">{{ art.archivoImagen.name }}</span>
                    <small>{{ peso(art.archivoImagen) }} · se sube al guardar</small>
                    <button class="a-btn-icono" title="Quitar" @click="art.archivoImagen = null"><font-awesome-icon icon="xmark" /></button>
                  </div>
                  <label v-else class="soltar" :class="{ encima: arrastrando === 'imagen' }"
                         @dragover.prevent="arrastrando = 'imagen'" @dragleave="arrastrando = null" @drop.prevent="alSoltar('imagen', $event)">
                    <input type="file" accept="image/*" @change="alElegir('imagen', $event)" />
                    <font-awesome-icon icon="image" />
                    <span>{{ art.tieneImagenBinaria ? 'Reemplazar imagen' : 'Subir imagen' }}</span>
                    <small>Arrastra aquí o haz clic</small>
                  </label>
                  <button v-if="art.tieneImagenBinaria && !art.archivoImagen" class="guardado-link"
                          @click="abrirArchivo(`/api/evaluacion/auditoria/item/${art.idEA}/imagen`)">
                    <font-awesome-icon icon="eye" /> Ver imagen guardada
                  </button>
                </div>

                <!-- Documento adjunto -->
                <div class="evidencia">
                  <div v-if="art.archivoAdjunto" class="archivo nuevo">
                    <font-awesome-icon icon="paperclip" />
                    <span class="archivo-nombre">{{ art.archivoAdjunto.name }}</span>
                    <small>{{ peso(art.archivoAdjunto) }} · se sube al guardar</small>
                    <button class="a-btn-icono" title="Quitar" @click="art.archivoAdjunto = null"><font-awesome-icon icon="xmark" /></button>
                  </div>
                  <label v-else class="soltar" :class="{ encima: arrastrando === 'adjunto' }"
                         @dragover.prevent="arrastrando = 'adjunto'" @dragleave="arrastrando = null" @drop.prevent="alSoltar('adjunto', $event)">
                    <input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv" @change="alElegir('adjunto', $event)" />
                    <font-awesome-icon icon="paperclip" />
                    <span>{{ art.adjuntoUrl ? 'Reemplazar documento' : 'Subir documento' }}</span>
                    <small>PDF, Word, Excel, PowerPoint…</small>
                  </label>
                  <button v-if="art.adjuntoUrl && !art.archivoAdjunto" class="guardado-link" @click="abrirArchivo(art.adjuntoUrl)">
                    <font-awesome-icon icon="eye" /> Abrir {{ art.adjuntoNombre || 'documento guardado' }}
                  </button>
                </div>
              </div>

              <!-- Imagen por enlace (evaluaciones antiguas) -->
              <div v-if="art.imagenUrl" class="imagen-enlace">
                <img :src="art.imagenUrl" alt="Evidencia enlazada" />
                <small>Imagen enlazada en una versión anterior</small>
              </div>
            </div>
          </article>
        </main>
      </div>

      <!-- Barra inferior -->
      <div class="barra-guardar" :class="{ activa: sucio(art) }">
        <div class="estado">
          <template v-if="guardando"><font-awesome-icon icon="spinner" spin /> Guardando…</template>
          <template v-else-if="intentado && faltan.length">
            <font-awesome-icon icon="triangle-exclamation" class="alerta" /> Falta {{ faltan.join(', ') }}
          </template>
          <template v-else-if="sucio(art)"><span class="punto-sucio"></span> Cambios sin guardar</template>
          <template v-else-if="respondido(art)"><font-awesome-icon icon="circle-check" class="ok" /> Criterio guardado</template>
          <template v-else><span class="pista">Atajos: 1-4 elige el resultado · Ctrl + S guarda</span></template>
        </div>
        <div class="barra-botones">
          <button class="a-btn a-btn-secundario" :disabled="current === 0 || guardando" @click="irA(current - 1)">
            <font-awesome-icon icon="arrow-left" /> <span class="txt">Anterior</span>
          </button>
          <button class="a-btn a-btn-primario" :disabled="guardando" @click="siguiente">
            <template v-if="current < total - 1">
              Guardar y siguiente <font-awesome-icon icon="arrow-right" />
            </template>
            <template v-else>
              Guardar y finalizar <font-awesome-icon icon="flag-checkered" />
            </template>
          </button>
        </div>
      </div>
    </template>

    <!-- Finalizar -->
    <div v-if="modalFinalizar" class="a-modal-fondo" @click.self="modalFinalizar = false">
      <div class="a-modal" role="dialog" aria-modal="true">
        <div class="a-modal-cabeza">
          <h3>{{ terminada ? 'Evaluación completa' : 'Faltan criterios por responder' }}</h3>
          <button class="a-btn-icono" title="Cerrar" @click="modalFinalizar = false"><font-awesome-icon icon="xmark" /></button>
        </div>
        <div class="a-modal-cuerpo">
          <template v-if="terminada">
            <p class="texto-modal">
              Respondiste los {{ total }} criterios. La evaluación queda terminada y lista para generar el informe.
            </p>
            <ul class="resumen-final">
              <li v-for="r in RESULTADOS" :key="r.value"><i :class="r.clase"></i>{{ r.label }} <b>{{ conteo[r.value] }}</b></li>
            </ul>
          </template>
          <template v-else>
            <p class="texto-modal">
              Llevas {{ hechos }} de {{ total }}. Lo respondido ya está guardado; puedes salir y continuar después.
            </p>
            <ul class="lista-pendientes">
              <li v-for="i in pendientes.slice(0, 6)" :key="i">
                <button @click="modalFinalizar = false; irA(i)">
                  <b>{{ articulos[i].numero }}</b> {{ articulos[i].titulo }}
                </button>
              </li>
              <li v-if="pendientes.length > 6" class="mas">y {{ pendientes.length - 6 }} más…</li>
            </ul>
          </template>
        </div>
        <div class="a-modal-pie">
          <template v-if="terminada">
            <button class="a-btn a-btn-secundario" @click="modalFinalizar = false">Seguir revisando</button>
            <button class="a-btn a-btn-primario" @click="salir"><font-awesome-icon icon="circle-check" /> Terminar</button>
          </template>
          <template v-else>
            <button class="a-btn a-btn-secundario" @click="salir">Salir y continuar después</button>
            <button class="a-btn a-btn-primario" @click="irAPendiente">Ir al primero pendiente</button>
          </template>
        </div>
      </div>
    </div>

    <transition name="aviso">
      <div v-if="aviso" class="aviso" :class="aviso.tipo" role="status">
        <font-awesome-icon :icon="aviso.tipo === 'error' ? 'triangle-exclamation' : 'circle-check'" />
        <span>{{ aviso.texto }}</span>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.evaluacion { padding-bottom: 6.5rem; max-width: 1280px; }
.volver { margin-bottom: 0.9rem; }
.cabeza-texto { min-width: 0; }
.cabeza-texto h2 { overflow-wrap: anywhere; }
.cabeza-texto p { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem; }
.cliente { display: inline-flex; align-items: center; gap: 0.35rem; color: var(--texto-2); font-weight: 500; }
.num-eval { color: var(--texto-3); font-size: 0.88rem; }
.solo-movil { display: none; }

.vacio { padding: 3rem 1.5rem; text-align: center; color: var(--texto-2); display: grid; justify-items: center; gap: 0.8rem; }
.vacio svg { font-size: 1.8rem; color: var(--texto-3); }

.eval-grid {
  display: grid;
  grid-template-columns: 310px minmax(0, 1fr);
  gap: 1.25rem;
  align-items: start;
}

/* ---------- Índice ---------- */
.indice {
  position: sticky;
  top: 84px;
  max-height: calc(100vh - 190px);
  display: flex;
  flex-direction: column;
  padding: 1rem 0.9rem 0.6rem;
}
.indice-cabeza { display: flex; justify-content: space-between; align-items: center; }
.avance-texto { font-size: 0.9rem; color: var(--texto-2); width: 100%; display: flex; align-items: baseline; gap: 0.35rem; }
.avance-texto strong { color: var(--texto); font-size: 1rem; }
.porcentaje { margin-left: auto; font-weight: 700; color: var(--azul-600); }
.barra-avance {
  display: flex;
  height: 10px;
  margin: 0.55rem 0 0.7rem;
  border-radius: 999px;
  overflow: hidden;
  background: var(--pendiente-suave);
  gap: 2px;
}
.barra-avance span { height: 100%; transition: width 0.35s ease; }
.barra-avance span:first-child { border-radius: 999px 0 0 999px; }
.leyenda { list-style: none; margin: 0 0 0.75rem; padding: 0; display: flex; flex-wrap: wrap; gap: 0.3rem 0.75rem; font-size: 0.76rem; color: var(--texto-2); }
.leyenda li { display: inline-flex; align-items: center; gap: 0.3rem; }
.leyenda b { color: var(--texto); }
.leyenda i, .resumen-final i { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }
.filtro { margin-bottom: 0.6rem; }
.filtro button { flex: 1; }

.cumple { background: var(--cumple); }
.parcial { background: var(--parcial); }
.nocumple { background: var(--nocumple); }
.noaplica { background: #64748b; }
.pendiente { background: var(--pendiente-suave); box-shadow: inset 0 0 0 1.5px var(--pendiente); }

.indice-lista { overflow-y: auto; margin: 0 -0.5rem; padding: 0 0.5rem 0.4rem; scrollbar-width: thin; }
.indice-lista h4 {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  margin: 0.4rem 0 0.2rem;
  padding: 0.45rem 0.35rem;
  background: var(--superficie);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--texto-3);
}
.indice-lista h4 span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.indice-lista h4 small { flex: none; font-weight: 600; }
.indice-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.42rem 0.45rem;
  border: none;
  border-radius: 8px;
  background: transparent;
  text-align: left;
  font: inherit;
  font-size: 0.85rem;
  color: var(--texto-2);
  cursor: pointer;
}
.indice-item:hover { background: #f3f6fc; color: var(--texto); }
.indice-item.activo { background: var(--azul-100); color: var(--azul-700); font-weight: 600; }
.indice-item .punto { flex: none; width: 10px; height: 10px; border-radius: 50%; }
.item-num { flex: none; min-width: 2.2rem; font-weight: 700; font-variant-numeric: tabular-nums; }
.item-titulo { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.item-sucio { flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--parcial); }
.indice-vacio { margin: 1rem 0; text-align: center; color: var(--cumple); font-size: 0.9rem; }

/* ---------- Ficha ---------- */
.ficha { padding: 1.4rem 1.6rem 1.6rem; }
.ficha-ubicacion { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem 0.9rem; font-size: 0.82rem; color: var(--texto-3); }
.capitulo-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  max-width: 100%;
  padding: 0.22rem 0.65rem;
  border-radius: 999px;
  background: var(--azul-100);
  color: var(--azul-600);
  font-weight: 600;
}
.global { margin-left: auto; font-weight: 700; color: var(--texto-2); font-variant-numeric: tabular-nums; }
.ficha-titulo {
  display: flex;
  gap: 0.7rem;
  align-items: flex-start;
  margin: 0.9rem 0 0.7rem;
  font-family: var(--fuente-titulos);
  font-size: 1.2rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--texto);
}
.ficha-num {
  flex: none;
  padding: 0.12rem 0.55rem;
  border-radius: 8px;
  background: var(--azul-800);
  color: #fff;
  font-size: 0.95rem;
  margin-top: 0.12rem;
}
.pregunta {
  margin: 0 0 1rem;
  padding: 0.95rem 1.1rem;
  border-left: 4px solid var(--azul-500);
  border-radius: 0 10px 10px 0;
  background: #f6f8fd;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--texto);
  white-space: pre-line;
}

.ayuda { margin-bottom: 1.2rem; border: 1px solid #cfe8d6; border-radius: 10px; background: #f3fbf5; }
.ayuda-boton {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.9rem;
  border: none;
  background: transparent;
  font: inherit;
  font-weight: 600;
  color: #166534;
  cursor: pointer;
}
.ayuda-boton .flecha { margin-left: auto; transition: transform 0.2s ease; }
.ayuda-boton .girada { transform: rotate(-90deg); }
.ayuda-cuerpo { padding: 0 0.95rem 0.8rem; display: grid; gap: 0.6rem; }
.ayuda-cuerpo p { margin: 0.15rem 0 0; color: var(--texto); line-height: 1.5; white-space: pre-line; }
.mini { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: #3f7a52; }

.bloque-campo { margin-bottom: 1.1rem; }
.etiqueta { display: block; margin-bottom: 0.4rem; font-size: 0.86rem; font-weight: 600; color: var(--texto-2); }
.etiqueta b { color: var(--nocumple); }
.etiqueta small { font-weight: 400; color: var(--texto-3); }
.bloque-campo textarea { resize: vertical; line-height: 1.5; min-height: 84px; }
.falta input, .falta textarea { border-color: var(--nocumple) !important; box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.12); }
.falta .etiqueta { color: var(--nocumple); }
.falta .resultados { border-radius: 12px; box-shadow: 0 0 0 2px var(--nocumple-suave); }

.resultados { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.6rem; }
.resultado {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 52px;
  padding: 0.6rem 0.7rem;
  border: 1.5px solid var(--borde-fuerte);
  border-radius: 12px;
  background: var(--superficie);
  font: inherit;
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--texto-2);
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease, transform 0.1s ease;
}
.resultado:active { transform: scale(0.98); }
.resultado svg { font-size: 1.1rem; }
.resultado.cumple, .resultado.parcial, .resultado.nocumple, .resultado.noaplica { background: var(--superficie); }
.resultado.cumple svg { color: var(--cumple); }
.resultado.parcial svg { color: var(--parcial); }
.resultado.nocumple svg { color: var(--nocumple); }
.resultado.noaplica svg { color: #64748b; }
.resultado.cumple:hover { border-color: var(--cumple); }
.resultado.parcial:hover { border-color: var(--parcial); }
.resultado.nocumple:hover { border-color: var(--nocumple); }
.resultado.noaplica:hover { border-color: #64748b; }
.resultado.elegido { color: #fff; }
.resultado.elegido svg { color: #fff; }
.resultado.cumple.elegido { background: var(--cumple); border-color: var(--cumple); box-shadow: 0 6px 16px rgba(22, 163, 74, 0.25); }
.resultado.parcial.elegido { background: var(--parcial); border-color: var(--parcial); box-shadow: 0 6px 16px rgba(217, 119, 6, 0.25); }
.resultado.nocumple.elegido { background: var(--nocumple); border-color: var(--nocumple); box-shadow: 0 6px 16px rgba(220, 38, 38, 0.25); }
.resultado.noaplica.elegido { background: #64748b; border-color: #64748b; box-shadow: 0 6px 16px rgba(100, 116, 139, 0.25); }

.evidencias { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.8rem; }
.evidencia { display: flex; flex-direction: column; gap: 0.4rem; min-width: 0; }
.soltar {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 0.2rem;
  padding: 1rem 0.8rem;
  border: 1.5px dashed var(--borde-fuerte);
  border-radius: 12px;
  background: #fafbfe;
  color: var(--texto-2);
  text-align: center;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}
.soltar:hover, .soltar.encima { border-color: var(--azul-500); background: var(--azul-100); color: var(--azul-600); }
.soltar input { position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; }
.soltar svg { font-size: 1.2rem; color: var(--azul-500); }
.soltar span { font-weight: 600; font-size: 0.9rem; }
.soltar small { font-size: 0.76rem; color: var(--texto-3); }
.archivo {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  grid-template-rows: auto auto;
  column-gap: 0.6rem;
  align-items: center;
  padding: 0.7rem 0.5rem 0.7rem 0.85rem;
  border: 1px solid #bcd0f5;
  border-radius: 12px;
  background: var(--azul-100);
}
.archivo > svg { grid-row: span 2; color: var(--azul-600); }
.archivo-nombre { font-weight: 600; font-size: 0.88rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.archivo small { grid-column: 2; color: var(--texto-3); font-size: 0.76rem; }
.archivo .a-btn-icono { grid-column: 3; grid-row: 1 / span 2; }
.guardado-link {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  max-width: 100%;
  padding: 0.25rem 0.1rem;
  border: none;
  background: none;
  font: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--azul-500);
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.guardado-link:hover { text-decoration: underline; }
.imagen-enlace { margin-top: 0.8rem; display: grid; gap: 0.3rem; justify-items: start; }
.imagen-enlace img { max-width: 260px; max-height: 200px; border-radius: 10px; border: 1px solid var(--borde); }
.imagen-enlace small { color: var(--texto-3); font-size: 0.76rem; }

/* ---------- Barra inferior ---------- */
.barra-guardar {
  position: fixed;
  left: calc(76px + 1.5rem);
  right: 1.5rem;
  bottom: 1rem;
  z-index: 80;
  max-width: 1220px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.7rem 0.8rem 0.7rem 1.2rem;
  border: 1px solid var(--borde);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(8px);
  box-shadow: var(--sombra-alta);
}
.barra-guardar.activa { border-color: rgba(217, 119, 6, 0.45); box-shadow: 0 10px 30px rgba(217, 119, 6, 0.16); }
.estado { display: flex; align-items: center; gap: 0.5rem; min-width: 0; font-size: 0.9rem; color: var(--texto-2); font-weight: 500; }
.estado .ok { color: var(--cumple); }
.estado .alerta { color: var(--nocumple); }
.pista { color: var(--texto-3); font-size: 0.82rem; font-weight: 400; }
.punto-sucio { width: 9px; height: 9px; border-radius: 50%; background: var(--parcial); box-shadow: 0 0 0 4px var(--parcial-suave); }
.barra-botones { display: flex; gap: 0.6rem; flex: none; }
.barra-botones .a-btn:disabled { opacity: 0.5; cursor: not-allowed; }

/* ---------- Modal ---------- */
.texto-modal { margin: 0 0 0.9rem; color: var(--texto-2); font-size: 0.92rem; line-height: 1.5; }
.resumen-final { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.5rem; }
.resumen-final li { display: flex; align-items: center; gap: 0.45rem; padding: 0.55rem 0.7rem; border-radius: 10px; background: #f6f8fd; font-size: 0.9rem; }
.resumen-final b { margin-left: auto; }
.lista-pendientes { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.3rem; }
.lista-pendientes li { min-width: 0; }
.lista-pendientes button {
  width: 100%;
  padding: 0.5rem 0.7rem;
  border: 1px solid var(--borde);
  border-radius: 8px;
  background: #fff;
  text-align: left;
  font: inherit;
  font-size: 0.88rem;
  color: var(--texto-2);
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.lista-pendientes button:hover { border-color: var(--azul-500); color: var(--azul-600); }
.lista-pendientes b { color: var(--texto); margin-right: 0.3rem; }
.lista-pendientes .mas { padding: 0.3rem 0.7rem; font-size: 0.85rem; color: var(--texto-3); }

/* ---------- Aviso ---------- */
.aviso {
  position: fixed;
  top: 76px;
  right: 1.5rem;
  z-index: 200;
  max-width: 460px;
  display: flex;
  gap: 0.6rem;
  align-items: flex-start;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  font-size: 0.9rem;
  line-height: 1.45;
  box-shadow: var(--sombra-alta);
}
.aviso svg { margin-top: 0.15rem; flex: none; }
.aviso.ok { background: #ecfdf3; color: #166534; border: 1px solid #bbf7d0; }
.aviso.error { background: #fef2f2; color: #991b1b; border: 1px solid #fecaca; }
.aviso-enter-active, .aviso-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.aviso-enter-from, .aviso-leave-to { opacity: 0; transform: translateY(-8px); }

/* ---------- Tableta y celular ---------- */
@media (max-width: 1100px) {
  .resultados { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 960px) {
  .solo-movil { display: inline-flex; }
  .eval-grid { grid-template-columns: minmax(0, 1fr); }
  .indice {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    z-index: 150;
    width: min(340px, 88vw);
    max-height: none;
    border-radius: 0;
    transform: translateX(105%);
    transition: transform 0.25s ease;
  }
  .indice.abierto { transform: none; }
  .velo-indice { position: fixed; inset: 0; z-index: 140; background: rgba(10, 22, 48, 0.4); }
  .barra-guardar { left: 1rem; right: 1rem; }
}
@media (max-width: 700px) {
  .ficha { padding: 1.1rem 1rem 1.2rem; }
  .ficha-titulo { font-size: 1.05rem; }
  .global { margin-left: 0; }
  .evidencias { grid-template-columns: minmax(0, 1fr); }
  .barra-guardar { bottom: 0.6rem; padding: 0.6rem; }
  .estado { display: none; }
  .barra-botones { width: 100%; }
  .barra-botones .a-btn { flex: 1; justify-content: center; }
  .barra-botones .a-btn-secundario { flex: none; }
  .barra-botones .txt { display: none; }
  .aviso { left: 1rem; right: 1rem; top: 70px; }
  .a-cabecera-acciones { width: 100%; }
  .a-cabecera-acciones .a-btn { flex: 1; justify-content: center; }
}
</style>
