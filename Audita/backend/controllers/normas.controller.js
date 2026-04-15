import { prisma } from "../prisma.js";

export async function crearNorma(req, res) {
  try {
    const { codigo, titulo, tipoId, descripcion, grupos, articulos } = req.body;
    
    // Si envían 'grupos', procesamos con la nueva estructura jerárquica
    if (grupos && Array.isArray(grupos)) {
      const norma = await prisma.norma.create({
        data: {
          codigo,
          titulo,
          tipoId,
          descripcion,
          grupos: {
            create: grupos.map((g, gIdx) => ({
              nombre: g.nombre,
              orden: g.orden ?? gIdx + 1,
              descripcion: g.descripcion || '',
              articulos: {
                create: (g.articulos || []).map(a => ({
                  titulo: a.titulo,
                  numero: a.numero || '',
                  texto: a.texto || a.descripcion || '',
                  modo_verificacion: a.modo_verificacion || a.entregable || '',
                  contenido_entregable: a.contenido_entregable || ''
                }))
              }
            }))
          }
        },
        include: { grupos: { include: { articulos: true } } }
      });
      return res.json(norma);
    }

    // Modo compatibilidad: si envían solo 'articulos' como estructura plana
    const articulosFix = (articulos || []).map(a => ({
      titulo: a.titulo,
      numero: a.numero || '',
      texto: a.texto || a.descripcion || '',
      modo_verificacion: a.modo_verificacion || a.entregable || '',
      contenido_entregable: a.contenido_entregable || ''
    }));
    const norma = await prisma.norma.create({
      data: {
        codigo,
        titulo,
        tipoId,
        descripcion,
        articulos: {
          create: articulosFix
        }
      },
      include: { articulos: true }
    });
    res.json(norma);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error creando la norma', detalle: error.message });
  }
}
export async function editarNorma(req, res) {
  try {
    const { id } = req.params;
    const { codigo, titulo, tipoId, descripcion, grupos, articulos } = req.body;

    // Primero elimina evaluaciones que dependan de los artículos (para no romper constraints)
    const articulosActuales = await prisma.articulo.findMany({ where: { normaId: Number(id) }, select: { id: true } });
    if (articulosActuales.length > 0) {
       await prisma.evaluacionArticulo.deleteMany({
         where: { articuloid: { in: articulosActuales.map(x => x.id) } }
       });
    }

    // Borrar artículos y grupos existentes (recreación completa para simplificar edición)
    await prisma.articulo.deleteMany({ where: { normaId: Number(id) } });
    await prisma.normaGrupo.deleteMany({ where: { normaId: Number(id) } });

    if (grupos && Array.isArray(grupos)) {
      const normaActualizada = await prisma.norma.update({
        where: { id: Number(id) },
        data: {
          codigo, titulo, tipoId, descripcion,
          grupos: {
            create: grupos.map((g, gIdx) => ({
              nombre: g.nombre,
              orden: g.orden ?? gIdx + 1,
              descripcion: g.descripcion || '',
              articulos: {
                create: (g.articulos || []).map(a => ({
                  titulo: a.titulo,
                  numero: a.numero || '',
                  texto: a.texto || a.descripcion || '',
                  modo_verificacion: a.modo_verificacion || a.entregable || '',
                  contenido_entregable: a.contenido_entregable || ''
                }))
              }
            }))
          }
        },
        include: { grupos: { include: { articulos: true } } }
      });
      return res.json(normaActualizada);
    }

    // Modo compatibilidad plana
    const articulosFix = (articulos || []).map(a => ({
      titulo: a.titulo,
      numero: a.numero || '',
      texto: a.texto || a.descripcion || '',
      modo_verificacion: a.modo_verificacion || a.entregable || '',
      contenido_entregable: a.contenido_entregable || ''
    }));
    
    const normaActualizada = await prisma.norma.update({
      where: { id: Number(id) },
      data: {
        codigo, titulo, tipoId, descripcion,
        articulos: { create: articulosFix }
      },
      include: { articulos: true }
    });
    res.json(normaActualizada);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al editar', detalle: error.message });
  }
}

export async function obtenerNormaPorId(req, res) {
  try {
    const { id } = req.params;
    const norma = await prisma.norma.findUnique({
      where: { id: Number(id) },
      include: { 
        articulos: {
          where: { grupoNormaId: null }, // Artículos sueltos (modo plano viejo)
          orderBy: [
            { numero: 'asc' },
            { id: 'asc' }
          ]
        },
        grupos: {
          include: {
            articulos: {
              orderBy: [
                { numero: 'asc' },
                { id: 'asc' }
              ]
            } // Artículos por grupo (modo nuevo estructurado)
          },
          orderBy: { orden: 'asc' }
        }
      }
    });
    if (!norma) return res.status(404).json({ error: 'No encontrada' });
    res.json(norma);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error obteniendo la norma' });
  }
}
