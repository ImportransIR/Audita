# Audita

Audita es una plataforma de gestion de auditorias y cumplimiento normativo que permite administrar clientes, usuarios, asignaciones, evaluaciones por norma y la generacion de reportes tecnicos en HTML/PDF con soporte de evidencias.

## 1. Proposito del sistema

Audita centraliza el proceso de evaluacion de cumplimiento para organizaciones que deben auditar requisitos normativos.

Problema que resuelve:
- Evita llevar auditorias en archivos dispersos o formatos manuales.
- Estandariza la captura de resultados por articulo y por grupo de evaluacion.
- Permite trazabilidad entre cliente, norma, evaluacion, resultado y evidencia.

Proceso que gestiona:
- Planeacion de evaluaciones (asignacion de cliente, norma, evaluador y alcance).
- Ejecucion de auditoria/evaluacion por items.
- Registro de cumplimiento y observaciones.
- Gestion de evidencias (imagen y adjuntos).
- Emision de reportes formales para seguimiento y toma de decisiones.

## 2. Alcance general

El sistema cubre los siguientes frentes funcionales:
- Gestion de clientes.
- Gestion de usuarios, roles y acceso.
- Gestion de normas, requisitos y articulos.
- Gestion de asignaciones de evaluacion.
- Ejecucion de evaluaciones (incluye modalidad de auditoria con resultado de 3 estados).
- Registro de hallazgos, observaciones y evidencias.
- Generacion de reportes de auditoria en formato HTML/PDF.
- Visualizacion de indicadores/KPIs en tablero.

Operaciones principales:
- Crear, consultar y actualizar informacion maestra (clientes, normas, articulos, usuarios).
- Crear evaluaciones a partir de una norma y su estructura (grupos e items).
- Capturar estado de cumplimiento por item.
- Subir evidencias visuales y documentos adjuntos.
- Consultar avance y estado de evaluaciones.
- Descargar informe final en PDF.

Roles/usuarios que participan (segun configuracion de la organizacion):
- Administrador: gestiona usuarios, seguridad y configuraciones criticas.
- Evaluador/auditor: ejecuta evaluaciones y registra evidencias/resultados.
- Usuario de consulta o gestion: revisa asignaciones, reportes e indicadores.

## 3. Arquitectura general

Audita esta dividido en frontend, backend, base de datos relacional y motor de reporteria.

### Frontend
- Aplicacion SPA en Vue.
- Gestiona autenticacion, navegacion por modulos y flujo operativo de evaluacion.
- Consume la API REST del backend.

### Backend
- API HTTP sobre Express.
- Orquesta reglas de negocio de asignaciones, evaluaciones, resultados y reportes.
- Implementa autenticacion con JWT y autorizacion por roles.

### Base de datos
- Base de datos relacional con modelado de entidades de negocio.
- Acceso a datos por ORM (Prisma) con migraciones.

### Generacion de reportes
- Plantillas HTML (Handlebars) para componer informe de auditoria.
- Renderizado a PDF con Puppeteer.
- Flujo: datos de evaluacion -> estructura por grupo/item -> HTML -> PDF descargable.

## 4. Modulos y funcionalidades principales

### 4.1 Gestion de clientes
- Registro y mantenimiento de datos del cliente (identificacion, contacto, ubicacion).
- Relacion del cliente con usuarios y evaluaciones.

### 4.2 Gestion de usuarios y roles
- Administracion de usuarios del sistema.
- Asociacion de rol y control de acceso por perfil.
- Restriccion de operaciones sensibles para perfiles no autorizados.

### 4.3 Gestion de normas, requisitos y articulos
- Catalogo de normas por tipo.
- Estructuracion de la norma en articulos y, cuando aplica, grupos.
- Definicion del contenido de verificacion por item.

### 4.4 Gestion de asignaciones
- Creacion de asignaciones de evaluacion con cliente, norma, evaluador, lugar y fecha.
- Instanciacion de la evaluacion con sus grupos e items evaluables.

