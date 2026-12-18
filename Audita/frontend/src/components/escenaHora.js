// Momento del día para la escena del login.
// Se toma la hora del equipo; para probar se puede forzar con ?hora=noche|amanecer|dia|atardecer
// o con un número (?hora=18.5).

const NOMBRES = { noche: 2, amanecer: 6.6, dia: 10.5, 'día': 10.5, atardecer: 17.6 }

export function horaEscena() {
  try {
    const q = new URLSearchParams(window.location.search).get('hora')
    if (q != null) {
      const k = q.toLowerCase()
      if (k in NOMBRES) return NOMBRES[k]
      const n = parseFloat(k)
      if (!Number.isNaN(n)) return ((n % 24) + 24) % 24
    }
  } catch { /* sin acceso a la URL */ }
  const d = new Date()
  return d.getHours() + d.getMinutes() / 60
}

// Pesos [noche, amanecer, día, atardecer] con transiciones suaves entre momentos
const TRAMOS = [
  [0, [1, 0, 0, 0]],
  [5, [1, 0, 0, 0]],
  [6, [0, 1, 0, 0]],
  [7.5, [0, 1, 0, 0]],
  [8.5, [0, 0, 1, 0]],
  [16, [0, 0, 1, 0]],
  [17, [0, 0, 0, 1]],
  [18.2, [0, 0, 0, 1]],
  [19, [1, 0, 0, 0]],
  [24, [1, 0, 0, 0]]
]

export function pesosHora(h) {
  for (let i = 0; i < TRAMOS.length - 1; i++) {
    const [h0, a] = TRAMOS[i]
    const [h1, b] = TRAMOS[i + 1]
    if (h >= h0 && h <= h1) {
      const t = h1 === h0 ? 0 : (h - h0) / (h1 - h0)
      const s = t * t * (3 - 2 * t)
      return a.map((v, j) => v + (b[j] - v) * s)
    }
  }
  return [1, 0, 0, 0]
}

export function saludo(h) {
  if (h < 5) return 'Buenas noches'
  if (h < 12) return 'Buenos días'
  if (h < 19) return 'Buenas tardes'
  return 'Buenas noches'
}
