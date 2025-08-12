// Redirige cualquier llamada a fetch hacia el proxy /api de Vercel
const OLD = "https://lex-backend-production.up.railway.app"; // tu antiguo backend
const BASE = "/api";

const origFetch = window.fetch.bind(window);

window.fetch = (input, init) => {
  let url = typeof input === "string" ? input : String(input);

  // elimina el dominio viejo si aparece hardcodeado
  url = url.replace(OLD, "");

  // asegura prefijo /api para que pase por el rewrite de Vercel
  if (!url.startsWith("/api")) {
    url = `${BASE}${url.startsWith("/") ? "" : "/"}${url}`;
  }

  return origFetch(url, init);
};
