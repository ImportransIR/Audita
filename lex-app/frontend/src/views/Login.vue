<template>
  <div class="min-h-screen flex">
    <!-- Lado izquierdo -->
    <div class="w-1/2 bg-[#0F1F47] text-white flex flex-col items-center justify-center p-10">
      <img src="../assets/hand.png" alt="Handshake" class="w-2/3 mb-8" />
      <h1 class="text-3xl font-bold mb-4">Cumplimiento Normativo</h1>
      <p class="text-center text-sm">
        Gestiona tus obligaciones legales, asigna tareas y <br />
        mantente al día con las regulaciones
      </p>
    </div>

    <!-- Lado derecho -->
    <div class="w-1/2 flex flex-col items-center justify-center p-10">
      <img src="../assets/logoIR.png" alt="Logo" class="w-24 mb-4" />
      <h2 class="text-xl font-semibold mb-1"> ¡Bienvenido a tu panel de cumplimiento!</h2>
      <p class="text-sm text-gray-500 mb-8">INGRESA</p>

      <form class="w-full max-w-sm">
        <div class="mb-4">
          <label class="block text-gray-700 text-sm font-bold mb-2">Correo Electrónico</label>
          <input
            type="email"
            placeholder="example@email.com"
            class="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div class="mb-6">
          <label class="block text-gray-700 text-sm font-bold mb-2">Contraseña</label>
          <input
            type="password"
            placeholder="********"
            class="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <button
          type="submit"
          class="w-full bg-[#0F1F47] text-white py-2 rounded hover:bg-[#1e3168] transition"
        >
          Entrar a mi Cuenta
        </button>
        <p class="text-xs text-center text-gray-500 mt-4">
          ¿Problemas con tu contraseña?
        </p>
      </form>

      <p class="absolute bottom-4 text-xs text-gray-400">
        Copyright 2021 - 2022 FoxHub Inc. All rights Reserved
      </p>
    </div>
  </div>
</template>

<script setup>
// Lógica futura aquí
</script>

<style scoped>
</style>
