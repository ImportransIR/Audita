# Audita: plan de cambios

**Fecha:** 18/12/2026 · **Responsable:** Coordinación TICS · **Rama de trabajo:** `dev-fernando`

## 1. Objetivo

Dejar de diligenciar las auditorías de protección radiológica en Excel (`Lista_chequeo_Aud_Res1811.xlsx`) y hacerlas completamente en Audita, desde la evaluación hasta el informe PDF.

Antes de eso hay que corregir varias fallas de la plataforma actual. Algunas borran datos de auditorías o los dejan expuestos, y la nueva norma heredaría esos riesgos.

El plan tiene tres fases:

| Fase | Propósito | Prioridad |
|---|---|---|
| 1 | Proteger los datos y reparar lo que hoy falla | Obligatoria, va primero |
| 2 | Res. 1811 de 2025 y reemplazo del Excel | Objetivo principal |
| 3 | Mejoras y deuda técnica | Opcional, según tiempo |

Tamaño relativo de cada tarea: **S** (horas), **M** (1–2 días) o **L** (3 días o más).

---

## 2. Situación actual

### Lo que funciona
- Inicio de sesión, gestión de clientes y usuarios.
- Creación de normas con grupos y artículos.
- Asignaciones: cliente, norma, evaluador, lugar y fecha.
- Evaluación ítem por ítem (Cumple / Parcial / No cumple) con observaciones, foto y adjunto.
- Informe PDF con gráfico, puntaje por grupo, detalle y fotos. Se verificó en producción el 18/12/2026.
- Dashboard con filtros.

### Problemas encontrados

| # | Problema | Impacto | Dónde |
|---|---|---|---|
| P1 | Al editar una norma se **borran las respuestas de todas las auditorías** que la usan. | Pérdida de datos. Por eso existen copias de la norma por cliente ("PR Bavaria", "PR Importrans"). | `backend/controllers/normas.controller.js` (editarNorma) |
| P2 | El servidor **no pide inicio de sesión** en reportes, evaluaciones, normas, asignaciones ni dashboard. | Cualquiera con la dirección puede descargar informes de clientes o modificar normas. | `backend/index.js` y rutas |
| P3 | Los **documentos adjuntos se guardan en el disco de Render**, que en el plan gratuito se borra en cada despliegue o reinicio. | Pérdida de evidencias. Las fotos no se ven afectadas porque van en la base de datos. | `backend/routes/evaluacion.route.js` |
| P4 | El botón **"Nueva" norma no funciona**: abre en modo edición, falla al cargar y no guarda. | No se pueden crear normas desde la pantalla. | `frontend/src/router.js`, `views/Norma.vue` |
| P5 | En la evaluación, los enlaces **"Abrir adjunto" y "Ver imagen" apuntan a `localhost`**. | No funcionan en producción. | `views/Evaluacion.vue` |
| P6 | La evaluación **obliga a llenar documento y observación en todos los ítems** y solo admite normas de 3 estados. | Fricción. Las normas de Sí/No no se pueden evaluar desde esa pantalla. | `views/Evaluacion.vue` |
| P7 | No existe el resultado **"No aplica"**. | El porcentaje de cumplimiento sale mal cuando hay criterios no aplicables. | Modelo `Resultado3` |
| P8 | El tipo de evaluación (Sí/No o 3 estados) se deduce **por el nombre o el código** de la norma, y la plantilla del PDF se elige por un código fijo. | Frágil: una norma nueva con otro nombre se comporta mal. | `evaluacion.route.js`, `reportes.route.js`, `requisitos.controller.js` |
| P9 | El **historial de migraciones no coincide con la base real**: las tablas de grupos no tienen migración, la base se modificó a mano. | Riesgo alto al aplicar cambios de estructura en producción. | `backend/prisma/migrations` |

---

## 3. Fase 1: proteger y reparar

| # | Tarea | Resuelve | Tamaño |
|---|---|---|---|
| 1.1 | **Poner al día las migraciones.** Generar una migración base que refleje la base actual de Neon y marcarla como aplicada, sin tocar datos. A partir de ahí, todo cambio de estructura va por migración. | P9 | S |
| 1.2 | **Editar normas sin perder resultados.** Actualizar cada criterio en su lugar, agregar los nuevos y, en lugar de borrar los que ya tienen respuestas, marcarlos como inactivos (campo `activo`). Las auditorías ya hechas conservan su información. | P1 | M |
| 1.3 | **Reparar "Nueva" norma**: ruta propia y redirección correcta al guardar. | P4 | S |
| 1.4 | **"Duplicar norma"**: copia una norma con todos sus grupos y criterios para ajustarla a un cliente, sin empezar de cero. | Variantes por cliente | S |
| 1.5 | **Adjuntos en la base de datos**: guardar el archivo junto al ítem, igual que las fotos. Los adjuntos antiguos que ya no estén en el disco se informan como "no disponibles". | P3 | M |
| 1.6 | **Corregir enlaces** de adjunto e imagen para que usen la dirección real del servidor. | P5 | S |
| 1.7 | **Exigir inicio de sesión en el servidor**: proteger todas las rutas `/api` salvo login y recuperación de contraseña, y enviar el token desde un único punto del frontend. La descarga del PDF pasa a hacerse con la sesión. | P2 | M |

