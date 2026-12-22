<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { clearSession, getUser, isAdmin } from "../auth";

const router = useRouter();
const route = useRoute();
const user = computed(() => getUser());
const admin = computed(() => isAdmin());
const menuAbierto = ref(false);

const secciones = computed(() => [
  {
    titulo: "Operación",
    items: [
      { to: "/lex/dashboard", icono: "gauge-high", texto: "Panel" },
      { to: "/lex/asignaciones", icono: "clipboard-check", texto: "Asignaciones" },
      { to: "/lex/importar", icono: "file-arrow-up", texto: "Cargar Excel" },
      { to: "/lex/reportes", icono: "file-export", texto: "Reportes" },
    ],
  },
  {
    titulo: "Configuración",
    items: [
      { to: "/lex/requisito", icono: "gavel", texto: "Requisitos" },
      { to: "/lex/clientes", icono: "building", texto: "Clientes" },
      ...(admin.value ? [{ to: "/lex/seguridad", icono: "users", texto: "Usuarios" }] : []),
    ],
  },
]);

const TITULOS = [
  ["/lex/dashboard", "Panel"],
  ["/lex/asignaciones/nueva", "Nueva asignación"],
  ["/lex/asignaciones", "Asignaciones"],
  ["/lex/importar", "Cargar Excel"],
  ["/lex/requisito/", "Editar requisito"],
  ["/lex/requisito", "Requisitos"],
  ["/lex/reportes", "Reportes"],
  ["/lex/clientes", "Clientes"],
  ["/lex/seguridad", "Usuarios"],
  ["/lex/usuarios", "Usuarios"],
  ["/lex/evaluacion", "Evaluación"],
];
const tituloPagina = computed(
  () => TITULOS.find(([p]) => route.path.startsWith(p))?.[1] ?? "AUDITA"
);

const iniciales = computed(() => {
  const n = (user.value?.nombre || "").trim().split(/\s+/).filter(Boolean);
  return ((n[0]?.[0] || "") + (n[1]?.[0] || "")).toUpperCase() || "?";
});

const fechaTexto = new Intl.DateTimeFormat("es-CO", {
  weekday: "long",
  day: "numeric",
  month: "long",
}).format(new Date());
const fechaHoy = fechaTexto.charAt(0).toUpperCase() + fechaTexto.slice(1);

// Celular: barra de navegación abajo, como en una app.
const PESTANAS = [
  { to: "/lex/dashboard", icono: "gauge-high", texto: "Panel" },
  { to: "/lex/asignaciones", icono: "clipboard-check", texto: "Asignaciones" },
  { to: "/lex/importar", icono: "file-arrow-up", texto: "Excel" },
  { to: "/lex/reportes", icono: "file-export", texto: "Reportes" },
];
// Pantallas que ya tienen su propia barra fija abajo (guardar).
const sinPestanas = computed(
  () => route.path.startsWith("/lex/evaluacion") || /^\/lex\/requisito\/.+/.test(route.path)
);
const enMas = computed(
  () => !PESTANAS.some((p) => route.path.startsWith(p.to))
);

// Al navegar, el menú se esconde solo (en computador queda la franja de íconos).
watch(() => route.fullPath, () => (menuAbierto.value = false));

// En computador, un clic en la franja angosta (fuera de un enlace) abre el menú.
const abrirDesdeFranja = (e) => {
  if (!menuAbierto.value && !e.target.closest("a, button")) menuAbierto.value = true;
};

// En computador, pasar el mouse por la franja despliega el menú y sacarlo lo esconde.
const esComputador = () =>
  window.matchMedia("(min-width: 961px) and (hover: hover)").matches;
let espera = null;
const alEntrar = () => {
  if (!esComputador()) return;
  clearTimeout(espera);
  espera = setTimeout(() => (menuAbierto.value = true), 120);
};
const alSalir = () => {
  if (!esComputador()) return;
  clearTimeout(espera);
  menuAbierto.value = false;
};

const confirmLogout = () => {
  if (confirm("¿Seguro que quieres cerrar sesión?")) {
    clearSession();
    router.push("/login");
  }
};
</script>

