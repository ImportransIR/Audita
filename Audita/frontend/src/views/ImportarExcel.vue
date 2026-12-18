<script setup>
// Cargar una auditoría desde una lista de chequeo en Excel, para cualquier requisito
// 1) Se elige el archivo y el requisito → vista previa (no guarda)  2) Se confirma → se crea la auditoría  3) Se descarga el informe
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { getUser } from "../auth";
import { descargarArchivo } from "../api/archivos";

const router = useRouter();

const archivo = ref(null);
const arrastrando = ref(false);
const leyendo = ref(false);
const guardando = ref(false);
const error = ref("");
const vista = ref(null); // respuesta de la vista previa
const guardada = ref(null); // respuesta al confirmar
const clientes = ref([]);
const evaluadores = ref([]);
const clienteId = ref("");
const evaluadorId = ref("");
const permitirDuplicado = ref(false);
const generandoPdf = ref(false);
const filtro = ref("");
const normas = ref([]);
const tipos = ref([]);
const normaId = ref(""); // id del requisito o "nueva"
const nuevaTitulo = ref("");
const nuevaCodigo = ref("");
const nuevaTipoId = ref("");
const agregarNuevos = ref(true);
const cruzando = ref(false);
const abiertos = ref(new Set()); // hallazgos expandidos
function alternar(id) {
  const s = new Set(abiertos.value);
  s.has(id) ? s.delete(id) : s.add(id);
  abiertos.value = s;
}

const RESULTADOS = {
  CUMPLE: { texto: "Cumple", clase: "r-cumple" },
  PARCIAL: { texto: "Parcial", clase: "r-parcial" },
  NO_CUMPLE: { texto: "No cumple", clase: "r-nocumple" },
  NO_APLICA: { texto: "No aplica", clase: "r-noaplica" },
  PENDIENTE: { texto: "Pendiente", clase: "r-pendiente" },
};

onMounted(async () => {
  try {
    const r = await fetch("/api/importacion/opciones");
    const d = await r.json();
    clientes.value = d.clientes || [];
    evaluadores.value = d.evaluadores || [];
    normas.value = d.normas || [];
    tipos.value = d.tipos || [];
    const yo = getUser();
    if (yo && evaluadores.value.some((e) => e.id === yo.id)) evaluadorId.value = yo.id;
  } catch {
    error.value = "No se pudieron cargar los clientes y evaluadores.";
  }
});

function elegir(e) {
  const f = e.target.files?.[0];
  if (f) leer(f);
  e.target.value = "";
}

function soltar(e) {
  arrastrando.value = false;
  const f = e.dataTransfer.files?.[0];
  if (f) leer(f);
}

async function leer(f) {
  error.value = "";
  vista.value = null;
  guardada.value = null;
  permitirDuplicado.value = false;
  if (!/\.xlsx$/i.test(f.name)) {
    error.value = "El archivo debe ser un Excel .xlsx (la lista de chequeo diligenciada).";
    return;
  }
  archivo.value = f;
  leyendo.value = true;
  try {
    const fd = new FormData();
    fd.append("archivo", f);
    const r = await fetch("/api/importacion/vista-previa", { method: "POST", body: fd });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || "No se pudo leer el Excel");
    vista.value = d;
    normaId.value = d.sugerida || "";
    prellenarNueva(d);
    sugerirCliente(d);
  } catch (e) {
    error.value = e.message;
    archivo.value = null;
  } finally {
    leyendo.value = false;
  }
}

// Sugiere el cliente si su nombre aparece en la sede o el título del Excel
function sugerirCliente(d) {
  if (clienteId.value) return;
  const norm = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const texto = norm(`${d.encabezado?.sede} ${d.encabezado?.subtituloLista}`);
  const coinciden = clientes.value.filter((c) => {
    const nombre = norm(c.nombre).trim();
    return nombre && texto.includes(nombre);
  });
  if (coinciden.length === 1) clienteId.value = coinciden[0].id;
}

function prellenarNueva(d) {
  const e = d.encabezado || {};
  nuevaTitulo.value = (e.tituloLista || e.subtituloLista || "").replace(/\s+/g, " ").trim().slice(0, 200);
  const num = d.numerosNorma?.[0];
  const anio = /\b(20\d{2})\b/.exec(`${e.tituloLista} ${e.subtituloLista}`)?.[1];
  nuevaCodigo.value = num ? `RES-${num}${anio ? "-" + anio : ""}` : "";
  const auditoria = tipos.value.find((t) => /auditor/i.test(t.nombre));
  nuevaTipoId.value = auditoria?.id || "";
}

