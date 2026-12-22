<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { setSession } from '../auth'
import { API_URL } from '../config/api'
import { despertarServidor } from '../api/fetch-patch'
import VideoLogin from '../components/VideoLogin.vue'
import { horaEscena, saludo } from '../components/escenaHora'

const router = useRouter()

const email = ref('')
const password = ref('')
const verClave = ref(false)
const error = ref('')
const loading = ref(false)
const exito = ref(false)
const lento = ref(false)      // el servidor (Render) está "despertando"
const sacudir = ref(false)
const escena3d = ref(null)
const textoSaludo = saludo(horaEscena())

let temporizadorLento = null

// El servidor gratuito se duerme si nadie lo usa. Se despierta (junto con la base de datos)
// apenas se abre el login, mientras la persona escribe su correo y su clave.
despertarServidor()

const textoBoton = computed(() => {
  if (exito.value) return '¡Bienvenido!'
  if (loading.value) return 'Ingresando…'
  return 'Ingresar'
})

function traducirError(msg) {
  if (!msg) return 'No se pudo iniciar sesión.'
  if (/credenciales/i.test(msg)) return 'Correo o contraseña incorrectos.'
  if (/requeridos/i.test(msg)) return 'Escribe tu correo y tu contraseña.'
  if (/desactivado/i.test(msg)) return 'Tu usuario está desactivado. Habla con el administrador.'
  if (/failed to fetch|networkerror|load failed/i.test(msg))
    return 'No hay conexión con el servidor. Revisa tu internet e intenta de nuevo.'
  if (/^Error (502|503|504)$/.test(msg))
    return 'El servidor está iniciando. Espera unos segundos e intenta de nuevo.'
  if (/^Error 5\d\d$/.test(msg))
    return 'El servidor tuvo un problema. Intenta de nuevo en un momento.'
  return msg
}

function efectoOnda(ev) {
  const btn = ev.currentTarget
  const r = btn.getBoundingClientRect()
  const onda = document.createElement('span')
  const lado = Math.max(r.width, r.height) * 2
  onda.className = 'onda'
  onda.style.width = onda.style.height = `${lado}px`
  onda.style.left = `${(ev.clientX || r.left + r.width / 2) - r.left - lado / 2}px`
  onda.style.top = `${(ev.clientY || r.top + r.height / 2) - r.top - lado / 2}px`
  btn.appendChild(onda)
  setTimeout(() => onda.remove(), 700)
}

const handleLogin = async () => {
  if (loading.value || exito.value) return
  error.value = ''

  if (!email.value.trim() || !password.value) {
    error.value = 'Escribe tu correo y tu contraseña.'
    dispararSacudida()
    return
  }

  loading.value = true
  lento.value = false
  temporizadorLento = setTimeout(() => { lento.value = true }, 4000)
  escena3d.value?.escanear(true)

  try {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value.trim(), password: password.value })
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.error || `Error ${res.status}`)

    setSession(data.token, data.user)
    exito.value = true
    // La lupa aprueba con un ✓, la camioneta acelera y entramos al panel.
    const espera = escena3d.value ? escena3d.value.aprobar() : new Promise((ok) => setTimeout(ok, 900))
    espera.then(() => router.push('/lex/dashboard'))
  } catch (e) {
    error.value = traducirError(e.message)
    escena3d.value?.rechazar()
    dispararSacudida()
  } finally {
    if (!exito.value) escena3d.value?.escanear(false)
    clearTimeout(temporizadorLento)
    loading.value = false
    lento.value = false
  }
}

function dispararSacudida() {
  sacudir.value = false
  requestAnimationFrame(() => { sacudir.value = true })
  setTimeout(() => { sacudir.value = false }, 600)
}

onBeforeUnmount(() => clearTimeout(temporizadorLento))
</script>

