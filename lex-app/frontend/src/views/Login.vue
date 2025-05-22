<template>
  <div class="login-container">
    <div class="left-panel">
      <img src="../assets/hand.png" alt="Handshake" class="handshake" />
      <h1>Cumplimiento Normativo</h1>
      <p>Gestiona tus obligaciones legales, asigna tareas y mantente al día con las regulaciones</p>
    </div>
    <div class="right-panel">
      <img src="../assets/logoIR.png" alt="Logo IR" class="logo" />
      <h2>¡Bienvenido a tu panel de cumplimiento!</h2>
      <p class="subtitle">INGRESA</p>
      <input type="email" placeholder="example@email.com" class="input" />
      <input type="password" placeholder="***********" class="input" />
      <button class="btn">Entrar a mi Cuenta →</button>
      <p class="forgot">¿Problemas con tu contraseña?</p>
      <p class="copyright">Copyright 2025. All rights Reserved</p>
    </div>
  </div>
</template>

<style scoped>
.login-container {
  display: flex;
  height: 100vh;
  font-family: 'Segoe UI', sans-serif;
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
  max-width: 80%;
  margin: 0 auto 2rem;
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
  width: 100px;
  margin-bottom: 1.5rem;
}

h2 {
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #888;
  margin-bottom: 1rem;
}

.input {
  width: 100%;
  max-width: 350px;
  padding: 0.75rem;
  margin: 0.5rem 0;
  border: 1px solid #ccc;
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

copyright {
  margin-top: 2rem;
  font-size: 0.75rem;
  color: #999;
}
</style>
