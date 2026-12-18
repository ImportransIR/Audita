<script setup>
import { useRouter } from "vue-router";
import logo from "../assets/logoBlanco.png";
import { computed } from "vue";
import { clearSession, getUser, isAdmin } from "../auth";

const router = useRouter();
const user = computed(() => getUser());
const admin = computed(() => isAdmin());

const confirmLogout = () => {
  if (confirm("¿Estás seguro de que deseas cerrar sesión?")) {
    clearSession();
    router.push("/login");
  }
};
</script>

<template>
  <input type="checkbox" id="menu-toggle" />
  <div class="sidebar">
    <div class="side-content">
      <div class="profile">
        <img :src="logo" alt="Logo IR" class="logo-camion" />
      </div>

      <div class="side-menu">
        <ul>
          <li>
            <router-link to="/lex/dashboard">
              <font-awesome-icon :icon="['fas', 'square-poll-vertical']" />
              <small>Dashboard</small>
            </router-link>
          </li>
          <li>
            <router-link to="/lex/asignaciones">
              <font-awesome-icon :icon="['fas', 'sheet-plastic']" />
              <small>Asignaciones</small>
            </router-link>
          </li>
          <li>
            <router-link to="/lex/importar">
              <font-awesome-icon :icon="['fas', 'file-arrow-up']" />
              <small>Cargar Excel</small>
            </router-link>
          </li>
          <li>
            <router-link to="/lex/requisito">
              <font-awesome-icon :icon="['fas', 'gavel']" />
              <small>Requisito</small>
            </router-link>
          </li>
          <li>
            <router-link to="/lex/reportes">
              <font-awesome-icon :icon="['fas', 'file-export']" />
              <small>Reportes</small>
            </router-link>
          </li>
          <li>
            <router-link to="/lex/clientes">
              <font-awesome-icon :icon="['fas', 'building']" />
              <small>Clientes</small>
            </router-link>
          </li>
          <li v-if="admin">
            <router-link to="/lex/seguridad">
              <font-awesome-icon :icon="['fas', 'users']" />
              <small>Usuarios</small>
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </div>

  <div class="main-content">
    <header class="header-dash">
      <!-- IZQUIERDA -->
      <div class="menu-toggle">
        <label for="menu-toggle">
          <i class="fa-solid fa-bars" style="color: #ffffff"></i>
        </label>
      </div>

      <!-- DERECHA -->
      <div class="header-menu">
        <div class="user-meta" v-if="user">
          <span>{{ user.nombre }}</span>
          <small>{{ user.rol }}</small>
        </div>

        <router-link to="/lex/dashboard" class="user-icon">
          <font-awesome-icon :icon="['fas', 'user']" />
        </router-link>

        <button @click="confirmLogout" class="logout-btn">
          <font-awesome-icon :icon="['fas', 'right-from-bracket']" />
          <span>Salir</span>
        </button>
      </div>
    </header>

    <main>
      <router-view />
    </main>
  </div>
</template>

<style scoped>
body {
  font-family: "Poppins", sans-serif;
  margin: 0;
  padding: 0;
}

.sidebar,
.side-menu a,
.side-menu small {
  font-family: "Poppins", sans-serif;
}

#menu-toggle {
  display: none;
}

.sidebar {
  position: fixed;
  height: 100%;
  width: 165px;
  left: 0;
  top: 0;
  z-index: 100;
  background-color: #d9d9d9;
  overflow: hidden;
}

.side-content {
  height: calc(100vh - 5vh);
  overflow: hidden;
}

.profile {
  height: 150px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
  background-color: #0d1e3f;
}

.profile img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.side-menu ul {
  list-style: none;
  padding: 0;
  margin: 0;
  text-align: center;
}

.side-menu li {
  margin: 1rem 0;
  text-align: center;
  padding: 0.8rem;
  border-radius: 8px;
  transition: background-color 0.3s ease, transform 0.2s ease;
}

.side-menu a {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.8rem;
  text-decoration: none;
  color: #0d1e3f;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  font-size: 0.95rem;
  padding-left: 1.2rem;
}

.side-menu li:hover {
  background-color: #0d1e3f;
  transform: translateX(2px);
}

.side-menu li:hover a {
  color: #ffffff;
}

.side-menu li:hover font-awesome-icon {
  color: #ffba08;
}

.main-content {
  margin-left: 165px;
  transition: margin-left 300ms;
}

.header-dash {
  position: fixed;
  top: 0;
  left: 165px;
  right: 0;
  height: 60px;
  background-color: #0d1e3f;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 1.5rem;
  z-index: 100;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.menu-toggle i {
  font-size: 1.5rem;
  cursor: pointer;
}

.header-menu {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  color: #fff;
  line-height: 1.1;
}

.user-meta small {
  color: #cfd6df;
  text-transform: uppercase;
  font-size: 0.72rem;
}

.user-icon,
.logout-btn {
  display: flex;
  align-items: center;
  color: white;
  font-weight: bold;
  background: none;
  border: none;
  cursor: pointer;
  gap: 0.5rem;
  font-size: 1rem;
}

.user-icon:hover,
.logout-btn:hover {
  background-color: #ffba08;
  color: #0d1e3f;
  padding: 0.4rem 0.6rem;
  border-radius: 6px;
  transition: background-color 0.3s ease, color 0.3s ease;
}

main {
  margin-top: 60px;
  min-height: calc(100vh - 60px);
  background-color: #fff;
}
</style>
