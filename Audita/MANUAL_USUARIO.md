# Audita - Manual de Usuario Completo

## 1. Objetivo del manual

Este manual explica como usar Audita paso a paso para operar todo el ciclo de auditoria: ingreso al sistema, gestion de datos, asignaciones, evaluacion, evidencias, reportes y seguimiento.

Dirigido a:

- Administradores.
- Evaluadores/auditores.
- Usuarios operativos y de consulta.

---

## 2. Que puedes hacer en Audita

Con Audita puedes:

- Iniciar sesion de forma segura.
- Consultar y administrar clientes.
- Consultar y administrar usuarios (admin).
- Revisar normas y sus requisitos.
- Crear asignaciones de evaluacion.
- Ejecutar evaluaciones por item.
- Registrar resultado, observaciones y evidencias.
- Descargar reportes en PDF.
- Monitorear estadisticas en dashboard.

---

## 3. Acceso al sistema

### 3.1 Iniciar sesion

1. Entra a la pantalla de login.
2. Ingresa correo y contrasena.
3. Pulsa Ingresar.
4. Si las credenciales son correctas, entraras al Dashboard.

### 3.2 Recuperar contrasena

Si olvidaste tu contrasena:

1. Usa la opcion de restablecimiento.
2. Sigue el flujo de Reset y New Password.
3. Define una contrasena nueva.

### 3.3 Cierre de sesion

- Cierra sesion desde el menu para limpiar el acceso del navegador.

---

## 4. Navegacion principal

Una vez dentro de /lex, veras los modulos:

- Dashboard
- Asignaciones
- Nueva Asignacion
- Requisito
- Reportes
- Clientes
- Usuarios/Seguridad (solo admin)
- Evaluacion (al abrir una asignacion)

Recomendacion:

- Usa Dashboard para estado global.
- Usa Asignaciones para trabajo del dia.
- Usa Requisito para revisar la estructura normativa.

---

## 5. Modulo Dashboard

Proposito:

- Ver estado general de auditorias y cumplimiento.

Funciones:

- Consultar estadisticas globales.
- Filtrar por cliente, norma y evaluador.
- Revisar tendencias y cantidades operativas.

Uso recomendado:

1. Aplica filtros.
2. Revisa indicadores y comparativos.
3. Detecta evaluaciones pendientes o con bajo avance.

---

## 6. Modulo Clientes

Proposito:

- Registrar y mantener la informacion de las empresas evaluadas.

Funciones principales:

- Crear cliente.
- Consultar cliente.
- Editar datos de cliente.
- Eliminar cliente (segun permisos).

Datos comunes:

- Nombre
- NIT
- Direccion
- Contacto

Buenas practicas:

- Mantener datos de contacto actualizados.
- Evitar duplicados en nombre/NIT.

---

## 7. Modulo Usuarios y Seguridad (admin)

Proposito:

- Administrar acceso de personas al sistema.

Funciones:

- Listar usuarios.
- Crear usuario.
- Editar usuario.
- Cambiar estado de acceso.
- Consultar roles.

Cuando usarlo:

- Alta de nuevo evaluador.
- Cambio de rol o reasignacion.
- Bloqueo temporal de cuenta.

Buenas practicas:

- Dar el rol minimo necesario.
- Revisar periodicamente usuarios inactivos.

---

## 8. Modulo Requisito (Normas)

Proposito:

- Ver el inventario de normas evaluables y su detalle.

Funciones:

- Listar normas/requisitos.
- Ver resumen por tipo.
- Entrar al detalle de una norma.

Detalle de norma:

- Muestra grupos y articulos configurados.
- Permite validar alcance antes de asignar.

Caso PESV:

- Veras la norma PESV con sus PASOS y subitems.

---

## 9. Modulo Asignaciones

Proposito:

- Planificar que se va a evaluar, a quien y por quien.

### 9.1 Nueva asignacion

1. Entra a Nueva Asignacion.
2. Selecciona cliente.
3. Selecciona norma.
4. Selecciona evaluador.
5. Define lugar de evaluacion.
6. Guarda.

Resultado:

- Se crea una evaluacion con sus items listos para diligenciar.

### 9.2 Listado de asignaciones

En Asignaciones puedes ver:

