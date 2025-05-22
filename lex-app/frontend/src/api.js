// src/api.js
const API_URL = "https://lex-backend-production.up.railway.app";

export async function getTestDB() {
  try {
    const response = await fetch(`${API_URL}/test-db`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error al conectar con el backend:", error);
    return { ok: false, error: "No se pudo conectar" };
  }
}