// Al cambiar el requisito se recalcula el cruce de criterios
async function cambiarNorma() {
  if (!vista.value) return;
  if (!normaId.value || normaId.value === "nueva") {
    vista.value = { ...vista.value, cruce: null };
    return;
  }
  cruzando.value = true;
  try {
    const fd = new FormData();
    fd.append("archivo", archivo.value);
    fd.append("normaId", normaId.value);
    const r = await fetch("/api/importacion/vista-previa", { method: "POST", body: fd });
    const d = await r.json();
    if (r.ok) vista.value = { ...vista.value, cruce: d.cruce };
  } finally {
    cruzando.value = false;
  }
}

const normaElegida = computed(() => normas.value.find((n) => n.id === normaId.value));
const cruce = computed(() => vista.value?.cruce);
const esNueva = computed(() => normaId.value === "nueva");
// Cuántos criterios quedarán en la auditoría
const incluidos = computed(() => {
  if (esNueva.value) return vista.value?.criterios.length || 0;
  if (!cruce.value) return 0;
  if (cruce.value.criteriosRequisito === 0) return vista.value.criterios.length;
  return cruce.value.coinciden + (agregarNuevos.value ? cruce.value.nuevos.length : 0);
});
function listaCorta(arr, max = 12) {
  return arr.length > max ? `${arr.slice(0, max).join(", ")} y ${arr.length - max} más` : arr.join(", ");
}

const enc = computed(() => vista.value?.encabezado || {});
const res = computed(() => vista.value?.resumen || {});
const fechaTexto = computed(() => {
  const f = enc.value.fecha;
  if (!f) return "—";
  const [y, m, d] = f.split("-");
  return `${d}/${m}/${y}`;
});
const auditores = computed(() => [enc.value.auditor, enc.value.auditora].filter(Boolean).join(" · ") || "—");

const capitulos = computed(() => {
  const q = filtro.value.trim().toLowerCase();
  const grupos = new Map();
  for (const c of vista.value?.criterios || []) {
    if (q && !`${c.id} ${c.componente} ${c.pregunta} ${c.hallazgo} ${c.resultadoTexto}`.toLowerCase().includes(q)) continue;
    if (!grupos.has(c.capitulo)) grupos.set(c.capitulo, []);
    grupos.get(c.capitulo).push(c);
  }
  return [...grupos.entries()].map(([nombre, items]) => ({ nombre, items }));
});

const hayDuplicado = computed(() => (vista.value?.duplicadas || []).length > 0);
const puedeGuardar = computed(
  () =>
    vista.value && clienteId.value && evaluadorId.value && !guardando.value && !cruzando.value &&
    (!hayDuplicado.value || permitirDuplicado.value) &&
    (esNueva.value ? nuevaTitulo.value.trim() && nuevaCodigo.value.trim() && nuevaTipoId.value : normaId.value && incluidos.value > 0)
);

