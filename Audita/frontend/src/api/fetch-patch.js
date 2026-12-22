// Normaliza todas las llamadas fetch para que pasen por el proxy /api (Vercel en producción,
// Vite en desarrollo) y les agrega la sesión (token) del usuario.
import { API_URL } from "../config/api";
import { getToken, clearSession } from "../auth";

const origFetch = window.fetch.bind(window);

function normalizarUrl(rawUrl) {
  let url = rawUrl;

  // 1) Quita cualquier dominio absoluto
  url = url.replace(/^https?:\/\/[^/]+/i, "");
  url = url.replace(API_URL, "");

  // 2) Asegura EXACTAMENTE un prefijo "/api/" (sin duplicar)
  if (url === "/api" || url.startsWith("/api/")) {
    // OK tal cual
  } else if (url.startsWith("api/")) {
    url = "/" + url;
  } else if (url.startsWith("/")) {
    url = "/api" + url;
  } else {
    url = "/api/" + url;
  }
  return url;
}

// Despierta el servidor (y la base de datos) sin esperar respuesta. Va directo al servidor con el
// fetch original: no pasa por el proxy /api ni por el manejo de sesión vencida de abajo.
export function despertarServidor() {
  origFetch(`${API_URL}/test-db`, { mode: "no-cors", cache: "no-store" }).catch(() => {});
}

let redirigiendo = false;

window.fetch = async (input, init = {}) => {
  const rawUrl = typeof input === "string" ? input : input.url;
  const url = normalizarUrl(rawUrl);

  // Agrega Authorization: Bearer <token> si hay sesión y la llamada no lo trae ya
  const headers = new Headers(init.headers || (typeof input === "string" ? undefined : input.headers));
  const token = getToken();
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await origFetch(url, { ...init, headers });

  // Sesión vencida o inválida: limpiar y volver al login (excepto en el propio login)
  if (res.status === 401 && !url.startsWith("/api/auth/login") && !redirigiendo) {
    redirigiendo = true;
    clearSession();
    window.location.assign("/login");
  }

  return res;
};