### 4.5 Gestion de evaluaciones
- Ejecucion de evaluacion por item.
- Modalidades funcionales:
	- Evaluacion binaria (cumple/no cumple).
	- Auditoria con escala de 3 resultados: CUMPLE, PARCIAL, NO_CUMPLE.
- Control de estado de avance: sin iniciar, en proceso, terminado.

### 4.6 Registro de resultados de auditoria
- Captura de resultado por articulo.
- Registro de observaciones y detalle complementario.
- Persistencia del resultado para trazabilidad y reporte.

### 4.7 Gestion de evidencias (imagenes y adjuntos)
- Carga de imagen como evidencia visual.
- Carga de documento adjunto para consulta durante la evaluacion.
- Asociacion de evidencias al item evaluado.

### 4.8 Reportes HTML/PDF
- Generacion de reporte por evaluacion finalizada.
- Consolidacion de cumplimiento por grupo e items.
- Exportacion de informe en PDF de calidad documental.

### 4.9 Indicadores/KPIs
- Visualizacion de metricas de cumplimiento y riesgo.
- Conteos por estado de evaluacion.
- Analitica de soporte para seguimiento operativo.

### 4.10 Seguridad y control de acceso
- Login con token JWT.
- Validacion de token en rutas protegidas.
- Reglas de autorizacion por rol para modulos y acciones.

## 5. Flujo funcional del sistema

Flujo sugerido de uso de Audita:

1. Configuracion inicial de clientes
- Se registran los clientes y sus datos base.

2. Creacion/administracion de usuarios
- Se crean usuarios internos y se asignan roles.

3. Definicion de alcance y asignacion
- Se selecciona cliente, norma, evaluador, lugar y fecha.
- Se crea la evaluacion con su estructura de grupos e items.

4. Ejecucion de evaluacion
- El evaluador avanza item por item.
- Para cada item registra resultado, observaciones y soporte.

5. Carga de evidencias
- Imagenes para evidencia visual.
- Adjuntos documentales para consulta operativa en vivo.

6. Almacenamiento de resultados
- Los resultados quedan ligados a evaluacion, articulo y cliente.
- El sistema calcula/actualiza estado de avance.

7. Generacion de reporte
- Al completar la evaluacion, se genera informe estructurado.
- Se obtiene salida PDF para distribucion formal.

8. Consulta de indicadores
- Se consultan KPIs y estadisticas de cumplimiento para seguimiento.

## 6. Modelo funcional de datos (conceptual)

Entidades principales y relaciones:

- Cliente
	- Representa la organizacion evaluada.
	- Se relaciona con Usuario (segun modelo de vinculacion) y con Evaluacion.

- Usuario
	- Actor del sistema (admin, evaluador u otros perfiles).
	- Tiene un Rol y puede participar como evaluador de Evaluacion.

- Norma / Requisito / Articulo
	- Norma agrupa el marco regulatorio a evaluar.
	- Articulo representa cada item verificable dentro de la norma.
	- Puede existir agrupacion de articulos por Grupo de Norma.

- Evaluacion
	- Instancia concreta de auditoria para un cliente y una norma.
	- Tiene evaluador responsable, fecha, lugar y estado.

- GrupoEvaluacion
	- Agrupa items dentro de una evaluacion para ordenar y consolidar resultados.

- EvaluacionArticulo
	- Tabla de detalle por item evaluado.
	- Contiene resultado (cumple/no cumple o escala de 3), observaciones y evidencias.

- Evidencias / Adjuntos
	- Evidencia visual (imagen) y evidencia documental (adjunto) asociadas al item.

Relaciones clave:
- Un Cliente tiene muchas Evaluaciones.
- Una Evaluacion pertenece a una Norma y tiene muchos EvaluacionArticulo.
- Cada EvaluacionArticulo referencia un Articulo y opcionalmente un GrupoEvaluacion.
- Los resultados y evidencias se almacenan a nivel de EvaluacionArticulo.

## 7. Funcionalidad de evidencias

Audita diferencia explicitamente dos tipos de soporte:

- Imagenes
	- Se usan como evidencia visual del hallazgo o verificacion.
	- Pueden ser incluidas en el reporte final como anexos visuales.