**Resultado de la Fase 1:** se pueden corregir normas sin miedo, los adjuntos no se pierden y la información de los clientes queda protegida.

---

## 4. Fase 2: Res. 1811 de 2025 y reemplazo del Excel

### 4.1 Lo que trae el Excel y no está en Audita

| Excel | Situación en Audita | Cambio |
|---|---|---|
| Resultados: Cumple, No cumple, Parcial, **No aplica**, **Pendiente** | Solo Cumple / Parcial / No cumple | Agregar `NO_APLICA`. "Pendiente" equivale a sin respuesta. |
| Por criterio: **referencia normativa, aplicabilidad, naturaleza** | No existen | Campos nuevos en el criterio |
| Encabezado: sede, titular de la licencia, proceso/área, encargado de PR, categoría, objetivo, alcance, criterio de uso, código de auditoría | Solo cliente, evaluador, lugar y fecha | Encabezado flexible en la evaluación, en JSON, para que otras normas puedan tener otros datos |
| Hoja "Resumen" con conteos | El PDF tiene puntajes, pero no excluye "No aplica" | Conteos por resultado y % de cumplimiento sin "No aplica" |
| Hoja "Guía y fuentes" | No existe | Panel de ayuda en la evaluación |
| Norma Res. 1811 | No está cargada | Cargarla |

### 4.2 Tareas

| # | Tarea | Tamaño |
|---|---|---|
| 2.1 | **Modelo de datos**, en una sola migración: `NO_APLICA`; campos referencia, aplicabilidad y naturaleza en el criterio; encabezado en la evaluación; campo `modoEvaluacion` en la norma (Sí/No o por estados), que reemplaza la detección por nombre (P8). | M |
| 2.2 | **Cálculo de cumplimiento** unificado: excluir "No aplica" en asignaciones, dashboard y reportes. | M |
| 2.3 | **Cargar la Res. 1811** con sus 38 criterios, mediante un archivo de datos y un script reejecutable (mismo método que PESV). El criterio 32 se redacta sin el nombre de Bavaria. | S |
| 2.4 | **Nueva pantalla de evaluación**: todos los criterios en una lista con filtros por resultado y por naturaleza, contador en vivo (como la hoja "Resumen"), guardado automático, encabezado editable, evidencias, panel "Guía y fuentes" y uso cómodo en tablet o celular en campo. La observación es obligatoria solo cuando el resultado es No cumple o Parcial. | L |
| 2.5 | **Informe PDF de la Res. 1811**: encabezado, resumen con conteos y gráfico, detalle por criterio y evidencias. | M |
| 2.6 | **Importar un Excel diligenciado** con este formato: el usuario elige cliente y evaluador, sube el archivo y se crea la auditoría con resultados y hallazgos. Se valida que el formato sea el esperado. | M |
| 2.7 | **Editor de normas** con los campos nuevos, para que el usuario pueda crear o ajustar normas de este tipo sin ayuda técnica. | S |

**Resultado de la Fase 2:** la auditora diligencia todo en Audita, el PDF sale de la plataforma y las auditorías que ya estaban en Excel, como la de Bavaria Duitama del 27/10/2026, se pueden importar.

---

## 5. Fase 3: mejoras opcionales

| # | Tarea | Tamaño |
|---|---|---|
| 3.1 | Evitar la espera de cerca de 1 minuto cuando el servidor está dormido (plan gratuito de Render): pasar a un plan pago o programar un "ping". | S |
| 3.2 | Quitar los nombres heredados "lex" en rutas (`/lex/...`) y en la sesión (`lex_token`). | S |
| 3.3 | Borrar archivos que no se usan en producción (`Dockerfile`, `render.yaml`) y las tres formas de buscar Chrome que quedan en el código del PDF. | S |
| 3.4 | Pruebas automáticas de lo crítico: login, creación de asignación, guardado de resultados, generación de PDF. | M |
| 3.5 | Actualizar el manual de usuario y el técnico con los cambios. | S |

---

## 6. Cómo se va a desplegar

