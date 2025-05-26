<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const evaluacionId = route.params.id

const articulos = ref([])
const current = ref(0)
const cargando = ref(true)
const error = ref(null)

// Carga los artículos de la evaluación al montar el componente
onMounted(async () => {
  cargando.value = true
  error.value = null
  try {
    const res = await fetch(`http://localhost:3000/api/evaluacion/${evaluacionId}/articulos`)

    // Si NO hay error y respuesta válida
    if (res.ok) {
      const data = await res.json()
      articulos.value = data.map(a => ({
        ...a,
        cumple: a.cumple ?? null,
        documento: a.documento || ''
      }))
      cargando.value = false
    } else {
      throw new Error('No se pudieron cargar los artículos')
    }
  } catch (err) {
    error.value = 'Error cargando datos'
    cargando.value = false
  }
})

const articuloActual = computed(() => articulos.value[current.value] || {})

function siguiente() {
  if (current.value < articulos.value.length - 1) current.value++
}
function anterior() {
  if (current.value > 0) current.value--
}

async function guardarArticulo() {
  const articulo = articuloActual.value
  // Opcional: bloquear botón mientras guarda
  await fetch(`/api/evaluacion/${evaluacionId}/articulo/${articulo.id}/guardar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      cumple: articulo.cumple,
      documento: articulo.documento
    })
  })
}
</script>

<template>
  <div class="contenedor-tarea">
    <div v-if="cargando" class="loading">Cargando evaluación...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else-if="articulos.length === 0">No hay artículos asignados.</div>
    <div v-else>
      <h2>Evaluación #{{ evaluacionId }}</h2>
      <div class="articulo-box">
        <div class="articulo-header">
          <span class="num-articulo">Artículo {{ articuloActual.numero }}</span>
          <span class="titulo-articulo">{{ articuloActual.titulo }}</span>
        </div>
        <div class="texto-articulo">
          {{ articuloActual.texto }}
        </div>

        <div class="campo">
          <label>Modo de verificación:</label>
          <select>
            <option>Documento</option>
            <option>Entrevista</option>
            <option>Observación directa</option>
          </select>
        </div>

        <div class="campo">
          <label>¿Cumple?</label>
          <select v-model="articuloActual.cumple" @change="guardarArticulo">
            <option :value="null">Seleccione</option>
            <option :value="true">Sí cumple</option>
            <option :value="false">No cumple</option>
          </select>
        </div>

        <div class="campo">
          <label>Nombre del documento:</label>
          <input
            v-model="articuloActual.documento"
            @blur="guardarArticulo"
            type="text"
            placeholder="Ej: Manual de seguridad física"
          />
        </div>

        <div class="botones-nav">
          <button @click="anterior" :disabled="current === 0">Anterior</button>
          <button @click="siguiente" :disabled="current === articulos.length - 1">Siguiente</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ...mismo CSS de antes... */
</style>


<style scoped>
.contenedor-tarea {
  max-width: 700px;
  margin: 2rem auto;
  background: #fff;
  border-radius: 15px;
  box-shadow: 0 2px 10px #0001;
  padding: 2rem 2.5rem;
}
.articulo-box {
  margin-top: 1.2rem;
}
.articulo-header {
  display: flex;
  gap: 1.5rem;
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}
.num-articulo { color: #7a8cff; }
.titulo-articulo { color: #333; }
.texto-articulo {
  margin-bottom: 1.2rem;
  color: #444;
}
.campo {
  margin-bottom: 1.1rem;
}
.botones-nav {
  display: flex;
  gap: 1.2rem;
  margin-top: 1.2rem;
}
.loading, .error {
  text-align: center;
  font-size: 1.4rem;
  margin-top: 2rem;
}
</style>
