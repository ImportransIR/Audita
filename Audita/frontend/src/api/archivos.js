// Abrir o descargar archivos protegidos (PDF, imágenes, adjuntos).
// Un <a href> o window.open no envían el token de sesión, por eso se descarga con fetch
// (que sí lo agrega, ver fetch-patch.js) y se abre como blob.

async function obtenerBlob(url) {
  const res = await fetch(url);
  if (!res.ok) {
    let msg = `No se pudo obtener el archivo (${res.status})`;
    try {
      const texto = await res.text();
      if (texto && texto.length < 300) msg = texto;
    } catch {}
    throw new Error(msg);
  }
  return res.blob();
}

/** Abre el archivo en una pestaña nueva (imágenes, PDF, adjuntos). */
export async function abrirArchivo(url) {
  // La pestaña se abre antes del await para que el navegador no la bloquee como popup
  const ventana = window.open("", "_blank");
  try {
    const blob = await obtenerBlob(url);
    const blobUrl = URL.createObjectURL(blob);
    if (ventana) ventana.location.href = blobUrl;
    else window.location.href = blobUrl;
    setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
  } catch (e) {
    if (ventana) ventana.close();
    alert(e.message || "No se pudo abrir el archivo");
  }
}

/** Descarga el archivo con el nombre indicado. */
export async function descargarArchivo(url, nombre) {
  try {
    const blob = await obtenerBlob(url);
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = nombre || "archivo";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
  } catch (e) {
    alert(e.message || "No se pudo descargar el archivo");
  }
}