1. Todo se desarrolla en `dev-fernando` y se prueba localmente contra una **copia de la base**: una rama de Neon, nunca la base real.
2. Antes de cada paso a producción se saca una **copia de seguridad de Neon**.
3. Los cambios de estructura se aplican con `prisma migrate deploy`. El build de Render **no** ejecuta migraciones, así que este paso es manual y coordinado.
4. Se fusiona a `main`, que despliega Render (backend) y Vercel (frontend), y se verifica en producción: login, una evaluación y la descarga de un PDF.
5. Se sube primero la Fase 1 completa y después la Fase 2. No se mezclan.

---

## 7. Decisiones pendientes

| # | Pregunta | Quién decide |
|---|---|---|
| D1 | ¿Cómo se agrupan los 38 criterios de la Res. 1811? Por ejemplo: Licencia (1–9), Responsable y programa (10–15), Formación (16–22), Operación (23–29), Gestión (30–38). ¿O en un solo grupo como en el Excel? | Auditora |
| D2 | ¿Cómo debe verse el informe PDF de la Res. 1811? Ideal: un informe de ejemplo hecho a partir del Excel. | Auditora |
| D3 | ¿Cuenta "Parcial" como medio cumplimiento (como hoy en el PDF) o como no cumplimiento? | Auditora |
| D4 | ¿Se importa la auditoría de Bavaria Duitama ya hecha en Excel? | Coordinación |
| D5 | ¿Se pasa Render a plan pago (tarea 3.1)? Implica costo mensual. | Coordinación |

---

## 8. Riesgos

| Riesgo | Mitigación |
|---|---|
| Aplicar cambios de estructura sobre una base cuyo historial no coincide | Tarea 1.1 primero, y siempre probar en una rama de Neon |
| Romper auditorías antiguas al agregar estados o campos | Todos los campos nuevos son opcionales y las normas existentes siguen funcionando igual |
| Al exigir inicio de sesión, alguna pantalla deja de cargar | El token se envía desde un único punto y se prueban todas las pantallas antes de publicar |
| Adjuntos antiguos ya perdidos en Render | No se pueden recuperar. Se identifican y se informa cuáles faltan |

---

## 9. Estado de la Fase 1 y pasos para publicarla

**Estado al 18/12/2026:** tareas 1.1 a 1.7 implementadas y probadas en local, contra una copia de la base de producción.

Además de lo previsto:
- Cifrado de las 5 contraseñas que estaban en texto plano (`backend/scripts/cifrar-contrasenas.mjs`).
- Eliminado el acceso que permitía entrar escribiendo el valor guardado de la contraseña.
- `/test-db` ya no devuelve datos de clientes.

Corregido durante la auditoría local final (18/12):
- Los nombres de adjuntos con tildes o eñes se guardaban dañados ("ítem" → "Ã­tem").
- El editor permitía dos grupos con el mismo nombre. Después, toda asignación nueva sobre esa norma fallaba (error 500) y dejaba una evaluación a medio crear. Ahora el editor rechaza el nombre repetido con un mensaje, y crear una asignación es todo o nada.

Auditoría local final: flujo completo por la API (31 verificaciones) y recorrido en Chrome por las 10 pantallas, sin errores.

**Avance de la publicación (18/12):**
- Paso 1 hecho: `JWT_SECRET` creada en Render. Antes no existía y se usaba el valor por defecto del código. Verificado que una sesión falsa ahora se rechaza.
- Paso 2 hecho: rama de respaldo `respaldo-antes-fase1-2026-12-18` creada en Neon desde `main`.
- Ensayo general hecho en la rama `dev-fernando` de Neon, que es una copia idéntica de `main`:
  - `migrate resolve`, `migrate deploy` y cifrado de contraseñas sin errores; el esquema queda igual al de `schema.prisma`.
  - Las dos auditorías pasaron con el backend local conectado a esa rama.
  - En `dev-fernando` existe además el usuario de pruebas `admin.local@audita.test`.
- Corregido durante el ensayo: si QuickChart (servicio externo de gráficos) fallaba, el informe de auditoría (CPR) no se generaba. Ahora sale sin gráfico, y la consulta al servicio tiene un límite de 15 s.
- Producción usa la rama `main` de Neon. El `backend/.env` local apunta a `dev-fernando`.

### Orden obligatorio de publicación

1. **Verificar en Render** que exista la variable `JWT_SECRET` con un valor propio. Sin ella, el backend usa un valor por defecto que está en el código y cualquiera podría fabricar sesiones válidas.
2. **Copia de seguridad de Neon**: crear una rama de respaldo o un snapshot.
3. **Migraciones en Neon**, desde `backend` y apuntando a producción:
   - `npx prisma migrate resolve --applied 20261218000000_baseline_cambios_manuales`
   - `npx prisma migrate deploy` (aplica `articulo_activo` y `adjunto_en_base`; solo agrega columnas)
4. **Cifrar contraseñas en producción**:
   - `node scripts/cifrar-contrasenas.mjs` para revisar.
   - `node scripts/cifrar-contrasenas.mjs --aplicar` para cifrarlas.
   - Debe hacerse **antes** del despliegue; si no, esos 5 usuarios no podrían entrar.
