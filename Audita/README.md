# Audita - Documentacion Tecnica de Implementacion PESV

## Indice

1. [Descripcion general](#descripcion-general)
2. [Objetivo de la implementacion PESV](#objetivo-de-la-implementacion-pesv)
3. [Estrategia tecnica de implementacion](#estrategia-tecnica-de-implementacion)
4. [Estructura funcional de PESV](#estructura-funcional-de-pesv)
5. [Archivo estructural JSON](#archivo-estructural-json)
6. [Seeder PESV](#seeder-pesv)
7. [Integracion con backend](#integracion-con-backend)
8. [Integracion con frontend](#integracion-con-frontend)
9. [Archivos creados y modificados](#archivos-creados-y-modificados)
10. [Scripts disponibles](#scripts-disponibles)
11. [Instrucciones de ejecucion](#instrucciones-de-ejecucion)
12. [Pruebas manuales recomendadas](#pruebas-manuales-recomendadas)
13. [Validaciones cubiertas](#validaciones-cubiertas)
14. [Beneficios de la implementacion](#beneficios-de-la-implementacion)
15. [Arquitectura y consideraciones tecnicas](#arquitectura-y-consideraciones-tecnicas)
16. [Mantenimiento y evolucion](#mantenimiento-y-evolucion)

---

## Descripcion general

Audita (antes LEX) es una plataforma web para gestion de auditorias y cumplimiento normativo.

El sistema permite administrar de forma centralizada:

- Clientes
- Usuarios y roles
- Normas y requisitos
- Asignaciones de evaluacion
- Evaluaciones por item
- Reportes tecnicos en HTML/PDF

Funcionalmente, Audita soporta el ciclo completo de auditoria:

1. Configuracion de la norma y sus requisitos
2. Asignacion de evaluaciones por cliente y evaluador
3. Ejecucion item por item
4. Registro de resultado, observaciones y evidencias
5. Consolidacion de avance y estado
6. Emision de reportes

Dentro de este contexto se incorporo la normativa PESV, basada en la Resolucion 40595 de 2022 del Ministerio de Transporte, manteniendo el modelo de datos existente y el flujo operativo actual.

---

## Objetivo de la implementacion PESV

Incorporar PESV como una nueva norma evaluable dentro de Audita, sin redisenar el esquema de base de datos y sin afectar el comportamiento de normas ya existentes (ISO, resoluciones y otras).

Objetivos especificos:

- Registrar PESV como Norma.
- Representar los 24 pasos de la metodologia como NormaGrupo.
- Cargar subitems como Articulo.
- Evaluar cada item en EvaluacionArticulo usando resultado3.
- Integrar PESV en asignaciones, evaluacion y reportes.
- Permitir mantenimiento de estructura por archivo JSON + seeder idempotente.

---

## Estrategia tecnica de implementacion

La implementacion siguio una estrategia de compatibilidad y reutilizacion:

- Reutilizacion completa del modelo actual de Prisma.
- Sin migraciones adicionales de base de datos.
- Estructuracion de PESV con entidades existentes:
  - Norma
  - NormaGrupo
  - Articulo
  - EvaluacionArticulo
- Evaluacion de tres estados mediante resultado3:
  - CUMPLE
  - PARCIAL
  - NO_CUMPLE
- Carga masiva de estructura por JSON.
- Seeder idempotente para crear/actualizar sin duplicar.
- Deteccion reutilizable de norma de tres estados:
  - Tipo Auditoria
  - Codigo con prefijo PESV
  - Titulo que contenga PESV
- Ajuste de avance de asignaciones para considerar item evaluado cuando:
  - cumple no es null
  - o resultado3 no es null
- Integracion con reportes para renderizar PESV con flujo visual de auditoria.
- Compatibilidad con frontend y endpoints existentes.

---

## Estructura funcional de PESV

La normativa PESV se modela de la siguiente forma:

| Componente funcional | Entidad | Uso en PESV |
| --- | --- | --- |
| Norma principal | Norma | Registro unico de PESV |
| Paso metodologico | NormaGrupo | Representa cada PASO (1 a 24) |
| Requisito/subitem | Articulo | Representa cada item numerado (ej: 1.1, 2.3, 24.1) |
| Resultado por item | EvaluacionArticulo | Guarda respuesta, observaciones y evidencia |

Mapeo de campos por articulo:

- Articulo.numero: codigo del item PESV (ej: 1.1)
- Articulo.titulo: nivel PESV o etiqueta corta
- Articulo.texto: requisito a verificar
- Articulo.modo_verificacion: documento sugerido para verificar
- Articulo.contenido_entregable: observacion base opcional
- Articulo.normaId: referencia a norma PESV
- Articulo.grupoNormaId: referencia al paso correspondiente

Resultados de evaluacion en tres estados:

- CUMPLE
- PARCIAL
- NO_CUMPLE

---

## Archivo estructural JSON

Ruta:

- backend/prisma/data/pesv.structure.json

Proposito:

Definir en formato estructurado la norma PESV para carga masiva y mantenimiento evolutivo sin cambios de codigo en rutas/controladores.

Contenido principal:

- meta:
  - codigo
  - titulo
  - referencia
  - entidad
  - tipoPreferido
  - descripcion
- pasos:
  - numero
  - nombre
  - items
- items:
  - codigo
  - nivel
  - requisito
  - documentoSugerido
  - observacionBase

Cobertura inicial cargada en el JSON:

- Estructura completa de los 24 pasos
- Items semilla de ejemplo:
  - 1.1
  - 1.2
  - 2.1
  - 2.2
  - 2.3
  - 24.1

Esta estructura permite completar progresivamente el resto de subitems manteniendo el mismo contrato de datos.

---

## Seeder PESV

Ruta:

- backend/prisma/seed_pesv.js

Proposito:

Cargar PESV de forma idempotente sobre la base existente, con capacidad de creacion y actualizacion sin duplicados.

Flujo del seeder:

1. Lee backend/prisma/data/pesv.structure.json.
2. Valida estructura minima:
   - meta.codigo
   - pasos como arreglo
3. Busca o crea tipo de requisito (preferencia Resolucion).
4. Busca norma PESV por codigo:
   - Si no existe: crea
   - Si existe: actualiza metadata
5. Recorre pasos y procesa NormaGrupo:
   - Si no existe grupo (por normaId + nombre): crea
   - Si existe: actualiza orden/descripcion
6. Recorre items por grupo y procesa Articulo:
   - Si no existe (por normaId + grupoNormaId + numero): crea
   - Si existe: actualiza contenido
7. Imprime contadores por consola:
   - grupos creados/actualizados
   - items creados/actualizados

Caracteristicas clave:

- Idempotente
- Reejecutable
- Seguro para ambientes donde la norma ya fue cargada
- Escalable para futuras ampliaciones del JSON

---

## Integracion con backend

### 1) backend/controllers/requisitos.controller.js

Ajustes funcionales:

- Se expone tipoId en el listado de requisitos.
- Se agrega bandera esAuditoria para normas de tres estados.
- Se mantiene compatibilidad con respuesta actual consumida por frontend.

Resultado:

- PESV aparece correctamente en pantalla Requisito.
- Frontend puede identificar reglas de navegacion y tratamiento por norma.

### 2) backend/routes/evaluacion.route.js

Ajustes funcionales:

- Se incorporo helper reutilizable para detectar norma de tres estados.
- PESV entra al flujo de auditoria (resultado3) aunque tipo base sea Resolucion.
- Se agrego endpoint de compatibilidad para finalizacion de auditoria.

Resultado:

- Evaluaciones PESV usan CUMPLE/PARCIAL/NO_CUMPLE.
- El flujo de guardado y consulta de items permanece consistente con auditorias existentes.

### 3) backend/routes/reportes.route.js

Ajustes funcionales:

- Se reutiliza deteccion de norma de tres estados en generacion de reporte.
- PESV se renderiza con plantilla y estructura de auditoria por grupo/item.

Resultado:

En PDF/HTML de PESV se visualiza:

- Codigo del item
- Nombre del paso (grupo)
- Descripcion del requisito
- Resultado
- Observacion

### 4) backend/routes/asignaciones.route.js

Ajustes funcionales:

- El calculo de avance no depende solo de cumple.
- Un item se considera evaluado cuando:
  - cumple no es null
  - o resultado3 no es null

Resultado:

- Estado de asignacion coherente para normas binarias y de tres estados.
- PESV muestra avance real en tablero/listado de asignaciones.

---

## Integracion con frontend

### frontend/src/views/Requisito.vue

Ajuste aplicado:

- Se mantiene el consumo del endpoint existente de requisitos.
- PESV se muestra como norma disponible en la tabla.
- La navegacion al detalle permanece compatible con el flujo actual.
- Grafico y KPI se actualizan con la informacion consolidada del backend.

Resultado operativo:

- PESV visible en modulo Requisito sin crear una vista paralela.
- Compatibilidad con flujo de Nueva Asignacion y evaluacion existente.

---

## Archivos creados y modificados

### Archivos creados

- backend/prisma/data/pesv.structure.json
- backend/prisma/seed_pesv.js

### Archivos modificados

- backend/package.json
- backend/controllers/requisitos.controller.js
- backend/routes/evaluacion.route.js
- backend/routes/reportes.route.js
- backend/routes/asignaciones.route.js
- frontend/src/views/Requisito.vue
- README.md

---

## Scripts disponibles

En backend/package.json:

~~~bash
npm run seed
npm run seed:pesv
~~~

Descripcion:

- npm run seed: ejecuta semilla base del proyecto.
- npm run seed:pesv: ejecuta carga/actualizacion de normativa PESV.

Comportamiento de npm run seed:pesv:

- Si PESV no existe: crea norma, grupos y articulos.
- Si PESV ya existe: actualiza registros existentes y crea faltantes.
- No duplica informacion.
- Si se modifica el JSON, basta reejecutar el mismo comando.

---

## Instrucciones de ejecucion

1. Ingresar a backend:

~~~bash
cd backend
~~~

2. Ejecutar carga PESV:

~~~bash
npm run seed:pesv
~~~

3. Validar en aplicacion:

- Ir a Requisito y confirmar presencia de PESV.
- Revisar detalle de norma y verificar grupos/pasos.
- Crear asignacion con norma PESV.
- Ejecutar evaluacion y registrar resultado3.
- Generar reporte PDF y validar estructura.

---

## Pruebas manuales recomendadas

1. Visibilidad de norma:
- PESV aparece en pantalla Requisito.

2. Idempotencia de carga:
- Ejecutar seed:pesv dos veces.
- Confirmar que no hay duplicados.

3. Estructura de grupos:
- Verificar existencia de 24 grupos PASO 1 a PASO 24.

4. Estructura de items de ejemplo:
- Confirmar presencia de 1.1, 1.2, 2.1, 2.2, 2.3 y 24.1.

5. Asignacion:
- Crear asignacion PESV y validar generacion de EvaluacionArticulo.

6. Evaluacion de tres estados:
- Registrar CUMPLE, PARCIAL y NO_CUMPLE en items PESV.

7. Avance:
- Confirmar que avance considera cumple o resultado3.

8. Reporte:
- Generar PDF PESV y validar columnas de codigo, paso, descripcion, resultado y observacion.

---

## Validaciones cubiertas

Se valida explicitamente que:

- La norma PESV no se duplica.
- Los grupos (pasos) no se duplican.
- Los articulos no se duplican.
- El frontend refleja cantidad de requisitos correctamente.
- Al crear asignacion se generan items de evaluacion.
- PESV usa resultado3 en evaluacion.
- El reporte trata PESV como auditoria de tres estados.

---

## Beneficios de la implementacion

- Preserva la estabilidad del sistema actual.
- Evita cambios estructurales y migraciones innecesarias.
- Permite mantenimiento de normativa desde JSON.
- Escala para futuras normas con estructura por grupos/items.
- Reutiliza reportes, evaluacion y asignaciones existentes.
- Reduce costo de evolucion funcional en backend y frontend.

---

## Arquitectura y consideraciones tecnicas

### Stack

- Frontend: Vue
- Backend: Node.js + Express
- ORM: Prisma
- Base de datos: PostgreSQL (Neon)
- Deploy:
  - Frontend en Vercel
  - Backend en Render

### Criterios de diseno aplicados

- Reutilizacion de capacidades existentes.
- Cambios acotados por responsabilidad de modulo.
- Compatibilidad hacia atras con normas previas.
- Evolucion por datos (JSON) y no por hardcodeo operativo.

### Ordenamiento y consistencia

Para visualizacion correcta de subitems PESV se recomienda mantener orden por:

1. Orden de grupo (paso)
2. Numeracion del item (ejemplo 1.1, 1.2, 2.1, 2.2)

---

## Mantenimiento y evolucion

### Como ampliar PESV

1. Editar backend/prisma/data/pesv.structure.json.
2. Agregar nuevos items en el paso correspondiente.
3. Ejecutar npm run seed:pesv.
4. Validar en frontend y reportes.

### Buenas practicas recomendadas

- Mantener codigos de item estables para evitar ambiguedad de actualizacion.
- No cambiar nombres de paso sin analizar impacto en trazabilidad.
- Versionar cambios del JSON junto con cambios funcionales.
- Ejecutar pruebas manuales despues de cada ampliacion de estructura.

### Futuras mejoras sugeridas

- Pipeline de validacion automatica del JSON antes de seeding.
- Tests de regresion para rutas de evaluacion y reportes.
- Exportador/importador administrativo para edicion asistida de normativa.

---

## Estado de la implementacion

Implementacion PESV activa y operativa en flujo completo:

- Visualizacion de norma
- Asignacion
- Evaluacion
- Avance
- Reporte

Todo sobre modelo actual, sin migraciones adicionales y con carga idempotente mantenible.
