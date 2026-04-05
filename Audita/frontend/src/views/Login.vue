<script setup>
import { ref } from 'vue'
import { setSession } from '../auth'

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

import { useRouter } from 'vue-router'

const router = useRouter()

const API_URL = import.meta.env.MODE === 'production'
  ? 'https://lex-backend-production.up.railway.app'
  : 'http://localhost:3000'

const handleLogin = async () => {
  error.value = ''
  loading.value = true

  try {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value, password: password.value })
    })

    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'No se pudo iniciar sesión')

    setSession(data.token, data.user)
    router.push('/lex/dashboard')
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-container">
    <div class="left-panel">
      <h1>LEX</h1>
      <img src="../assets/hand.png" alt="Handshake" class="handshake" />
      <h2>Cumplimiento Normativo</h2>
      <p>Gestiona tus obligaciones legales, asigna tareas y mantente al día con las regulaciones</p>
    </div>
    <div class="right-panel">
      <img src="../assets/logoIR.png" alt="Logo IR" class="logo" />
      <h2>¡Bienvenido a tu panel de cumplimiento!</h2>
      <p class="subtitle">INGRESA</p>

      <input
        v-model="email"
        type="email"
        placeholder="example@email.com"
        class="input"
      />
      <input
        v-model="password"
        type="password"
        placeholder="***********"
        class="input"
      />

      <button class="btn" @click="handleLogin" :disabled="loading">
        {{ loading ? 'Ingresando...' : 'Entrar a mi Cuenta →' }}
      </button>

      <p v-if="error" class="error-msg">{{ error }}</p>

      <router-link to="/reset" class="forgot">
        ¿Problemas con tu contraseña?
      </router-link>

      <p class="copyright">Copyright 2025. All rights Reserved</p>
    </div>
  </div>
</template>

<style scoped>

.login-container {
  display: flex;
  height: 100vh;
  font-family: 'Segoe UI', sans-serif;
  margin-left:auto;
  margin-right:auto;
}

.login-container h1{
  margin-top: 2rem;
}

.login-container h2{
  margin-top: 1rem;
  font-family: Verdana, Geneva, Tahoma, sans-serif;
}

.left-panel {
  background-color: #0d1e3f;
  color: white;
  width: 40%;
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
}

.left-panel img.handshake {
  max-width: 60%;
  margin: 0 auto 1rem;
}

.right-panel {
  background-color: #f5f5f5;
  width: 60%;
  padding: 4rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.right-panel .logo {
  max-width: 25%;
  margin-bottom: 1.5rem;
}

h2 {
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.right-panel h2{
  color: #000000;
  margin-left: 0;
  font-size: 1rem;
}

.subtitle {
  color: #555454;
  margin-bottom: 1rem;

}

.input {
  width: 100%;
  max-width: 350px;
  padding: 0.75rem;
  margin: 0.5rem 0;
  border: 1px solid #555454;
  background-color: #f5f5f5;
  border-radius: 5px;
}

.btn {
  background-color: #1f1f3b;
  color: white;
  padding: 0.75rem 2rem;
  margin: 1rem 0;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.forgot {
  color: #666;
  font-size: 0.85rem;
}

.copyright {
  margin-top: 2rem;
  font-size: 0.75rem;
  color: #999;
}

.error-msg {
  color: #b42318;
  font-size: 0.9rem;
  margin-top: 0.6rem;
}
</style>
