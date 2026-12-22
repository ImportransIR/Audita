// Memoria corta de lo último que se cargó en cada pantalla.
// Al volver a una pantalla se muestra al instante lo de la vez anterior y se actualiza por detrás
// (el servidor gratuito y la base en otro país hacen que cada carga tarde).
// Vive en sessionStorage: se borra al cerrar la pestaña y al cerrar sesión.

const PREFIJO = "audita:memoria:";

export function recordar(clave) {
  try {
    const v = sessionStorage.getItem(PREFIJO + clave);
    return v ? JSON.parse(v) : null;
  } catch {
    return null;
  }
}

export function guardarEnMemoria(clave, valor) {
  try {
    sessionStorage.setItem(PREFIJO + clave, JSON.stringify(valor));
  } catch {
    // sin espacio o sin sessionStorage: simplemente no se recuerda
  }
}

export function olvidarTodo() {
  try {
    for (const k of Object.keys(sessionStorage)) {
      if (k.startsWith(PREFIJO)) sessionStorage.removeItem(k);
    }
  } catch {
    // nada que borrar
  }
}