- Documentos adjuntos
	- Se utilizan principalmente para consulta y validacion durante la evaluacion en vivo.
	- No todos los adjuntos deben aparecer en el PDF final.
	- Su presencia responde al contexto operativo de la auditoria, no siempre al resumen ejecutivo.

## 8. Reportes

El sistema genera reportes de auditoria en HTML y PDF.

Lineamientos funcionales del reporte:
- Organizacion por grupo y por numeral/item.
- Resumen de resultados por grupo.
- Detalle por item evaluado con estado y observaciones.
- Inclusion de anexos/evidencias visuales cuando aplica.

Objetivo del reporte:
- Entregar un documento claro, ordenado y profesional para auditoria, seguimiento y toma de decisiones.

## 9. Seguridad y acceso

Audita incorpora un esquema base de seguridad por usuario/rol:
- Autenticacion por credenciales y token JWT.
- Proteccion de rutas y operaciones sensibles.
- Restriccion de modulos/campos segun perfil.

Ejemplos de restricciones esperadas:
- Gestion de usuarios y configuracion de seguridad disponible solo para perfiles autorizados.
- Operaciones de mantenimiento de datos con control de permisos.

## 10. Instalacion y puesta en marcha

Seccion editable para ajustar a cada entorno (local, QA, produccion).

### 10.1 Requisitos previos
- Node.js LTS.
- npm o gestor de paquetes equivalente.
- Motor de base de datos relacional (segun configuracion del entorno).
- Acceso a variables de entorno del backend.

### 10.2 Instalacion de dependencias

Backend:

```bash
cd backend
npm install
```

Frontend:

```bash
cd frontend
npm install
```

### 10.3 Variables de entorno

Backend (ejemplo referencial, ajustar segun entorno real):

```env
DATABASE_URL=postgresql://usuario:password@host:puerto/db
JWT_SECRET=definir-secreto-seguro
JWT_EXPIRES=8h
ALLOWED_ORIGINS=http://localhost:5173
PORT=3000
PUPPETEER_EXECUTABLE_PATH=
```

Notas:
- Revisar valores reales en despliegue y politica de seguridad interna.
- La URL base de API en frontend debe apuntar al backend correspondiente del entorno.

### 10.4 Base de datos y migraciones

Comandos de referencia con Prisma (editar si su flujo interno usa variantes):

```bash
cd backend
npx prisma migrate deploy
npx prisma generate
```

Para entorno local de desarrollo, segun necesidad:

```bash
npx prisma migrate dev
```

### 10.5 Ejecucion del backend

```bash
cd backend
npm run dev
```

o

```bash
cd backend
npm start
```

### 10.6 Ejecucion del frontend

```bash
cd frontend
npm run dev
```

## 11. Estructura del proyecto

Estructura principal (editable):

```text
Audita/
	backend/
		controllers/
		middlewares/
		prisma/
			migrations/
			schema.prisma
		routes/
		templates/
		assets/
		index.js
	frontend/
		src/
			components/
			views/
			router.js
			api.js
		public/
		index.html
```

Descripcion rapida:
- backend: API, reglas de negocio, seguridad y generacion de reportes.
- frontend: interfaz de usuario y flujo operativo de negocio.
- prisma: modelo de datos y migraciones.
- templates: plantillas HTML para informes.
- assets: almacenamiento de recursos (incluye adjuntos segun configuracion).

## 12. Casos de uso principales

1. Crear cliente
- Un administrador registra un nuevo cliente para habilitar evaluaciones.

2. Asignar evaluacion
- Se define cliente, norma, evaluador, lugar y fecha.
- El sistema crea la evaluacion con sus items.

3. Registrar cumplimiento
- El evaluador marca resultado por articulo y agrega observaciones.

4. Subir evidencia
- Se adjuntan imagenes y/o documentos de soporte por item.

5. Generar PDF
- Al finalizar, se emite el reporte consolidado para descarga y distribucion.

## 13. Estado actual y notas tecnicas

Seccion de seguimiento tecnico (editable por el equipo):

- Reporteria:
	- Generacion PDF basada en plantillas HTML y render con Puppeteer.
	- En auditoria, el orden recomendado es por grupo (orden/nombre) y numeral de articulo.