<template>
  <div class="escena" :class="{ saliendo: exito }">
    <!-- Fondo en movimiento: video de la camioneta -->
    <div class="fondo" aria-hidden="true">
      <div class="marco-3d">
        <VideoLogin ref="escena3d" />
      </div>
      <div class="velo"></div>
      <div class="particulas">
        <span v-for="n in 14" :key="n" :style="{ '--i': n }"></span>
      </div>
    </div>

    <!-- Contenido -->
    <main class="panel">
      <header class="marca">
        <div class="titulo">
          <span class="lupa" aria-hidden="true">
            <svg viewBox="0 0 64 64">
              <defs>
                <linearGradient id="mango" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#b6e36a" />
                  <stop offset="1" stop-color="#5f9a1f" />
                </linearGradient>
                <clipPath id="lente"><circle cx="26" cy="26" r="17" /></clipPath>
              </defs>
              <circle cx="26" cy="26" r="17" fill="rgba(120,160,255,0.12)" />
              <g clip-path="url(#lente)">
                <path class="lupa-check" d="m17.5 26.5 6 6 11-12" fill="none" stroke="#8dc63f" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
                <rect class="lupa-brillo" x="-30" y="0" width="12" height="64" fill="rgba(255,255,255,0.45)" transform="rotate(25 26 26)" />
              </g>
              <circle cx="26" cy="26" r="17" fill="none" stroke="#fff" stroke-width="4" />
              <path d="M38.5 38.5 52 52" stroke="url(#mango)" stroke-width="7" stroke-linecap="round" />
            </svg>
          </span>
          <span class="titulo-texto">AUDITA</span>
          <span class="version">2.0</span>
        </div>
        <p class="marca-app">Auditorías de protección radiológica</p>
        <div class="marca-linea"></div>
        <p class="marca-empresa"><strong>IR IMPORTRANS</strong> · Radiactivos S.A.S.</p>
      </header>

      <div class="tarjeta-entrada">
      <form class="tarjeta" :class="{ sacudir }" @submit.prevent="handleLogin" novalidate>
        <div class="tarjeta-borde" aria-hidden="true"></div>

        <h1>Iniciar sesión</h1>
        <p class="tarjeta-sub">{{ textoSaludo }} · ingresa con tu correo corporativo</p>

        <label class="campo" :class="{ lleno: email }">
          <svg class="campo-icono" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h16v12H4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
            <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
          </svg>
          <input
            v-model="email"
            type="email"
            autocomplete="username"
            inputmode="email"
            :disabled="loading || exito"
            placeholder=" "
          />
          <span class="campo-etiqueta">Correo electrónico</span>
          <span class="campo-brillo"></span>
        </label>

        <label class="campo" :class="{ lleno: password }">
          <svg class="campo-icono" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="5" y="10.5" width="14" height="9.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/>
            <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" stroke-width="1.7"/>
          </svg>
          <input
            v-model="password"
            :type="verClave ? 'text' : 'password'"
            autocomplete="current-password"
            :disabled="loading || exito"
            placeholder=" "
          />
          <span class="campo-etiqueta">Contraseña</span>
          <span class="campo-brillo"></span>
          <button
            type="button"
            class="ver-clave"
            :aria-label="verClave ? 'Ocultar contraseña' : 'Mostrar contraseña'"
            :title="verClave ? 'Ocultar contraseña' : 'Mostrar contraseña'"
            @click="verClave = !verClave"
          >
            <svg v-if="!verClave" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" fill="none" stroke="currentColor" stroke-width="1.7"/>
              <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.7"/>
            </svg>
            <svg v-else viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 3l18 18M10.6 6.1A9.6 9.6 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-3 3.6M6.4 7.6A16.6 16.6 0 0 0 2.5 12S6 18 12 18a9 9 0 0 0 4-.9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
              <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.7"/>
            </svg>
          </button>
        </label>

        <div class="fila-olvido">
          <router-link to="/reset" class="olvido">¿Olvidaste tu contraseña?</router-link>
        </div>

        <button
          type="submit"
          class="boton"
          :class="{ cargando: loading, exito }"
          :disabled="loading || exito"
          @click="efectoOnda"
        >
          <span class="boton-brillo" aria-hidden="true"></span>
          <span class="boton-texto">{{ textoBoton }}</span>
          <span class="boton-icono" aria-hidden="true">
            <svg v-if="exito" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span v-else-if="loading" class="giro"></span>
            <svg v-else viewBox="0 0 24 24"><path d="M5 12h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </button>

        <!-- Aviso cuando el servidor tarda en despertar -->
        <transition name="aparecer">
          <div v-if="lento" class="despertando" role="status">
            <div class="carretera">
              <div class="carril"></div>
              <svg class="mini-carro" viewBox="0 0 64 32" aria-hidden="true">
                <path d="M4 24V9a3 3 0 0 1 3-3h30v18Z" fill="#fff"/>
                <path d="M37 10h11l8 8v6H37Z" fill="#fff"/>
                <path d="M40 12.5h7l4.5 5H40Z" fill="#233c7a"/>
                <path d="M14 6h12L18 24H6Z" fill="#2f56b0"/>
                <circle cx="15" cy="25" r="4" fill="#0d1a3a" stroke="#fff" stroke-width="2"/>
                <circle cx="47" cy="25" r="4" fill="#0d1a3a" stroke="#fff" stroke-width="2"/>
              </svg>
            </div>
            <p>Conectando con el servidor… la primera vez del día puede tardar hasta un minuto.</p>
          </div>
        </transition>

        <transition name="aparecer">
          <p v-if="error" class="error" role="alert">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5v5.5M12 16.2v.3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            {{ error }}
          </p>
        </transition>
      </form>
      </div>

      <footer class="pie">© 2026 Importrans Radiactivos S.A.S. · Audita</footer>
    </main>
  </div>
