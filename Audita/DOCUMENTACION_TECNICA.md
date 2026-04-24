# Audita - Documentacion Tecnica Completa

## 1. Proposito del documento

Este documento describe la arquitectura tecnica de Audita, su modelo de datos, modulos backend/frontend, flujos operativos, seguridad, despliegue y mantenimiento.

Objetivo:

- Entregar una referencia tecnica integral para desarrollo, soporte y evolucion.
- Documentar funcionalidades existentes y su comportamiento actual.
- Facilitar onboarding tecnico y decisiones de arquitectura.

---

## 2. Vision general del sistema

Audita es una plataforma web para gestion de auditorias y cumplimiento normativo.

Capacidades principales:

- Gestion de autenticacion y sesion de usuario.
- Administracion de clientes y usuarios.
- Gestion de normas y requisitos.
- Creacion de asignaciones de evaluacion.
- Ejecucion de evaluaciones binarias y de 3 estados.
- Registro de observaciones y evidencias.
- Generacion de reportes HTML/PDF.
- Tablero con estadisticas y filtros.

Arquitectura de alto nivel:

- Frontend SPA en Vue 3 + Vue Router + Vite.
- Backend API REST en Node.js + Express.
- Persistencia en PostgreSQL mediante Prisma ORM.
- Render de reportes con Handlebars + Puppeteer.

---

## 3. Stack tecnologico

### Frontend

- Vue 3
- Vue Router 4
- Chart.js
- Font Awesome Vue
- Vite

Scripts:

- npm run dev
- npm run build
- npm run preview

### Backend

- Node.js (ESM)
- Express 5
- Prisma Client
- JWT (jsonwebtoken)
- bcryptjs
- multer
- Handlebars
- Puppeteer
- CORS + dotenv

Scripts:

- npm run dev
- npm start
- npm run seed
- npm run seed:pesv

### Base de datos

- PostgreSQL
- Prisma schema + migraciones

---

## 4. Estructura de carpetas

### Backend

- backend/index.js: bootstrap de Express, CORS, health checks y montaje de rutas.
- backend/prisma/schema.prisma: modelo de datos.
- backend/routes: endpoints REST por contexto funcional.
- backend/controllers: logica de negocio por dominio.
- backend/middlewares: autenticacion/autorizacion.
- backend/templates: plantillas HTML para reportes.
- backend/assets: almacenamiento de archivos/evidencias.

### Frontend

- frontend/src/main.js: arranque de aplicacion.
- frontend/src/router.js: rutas, guardas de autenticacion y admin.
- frontend/src/auth.js: almacenamiento y utilidades de sesion.
- frontend/src/views: vistas funcionales por modulo.
- frontend/src/components/Layout.vue: shell principal.
- frontend/src/api.js y frontend/src/config/api.js: integracion HTTP.

---

## 5. Modelo de datos (Prisma)

### Entidades de identidad y acceso

- Rol: catalogo de roles.
- Usuario: credenciales, rol, relacion opcional con cliente.
- RefreshToken: tokens de renovacion.
- UsuarioCliente: relacion N:N usuario-cliente.

### Entidades de negocio base

- Cliente: informacion de empresa auditada.
- TipoRequisito: clasificacion de norma (ej. Resolucion, Auditoria).
- Norma: cabecera de norma.
- NormaGrupo: grupos por norma (PASO, capitulo o bloque).
- Articulo: item evaluable asociado a norma y opcionalmente a grupo.

### Entidades de ejecucion

- Evaluacion: instancia creada para cliente + norma + evaluador.
- GrupoEvaluacion: agrupacion de items dentro de evaluacion.
- EvaluacionArticulo: resultado por item (cumple o resultado3).

### Entidades de control y seguimiento

- Estado: estados reutilizables.
- RequisitoCliente: cumplimiento por cliente/articulo.
- BitacoraEstado: historico de cambios de estado.

### Enum clave

- Resultado3: CUMPLE, PARCIAL, NO_CUMPLE.

---

## 6. Backend - API y responsabilidades

### 6.1 Bootstrap de API

Archivo: backend/index.js

Responsabilidades:

- Cargar variables de entorno.
- Configurar CORS por allowlist.
- Exponer endpoints de salud: /, /health, /healthz.
- Verificar conectividad DB en /test-db.
- Montar rutas bajo /api/*.
- Conectar Prisma con reintentos en arranque.
- Cierre ordenado en SIGINT/SIGTERM.

### 6.2 Modulo Auth

Base: /api/auth

Endpoints:

- POST /login
- GET /me

Responsabilidades:

- Validar credenciales.
- Emitir token JWT.
- Exponer identidad de usuario autenticado.

### 6.3 Modulo Usuarios / Seguridad

Base: /api/usuarios y /api/seguridad

Endpoints:

- GET /
- GET /roles
- POST /
- PUT /:id
- PATCH /:id/estado

Responsabilidades:

- Administrar usuarios.
- Consultar roles.
- Actualizar datos y estado de acceso.

### 6.4 Modulo Clientes

Base: /api/clientes

Endpoints:

- GET /
- GET /:id
- POST /
- PUT /:id
- DELETE /:id

Responsabilidades:

- CRUD de clientes.
- Control admin para operaciones sensibles.

### 6.5 Modulo Requisitos

Base: /api/requisitos

Endpoints:

- GET /
- GET /resumen

Responsabilidades:

- Entregar listado consolidado de normas.
- Entregar resumen para KPI y donut.
- Exponer metadata util para frontend (tipoId, esAuditoria, cantidad).

### 6.6 Modulo Normas

Base: /api/normas

Endpoints:

- GET /tipos
- POST /
- GET /:id
- PUT /:id

Responsabilidades:

- Crear/editar norma.
- Consultar detalle por grupos y articulos.
- Mantener orden logico de visualizacion por grupo y numero.

### 6.7 Modulo Asignaciones

Base: /api/asignaciones

Endpoints:

- POST /
- GET /
- GET /resumen

Responsabilidades:

- Crear nuevas asignaciones.
- Listar evaluaciones asignadas.
- Calcular avance real incluyendo cumple y resultado3.

### 6.8 Modulo Evaluacion

Base: /api/evaluacion

Endpoints:

- GET /asignaciones
- GET /:id
- GET /:id/articulos
- POST /:evalId/articulo/:articuloId/guardar
- GET /:id/progreso
- GET /:id/finalizada
- GET /:id/auditoria/finalizada
- GET /:id/auditoria/articulos
- PUT /auditoria/item/:idEA
- GET /auditoria/item/:idEA/imagen
- GET /auditoria/item/:idEA/adjunto

Responsabilidades:

- Cargar items evaluables por evaluacion.
- Guardar respuestas binarias o de 3 estados.
- Guardar observaciones y archivos de evidencia.
- Exponer estado de progreso/finalizacion.
- Proveer endpoints de consulta de archivos.

### 6.9 Modulo Reportes

Base: /api/reportes

Endpoints:

- GET /
- GET /:id/descargar

Responsabilidades:

- Listar reportes/evaluaciones disponibles.
- Generar y descargar reporte PDF.
- Soportar estructura por grupo/item para auditoria y PESV.

### 6.10 Modulo Dashboard

Base: /api/dashboard

Endpoints:

- GET /filtros/clientes
- GET /filtros/normas
- GET /filtros/evaluadores
- GET /articulos
- GET /estadisticas
- GET /test-prisma

Responsabilidades:

- Entregar indicadores globales.
- Entregar datos para filtros y analitica.

### 6.11 Modulo Auditorias

Base: /api/auditorias

Endpoint:

- GET /:id/resumen

Responsabilidades:

- Consolidar resumen de auditoria/evaluacion para vistas de cierre y/o reporte.

---

## 7. Frontend - rutas y experiencia

Rutas publicas:

- /
- /login
- /reset
- /new

Rutas protegidas bajo /lex:

- /lex/dashboard
- /lex/asignaciones
- /lex/asignaciones/nueva
- /lex/requisito
- /lex/requisito/:id
- /lex/reportes
- /lex/clientes
- /lex/usuarios (admin)
- /lex/seguridad (admin)
- /lex/evaluacion/:id

Guardas:

- requiresAuth: valida token para rutas internas.
- requiresAdmin: valida rol admin en vistas de administracion.
- Redireccion automatica de login si la sesion ya existe.

Sesion local:

- Token: lex_token
- Usuario: lex_user
- Utilidades: setSession, clearSession, getToken, getUser, isAuthenticated, isAdmin.

---

## 8. Flujos funcionales end-to-end

### 8.1 Inicio de sesion

1. Usuario ingresa credenciales.
2. Frontend invoca /api/auth/login.
3. Se guarda token y usuario en localStorage.
4. Se redirige a /lex/dashboard.

### 8.2 Catalogos base

1. Admin crea/actualiza clientes y usuarios.
2. Se consultan roles y asignaciones de cliente segun necesidad.

### 8.3 Preparacion de norma

1. Se consulta listado de requisitos/normas.
2. Se abre detalle de norma por ID.
3. Se validan grupos e items evaluables.

### 8.4 Creacion de asignacion

1. Usuario autorizado crea asignacion.
2. Backend genera evaluacion y estructura de items.
3. La evaluacion queda disponible en modulo evaluacion.

### 8.5 Ejecucion de evaluacion

1. Evaluador abre /lex/evaluacion/:id.
2. Sistema carga articulos (binario o auditoria).
3. Se registra resultado, observacion y evidencia.
4. Se consulta progreso y estado de finalizacion.

### 8.6 Reporte

1. Usuario entra a reportes.
2. Selecciona evaluacion.
3. Descarga PDF generado por backend.

### 8.7 Seguimiento en dashboard

1. Usuario aplica filtros.
2. Sistema muestra estadisticas consolidadas.
3. Se monitorea cumplimiento y avance operativo.

---

## 9. Implementacion tecnica PESV

La implementacion PESV se realizo sin romper normas existentes y sin redisenar esquema principal.

Puntos clave:

- Norma PESV modelada en Norma.
- PASOS modelados en NormaGrupo.
- Subitems modelados en Articulo.
- Evaluacion en 3 estados via Resultado3.
- Seeder idempotente con fuente JSON.
- Integracion en asignaciones, evaluacion y reporte.

Activos tecnicos:

- backend/prisma/data/pesv.structure.json
- backend/prisma/seed_pesv.js
- npm run seed:pesv

Comportamiento:

- Reejecutable sin duplicar.
- Actualiza registros cuando ya existen.
- Permite evolucion por datos sin tocar rutas.

---

## 10. Seguridad tecnica

Mecanismos actuales:

- JWT para acceso autenticado.
- Middleware de autenticacion en endpoints sensibles.
- Restriccion admin para operaciones de seguridad/usuarios.
- CORS configurable por ALLOWED_ORIGINS.

Recomendaciones:

- Rotar JWT secret periodicamente.
- Definir expiracion y renovacion de sesion.
- Auditar cambios de usuarios/roles en bitacora.

---

## 11. Variables de entorno sugeridas

Backend:

- DATABASE_URL
- JWT_SECRET
- ALLOWED_ORIGINS
- PORT

Adicionales segun despliegue:

- Parametros de Puppeteer si el entorno lo requiere.

---

## 12. Operacion, soporte y mantenimiento

### 12.1 Arranque local

Backend:

1. cd backend
2. npm install
3. npm run dev

Frontend:

1. cd frontend
2. npm install
3. npm run dev

### 12.2 Datos semilla

- npm run seed
- npm run seed:pesv

### 12.3 Checklist tecnico de despliegue

- Variables de entorno configuradas.
- Prisma client generado.
- Conectividad DB validada.
- Health endpoint respondiendo.
- CORS ajustado al dominio frontend.
- Flujo PDF validado en entorno final.

### 12.4 Problemas comunes

- 401 en frontend: token ausente/expirado.
- Error CORS: dominio no incluido en allowlist.
- PDF falla: entorno sin dependencias de Chromium.
- DB timeout: revisar DATABASE_URL o red.

---

## 13. Calidad y pruebas recomendadas

Pruebas minimas por release:

- Login + guarda de rutas.
- CRUD de clientes.
- CRUD de usuarios/roles.
- Listado y detalle de requisitos.
- Creacion de asignacion.
- Evaluacion binaria y 3 estados.
- Carga/consulta de evidencias.
- Generacion de reporte PDF.
- Dashboard con filtros.

Pruebas de no regresion PESV:

- seed:pesv idempotente.
- Conteo de grupos/items esperado.
- Finalizacion de auditoria por resultado3.

---

## 14. Roadmap tecnico sugerido

- Tests automatizados para rutas criticas.
- Validacion de esquema JSON PESV previa a seed.
- Trazabilidad extendida de cambios en evaluacion.
- Mejoras de observabilidad (logs estructurados, metricas).
- Hardening de seguridad (refresh tokens y revocacion).

---

## 15. Conclusion

Audita tiene una base tecnica robusta y extensible, con separacion clara por capas y soporte para normas tradicionales y auditorias avanzadas como PESV. La arquitectura actual permite evolucion funcional progresiva minimizando riesgo de regresion en operacion productiva.