- Evidencias:
	- Imagenes orientadas a evidencia visual para reporte.
	- Adjuntos orientados a consulta en evaluacion en vivo.

- Modelo funcional:
	- Conviven flujos de evaluacion binaria y auditoria con resultado de 3 estados.
	- Existen componentes legacy que pueden requerir homologacion progresiva del modelo.

- Seguridad:
	- La matriz de permisos puede ampliarse por modulo/accion segun necesidades de operacion.

## 14. Campos por completar por el equipo

Para cerrar la documentacion a nivel productivo, completar:
- Politica oficial de roles y permisos por modulo.
- Convenciones de versionado y despliegue.
- Entornos oficiales y URL por ambiente.
- Procedimiento interno de respaldo/recuperacion de base de datos.
- Criterios de inclusion de evidencias en reporte final.

---

README orientado a operacion y evolucion del proyecto Audita. Ajustar este documento conforme avance el modelo funcional, la arquitectura y las reglas de negocio.

## 15. Fase 2 (operativa para equipo tecnico)

Esta fase complementa la descripcion funcional con lineamientos de operacion diaria, soporte y evolucion tecnica.

### 15.1 Onboarding rapido (primer dia)

Objetivo: dejar un entorno local funcional para revisar flujo completo login -> asignacion -> evaluacion -> reporte.

1. Clonar repositorio y validar versiones de Node/npm.
2. Configurar variables de entorno del backend.
3. Instalar dependencias en backend y frontend.
4. Levantar backend y validar endpoints de salud.
5. Ejecutar migraciones/generacion Prisma.
6. Levantar frontend y probar autenticacion.
7. Crear o cargar datos base minimos:
	- al menos 1 cliente,
	- al menos 1 norma con articulos,
	- al menos 1 usuario evaluador,
	- al menos 1 asignacion.

### 15.2 Flujo tecnico resumido por capas

Frontend:
- Consume API REST para autenticacion, catalogos, evaluacion y reportes.
- Mantiene token en almacenamiento local para llamadas protegidas.

Backend:
- Expone rutas por contexto de negocio (auth, clientes, usuarios, evaluacion, reportes, dashboard).
- Aplica validaciones de autenticacion/autorizacion en rutas sensibles.
- Orquesta el estado de evaluacion segun avance de items respondidos.

Base de datos:
- Modelo relacional con entidades maestras y transaccionales.
- Prisma administra acceso a datos y consistencia de relaciones.

Reporteria:
- Consulta datos consolidados de evaluacion.
- Ordena items por grupo y numeral.
- Renderiza HTML por plantilla y genera PDF.

### 15.3 Mapa de API (referencial)

Auth:
- POST /api/auth/login
- GET /api/auth/me

Clientes:
- GET /api/clientes
- POST /api/clientes
- PUT /api/clientes/:id
- DELETE /api/clientes/:id

Usuarios/seguridad:
- GET /api/usuarios
- GET /api/usuarios/roles
- POST /api/usuarios
- PUT /api/usuarios/:id
- PATCH /api/usuarios/:id/estado

Asignaciones:
- GET /api/asignaciones
- POST /api/asignaciones
- GET /api/asignaciones/resumen

Evaluacion:
- GET /api/evaluacion/asignaciones
- GET /api/evaluacion/:id
- GET /api/evaluacion/:id/auditoria/articulos
- PUT /api/evaluacion/auditoria/item/:idEA
- GET /api/evaluacion/auditoria/item/:idEA/imagen
- GET /api/evaluacion/auditoria/item/:idEA/adjunto

Reportes:
- GET /api/reportes
- GET /api/reportes/:id/descargar

Dashboard/KPIs:
- GET /api/dashboard/estadisticas
- GET /api/dashboard/filtros/clientes
- GET /api/dashboard/filtros/normas
- GET /api/dashboard/filtros/evaluadores

Nota: este mapa es funcional y editable; actualizarlo cuando se agreguen o deprecien rutas.

### 15.4 Criterios operativos de evaluacion y estado