<template>
  <div class="app" :class="{ 'menu-abierto': menuAbierto, 'con-pestanas': !sinPestanas }">
    <aside class="lateral" aria-label="Menú principal" @click="abrirDesdeFranja" @mouseenter="alEntrar" @mouseleave="alSalir">
      <router-link to="/lex/dashboard" class="marca">
        <svg class="marca-lupa" viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="lay-mango" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#b6e36a" />
              <stop offset="1" stop-color="#5f9a1f" />
            </linearGradient>
          </defs>
          <circle cx="26" cy="26" r="17" fill="rgba(120,160,255,0.14)" />
          <path d="m17.5 26.5 6 6 11-12" fill="none" stroke="#8dc63f" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="26" cy="26" r="17" fill="none" stroke="#fff" stroke-width="4.5" />
          <path d="M38.5 38.5 52 52" stroke="url(#lay-mango)" stroke-width="7.5" stroke-linecap="round" />
        </svg>
        <span class="marca-texto">AUDITA<sup>2.0</sup></span>
      </router-link>

      <nav class="menu">
        <div v-for="s in secciones" :key="s.titulo" class="menu-grupo">
          <p class="menu-titulo">{{ s.titulo }}</p>
          <router-link v-for="it in s.items" :key="it.to" :to="it.to" class="menu-item" :title="it.texto" @click="menuAbierto = false">
            <font-awesome-icon :icon="['fas', it.icono]" class="menu-icono" fixed-width />
            <span class="menu-texto">{{ it.texto }}</span>
          </router-link>
        </div>
      </nav>

      <div class="lateral-pie">
        <div class="usuario" v-if="user">
          <span class="avatar">{{ iniciales }}</span>
          <div class="usuario-datos">
            <strong>{{ user.nombre }}</strong>
            <small>{{ user.rol }}</small>
          </div>
        </div>
        <button class="salir" @click="confirmLogout" title="Cerrar sesión">
          <font-awesome-icon :icon="['fas', 'right-from-bracket']" />
          <span class="salir-texto">Salir</span>
        </button>
        <p class="empresa">IR Importrans · Radiactivos</p>
      </div>
    </aside>

    <div class="velo" @click="menuAbierto = false" aria-hidden="true"></div>

    <div class="principal">
      <header class="barra">
        <button class="hamburguesa" @click="menuAbierto = !menuAbierto" :aria-label="menuAbierto ? 'Cerrar menú' : 'Abrir menú'">
          <font-awesome-icon :icon="['fas', menuAbierto ? 'xmark' : 'bars']" />
        </button>
        <router-link to="/lex/dashboard" class="barra-marca" aria-label="AUDITA, ir al panel">
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <circle cx="26" cy="26" r="17" fill="rgba(47,91,183,0.10)" />
            <path d="m17.5 26.5 6 6 11-12" fill="none" stroke="#6fae2a" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="26" cy="26" r="17" fill="none" stroke="#14254a" stroke-width="4.8" />
            <path d="M38.5 38.5 52 52" stroke="#6fae2a" stroke-width="7.5" stroke-linecap="round" />
          </svg>
          <span>AUDITA</span>
        </router-link>
        <div class="barra-titulo">
          <h1>{{ tituloPagina }}</h1>
          <span class="barra-fecha">{{ fechaHoy }}</span>
        </div>
        <div class="barra-usuario" v-if="user">
          <span class="avatar avatar-chico">{{ iniciales }}</span>
        </div>
      </header>

      <main class="contenido">
        <router-view />
      </main>
    </div>

    <nav v-if="!sinPestanas" class="pestanas" aria-label="Navegación rápida">
      <router-link v-for="p in PESTANAS" :key="p.to" :to="p.to" class="pestana" :class="{ activa: !menuAbierto && route.path.startsWith(p.to) }">
        <span class="pestana-icono"><font-awesome-icon :icon="['fas', p.icono]" /></span>
        <span class="pestana-texto">{{ p.texto }}</span>
      </router-link>
      <button class="pestana" :class="{ activa: (enMas && !menuAbierto) || menuAbierto }" @click="menuAbierto = !menuAbierto"
              :aria-label="menuAbierto ? 'Cerrar menú' : 'Más opciones'">
        <span class="pestana-icono"><font-awesome-icon :icon="['fas', menuAbierto ? 'xmark' : 'bars']" /></span>
        <span class="pestana-texto">Más</span>
      </button>
    </nav>
  </div>
</template>

<style scoped>
.app {
  --ancho-menu: 248px;
  min-height: 100vh;
  background: var(--fondo);
}

/* ---------- Menú lateral ---------- */
.lateral {
  position: fixed;
  inset: 0 auto 0 0;
  width: var(--ancho-menu);
  z-index: 120;
  display: flex;
  flex-direction: column;
  padding: 1.25rem 0.9rem 1rem;
  color: #fff;
  background:
    radial-gradient(120% 60% at 0% 0%, rgba(47, 91, 183, 0.35), transparent 60%),
    linear-gradient(180deg, var(--azul-800) 0%, var(--azul-900) 100%);
  box-shadow: 4px 0 24px rgba(10, 22, 48, 0.18);
  transition: transform 0.28s ease;
}

