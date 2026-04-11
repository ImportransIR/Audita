// Normaliza todas las llamadas fetch para que pasen por el proxy /api de Vercel
import { API_URL } from "../config/api";

const origFetch = window.fetch.bind(window);

window.fetch = (input, init) => {
  let url = typeof input === "string" ? input : input.url;

  // 1) Quita cualquier dominio absoluto
  url = url.replace(/^https?:\/\/[^/]+/i, "");
  url = url.replace(API_URL, "");

  // 2) Asegura EXACTAMENTE un prefijo "/api/" (sin duplicar)
  if (url === "/api" || url.startsWith("/api/")) {
    // OK tal cual
  } else if (url.startsWith("api/")) {
    url = "/" + url;                 // -> "/api/..."
  } else if (url.startsWith("/")) {
    url = "/api" + url;              // -> "/api/..."
  } else {
    url = "/api/" + url;             // -> "/api/..."
  }

  return origFetch(url, init);
};

