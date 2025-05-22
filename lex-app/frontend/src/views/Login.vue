<template>
  <div class="login-container">
    <div class="login-card">
      <h1>Iniciar Sesión</h1>
      <form @submit.prevent="handleLogin">
        <input type="email" v-model="email" placeholder="Correo electrónico" required />
        <input type="password" v-model="password" placeholder="Contraseña" required />
        <button type="submit">Ingresar</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')

function handleLogin() {
  console.log('Email:', email.value)
  console.log('Password:', password.value)
  // Aquí irá la lógica real de login
}
</script>

<style scoped>
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: #f4f4f4;
}

.login-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 0 15px rgba(0,0,0,0.1);
}

form input,
form button {
  display: block;
  width: 100%;
  margin-top: 1rem;
  padding: 0.75rem;
  border-radius: 8px;
  border: 1px solid #ccc;
}

form button {
  background: #42b883;
  color: white;
  border: none;
  cursor: pointer;
}

form button:hover {
  background: #369870;
}
</style>
