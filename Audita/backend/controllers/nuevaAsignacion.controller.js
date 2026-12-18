import { prisma } from "../prisma.js";

const crearAsignacion = async (req, res) => {
  try {
    const { clienteId, requisitoId, evaluadorId, lugar, fecha } = req.body;

    if (!clienteId || !requisitoId || !evaluadorId || !lugar || !fecha) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    // Usar la entidad base Evaluacion, y crear sus Grupos y Artículos.
    const creadoEn = fecha ? new Date(`${fecha}T12:00:00Z`) : new Date();

    // Todo en una transacción: si algo falla no queda una evaluación a medio crear
    const evaluacion = await prisma.$transaction(async (tx) => {
      const evaluacion = await tx.evaluacion.create({
        data: {
          clienteId: Number(clienteId),
          normaId: Number(requisitoId), // En tu req es requisitoId para norma
          evaluadorId: Number(evaluadorId),
          lugar,
          creadoEn,
        }
      });

      // 1️⃣ buscar la norma y sus grupos/articulos
      const norma = await tx.norma.findUnique({
        where: { id: Number(requisitoId) },
        include: {
          // Solo criterios activos: los archivados se conservan para auditorías anteriores
          articulos: { where: { grupoNormaId: null, activo: true } },
          grupos: { include: { articulos: { where: { activo: true } } } }
        }
      });

      if (norma) {
        // 2️⃣ Mapear y crear los grupos que vengan de la norma en la evaluación
        for (const ng of norma.grupos) {
          const nuevoGrupoEval = await tx.grupoEvaluacion.create({
            data: {
              auditoriaId: evaluacion.id,
              nombre: ng.nombre,
              orden: ng.orden,
            }
          });

          // 3️⃣ y 4️⃣ crear los articulos que pertenecen a ese grupo
          if (ng.articulos && ng.articulos.length > 0) {
            await tx.evaluacionArticulo.createMany({
              data: ng.articulos.map(art => ({
                evaluacionid: evaluacion.id,
                articuloid: art.id,
                grupoId: nuevoGrupoEval.id // asignando el grupo
              }))
            });
          }
        }

        // 4️⃣ crear los articulos "huérfanos" (modo antiguo)
        if (norma.articulos && norma.articulos.length > 0) {
            await tx.evaluacionArticulo.createMany({
              data: norma.articulos.map(art => ({
                evaluacionid: evaluacion.id,
                articuloid: art.id,
                grupoId: null
              }))
            });
        }
      }
      return evaluacion;
    }, { timeout: 60000, maxWait: 10000 });

    res.status(201).json({ id: evaluacion.id });
  } catch (err) {
    console.error('[Error crear asignación]', err);
    res.status(500).json({ error: 'Error al crear la asignación' });
  }
};

export default {
  crearAsignacion
};