Estados funcionales esperados:
- Sin iniciar: no hay respuestas registradas en items.
- En proceso: existe avance parcial.
- Terminado: todos los items requeridos estan respondidos.

Escalas de resultado:
- Binaria: cumple / no cumple.
- Auditoria: CUMPLE / PARCIAL / NO_CUMPLE.

Regla de trazabilidad:
- Todo resultado debe quedar ligado a evaluacion + articulo + evidencia + observacion (cuando aplique).

### 15.5 Evidencias y anexos (politica operativa sugerida)

Imagenes:
- Priorizar para sustentar hallazgos visuales.
- Permitir inclusion en reporte PDF cuando aporten claridad.

Adjuntos documentales:
- Usar para consulta durante la evaluacion en vivo.
- Publicar en PDF solo cuando el criterio documental lo requiera.

Buenas practicas:
- Nombrado consistente por item/fecha.
- Evitar adjuntos redundantes.
- Validar legibilidad del soporte antes de cerrar evaluacion.

### 15.6 Reporte profesional (criterios de salida)

El informe final deberia cumplir:
- Orden por grupo y numeral.
- Trazabilidad entre resumen y detalle de items.
- Observaciones redactadas en lenguaje tecnico claro.
- Evidencias visuales pertinentes y no excesivas.
- Consistencia de encabezados, fechas y datos del cliente.

Checklist previo a emitir PDF:
- Evaluacion en estado terminado.
- Sin items pendientes de resultado.
- Observaciones clave documentadas.
- Evidencias minimas cargadas para hallazgos relevantes.
- Verificacion visual de formato final.

### 15.7 KPIs recomendados para seguimiento

Indicadores base:
- Cumplimiento global (%).
- Cobertura de evaluacion (% items respondidos).
- Riesgo normativo (ponderacion de parcial/no cumple).
- Backlog critico (no cumple pendientes).

Segmentaciones sugeridas:
- Por cliente.
- Por norma.
- Por evaluador.
- Por periodo de tiempo.

### 15.8 Consideraciones de despliegue y soporte

Entornos sugeridos:
- Desarrollo.
- QA/Staging.
- Produccion.

Practicas recomendadas:
- Variables de entorno separadas por ambiente.
- Migraciones controladas y versionadas.
- Monitoreo de errores en backend y generacion de PDF.
- Politica de backups de base de datos.

Puntos de soporte frecuentes:
- Fallos de autenticacion/expiracion de token.
- Inconsistencias de datos semilla en asignaciones.
- Problemas de render en PDF por contenido extenso.
- Adjuntos no encontrados por ruta o formato.

### 15.9 Roadmap tecnico editable

Espacio para planificar siguientes iteraciones:
- Fortalecer matriz de permisos por accion granular.
- Versionar API (si aplica) y documentar contrato.
- Mejorar trazabilidad de cambios de estado/auditoria historica.
- Incorporar pruebas automatizadas de rutas criticas.
- Estandarizar reglas de inclusion de anexos en reportes.

## 16. Fase 3 (gobierno, calidad y escalamiento)

Esta fase define reglas para operar Audita con mayor control, previsibilidad y calidad en el tiempo.

### 16.1 Gobierno funcional y tecnico

Objetivo:
- Alinear negocio, operacion y tecnologia en una misma forma de trabajo.

Roles sugeridos para gobierno:
- Product Owner funcional: prioriza requerimientos de negocio y define alcance.
- Lider tecnico: valida arquitectura, riesgos tecnicos y decisiones de implementacion.
- Responsable de calidad: asegura criterios de prueba y salida por release.
- Responsable operativo: gestiona configuracion de clientes, soporte y adopcion.

Cadencias recomendadas:
- Revision semanal de backlog funcional/tecnico.
- Revision quincenal de metricas (cumplimiento, errores, tiempos de respuesta).
- Cierre mensual con lecciones aprendidas y deuda tecnica priorizada.

### 16.2 Control de cambios

Todo cambio relevante deberia incluir:
- Alcance funcional (que cambia para usuario).
- Impacto tecnico (modulos, rutas, datos, reportes).
- Riesgos (compatibilidad, seguridad, rendimiento).
- Plan de rollback (como volver a estado anterior).