.marca {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.2rem 0.55rem 1.3rem;
  text-decoration: none;
  color: #fff;
}
.marca-lupa {
  width: 38px;
  height: 38px;
  flex: none;
  filter: drop-shadow(0 4px 10px rgba(141, 198, 63, 0.35));
}
.marca-texto {
  font-family: var(--fuente-titulos);
  font-weight: 700;
  font-size: 1.45rem;
  letter-spacing: 0.06em;
  line-height: 1;
}
.marca-texto sup {
  margin-left: 0.2rem;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--azul-900);
  background: var(--lima);
  padding: 0.12rem 0.32rem;
  border-radius: 6px;
  vertical-align: 0.9rem;
}

.menu {
  flex: 1;
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-width: none;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}
.menu-titulo {
  margin: 0 0 0.35rem 0.75rem;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.42);
}
.menu-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.68rem 0.75rem;
  margin-bottom: 0.15rem;
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.72);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.93rem;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.menu-icono {
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.5);
  transition: color 0.15s ease;
}
.menu-item:hover {
  background: rgba(255, 255, 255, 0.07);
  color: #fff;
}
.menu-item.router-link-active {
  background: rgba(255, 255, 255, 0.11);
  color: #fff;
  font-weight: 600;
}
.menu-item.router-link-active .menu-icono {
  color: var(--lima);
}
.menu-item.router-link-active::before {
  content: "";
  position: absolute;
  left: -0.9rem;
  top: 22%;
  bottom: 22%;
  width: 4px;
  border-radius: 0 4px 4px 0;
  background: var(--lima);
  box-shadow: 0 0 12px rgba(141, 198, 63, 0.7);
}