</template>

<style scoped>
@property --angulo {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}

.escena {
  --azul: #233c7a;
  --azul-claro: #2f56b0;
  --verde: #8dc63f;
  --noche: #08112a;
  --mx: 0;
  --my: 0;
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  overflow: hidden;
  background: var(--noche);
  font-family: 'Poppins', 'Segoe UI', sans-serif;
  color: #fff;
  display: flex;
}

/* ---------- Fondo en movimiento ---------- */
.fondo { position: absolute; inset: 0; pointer-events: none; }

.marco-3d { position: absolute; inset: 0; }

/* Velo oscuro: deja el carro a la vista y da espacio al formulario */
.velo {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg,
      rgba(8, 17, 42, 0.97) 0%,
      rgba(8, 17, 42, 0.90) 30%,
      rgba(8, 17, 42, 0.62) 41%,
      rgba(8, 17, 42, 0.18) 52%,
      rgba(8, 17, 42, 0) 62%),
    linear-gradient(0deg, rgba(8, 17, 42, 0.55) 0%, transparent 30%);
}

/* Partículas de luz que suben */
.particulas span {
  position: absolute;
  bottom: -10px;
  left: calc(var(--i) * 7%);
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: rgba(141, 198, 63, 0.8);
  box-shadow: 0 0 8px rgba(141, 198, 63, 0.9);
  opacity: 0;
  animation: subir calc(9s + var(--i) * 0.7s) linear infinite;
  animation-delay: calc(var(--i) * -1.3s);
}
.particulas span:nth-child(3n) { background: rgba(160, 190, 255, 0.85); box-shadow: 0 0 8px rgba(120, 160, 255, 0.9); }
@keyframes subir {
  0%   { transform: translate3d(0, 0, 0); opacity: 0; }
  10%  { opacity: 0.8; }
  80%  { opacity: 0.5; }
  100% { transform: translate3d(30px, -95vh, 0); opacity: 0; }
}

/* Salida al entrar: la lupa aprueba, la camioneta acelera y todo se funde en azul */
.escena.saliendo .panel { opacity: 0; transform: translateX(-30px); transition: all 0.6s ease 0.1s; }
.escena::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 3;
  background: var(--noche);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.5s ease 0.55s;
}
.escena.saliendo::after { opacity: 1; }
/* ---------- Contenido ---------- */
.panel {
  position: relative;
  z-index: 2;
  width: min(520px, 100%);
  padding: clamp(1.5rem, 4vw, 3.5rem);
  padding-left: clamp(1.5rem, 6vw, 6rem);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1.6rem;
  transition: all 0.6s ease;
}

.marca > * { opacity: 0; animation: entrar 0.8s cubic-bezier(.2,.7,.2,1) forwards; }
.titulo        { animation-delay: 0.10s !important; }
.marca-app     { animation-delay: 0.25s !important; }
.marca-linea   { animation-delay: 0.35s !important; }
.marca-empresa { animation-delay: 0.45s !important; }