async function guardar() {
  if (!puedeGuardar.value) return;
  guardando.value = true;
  error.value = "";
  try {
    const fd = new FormData();
    fd.append("archivo", archivo.value);
    fd.append("clienteId", clienteId.value);
    fd.append("evaluadorId", evaluadorId.value);
    fd.append("permitirDuplicado", String(permitirDuplicado.value));
    fd.append("normaId", normaId.value);
    fd.append("agregarNuevos", String(agregarNuevos.value));
    if (esNueva.value) {
      fd.append("nuevaTitulo", nuevaTitulo.value.trim());
      fd.append("nuevaCodigo", nuevaCodigo.value.trim());
      fd.append("nuevaTipoId", nuevaTipoId.value);
    }
    const r = await fetch("/api/importacion", { method: "POST", body: fd });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || "No se pudo guardar la auditoría");
    guardada.value = d;
    if (esNueva.value || d.criteriosAgregados) {
      // refrescar la lista de requisitos para la próxima carga
      fetch("/api/importacion/opciones").then((x) => x.json()).then((o) => (normas.value = o.normas || normas.value)).catch(() => {});
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (e) {
    error.value = e.message;
  } finally {
    guardando.value = false;
  }
}

async function descargarPdf() {
  generandoPdf.value = true;
  try {
    await descargarArchivo(`/api/reportes/${guardada.value.id}/descargar`, `informe-evaluacion-${guardada.value.id}.pdf`);
  } catch {
    error.value = "No se pudo generar el informe. Intente de nuevo en un momento.";
  } finally {
    generandoPdf.value = false;
  }
}

function reiniciar() {
  archivo.value = null;
  vista.value = null;
  guardada.value = null;
  error.value = "";
  filtro.value = "";
  permitirDuplicado.value = false;
  normaId.value = "";
  agregarNuevos.value = true;
}
</script>

<template>
  <div class="importar">
    <h2>Cargar auditoría desde Excel</h2>
    <p class="sub">
      Suba la lista de chequeo ya diligenciada (.xlsx) de cualquier requisito (Res. 1811, 40234, 40595…).
      Antes de guardar verá lo que se leyó del archivo y cómo coincide con el requisito.
    </p>

    <div v-if="error" class="alerta alerta-error">{{ error }}</div>

    <!-- 3. GUARDADA -->
    <section v-if="guardada" class="tarjeta exito">
      <div class="exito-icono">✓</div>
      <div class="exito-texto">
        <h3>Auditoría #{{ guardada.id }} guardada</h3>
        <p>
          Estado: <strong>{{ guardada.estado }}</strong> ·
          Cumplimiento: <strong>{{ guardada.resumen?.cumplimiento }}%</strong> ·
          {{ guardada.resumen?.total }} criterios
        </p>
        <p>Requisito: <strong>{{ guardada.normaTitulo }}</strong></p>
        <p v-if="guardada.criteriosAgregados" class="nota">
          Se agregaron {{ guardada.criteriosAgregados }} criterios nuevos al requisito.
        </p>
        <p v-if="guardada.estado !== 'Terminado'" class="nota">
          Tiene criterios pendientes: complételos en la evaluación para que aparezca en Reportes.
        </p>
      </div>
      <div class="exito-acciones">
        <button v-if="guardada.estado === 'Terminado'" class="btn-principal" :disabled="generandoPdf" @click="descargarPdf">
          {{ generandoPdf ? "Generando informe…" : "Descargar informe PDF" }}
        </button>
        <button class="btn-secundario" @click="router.push(`/lex/evaluacion/${guardada.id}`)">Ver la evaluación</button>
        <button class="btn-secundario" @click="reiniciar">Cargar otro Excel</button>
      </div>
    </section>

    <!-- 1. ELEGIR ARCHIVO -->
    <label
      v-if="!guardada"
      class="zona"
      :class="{ arrastrando, cargado: !!archivo }"
      @dragover.prevent="arrastrando = true"
      @dragleave.prevent="arrastrando = false"
      @drop.prevent="soltar"
    >
      <input type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" @change="elegir" hidden />
      <span v-if="leyendo" class="zona-titulo">Leyendo el Excel…</span>
      <template v-else-if="archivo">
        <span class="zona-titulo">📄 {{ archivo.name }}</span>
        <span class="zona-ayuda">Haga clic o arrastre otro archivo para cambiarlo</span>
      </template>
      <template v-else>
        <span class="zona-titulo">Arrastre aquí el Excel o haga clic para elegirlo</span>
        <span class="zona-ayuda">Lista de chequeo de cualquier requisito · formato .xlsx</span>
      </template>
    </label>

    <!-- 2. VISTA PREVIA -->
    <template v-if="vista && !guardada">
      <section class="tarjeta">
        <h3>Datos de la auditoría</h3>
        <div class="datos">
          <div><span>Código</span>{{ enc.codigo || "—" }}</div>
          <div><span>Fecha</span>{{ fechaTexto }}</div>
          <div class="ancho"><span>Sede</span>{{ enc.sede || "—" }}</div>
          <div><span>Titular de la licencia</span>{{ enc.titular || "—" }}</div>
          <div><span>Categoría</span>{{ enc.categoria || "—" }}</div>
          <div><span>Proceso / área</span>{{ enc.proceso || "—" }}</div>
          <div><span>Encargado de protección radiológica</span>{{ enc.encargadoPR || "—" }}</div>
          <div class="ancho"><span>Auditor(es)</span>{{ auditores }}</div>
        </div>
      </section>

      <section class="tarjeta">
        <h3>Resultados</h3>
        <div class="chips">
          <div class="chip r-cumple"><b>{{ res.CUMPLE }}</b>Cumple</div>
          <div class="chip r-parcial"><b>{{ res.PARCIAL }}</b>Parcial</div>
          <div class="chip r-nocumple"><b>{{ res.NO_CUMPLE }}</b>No cumple</div>
          <div class="chip r-noaplica"><b>{{ res.NO_APLICA }}</b>No aplica</div>
          <div v-if="res.PENDIENTE" class="chip r-pendiente"><b>{{ res.PENDIENTE }}</b>Pendiente</div>
          <div class="chip total"><b>{{ res.cumplimiento }}%</b>Cumplimiento</div>
        </div>
        <p class="nota">Parcial cuenta la mitad; "No aplica" no entra en el cálculo.</p>
      </section>

      <div v-for="(a, i) in vista.advertencias" :key="'a' + i" class="alerta alerta-aviso">⚠ {{ a }}</div>
      <div v-if="hayDuplicado" class="alerta alerta-error">
        Ya existe una auditoría con el código <strong>{{ enc.codigo }}</strong>
        (#{{ vista.duplicadas.map((d) => d.id).join(", #") }}). Si guarda, quedará repetida.
        <label class="check"><input type="checkbox" v-model="permitirDuplicado" /> Guardarla de todas formas</label>
      </div>

      <section class="tarjeta guardar">
        <h3>Guardar en Audita</h3>
        <div class="form-row">
          <label>Requisito</label>
          <select v-model="normaId" class="input-form" @change="cambiarNorma">
            <option value="">Seleccione…</option>
            <option v-for="n in normas" :key="n.id" :value="n.id">
              {{ n.titulo }} ({{ n.codigo }}) · {{ n.criterios ? n.criterios + " criterios" : "vacío" }}{{ n.id === vista.sugerida ? " · sugerido" : "" }}
            </option>
            <option value="nueva">➕ Crear requisito nuevo con este Excel</option>
          </select>
        </div>

        <div v-if="esNueva" class="nueva">
          <div class="form-row"><label>Título</label><input v-model="nuevaTitulo" class="input-form" /></div>
          <div class="form-row"><label>Código</label><input v-model="nuevaCodigo" class="input-form" /></div>
          <div class="form-row">
            <label>Tipo</label>
            <select v-model="nuevaTipoId" class="input-form">
              <option value="">Seleccione…</option>
              <option v-for="t in tipos" :key="t.id" :value="t.id">{{ t.nombre }}</option>
            </select>
          </div>
          <p class="nota">Se creará el requisito con los {{ vista.criterios.length }} criterios del Excel.</p>
        </div>

        <div v-else-if="cruzando" class="cruce">Comparando con el requisito…</div>
        <div v-else-if="cruce" class="cruce">
          <template v-if="cruce.criteriosRequisito === 0">
            El requisito <strong>{{ normaElegida?.titulo }}</strong> está vacío: se llenará con los
            <strong>{{ vista.criterios.length }}</strong> criterios del Excel.
          </template>
          <template v-else>
            <div><strong>{{ cruce.coinciden }}</strong> de {{ vista.criterios.length }} criterios del Excel coinciden con el requisito (por su número).</div>
            <div v-if="cruce.nuevos.length" class="cruce-linea">
              <strong>{{ cruce.nuevos.length }}</strong> no existen en el requisito: {{ listaCorta(cruce.nuevos) }}.
              <label class="check"><input type="checkbox" v-model="agregarNuevos" /> Agregarlos al requisito</label>
            </div>
            <div v-if="cruce.faltantes.length" class="cruce-linea">
              <strong>{{ cruce.faltantes.length }}</strong> criterios del requisito no vienen en el Excel y no se incluirán: {{ listaCorta(cruce.faltantes) }}.
            </div>
            <div v-if="cruce.textoDistinto?.length" class="cruce-alerta">
              ⚠ {{ cruce.textoDistinto.length }} {{ cruce.textoDistinto.length === 1 ? "criterio tiene" : "criterios tienen" }} el mismo número pero otra pregunta
              ({{ listaCorta(cruce.textoDistinto) }}): sus resultados quedarían en criterios que no corresponden.
              Revise que sea el requisito correcto o cree uno nuevo.
            </div>
            <div v-if="cruce.coinciden === 0" class="cruce-alerta">
              Ningún número coincide: probablemente no es el requisito correcto.
            </div>
          </template>
          <div class="nota">La auditoría tendrá {{ incluidos }} criterios.</div>
        </div>

        <div class="form-row">
          <label>Cliente</label>
          <select v-model="clienteId" class="input-form">
            <option value="">Seleccione…</option>
            <option v-for="c in clientes" :key="c.id" :value="c.id">{{ c.nombre }}</option>
          </select>
        </div>
        <div class="form-row">
          <label>Evaluador</label>
          <select v-model="evaluadorId" class="input-form">
            <option value="">Seleccione…</option>
            <option v-for="e in evaluadores" :key="e.id" :value="e.id">{{ e.nombre }}</option>
          </select>
        </div>
        <div class="acciones">
          <button class="btn-secundario" @click="reiniciar">Cancelar</button>
          <button class="btn-principal" :disabled="!puedeGuardar" @click="guardar">
            {{ guardando ? "Guardando…" : "Guardar auditoría" }}
          </button>
        </div>
      </section>
      <section class="tarjeta">
        <div class="tabla-cabecera">
          <h3>Criterios ({{ vista.criterios.length }})</h3>
          <input v-model="filtro" class="input-form buscar" placeholder="Buscar en criterios u observaciones…" />
        </div>
        <table class="tabla">
          <thead>
            <tr><th>ID</th><th>Criterio</th><th>Resultado</th><th>Hallazgo / observaciones</th></tr>
          </thead>
          <tbody>
            <template v-for="cap in capitulos" :key="cap.nombre">
              <tr class="capitulo"><td colspan="4">{{ cap.nombre }}</td></tr>
              <tr v-for="c in cap.items" :key="c.id">
                <td class="id">{{ c.id }}</td>
                <td>
                  <div class="comp">{{ c.componente }}</div>
                  <div class="preg">{{ c.pregunta }}</div>
                  <div v-if="c.referencia" class="ref">{{ c.referencia }}</div>
                </td>
                <td><span class="badge" :class="RESULTADOS[c.resultado || 'PENDIENTE'].clase">{{ RESULTADOS[c.resultado || 'PENDIENTE'].texto }}</span></td>
                <td class="hallazgo">
                  <div :class="{ recortado: !abiertos.has(c.id) }">{{ c.hallazgo || "—" }}</div>
                  <button v-if="c.hallazgo && c.hallazgo.length > 220" class="ver-mas" @click="alternar(c.id)">
                    {{ abiertos.has(c.id) ? "Ver menos" : "Ver más" }}
                  </button>
                </td>
              </tr>
            </template>
            <tr v-if="!capitulos.length"><td colspan="4" class="vacio">Ningún criterio coincide con la búsqueda.</td></tr>
          </tbody>
        </table>
      </section>

    </template>
  </div>
</template>

<style scoped>
.importar {
  max-width: 1100px;
  margin: 0 auto;
  font-family: "Inter", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  color: #2c3e50;
}
h2 { margin: 0.5rem 0 0.3rem; font-size: 2.1rem; color: #233c7a; }
h3 { margin: 0 0 0.9rem; color: #233c7a; font-size: 1.2rem; }
.sub { margin: 0 0 1.4rem; color: #5b6b82; }
.tarjeta {
  background: #fff;
  border-radius: 16px;
  padding: 1.5rem 1.8rem;
  box-shadow: 0 2px 13px rgba(44, 62, 80, 0.1);
  margin-bottom: 1.2rem;
}
.zona {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  padding: 2.2rem 1rem;
  border: 2px dashed #9fb4e0;
  border-radius: 16px;
  background: #f8fbff;
  cursor: pointer;
  margin-bottom: 1.2rem;
  transition: background 0.15s, border-color 0.15s;
}
.zona:hover, .zona.arrastrando { background: #eef4ff; border-color: #4469c8; }
.zona.cargado { border-style: solid; }
.zona-titulo { font-size: 1.15rem; font-weight: 600; color: #233c7a; }
.zona-ayuda { color: #6b7a90; font-size: 0.95rem; }
.datos { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.8rem 1.6rem; }
.datos div { white-space: pre-line; }
.datos .ancho { grid-column: span 2; }
.datos span { display: block; font-size: 0.8rem; font-weight: 600; color: #6b7a90; text-transform: uppercase; letter-spacing: 0.02em; }
.chips { display: flex; flex-wrap: wrap; gap: 0.7rem; }
.chip { min-width: 110px; padding: 0.7rem 1rem; border-radius: 12px; text-align: center; font-size: 0.95rem; }
.chip b { display: block; font-size: 1.6rem; }
.chip.total { background: #233c7a; color: #fff; }
.r-cumple { background: #e5f6e8; color: #1e7b34; }
.r-parcial { background: #fff4dd; color: #9a6400; }
.r-nocumple { background: #fde8e6; color: #b0281a; }
.r-noaplica { background: #eef0f3; color: #556070; }
.r-pendiente { background: #e9eefc; color: #3651a0; }
.nota { color: #6b7a90; font-size: 0.9rem; margin: 0.8rem 0 0; }
.alerta { border-radius: 12px; padding: 0.8rem 1.1rem; margin-bottom: 1rem; }
.alerta-error { background: #fde8e6; color: #8e2216; }
.alerta-aviso { background: #fff4dd; color: #7a5200; }
.cruce { background: #f3f7ff; border-radius: 12px; padding: 0.8rem 1.1rem; margin: -0.2rem 0 1rem; color: #2c3e50; }
.cruce .nota { margin-top: 0.5rem; }
.cruce-linea { margin-top: 0.4rem; }
.cruce-alerta { margin-top: 0.5rem; color: #8e2216; font-weight: 600; }
.nueva { border-left: 3px solid #9fb4e0; padding-left: 1rem; margin-bottom: 1rem; }
.check { display: block; margin-top: 0.5rem; font-weight: 600; cursor: pointer; }
.tabla-cabecera { display: flex; justify-content: space-between; align-items: center; gap: 1rem; margin-bottom: 0.6rem; }
.tabla-cabecera h3 { margin: 0; }
.buscar { max-width: 360px; }
.tabla { width: 100%; border-collapse: collapse; font-size: 0.92rem; }
.tabla th { text-align: left; background: #eaf1ff; color: #233c7a; padding: 0.55rem 0.6rem; position: sticky; top: 0; }
.tabla td { border-top: 1px solid #e6ebf3; padding: 0.6rem; vertical-align: top; }
.tabla .capitulo td { background: #f6f8fb; font-weight: 700; color: #233c7a; }
.tabla .id { font-weight: 700; width: 42px; }
.comp { font-weight: 600; }
.preg { color: #44546a; margin-top: 0.2rem; }
.ref { color: #6b7a90; font-style: italic; font-size: 0.85rem; margin-top: 0.25rem; }
.hallazgo { white-space: pre-line; color: #44546a; width: 46%; }
.recortado { display: -webkit-box; -webkit-line-clamp: 4; line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
.ver-mas { background: none; color: #4469c8; padding: 0.2rem 0; font-size: 0.85rem; font-weight: 600; }
.badge { display: inline-block; padding: 0.2rem 0.6rem; border-radius: 999px; font-weight: 600; font-size: 0.85rem; white-space: nowrap; }
.vacio { text-align: center; color: #6b7a90; }
.form-row { display: flex; align-items: center; gap: 16px; margin-bottom: 1rem; }
.form-row label { width: 110px; font-weight: 600; }
.input-form {
  flex: 1;
  min-width: 0;
  width: 100%;
  text-overflow: ellipsis;
  padding: 0.6rem 1rem;
  border-radius: 10px;
  border: 1.5px solid #bfcbe7;
  background: #f8fbff;
  color: #233c7a;
  font-size: 1rem;
  font-family: inherit;
}
.acciones, .exito-acciones { display: flex; justify-content: flex-end; gap: 0.8rem; flex-wrap: wrap; }
button { border: none; border-radius: 9px; padding: 0.6rem 1.6rem; font-size: 1rem; cursor: pointer; font-family: inherit; }
.btn-principal { background: #8dc63f; color: #fff; font-weight: 600; }
.btn-secundario { background: #e9eefc; color: #233c7a; }
button[disabled] { background: #b4b4b4; color: #fff; cursor: not-allowed; }
.exito { display: flex; align-items: center; gap: 1.4rem; flex-wrap: wrap; }
.exito-icono { width: 54px; height: 54px; border-radius: 50%; background: #8dc63f; color: #fff; font-size: 1.8rem; display: flex; align-items: center; justify-content: center; }
.exito-texto { flex: 1; min-width: 260px; }
.exito-texto h3 { margin-bottom: 0.3rem; }
.exito-texto p { margin: 0.2rem 0; }
@media (max-width: 760px) {
  .datos { grid-template-columns: 1fr; }
  .datos .ancho { grid-column: span 1; }
  .tabla-cabecera { flex-direction: column; align-items: stretch; }
  .buscar { max-width: none; }
}
</style>
