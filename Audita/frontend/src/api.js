const API_URL = import.meta.env.MODE === 'production'
  ? 'https://lex-backend-production.up.railway.app'
  : 'http://localhost:3000';

const authHeaders = () => {
  const token = localStorage.getItem('lex_token') || '';
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// TEST DB
export async function getTestDB() {
  try {
    const response = await fetch(`${API_URL}/test-db`);
    return await response.json();
  } catch (error) {
    console.error("Error al conectar con el backend:", error);
    return { ok: false, error: "No se pudo conectar" };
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

// DASHBOARD - FILTROS Y KPI
export async function obtenerClientes() {
  try {
    const res = await fetch(`${API_URL}/api/dashboard/filtros/clientes`);
    if (!res.ok) throw new Error('Error al obtener clientes');
    return await res.json();
  } catch (error) {
    console.error("Error en obtener clientes:", error);
    return [];
  }
}

export async function obtenerNormas(clienteId) {
  try {
    // Si clienteId viene vacío, igual consulta todas
    const url = clienteId
      ? `${API_URL}/api/dashboard/filtros/normas?clienteId=${clienteId}`
      : `${API_URL}/api/dashboard/filtros/normas`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Error al obtener normas');
    return await res.json();
  } catch (error) {
    console.error("Error en obtener normas:", error);
    return [];
  }
}

export async function obtenerEvaluadores(clienteId, normaId) {
  try {
    if (!clienteId || !normaId) return [];
    const url = `${API_URL}/api/dashboard/filtros/evaluadores?clienteId=${clienteId}&normaId=${normaId}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Error al obtener evaluadores');
    return await res.json();
  } catch (error) {
    console.error("Error en obtener evaluadores:", error);
    return [];
  }
}

export async function obtenerLugares(clienteId, normaId, evaluadorId) {
  try {
    if (!clienteId || !normaId || !evaluadorId) return [];
    const url = `${API_URL}/api/dashboard/filtros/lugares?clienteId=${clienteId}&normaId=${normaId}&evaluadorId=${evaluadorId}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Error al obtener lugares');
    return await res.json();
  } catch (error) {
    console.error("Error en obtener lugares:", error);
    return [];
  }
}

export async function obtenerArticulosNorma(normaId) {
  try {
    if (!normaId) return [];
    const res = await fetch(`${API_URL}/api/dashboard/articulos?normaId=${normaId}`);
    if (!res.ok) throw new Error('Error al obtener artículos');
    return await res.json();
  } catch (error) {
    console.error("Error en obtener artículos:", error);
    return [];
  }
}

export async function obtenerEstadisticasDashboard(clienteId, normaId, evaluadorId, lugar) {
  try {
    let url = `${API_URL}/api/dashboard/estadisticas`;
    let params = [];
    if (clienteId) params.push(`clienteId=${clienteId}`);
    if (normaId) params.push(`normaId=${normaId}`);
    if (evaluadorId) params.push(`evaluadorId=${evaluadorId}`);
    if (lugar) params.push(`lugar=${encodeURIComponent(lugar)}`);
    if (params.length) url += `?${params.join('&')}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Error al obtener estadísticas');
    return await res.json();
  } catch (error) {
    console.error("Error en obtener estadísticas:", error);
    return {
      kpis: {
        cumplimientoGlobal: 0,
        cobertura: 0,
        riesgoNormativo: 0,
        backlogCritico: 0,
      },
      conteos: {
        totalRequisitos: 0,
        evaluados: 0,
        cumple: 0,
        parcial: 0,
        noCumple: 0,
        sinResponder: 0,
      },
      porNorma: [],
    };
  }
}

// CLIENTES CRUD
export async function listarClientesAPI() {
  try {
    const res = await fetch(`${API_URL}/api/clientes`, {
      headers: authHeaders()
    });
    if (!res.ok) throw new Error('Error al listar clientes');
    return await res.json();
  } catch (error) {
    console.error("Error al listar clientes:", error);
    return [];
  }
}

export async function crearClienteAPI(data) {
  try {
    const res = await fetch(`${API_URL}/api/clientes`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        ...authHeaders()
      },
      body: JSON.stringify(data)
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Error al crear cliente');
    }
    return await res.json();
  } catch (error) {
    console.error("Error al crear cliente:", error);
    throw error;
  }
}

export async function actualizarClienteAPI(id, data) {
  try {
    const res = await fetch(`${API_URL}/api/clientes/${id}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        ...authHeaders()
      },
      body: JSON.stringify(data)
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Error al actualizar cliente');
    }
    return await res.json();
  } catch (error) {
    console.error("Error al actualizar cliente:", error);
    throw error;
  }
}

export async function eliminarClienteAPI(id) {
  try {
    const res = await fetch(`${API_URL}/api/clientes/${id}`, {
      method: 'DELETE',
      headers: authHeaders()
    });
    if (!res.ok) throw new Error('Error al eliminar cliente');
    return await res.json();
  } catch (error) {
    console.error("Error al eliminar cliente:", error);
    throw error;
  }
}

// Para requisitos:
export async function obtenerRequisitos() {
  try {
    const res = await fetch(`${API_URL}/api/requisitos`);
    if (!res.ok) throw new Error('Error al obtener requisitos');
    return await res.json();
  } catch (error) {
    console.error('Error en obtenerRequisitos:', error);
    return [];
  }
}

export async function obtenerResumenRequisitos() {
  try {
    const res = await fetch(`${API_URL}/api/requisitos/resumen`);
    if (!res.ok) throw new Error('Error al obtener resumen');
    return await res.json();
  } catch (error) {
    console.error('Error en obtenerResumenRequisitos:', error);
    return { totalNormas: 0, detalleTipos: [] };
  }
}

export async function obtenerNormaPorId(id) {
  const res = await fetch(`${API_URL}/api/normas/${id}`);
  return await res.json();
}

export async function obtenerTiposNorma() {
  const res = await fetch(`${API_URL}/api/normas/tipos`);
  return await res.json();
}

export async function editarNorma(id, datos) {
  const res = await fetch(`${API_URL}/api/normas/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  });
  return await res.json();
}

export async function crearNorma(datos) {
  const res = await fetch(`${API_URL}/api/normas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  });
  return await res.json();
}

// api.js
export async function obtenerAsignaciones() {
  const API_URL = import.meta.env.MODE === 'production'
    ? 'https://lex-backend-production.up.railway.app'
    : 'http://localhost:3000';

  const res = await fetch(`${API_URL}/api/evaluacion/asignaciones`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Error al obtener asignaciones');

  const data = await res.json();
  // Normaliza a lo que espera tu tabla
  return data.map(e => ({
    id: e.id,
    cliente: e.cliente?.nombre ?? '',
    norma: e.norma?.titulo ?? '',
    evaluador: e.evaluador?.nombre ?? '',
    fecha: e.creadoEn,                         // ISO string
    estado: e.estado?.nombre ?? 'Sin iniciar', // 👈 clave: nombre del estado
  }));
}


export async function crearAsignacion(datos) {
  const API_URL = import.meta.env.MODE === 'production'
    ? 'https://lex-backend-production.up.railway.app'
    : 'http://localhost:3000';

  try {
    const res = await fetch(`${API_URL}/api/asignaciones`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });
    return await res.json();
  } catch (error) {
    console.error("Error en crearAsignacion:", error);
    return { error: "No se pudo crear la asignación" };
  }
}