.lateral-pie {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}
.usuario {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0 0.35rem;
  min-width: 0;
}
.avatar {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 0.82rem;
  color: var(--azul-900);
  background: linear-gradient(135deg, #c9ec8f, var(--lima));
}
.usuario-datos {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.usuario-datos strong {
  font-size: 0.86rem;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.usuario-datos small {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.5);
}
.salir {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.55rem;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: transparent;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}
.salir:hover {
  background: rgba(220, 38, 38, 0.18);
  border-color: rgba(248, 113, 113, 0.5);
  color: #fff;
}
.empresa {
  margin: 0;
  text-align: center;
  font-size: 0.68rem;
  color: rgba(255, 255, 255, 0.35);
  letter-spacing: 0.04em;
}

.menu::-webkit-scrollbar { display: none; }

/* Dentro del menú el mouse es una lupa (centro de la lente = punto de clic). */
.lateral,
.lateral * {
  cursor: url("/cursor-lupa.svg") 12 12, pointer !important;
}

/* ---------- Barra superior ---------- */
.principal {
  margin-left: var(--ancho-menu);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.barra {
  position: sticky;
  top: 0;
  z-index: 90;
  display: flex;
  align-items: center;
  gap: 1rem;
  height: 64px;
  padding: 0 2rem;
  background: rgba(243, 245, 250, 0.82);
  backdrop-filter: saturate(160%) blur(10px);
  -webkit-backdrop-filter: saturate(160%) blur(10px);
  border-bottom: 1px solid var(--borde);
}
.barra-titulo {
  flex: 1;
  user-select: none;
  display: flex;
  align-items: baseline;
  gap: 0.9rem;
  min-width: 0;
}
.barra-titulo h1 {
  margin: 0;
  font-family: var(--fuente-titulos);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--texto);
  white-space: nowrap;
}
.barra-fecha {
  font-size: 0.82rem;
  color: var(--texto-3);
  white-space: nowrap;
}
.barra-usuario { display: none; }
.hamburguesa {
  display: none;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid var(--borde);
  background: var(--superficie);
  color: var(--texto);
  font-size: 1.05rem;
  cursor: pointer;
}

.contenido {
  flex: 1;
  min-width: 0;
}

.velo { display: none; }

/* ---------- Computador: menú que se esconde solo ---------- */
@media (min-width: 961px) {
  .app { --ancho-franja: 76px; }
  .principal { margin-left: var(--ancho-franja); }
  .hamburguesa { display: grid; place-items: center; }
  .lateral {
    transition: width 0.24s ease, box-shadow 0.24s ease;
    overflow: hidden;
  }
  .app:not(.menu-abierto) .lateral {
    width: var(--ancho-franja);
    padding-left: 0.7rem;
    padding-right: 0.7rem;
    cursor: pointer;
  }
  .app:not(.menu-abierto) .marca { padding-left: 0.2rem; padding-right: 0; }
  .app:not(.menu-abierto) .marca-texto,
  .app:not(.menu-abierto) .menu-texto,
  .app:not(.menu-abierto) .usuario-datos,
  .app:not(.menu-abierto) .salir-texto,
  .app:not(.menu-abierto) .empresa { display: none; }
  .app:not(.menu-abierto) .menu-titulo {
    visibility: hidden;
    height: 0.4rem;
    margin: 0;
  }
  .app:not(.menu-abierto) .menu-item { justify-content: center; padding: 0.7rem 0; }
  .app:not(.menu-abierto) .menu-item.router-link-active::before { left: -0.7rem; }
  .app:not(.menu-abierto) .usuario { justify-content: center; padding: 0; }
  .menu-abierto .lateral { box-shadow: 12px 0 40px rgba(10, 22, 48, 0.28); }
  .velo {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 110;
    background: rgba(10, 22, 48, 0.18);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.24s ease;
  }
  .menu-abierto .velo { opacity: 1; pointer-events: auto; }
}

/* ---------- Celular y tableta ---------- */
@media (max-width: 960px) {
  .lateral { transform: translateX(-100%); }
  .menu-abierto .lateral { transform: none; }
  .principal { margin-left: 0; }
  .hamburguesa { display: grid; place-items: center; }
  .barra { padding: 0 1rem; }
  .barra-usuario { display: block; }
  .velo {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 110;
    background: rgba(10, 22, 48, 0.45);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.25s ease;
  }
  .menu-abierto .velo { opacity: 1; pointer-events: auto; }
}
@media (max-width: 520px) {
  .barra-fecha { display: none; }
}

/* Celular acostado: barras más bajas para dejar espacio al contenido */
@media (max-width: 960px) and (max-height: 500px) {
  .app { --alto-pestanas: calc(48px + env(safe-area-inset-bottom)) !important; }
  .barra { height: calc(48px + env(safe-area-inset-top)) !important; }
  .pestana { flex-direction: row !important; gap: 0.45rem !important; }
  .pestana-icono { width: 40px !important; height: 28px !important; }
  .pestana-texto { font-size: 0.75rem !important; }
}

/* ---------- Celular y tableta: barra de pestañas abajo ---------- */
.barra-marca,
.pestanas { display: none; }

@media (max-width: 960px) {
  .app { --alto-pestanas: calc(64px + env(safe-area-inset-bottom)); }
  .barra {
    height: calc(56px + env(safe-area-inset-top));
    padding-top: env(safe-area-inset-top);
  }
  /* En el celular la barra muestra la marca; el título ya está en la página */
  .barra-titulo { visibility: hidden; overflow: hidden; }
  .barra-marca {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    text-decoration: none;
    color: var(--azul-900);
    font-family: var(--fuente-titulos);
    font-weight: 700;
    font-size: 1.08rem;
    letter-spacing: 0.06em;
  }
  .barra-marca svg { width: 28px; height: 28px; }
  .barra-marca { min-height: 40px; }
  .con-pestanas .hamburguesa { display: none; }

  .con-pestanas .contenido { padding-bottom: calc(var(--alto-pestanas) + 0.5rem); }
  .con-pestanas .lateral { bottom: var(--alto-pestanas); border-bottom-right-radius: 18px; }

  .pestanas {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 125;
    height: var(--alto-pestanas);
    padding: 0 0.3rem env(safe-area-inset-bottom);
    background: rgba(255, 255, 255, 0.94);
    backdrop-filter: saturate(170%) blur(14px);
    -webkit-backdrop-filter: saturate(170%) blur(14px);
    border-top: 1px solid var(--borde);
    box-shadow: 0 -6px 24px rgba(10, 22, 48, 0.07);
  }
  .pestana {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.2rem;
    min-width: 0;
    border: none;
    background: none;
    padding: 0;
    text-decoration: none;
    color: var(--texto-3);
    font: inherit;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .pestana-icono {
    display: grid;
    place-items: center;
    width: 52px;
    height: 30px;
    border-radius: 999px;
    font-size: 1.08rem;
    transition: background-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
  }
  .pestana-texto {
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.01em;
    white-space: nowrap;
  }
  .pestana:active .pestana-icono { transform: scale(0.9); }
  .app:not(.menu-abierto) .lateral { box-shadow: none; }
  .pestana.activa { color: var(--azul-900); }
  .pestana.activa .pestana-icono {
    background: var(--azul-900);
    color: var(--lima);
  }
}
</style>
