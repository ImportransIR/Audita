// src/api.js

const API_URL = import.meta.env.MODE === 'production'
  ? 'https://lex-backend-production.up.railway.app'
  : 'http://localhost:3000';

// TEST DB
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

// ASIGNACIONES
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

// KPI POR ID DE EVALUACIÓN
export async function obtenerKpiEvaluacion(id) {
  const res = await fetch(`${API_URL}/api/dashboard/kpi/${id}`);
  if (!res.ok) throw new Error('Error al obtener KPI');
  return await res.json();
}

// FILTROS DINÁMICOS
export async function obtenerFiltros() {
  const res = await fetch(`${API_URL}/api/dashboard/filtros`);
  if (!res.ok) throw new Error('Error en filtros');
  return await res.json();
}

// DASHBOARD: DATOS SEGÚN FILTROS
export async function obtenerResumenEvaluacion(clienteId, normaId, evaluadorId, lugar) {
  const url = new URL(`${API_URL}/api/dashboard/resumen-evaluacion`);
  url.searchParams.append('clienteId', clienteId);
  url.searchParams.append('normaId', normaId);
  url.searchParams.append('evaluadorId', evaluadorId);
  url.searchParams.append('lugar', lugar);
  const res = await fetch(url);
  if (!res.ok) throw new Error('Error en resumen-evaluacion');
  return await res.json();
}

// DASHBOARD KPI ESTADÍSTICAS
export async function obtenerEstadisticasDashboard(clienteId, normaId, evaluadorId, lugar) {
  const params = new URLSearchParams({ clienteId, normaId, evaluadorId, lugar }).toString();
  const res = await fetch(`${API_URL}/api/dashboard/estadisticas?${params}`);
  if (!res.ok) throw new Error('Error al obtener estadísticas');
  return await res.json();
}