Reglas sugeridas:
- No desplegar cambios sin descripcion funcional y tecnica.
- No modificar estructura de datos sin migracion versionada.
- No cambiar logica de reporte sin validacion de salida PDF.

### 16.3 Definicion de Done (DoD) por modulo

Criterios minimos para dar por terminado un cambio:

Backend/API:
- Endpoints documentados o actualizados en README tecnico.
- Validaciones de entrada implementadas.
- Manejo de errores controlado (codigos HTTP y mensajes claros).
- Compatibilidad con permisos/roles definida.

Frontend:
- Flujo funcional completado sin bloqueos criticos.
- Manejo de estados de carga/error.
- Validaciones visibles para usuario.
- Navegacion coherente segun rol.

Base de datos:
- Modelo actualizado y migracion aplicada.
- Integridad de relaciones validada.
- Datos existentes compatibles con el cambio.

Reportes:
- Orden por grupo y numeral validado.
- Datos clave visibles y consistentes.
- PDF generado correctamente en entorno objetivo.

### 16.4 Estrategia minima de pruebas

Pruebas funcionales recomendadas por release:
- Login y control de acceso por rol.
- Creacion de cliente/usuario/asignacion.
- Ejecucion completa de una evaluacion.
- Carga de imagen y adjunto en item.
- Generacion y descarga de reporte PDF.
- Consulta de KPIs en dashboard.

Pruebas tecnicas recomendadas:
- Prueba de regresion de endpoints criticos.
- Prueba de migraciones en ambiente de QA.
- Prueba de consistencia de datos en evaluacion/articulos.
- Prueba de render PDF con casos de contenido extenso.

### 16.5 SLA y soporte (editable)

Definir internamente objetivos de servicio, por ejemplo:
- Incidente critico (caida total): atencion inmediata.
- Incidente alto (modulo clave inoperativo): atencion prioritaria.
- Incidente medio (degradacion parcial): atencion planificada.
- Solicitud menor/mejora: backlog priorizado.

Campos a completar por el equipo:
- Tiempos objetivo de respuesta y resolucion por severidad.
- Canales oficiales de atencion y escalamiento.
- Horarios de soporte y responsables de guardia.

### 16.6 Seguridad y cumplimiento operativo

Practicas recomendadas:
- Rotacion periodica de secretos y credenciales.
- Revision de permisos por rol en ciclos definidos.
- Registro de accesos y cambios sensibles.
- Politica de minimo privilegio para usuarios operativos.

Controles sugeridos:
- Bloqueo de operaciones administrativas a perfiles no admin.
- Validacion estricta de tokens y expiracion.
- Revision de anexos para evitar contenido invalido o no permitido.

### 16.7 Observabilidad y monitoreo

Minimos recomendados:
- Logs de errores backend con contexto de ruta y modulo.
- Metricas de salud de servicio (health checks).
- Seguimiento de fallos de PDF y carga de evidencias.
- Alarmas basicas para indisponibilidad de API.

Indicadores de operacion sugeridos:
- Tasa de error por endpoint.
- Tiempo promedio de generacion de PDF.
- Tiempo de respuesta de autenticacion.
- Porcentaje de evaluaciones cerradas sin reproceso.

### 16.8 Gestion de deuda tecnica

Se recomienda mantener un backlog tecnico con:
- Descripcion del hallazgo.
- Riesgo actual.
- Impacto esperado al corregir.
- Esfuerzo estimado.
- Prioridad acordada.

Ejemplos para Audita:
- Homologar completamente flujos legacy y actuales de evaluacion.
- Consolidar convenciones de endpoints y naming.
- Fortalecer pruebas automatizadas en rutas core.

### 16.9 Plan de evolucion (proxima fase)

Lineas de evolucion sugeridas:
- Matriz de permisos avanzada por accion/campo.
- Trazabilidad historica de cambios por item evaluado.
- Versionado formal de reportes y plantillas.
- Integracion con almacenamiento externo para adjuntos (si aplica).
- Exportables analiticos para comites de cumplimiento.