- Cliente
- Norma
- Evaluador
- Estado
- Porcentaje/avance

Regla de avance:

- Un item cuenta como evaluado si tiene respuesta binaria o respuesta de 3 estados.

---

## 10. Modulo Evaluacion

Proposito:

- Ejecutar la auditoria item por item.

### 10.1 Abrir evaluacion

1. Desde Asignaciones, abre la evaluacion.
2. Revisa datos generales.
3. Avanza por grupos/items.

### 10.2 Registrar resultado

Segun tipo de norma:

- Binaria: Cumple / No cumple.
- Auditoria/PESV: CUMPLE / PARCIAL / NO_CUMPLE.

Para cada item puedes:

- Seleccionar resultado.
- Escribir observaciones.
- Adjuntar evidencia.

### 10.3 Evidencias

Se admiten dos tipos comunes:

- Imagen
- Adjunto documental

Uso recomendado:

- Cargar evidencia clara y relevante para cada hallazgo.

### 10.4 Seguimiento de progreso

Durante la ejecucion, el sistema informa:

- Progreso de respuestas.
- Si la evaluacion esta finalizada o pendiente.

---

## 11. Modulo Reportes

Proposito:

- Generar y descargar informe formal de una evaluacion.

Flujo:

1. Entra a Reportes.
2. Selecciona evaluacion disponible.
3. Pulsa Descargar.
4. Se genera PDF con resumen y detalle por item.

Contenido esperado en reporte:

- Datos de cliente y evaluacion.
- Estructura por grupo/item.
- Resultado por item.
- Observaciones.
- Evidencias cuando aplique.

Caso PESV:

- El reporte usa estructura de auditoria de 3 estados.

---

## 12. Flujo operativo recomendado (paso a paso)

1. Admin valida clientes y usuarios.
2. Usuario revisa norma en Requisito.
3. Usuario crea asignacion.
4. Evaluador ejecuta evaluacion.
5. Evaluador carga evidencia y observaciones.
6. Supervisor valida progreso y cierre.
7. Usuario descarga reporte final.
8. Equipo consulta dashboard para seguimiento.

---

## 13. Buenas practicas de uso

- Registrar observaciones concretas y verificables.
- Cargar evidencia con nombre claro.
- No dejar items sin respuesta al cerrar evaluacion.
- Revisar que cliente/norma seleccionados sean correctos.
- Descargar y archivar reportes por periodo.

---

## 14. Errores frecuentes y como resolverlos

### Problema: no puedo entrar

Posibles causas:

- Credenciales incorrectas.
- Usuario inactivo.
- Sesion expirada.

Acciones:

- Verifica correo y contrasena.
- Solicita activacion al admin.
- Cierra y vuelve a iniciar sesion.

### Problema: no aparece una norma esperada

Posibles causas:

- Norma no cargada o no visible por filtros.

Acciones:

- Revisa filtros activos.
- Pide verificacion al equipo tecnico.

### Problema: avance no sube

Posibles causas:

- Item sin resultado guardado.
- Guardado incompleto de formulario.

Acciones:

- Confirma que cada item tenga resultado.
- Guarda cambios antes de salir.

### Problema: no descarga el PDF

Posibles causas:

- Error temporal del servidor de reportes.

Acciones:

- Reintenta en unos minutos.
- Reporta el ID de evaluacion al soporte tecnico.

---

## 15. Guia rapida por rol

### Administrador

- Gestiona usuarios/roles.
- Gestiona clientes.
- Supervisa operacion global.

### Evaluador/Auditor

- Ejecuta evaluaciones.
- Diligencia resultados.
- Adjunta evidencias.

### Usuario de consulta/gestion

- Crea asignaciones.
- Revisa dashboard.
- Descarga reportes.

---

## 16. Recomendaciones para trabajo diario

- Iniciar jornada revisando Dashboard.
- Priorizar asignaciones con menor avance.
- Completar observaciones en el mismo momento de la verificacion.
- Cerrar el dia con reporte de evaluaciones finalizadas.

---

## 17. Cierre

Con este manual puedes operar Audita de forma completa desde el ingreso hasta la emision de reportes. Si necesitas cambios de estructura normativa (como ampliaciones PESV), escalar la solicitud al equipo tecnico para mantener consistencia de datos y trazabilidad.