5. **Fusionar a `main`**: Render y Vercel despliegan solos.
6. **Verificar en producción**: login, Requisito, una evaluación con adjunto y la descarga de un PDF.

Si algo falla en el paso 6: revertir el merge en `main`. Las columnas nuevas no afectan a la versión anterior.

## 10. Fase 2: cargar el Excel de una auditoría (cualquier requisito) y obtener el informe (en local, 18/12/2026)

**Decisión del 18/12:** la prioridad es cargar el Excel diligenciado y obtener el "Informe de evaluación" que Audita ya genera. El formato del Excel es fijo; solo cambian los valores. **Corrección del usuario:** no es solo la Res. 1811; la carga debe servir para cualquier requisito de la lista de Requisitos.

**Implementado y probado en local:**
- Menú **Cargar Excel** (`/lex/importar`). Se sube el .xlsx, se muestra una vista previa con el encabezado, el resumen y los criterios con sus hallazgos, se eligen el **requisito**, el cliente y el evaluador, y se guarda.
- **Requisito:** la app sugiere el que tenga en su código o título el número de resolución del Excel (1811, 40234…). Las filas se emparejan con los criterios del requisito **por su número** ("01" = "1", "1.1 " = "1.1"). La vista previa muestra cuántos coinciden, cuáles del Excel no existen en el requisito (casilla "Agregarlos al requisito") y cuáles del requisito no vienen en el Excel (no se incluyen). Si no coincide ninguno, avisa y no deja guardar.
- **Requisito vacío** (como las 40234/40306 vacías): se llena con los criterios del Excel. También se puede **crear un requisito nuevo** desde el Excel (título, código y tipo prellenados).
- Nunca se modifican ni borran criterios existentes; solo se agregan los que falten, si se pide.
- **Todos los tipos de requisito se pueden evaluar** (antes solo Auditoría y PESV; la norma ISO del 18/12 no se podía evaluar).
- **Backend:**
  - `services/listaChequeo.js` lee la hoja ubicando columnas y campos por su título, no por la celda.
  - `routes/importacion.route.js`: vista previa, guardar, opciones y descarga del Excel original.
- **Capítulos de los criterios nuevos:** para la Res. 1811, 6 capítulos por número (01–09, 10–15, 16–22, 23–27, 28–31, 32–38); para otros Excel, por la columna "Componente" si se repite, o un solo grupo "Criterios". Los capítulos se pueden cambiar en el editor.
- **Nuevo estado "No aplica"** en toda la app: no entra en el porcentaje del informe ni en los indicadores del dashboard, y está disponible en la pantalla de evaluación.
- **Parcial cuenta la mitad,** como ya lo hacía el informe.
- **Duplicados:** si el código de auditoría ya existe, se avisa y se bloquea, salvo que se confirme.
- **El Excel original queda guardado** en la auditoría.
- **Informe:**
  - se agregan los "Datos de la auditoría" (encabezado del Excel), el resumen por resultado y la referencia normativa de cada criterio;
  - se corrigieron el gráfico (que se dibujaba mal en todos los informes), el ancho de la columna de observaciones y los espacios en blanco; el informe de Bavaria pasó de 19 a 11 páginas.
- **Migración `importacion_excel`:** solo agrega columnas y el valor del enum.

**Publicada el 18/12/2026** (commit `e679dab`):
- Ensayo en Neon `dev-fernando`: migración aplicada; pruebas de la 1811 (requisito nuevo), PR y PR Bavaria, y auditorías API y UI correctas. Datos de ensayo borrados.
- Respaldo de producción: rama Neon `respaldo-antes-fase2-2026-12-18` (`br-square-boat-ac38dwmv`).
- Neon `main`: `migrate deploy` correcto; totales sin cambios (9 auditorías, 16 requisitos, 8 clientes).
- `main` en GitHub → Render live y Vercel con la pantalla nueva; la API sin sesión responde 401.
- Pendiente: primera carga real en producción con la cuenta del usuario.

## 11. Nuevo diseño del informe PDF (publicado 18/12/2026, commit `d6e1175`)

- Encabezado con logo de Importrans (`backend/templates/img/logoIR.png`), ficha de empresa y pie "Página X de Y".
- Resumen con anillo de cumplimiento, tarjetas por resultado y barra de distribución.
- Resultados por grupo con barras HTML (sin QuickChart); el bloque no se parte entre páginas.
- Sección "Hallazgos que requieren atención" (No cumple, luego Parcial).
- Detalle en tarjetas por criterio a todo el ancho; ninguna tarjeta se corta; cada grupo empieza en página nueva (pedido del usuario).
- Generación en ~2 s por informe.
