<script setup>
// Fondo del login: video de la camioneta en la carretera de montaña (generado con IA
// a partir de la foto real), sin sonido. Para que el bucle no se note, al final de
// cada vuelta un árbol pasa muy cerca de la cámara y, detrás de él, se cambia a un
// segundo reproductor que arranca desde el inicio. Encima va un tono según la hora.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import videoCarretera from '../assets/login-video.mp4'
import poster from '../assets/login-video-poster.jpg'
import { horaEscena, pesosHora } from './escenaHora'

const videoA = ref(null)
const videoB = ref(null)
const activo = ref(0)          // 0 = A visible, 1 = B visible
const listo = ref(false)
const pasando = ref(false)     // el árbol está cruzando
const saliendo = ref(false)
const quieto = ref(false)

const ANTICIPO = 0.75          // segundos antes del final en que pasa el árbol
const CAMBIO_MS = 380          // momento en que el árbol tapa la escena
const PASO_MS = 1150           // duración del paso del árbol

let raf = null
let cambiando = false
let tiempos = []

const [noche, amanecer, , atardecer] = pesosHora(horaEscena())
const estiloTono = computed(() => ({
  '--noche': noche.toFixed(3),
  '--amanecer': amanecer.toFixed(3),
  '--atardecer': atardecer.toFixed(3)
}))

const actual = () => (activo.value === 0 ? videoA.value : videoB.value)
const otro = () => (activo.value === 0 ? videoB.value : videoA.value)

function reproducir(v) {
  const p = v && v.play()
  if (p && p.catch) p.catch(() => { /* autoplay bloqueado: queda el póster */ })
}

function cambiar() {
  if (cambiando) return
  const sale = actual()
  const entra = otro()
  if (!sale || !entra) return
  cambiando = true
  pasando.value = false
  requestAnimationFrame(() => { pasando.value = true })
  entra.currentTime = 0
  entra.playbackRate = sale.playbackRate
  tiempos.push(setTimeout(() => {
    reproducir(entra)
    activo.value = 1 - activo.value
  }, CAMBIO_MS))
  tiempos.push(setTimeout(() => {
    sale.pause()
    sale.currentTime = 0
    pasando.value = false
    cambiando = false
  }, PASO_MS))
}

function vigilar() {
  raf = requestAnimationFrame(vigilar)
  const v = actual()
  if (!v || cambiando || !v.duration || v.paused) return
  if (v.duration - v.currentTime < ANTICIPO * v.playbackRate) cambiar()
}

function velocidad(x) {
  for (const v of [videoA.value, videoB.value]) if (v) v.playbackRate = x
}

// Mientras valida: la camioneta va un poco más rápido
function escanear(activa) {
  if (!saliendo.value) velocidad(activa ? 1.3 : 1)
}
// Ingreso correcto: acelera, la cámara la sigue y se funde a azul
function aprobar() {
  saliendo.value = true
  velocidad(2.2)
  return new Promise((ok) => setTimeout(ok, 1100))
}
function rechazar() {
  velocidad(1)
}
defineExpose({ escanear, aprobar, rechazar })

function alReproducir() { listo.value = true }
// Si la pestaña estuvo en segundo plano y el video llegó al final sin cambiar
function alTerminar(ev) {
  if (ev.target === actual()) cambiar()
}

onMounted(() => {
  quieto.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (quieto.value || !videoA.value) return
  videoA.value.muted = true
  videoB.value.muted = true
  reproducir(videoA.value)
  raf = requestAnimationFrame(vigilar)
})

onBeforeUnmount(() => {
  if (raf) cancelAnimationFrame(raf)
  tiempos.forEach(clearTimeout)
  for (const v of [videoA.value, videoB.value]) if (v) v.pause()
})
</script>