@keyframes entrar {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: none; }
}

.titulo { display: flex; align-items: center; gap: 0.9rem; }
.lupa {
  flex: none;
  width: clamp(54px, 5.6vw, 72px);
  height: clamp(54px, 5.6vw, 72px);
  filter: drop-shadow(0 6px 18px rgba(141,198,63,0.35));
  animation: buscar 6s ease-in-out infinite;
}
.lupa svg { width: 100%; height: 100%; overflow: visible; }
/* La lupa "revisa": se mueve en círculo pequeño y un brillo cruza el lente */
@keyframes buscar {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  25%      { transform: translate(3px, -3px) rotate(-6deg); }
  50%      { transform: translate(0, -5px) rotate(0deg); }
  75%      { transform: translate(-3px, -2px) rotate(5deg); }
}
.lupa-brillo { animation: brillo-lente 3.5s ease-in-out infinite; }
@keyframes brillo-lente {
  0%, 60% { transform: rotate(25deg) translateX(0); }
  100%    { transform: rotate(25deg) translateX(110px); }
}
.lupa-check {
  stroke-dasharray: 30;
  stroke-dashoffset: 30;
  animation: marcar 0.7s ease-out 0.9s forwards;
}
@keyframes marcar { to { stroke-dashoffset: 0; } }

