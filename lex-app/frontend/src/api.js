// src/api.js

const API_URL = import.meta.env.MODE === 'production'
  ? 'https://lex-backend-production.up.railway.app'
  : 'http://localhost:3000';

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

export async function obtenerAsignaciones() {
  try {
    const res = await fetch(`${API_URL}/api/asignaciones`);
    if (!res.ok) throw new Error('Error al obtener asignaciones');
    return await res.json();
  } catch (error) {
    console.error("Error en obtener asignaciones:", error);
    return [];
  }
}

export async function obtenerResumenAsignaciones() {
  try {
    const res = await fetch(`${API_URL}/api/asignaciones/resumen`);
    if (!res.ok) throw new Error('Error al obtener resumen');
    return await res.json();
  } catch (error) {
    console.error("Error en resumen asignaciones:", error);
    return { total: 0, detalle: [] };
  }
}
