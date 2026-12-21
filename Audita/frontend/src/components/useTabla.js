import { computed, ref } from 'vue';

// Quita tildes y pasa a minúsculas para buscar sin importar cómo se escriba.
export const normalizar = (v) =>
  String(v ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

/**
 * Búsqueda y orden para una tabla.
 * @param {import('vue').Ref<any[]>} filas
 * @param {(fila:any) => string[]} textoDe  campos en los que se busca
 * @param {{ campo?: string, dir?: 1|-1, extraFiltro?: () => (fila:any)=>boolean }} opciones
 */
export function useTabla(filas, textoDe, opciones = {}) {
  const busqueda = ref('');
  const orden = ref({ campo: opciones.campo ?? null, dir: opciones.dir ?? 1 });

  function ordenarPor(campo) {
    if (orden.value.campo === campo) orden.value.dir *= -1;
    else orden.value = { campo, dir: 1 };
  }

  const resultado = computed(() => {
    const q = normalizar(busqueda.value.trim());
    const extra = opciones.extraFiltro?.();
    let lista = filas.value.filter((f) => {
      if (extra && !extra(f)) return false;
      if (!q) return true;
      return q.split(/\s+/).every((p) => textoDe(f).some((t) => normalizar(t).includes(p)));
    });
    const { campo, dir } = orden.value;
    if (campo) {
      lista = [...lista].sort((a, b) => {
        const va = a[campo];
        const vb = b[campo];
        if (va == null && vb == null) return 0;
        if (va == null) return 1;
        if (vb == null) return -1;
        if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir;
        if (va instanceof Date || vb instanceof Date) return (new Date(va) - new Date(vb)) * dir;
        return String(va).localeCompare(String(vb), 'es', { numeric: true, sensitivity: 'base' }) * dir;
      });
    }
    return lista;
  });

  const iconoOrden = (campo) =>
    orden.value.campo !== campo ? 'sort' : orden.value.dir === 1 ? 'sort-up' : 'sort-down';

  return { busqueda, orden, ordenarPor, resultado, iconoOrden };
}