.titulo-texto {
  font-size: clamp(3rem, 6.2vw, 4.8rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.05em;
  background: linear-gradient(180deg, #ffffff 30%, #b9c6e2);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.version {
  align-self: flex-start;
  margin-top: 0.2rem;
  margin-left: -0.35rem;
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  font-size: clamp(0.95rem, 1.5vw, 1.2rem);
  font-weight: 700;
  color: #0b1530;
  background: linear-gradient(120deg, #b6e36a, var(--verde));
  box-shadow: 0 0 18px rgba(141,198,63,0.55);
}
.marca-app { margin: 0.8rem 0 0; font-size: clamp(0.95rem, 1.3vw, 1.08rem); color: #d3dbea; }
.marca-linea {
  width: 64px;
  height: 3px;
  margin: 0.9rem 0 0.7rem;
  border-radius: 3px;
  background: linear-gradient(90deg, var(--verde), transparent);
}
.marca-empresa { margin: 0; font-size: 0.85rem; color: #93a0bc; letter-spacing: 0.03em; }
.marca-empresa strong { color: #dfe6f3; font-weight: 600; letter-spacing: 0.06em; }

/* ---------- Tarjeta de vidrio ---------- */
.tarjeta {
  position: relative;
  padding: 1.9rem 1.8rem 1.6rem;
  border-radius: 22px;
  background: linear-gradient(160deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04));
  border: 1px solid rgba(255,255,255,0.12);
  -webkit-backdrop-filter: blur(16px) saturate(140%);
  backdrop-filter: blur(16px) saturate(140%);
  box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.6);
}
.tarjeta-entrada { opacity: 0; animation: entrar 0.9s cubic-bezier(.2,.7,.2,1) 0.45s forwards; }

/* Borde de luz que gira alrededor de la tarjeta */
.tarjeta-borde {
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  padding: 1px;
  background: conic-gradient(from var(--angulo), transparent 0 70%, rgba(141,198,63,0.9) 80%, rgba(120,160,255,0.9) 88%, transparent 96%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  animation: girar 6s linear infinite;
  pointer-events: none;
}
@keyframes girar { to { --angulo: 360deg; } }

.tarjeta.sacudir { animation: sacudida 0.5s cubic-bezier(.36,.07,.19,.97) both; }
@keyframes sacudida {
  10%, 90% { transform: translateX(-2px); }
  20%, 80% { transform: translateX(4px); }
  30%, 50%, 70% { transform: translateX(-7px); }
  40%, 60% { transform: translateX(7px); }
}

.tarjeta h1 { margin: 0; font-size: 1.45rem; font-weight: 600; }
.tarjeta-sub { margin: 0.25rem 0 1.4rem; font-size: 0.88rem; color: #aab6cf; }

/* ---------- Campos con etiqueta flotante ---------- */
.campo {
  position: relative;
  display: block;
  margin-bottom: 1rem;
  border-radius: 12px;
  background: rgba(8, 17, 42, 0.45);
  border: 1px solid rgba(255,255,255,0.14);
  transition: border-color 0.25s, background 0.25s, box-shadow 0.25s;
}
.campo:hover { border-color: rgba(255,255,255,0.28); }
.campo:focus-within {
  border-color: rgba(141,198,63,0.75);
  background: rgba(8, 17, 42, 0.65);
  box-shadow: 0 0 0 4px rgba(141,198,63,0.15), 0 0 24px -6px rgba(141,198,63,0.55);
}

.campo-icono {
  position: absolute;
  left: 14px;
  top: 50%;
  width: 20px;
  height: 20px;
  transform: translateY(-50%);
  color: #8e9bb8;
  transition: color 0.25s, transform 0.25s;
}
.campo:focus-within .campo-icono { color: var(--verde); transform: translateY(-50%) scale(1.1); }

.campo input {
  width: 100%;
  box-sizing: border-box;
  padding: 1.45rem 3rem 0.55rem 2.9rem;
  border: none;
  outline: none;
  background: transparent;
  color: #fff;
  font: inherit;
  font-size: 0.98rem;
  border-radius: 12px;
}
.campo input:-webkit-autofill {
  -webkit-text-fill-color: #fff;
  -webkit-box-shadow: 0 0 0 100px #111d3d inset;
  caret-color: #fff;
}

.campo-etiqueta {
  position: absolute;
  left: 2.9rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.95rem;
  color: #8e9bb8;
  pointer-events: none;
  transition: all 0.22s cubic-bezier(.2,.7,.2,1);
}
.campo:focus-within .campo-etiqueta,
.campo.lleno .campo-etiqueta,
.campo input:-webkit-autofill ~ .campo-etiqueta {
  top: 0.95rem;
  font-size: 0.72rem;
  letter-spacing: 0.03em;
  color: #c7d2e6;
}
.campo:focus-within .campo-etiqueta { color: var(--verde); }

.campo-brillo {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: -1px;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, transparent, var(--verde), #78a0ff, transparent);
  transform: scaleX(0);
  transition: transform 0.4s cubic-bezier(.2,.7,.2,1);
}
.campo:focus-within .campo-brillo { transform: scaleX(1); }

.ver-clave {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: #8e9bb8;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.ver-clave:hover { background: rgba(255,255,255,0.08); color: #fff; }
.ver-clave svg { width: 20px; height: 20px; }

.fila-olvido { display: flex; justify-content: flex-end; margin: -0.2rem 0 1.2rem; }
.olvido {
  position: relative;
  font-size: 0.82rem;
  color: #c7d2e6;
  text-decoration: none;
}
.olvido::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 1px;
  background: var(--verde);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.3s;
}
.olvido:hover { color: #fff; }
.olvido:hover::after { transform: scaleX(1); transform-origin: left; }
@media (pointer: coarse) {
  .olvido { display: inline-block; padding: 0.65rem 0; margin: -0.65rem 0; }
  .olvido::after { bottom: 0.55rem; }
}

/* ---------- Botón principal ---------- */
.boton {
  position: relative;
  width: 100%;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  border: none;
  border-radius: 14px;
  overflow: hidden;
  cursor: pointer;
  color: #fff;
  font: inherit;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  background: linear-gradient(120deg, var(--azul) 0%, var(--azul-claro) 55%, #3c6fd6 100%);
  background-size: 200% 100%;
  box-shadow: 0 10px 25px -8px rgba(47, 86, 176, 0.8), inset 0 1px 0 rgba(255,255,255,0.18);
  transition: transform 0.2s, box-shadow 0.3s, background-position 0.5s;
}
.boton:hover:not(:disabled) {
  transform: translateY(-2px);
  background-position: 100% 0;
  box-shadow: 0 16px 32px -10px rgba(60, 111, 214, 0.9), 0 0 0 1px rgba(141,198,63,0.35), inset 0 1px 0 rgba(255,255,255,0.2);
}
.boton:active:not(:disabled) { transform: translateY(0) scale(0.985); }
.boton:focus-visible { outline: 2px solid var(--verde); outline-offset: 3px; }
.boton:disabled { cursor: default; }

.boton-brillo {
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.35) 50%, transparent 70%);
  transform: translateX(-120%);
}
.boton:hover:not(:disabled) .boton-brillo { transition: transform 0.8s ease; transform: translateX(120%); }

.boton-texto, .boton-icono { position: relative; z-index: 1; }
.boton-icono { display: grid; place-items: center; width: 22px; height: 22px; transition: transform 0.3s; }
.boton-icono svg { width: 22px; height: 22px; }
.boton:hover:not(:disabled) .boton-icono { transform: translateX(5px); }

.boton.cargando { background-position: 50% 0; filter: saturate(0.85); }
.boton.exito {
  background: linear-gradient(120deg, #5f9a1f, var(--verde));
  box-shadow: 0 12px 30px -8px rgba(141, 198, 63, 0.9);
}

.giro {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2.5px solid rgba(255,255,255,0.3);
  border-top-color: #fff;
  animation: rotar 0.75s linear infinite;
}
@keyframes rotar { to { transform: rotate(360deg); } }

/* Onda al hacer clic (se crea desde el script) */
.boton :deep(.onda) {
  position: absolute;
  border-radius: 50%;
  background: rgba(255,255,255,0.35);
  transform: scale(0);
  animation: onda 0.7s ease-out forwards;
  pointer-events: none;
}
@keyframes onda { to { transform: scale(1); opacity: 0; } }

/* ---------- Servidor despertando ---------- */
.despertando { margin-top: 1.1rem; text-align: center; }
.despertando p { margin: 0.6rem 0 0; font-size: 0.8rem; color: #aab6cf; line-height: 1.4; }
.carretera {
  position: relative;
  height: 30px;
  overflow: hidden;
  border-radius: 8px;
  background: rgba(8,17,42,0.55);
}
.carril {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 2px;
  margin-top: 6px;
  background: repeating-linear-gradient(90deg, rgba(255,255,255,0.45) 0 14px, transparent 14px 28px);
  animation: carril 0.6s linear infinite;
}
@keyframes carril { to { background-position: -28px 0; } }
.mini-carro {
  position: absolute;
  top: 3px;
  width: 44px;
  height: 22px;
  animation: viajar 3.2s ease-in-out infinite;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));
}
@keyframes viajar {
  0%   { left: -50px; }
  50%  { left: calc(50% - 22px); }
  100% { left: calc(100% + 10px); }
}

/* ---------- Error ---------- */
.error {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 1rem 0 0;
  padding: 0.7rem 0.85rem;
  border-radius: 10px;
  background: rgba(220, 60, 60, 0.14);
  border: 1px solid rgba(255, 110, 110, 0.35);
  color: #ffd0d0;
  font-size: 0.85rem;
}
.error svg { flex: none; width: 18px; height: 18px; color: #ff8a8a; }

.aparecer-enter-active, .aparecer-leave-active { transition: all 0.3s ease; }
.aparecer-enter-from, .aparecer-leave-to { opacity: 0; transform: translateY(-6px); }

.pie { font-size: 0.75rem; color: #7d8aa6; opacity: 0; animation: entrar 0.8s ease 0.8s forwards; }

/* ---------- Pantallas pequeñas ---------- */
@media (max-width: 860px) {
  /* En celular la foto va arriba, con el carro completo a la vista */
  .marco-3d { inset: 0 0 auto 0; height: 46vh; }
  .velo {
    background:
      linear-gradient(180deg, rgba(8,17,42,0.25) 0%, rgba(8,17,42,0.05) 18%, rgba(8,17,42,0.35) 32%, rgba(8,17,42,0.96) 46%, var(--noche) 52%);
  }
  .panel { width: 100%; padding: 1.5rem; justify-content: flex-end; }
  .titulo-texto { font-size: 2.8rem; }
  .lupa { width: 50px; height: 50px; }
}

/* Personas que prefieren menos movimiento */
@media (prefers-reduced-motion: reduce) {
  .particulas span, .tarjeta-borde, .carril, .mini-carro { animation: none !important; }
  .lupa, .lupa-brillo { animation: none !important; }
}
</style>