<template>
  <div class="escena-video" :class="{ saliendo }" :style="estiloTono" aria-hidden="true">
    <img class="poster" :src="poster" alt="" />
    <video
      ref="videoA"
      class="video"
      :class="{ visible: listo && activo === 0 }"
      :src="videoCarretera"
      :poster="poster"
      muted
      playsinline
      preload="auto"
      disablepictureinpicture
      @playing="alReproducir"
      @ended="alTerminar"
    ></video>
    <video
      ref="videoB"
      class="video"
      :class="{ visible: listo && activo === 1 }"
      :src="videoCarretera"
      muted
      playsinline
      preload="auto"
      disablepictureinpicture
      @ended="alTerminar"
    ></video>

    <!-- Árbol en primer plano que tapa el cambio de vuelta -->
    <div class="arbol" :class="{ pasando }"></div>

    <div class="tono tono-noche"></div>
    <div class="tono tono-amanecer"></div>
    <div class="tono tono-atardecer"></div>
  </div>
</template>

<style scoped>
.escena-video { position: absolute; inset: 0; overflow: hidden; }

.poster,
.video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 50%;
  /* corre la escena a la derecha: la izquierda queda tras el formulario */
  transform: scale(1.12);
  transform-origin: 100% 50%;
  transition: transform 1.2s cubic-bezier(.55, 0, .35, 1), opacity 0.25s linear;
}
.video { opacity: 0; }
.video.visible { opacity: 1; }

.saliendo .poster,
.saliendo .video { transform: scale(1.3); }

/* Follaje muy cerca de la cámara: entra pequeño, crece y sale por la derecha */
.arbol {
  position: absolute;
  top: -25%;
  left: 35%;
  width: 75%;
  height: 150%;
  pointer-events: none;
  opacity: 0;
  filter: blur(16px);
  background:
    radial-gradient(34% 22% at 50% 22%, rgba(16, 32, 17, 0.98) 55%, transparent 72%),
    radial-gradient(30% 20% at 28% 42%, rgba(11, 25, 13, 0.98) 55%, transparent 72%),
    radial-gradient(32% 22% at 72% 45%, rgba(20, 38, 19, 0.97) 55%, transparent 72%),
    radial-gradient(36% 22% at 48% 62%, rgba(9, 21, 11, 0.98) 55%, transparent 72%),
    radial-gradient(28% 18% at 25% 78%, rgba(14, 29, 15, 0.97) 55%, transparent 72%),
    radial-gradient(30% 20% at 74% 80%, rgba(12, 26, 13, 0.97) 55%, transparent 72%),
    radial-gradient(12% 8% at 62% 30%, rgba(70, 95, 50, 0.55), transparent 80%),
    radial-gradient(10% 7% at 38% 55%, rgba(60, 85, 45, 0.45), transparent 80%),
    linear-gradient(90deg, transparent 43%, rgba(10, 14, 9, 0.96) 47%, rgba(10, 14, 9, 0.96) 53%, transparent 57%);
}
.arbol.pasando { animation: pasar 1.15s cubic-bezier(.45, .05, .55, .95) forwards; }
@keyframes pasar {
  0%   { transform: translateX(-15%) scale(0.7); opacity: 0; }
  12%  { opacity: 1; }
  35%  { transform: translateX(5%) scale(1.35); }
  88%  { opacity: 1; }
  100% { transform: translateX(180%) scale(2.6); opacity: 0; }
}

/* Tono según la hora del día */
.tono { position: absolute; inset: 0; pointer-events: none; }
.tono-noche {
  background: linear-gradient(180deg, rgba(6, 12, 40, 0.80), rgba(8, 17, 50, 0.62));
  mix-blend-mode: multiply;
  opacity: var(--noche);
}
.tono-amanecer {
  background: linear-gradient(200deg, rgba(255, 170, 150, 0.55), rgba(140, 130, 200, 0.25) 55%, transparent);
  mix-blend-mode: soft-light;
  opacity: var(--amanecer);
}
.tono-atardecer {
  background: linear-gradient(200deg, rgba(255, 140, 60, 0.70), rgba(200, 80, 90, 0.30) 55%, transparent);
  mix-blend-mode: soft-light;
  opacity: var(--atardecer);
}

@media (max-width: 860px) {
  .poster,
  .video { object-position: 70% 50%; transform: none; }
}
</style>
