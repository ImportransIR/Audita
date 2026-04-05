import { PrismaClient } from "../generated/prisma/index.js";

const prisma = new PrismaClient();

const NORMA_CODIGO = "AUDI-PR-40306-40234";
const NORMA_TITULO = "Audi PR 40306 40234";
const NORMA_DESCRIPCION = "Checklist de auditoria PR para resoluciones 40306 y 40234.";

const grupos = [
  {
    nombre: "Informacion Normativa y Legal",
    orden: 1,
    articulos: [
      {
        numero: "1.1",
        titulo: "Resolucion 90874/2014, Titulo III DISPOSICIONES COMUNES A LA AUTORIZACION",
        texto: "El establecimiento cuenta con la respectiva autorizacion del Servicio Geologico Colombiano, para ejecutar las practicas relacionadas a manipulacion de las fuentes radiactivas?",
      },
      {
        numero: "1.2",
        titulo: "Resolucion 0312 de 2019 Capitulo II estandares minimos",
        texto: "Posee un sistema de gestion de calidad, seguridad, salud en el trabajo y ambiente definido?",
      },
      {
        numero: "1.3",
        titulo: "Resolucion 90874 de 2014 Anexo II Numero IV Politica de Seguridad",
        texto: "Se tiene definido una politica de seguridad, publicada en un lugar visible y divulgada a los TOE y PUB?",
      },
      {
        numero: "1.4",
        titulo: "Resolucion 90874 de 2014 Anexo II Numero IV Politica de Seguridad",
        texto: "En la politica de seguridad se encuentra declarado, como uno de los principios rectores, que la proteccion y la seguridad de los trabajadores y miembros del publico goza de la mas alta prioridad para la organizacion?",
      },
      {
        numero: "1.5",
        titulo: "Resolucion 181434 de 2002 Articulo 36 designacion de responsable de proteccion radiologica",
        texto: "Se cuenta con la declaracion del titular de la licencia en la que se reconoce que es el responsable principal por la proteccion y la seguridad de la instalacion asi como de las actividades que generan riesgos radiologicos? (Nombramiento, socializacion de titular de la cuenta)",
      },
      {
        numero: "1.6",
        titulo: "Resolucion 0312 de 2019 Capitulo II estandares minimos",
        texto: "Se han determinado los procesos necesarios para el sistema de gestion y su aplicacion a traves de la organizacion? Determina la secuencia e interaccion del proceso de proteccion radiologica con los demas procesos?",
      },
      {
        numero: "1.7",
        titulo: "Resolucion 0312 de 2019 Capitulo II estandares minimos",
        texto: "Hay un procedimiento que describa la metodologia para la identificacion, actualizacion, revision, seguimiento, evaluacion, cumplimiento y acceso eficiente a los requisitos legales y de otra indole aplicables a la organizacion?",
      },
      {
        numero: "1.8",
        titulo: "Resolucion 0312 de 2019 Capitulo II estandares minimos",
        texto: "Se cuenta con una estructura en la cual se identifiquen los requisitos legales aplicables a las actividades de la empresa?",
      },
    ],
  },
  {
    nombre: "Requisitos Generales - Estructura Empresarial",
    orden: 2,
    articulos: [
      {
        numero: "2.1",
        titulo: "Resolucion 0312 de 2019 Capitulo II estandares minimos",
        texto: "Hay un procedimiento operacional normalizado para manejar los casos de incumplimiento, incluso el registro y correccion/prevencion? Procedimiento producto y servicio no conforme",
      },
      {
        numero: "2.2",
        titulo: "Resolucion 0312 de 2019 Capitulo II estandares minimos",
        texto: "Como se mide la satisfaccion del cliente? Son revisadas, justificadas y aprobadas todas las solicitudes realizadas por los clientes relacionadas a la prestacion del servicio?",
      },
      {
        numero: "2.3",
        titulo: "Resolucion 0312 de 2019 Capitulo II estandares minimos",
        texto: "Dispone de los recursos tecnologicos, fisicos, financieros y de talento humano en la empresa relacionados con las actividades que alli se realizan.",
      },
      {
        numero: "2.4",
        titulo: "Decreto 2090 de 2003 Articulo 2 Item 3",
        texto: "Existe sinergia entre el sistema de gestion de la compania y el programa de proteccion radiologica? Esta adherido el programa de proteccion radiologica a la gestion del Sistema de salud y seguridad en el trabajo?",
      },
      {
        numero: "2.5",
        titulo: "Resolucion 90874 de 2014 Anexo II Numero IV Politica de Seguridad. Resolucion 0312 de 2019 Capitulo II estandares minimos",
        texto: "Existe desde SST (Salud y seguridad en el trabajo) soportes de gestion del riesgo para radiaciones ionizante?",
      },
    ],
  },
  {
    nombre: "Organizacion del personal de la Instalacion - Capacitacion y entrenamiento",
    orden: 3,
    articulos: [
      {
        numero: "3.1",
        titulo: "Resolucion 90874 de 2014 Anexo II Numero IV Politica de Seguridad",
        texto: "Se cuenta con una estructura organizacional de la instalacion, destacando los roles y responsabilidades del personal vinculado a la practica y senalando claramente las lineas de comunicacion entre los diferentes niveles de la organizacion?",
      },
      {
        numero: "3.2",
        titulo: "Resolucion 90874 de 2014 Anexo VI Manual de Proteccion Radiologica Capitulo 2.1 Organizacion del personal de la instalacion Item 2.1.2 Roles y responsabilidades en Materia de Proteccion Radiologica",
        texto: "El establecimiento cuenta con un proceso detallado para la contratacion y vinculacion del personal catalogado como TOE de acuerdo al Manual de Proteccion Radiologica?",
      },
      {
        numero: "3.3",
        titulo: "Resolucion 90874 de 2014 Anexo VI Manual de Proteccion Radiologica Capitulo 2.1 Organizacion del personal de la instalacion Item 2.1.2 Roles y responsabilidades en Materia de Proteccion Radiologica",
        texto: "Todos los trabajadores ocupacionalmente expuestos cuentan con un manual de funciones, responsabilidades y competencias definido con base en educacion, formacion, habilidades y experiencias? Son divulgadas las funciones y responsabilidades del personal ocupacionalmente expuesto?",
      },
      {
        numero: "3.4",
        titulo: "Resolucion 90874 de 2014 Anexo VI Manual de Proteccion Radiologica Capitulo 2.1 Organizacion del personal de la instalacion Item 2.1.3",
        texto: "La instalacion ha definido los requisitos de calificacion para cada uno de los cargos con responsabilidades directas de proteccion y seguridad? Se ha evaluado el cumplimiento de las responsabilidades del cargo?",
      },
      {
        numero: "3.5",
        titulo: "Resolucion 90874 de 2014 Anexo VI Manual de Proteccion Radiologica Capitulo 2.1 Organizacion del personal de la instalacion Item 2.1.4. Programa de capacitacion entrenamiento y calificacion TOE / Resolucion 40306 de 2024 Articulo 12 Capacitacion Articulo 13 Tipos de Capacitacion",
        texto: "El establecimiento cuenta con el respectivo programa de capacitaciones para el programa de proteccion radiologica? En el programa de capacitaciones se encuentran definidos los temas: Capacitaciones de caracter general/familiarizacion, Capacitaciones en funcion especifica, Capacitacion en materia de seguridad, y se cuenta con los soportes de los temas de capacitacion.",
      },
      {
        numero: "3.6",
        titulo: "Resolucion 90874 de 2014 Anexo VI Manual de Proteccion Radiologica Capitulo 2.1 Organizacion del personal de la instalacion Item 2.1.4. Programa de capacitacion entrenamiento y calificacion TOE",
        texto: "El establecimiento cuenta con registros de capacitacion impartidos para el programa de proteccion radiologica de acuerdo al Manual de Proteccion Radiologica establecido?",
      },
      {
        numero: "3.7",
        titulo: "Resolucion 90874 de 2014",
        texto: "Se realizan evaluaciones medicas ocupacionales de acuerdo con el cargo a desempenar, sus funciones y responsabilidades? A los trabajadores ocupacionalmente expuestos se les realiza examenes periodicos especificos (cuadro hematico - recuento de reticulocitos) con el fin de hacer seguimiento a las condiciones hematologicas de los trabajadores con periodicidad semestral (Resolucion 2400)?",
      },
    ],
  },
  {
    nombre: "Memoria Descriptiva de la Instalacion",
    orden: 4,
    articulos: [
      {
        numero: "4.1",
        titulo: "Resolucion 90874 de 2014 Anexo II, Item V Memoria Descriptiva de la Instalacion",
        texto: "La instalacion ha definido en la Memoria Descriptiva de la Instalacion los siguientes planos: Plano arquitectonico de la instalacion; Plano de clasificacion de areas y controles de acceso, especificando la localizacion de las zonas controladas, supervisadas y areas colindantes; Plano con los puntos de referencia para monitoreos, incluyendo los valores estimados de dosis para cada punto; Plano del sitio de almacenamiento de las fuentes selladas en desuso o en proceso de gestion.",
      },
      {
        numero: "4.2",
        titulo: "Resolucion 90874 de 2014 Anexo II, Item V Memoria Descriptiva de la Instalacion",
        texto: "La instalacion ha definido en la Memoria Descriptiva de la Instalacion los blindajes estructurales y portatiles, con su respectiva memoria de calculo?",
      },
      {
        numero: "4.3",
        titulo: "Resolucion 90874 de 2014 Articulo 22 Item F",
        texto: "Existe personal capacitado para la gestion de incidentes y accidentes con fuentes radiactivas?",
      },
      {
        numero: "4.4",
        titulo: "Resolucion 90874 de 2014 Anexo II, Item V Memoria Descriptiva de la Instalacion",
        texto: "Se encuentra definido en la Memoria Descriptiva de la Instalacion el diagrama descriptivo de la ubicacion de las fuentes y de los flujos de material radiactivo?",
      },
      {
        numero: "4.5",
        titulo: "Resolucion 90874 de 2014 Anexo II, Item V Memoria Descriptiva de la Instalacion",
        texto: "Se encuentra definido en la Memoria Descriptiva de la Instalacion la descripcion de los sistemas, elementos y componentes importantes para la proteccion radiologica y la seguridad fisica de la instalacion?",
      },
      {
        numero: "4.6",
        titulo: "Resolucion 90874 de 2014 Anexo II, Item V Memoria Descriptiva de la Instalacion",
        texto: "Se encuentra definido en la Memoria Descriptiva de la Instalacion la descripcion de los materiales de construccion y acabado de superficies de los locales de trabajo, en los casos que se requiera?",
      },
      {
        numero: "4.7",
        titulo: "Resolucion 90874 de 2014 Anexo II, Item V Memoria Descriptiva de la Instalacion",
        texto: "Se encuentra definido en la Memoria Descriptiva de la Instalacion la descripcion del sistema electrico de emergencia, que debera alimentar los servicios esenciales para la seguridad tal como: iluminacion de emergencia, instrumentacion y control, etc.?",
      },
      {
        numero: "4.8",
        titulo: "Resolucion 90874 de 2014 Anexo II, Item V Memoria Descriptiva de la Instalacion",
        texto: "Se encuentra definido en la Memoria Descriptiva de la Instalacion la descripcion del sistema de deteccion y extincion de incendios, que proteja la integridad de la fuente de irradiacion y de los dispositivos, equipos, sistemas y estructuras de seguridad?",
      },
      {
        numero: "4.9",
        titulo: "Resolucion 90874 de 2014 Anexo II, Item V Memoria Descriptiva de la Instalacion",
        texto: "La instalacion cuenta con un recinto de almacenamiento temporal de fuentes SI - NO. Si = cumple con todos los requisitos de proteccion radiologica y seguridad que garanticen la minimizacion de los riesgos radiologicos. NO = se senala expresamente en la documentacion?",
      },
    ],
  },
  {
    nombre: "Instalaciones y fuentes radiactivas",
    orden: 5,
    articulos: [
      {
        numero: "5.1",
        titulo: "Resolucion 90874 de 2014 Anexo VI Manual de Proteccion Radiologica Capitulo 2.3 Clasificacion de las zonas de trabajo",
        texto: "La instalacion ha definido los criterios generales para la clasificacion de las zonas donde haya exposicion ocupacional a la radiacion (controlada, supervisada, de permanencia limitada) y las medidas para el control de permanencia en ellas, cuando este sea el caso. Las zonas estan definidas, en terminos de tasa de dosis, lugares de acceso (entradas y salidas) y su correspondiente senalizacion.",
      },
      {
        numero: "5.2",
        titulo: "Resolucion 90874 de 2014 Anexo VI Manual de Proteccion Radiologica Capitulo 2.4 Normas de acceso, permanencia y trabajo en zonas clasificadas",
        texto: "Se encuentran descritas las rutas de ingreso a las zonas clasificadas y cuales son los tipos de controles que existen para el ingreso?",
      },
      {
        numero: "5.3",
        titulo: "Resolucion 90874 de 2014 Anexo VI Manual de Proteccion Radiologica Capitulo 2.5 Contabilidad de las fuentes",
        texto: "La instalacion cuenta con un sistema en el que conste la ubicacion y descripcion de cada fuente y la actividad y forma de cada substancia radiactiva de la que sean responsables?",
      },
      {
        numero: "5.4",
        titulo: "Resolucion 90874 de 2014 Articulo 22 Item H",
        texto: "Existe un inventario de fuentes radiactivas para la consulta del personal involucrado? Con que frecuencia se revisa la informacion relacionada a este inventario?",
      },
      {
        numero: "5.5",
        titulo: "Resolucion 181434 de 2002 Articulo 125 numeral 2",
        texto: "Las fuentes se encuentran debidamente identificadas en sitio, con la informacion relacionada al radionuclido, actividad, fecha de actividad, riesgo de radiacion ionizante, serial de la fuente y serial del equipo?",
      },
      {
        numero: "5.6",
        titulo: "Resolucion 90874 de 2014 Articulo 22 Item H",
        texto: "El establecimiento cuenta con el procedimiento de gestion de fuentes en desuso y claramente se reconoce la ubicacion fisica donde se almacenan las fuentes temporalmente hasta su reexportacion?",
      },
      {
        numero: "5.7",
        titulo: "Resolucion 90874 de 2014 Articulo 22 Item H",
        texto: "Se cuentan con la informacion relacionada a las fuentes como certificado de fuente, certificados especiales, pruebas de fuga?",
      },
      {
        numero: "5.8",
        titulo: "Resolucion 90874 de 2014 IV Politica de seguridad Numeral 4",
        texto: "Los equipos que contienen las fuentes tienen asignado un cronograma de mantenimiento preventivo y correctivo?",
      },
      {
        numero: "5.9",
        titulo: "Resolucion 90874 de 2014 Articulo 22 Item H",
        texto: "Existen los soportes correspondientes al ingreso o salida de material radiactivo en la instalacion? Licencia de importacion y reexportacion.",
      },
    ],
  },
  {
    nombre: "Proteccion Radiologica",
    orden: 6,
    articulos: [
      {
        numero: "6.1",
        titulo: "Resolucion 90874 de 2014 Anexo VI Manual de Proteccion Radiologica Capitulo 2.2 limite de dosis / Resolucion 40306 de 2024 Proteccion radiologica para el transporte",
        texto: "Existe desde el Manual de Proteccion Radiologica y Evaluacion de Seguridad, un calculo de limite de dosis y niveles de registro, investigacion e intervencion de acuerdo a la naturaleza de la practica a ejecutar? El personal TOE conoce de acuerdo a la normatividad los limites de dosis establecidos? Se ha definido dentro del programa de proteccion radiologica para el transporte los requisitos de optimizacion, exposicion, evaluacion de dosis, emergencias y transportes en buques.",
      },
      {
        numero: "6.2",
        titulo: "Resolucion 90874 de 2014 Articulo 22 Item J",
        texto: "Se cuenta con un programa de monitoreo y verificacion de los diferentes parametros? Se dispone de dispositivos de monitorizacion radiologica funcionales y debidamente calibrados?",
      },
      {
        numero: "6.3",
        titulo: "Resolucion 90874 de 2014 Anexo VI Manual de Proteccion Radiologica Capitulo 2.1 Organizacion del personal de la instalacion Item 2.1.2 Roles y responsabilidades en Materia de Proteccion Radiologica",
        texto: "Todo el personal TOE cuenta con la respectiva dosimetria personal de acuerdo al Manual de Proteccion Radiologica?",
      },
      {
        numero: "6.4",
        titulo: "Resolucion 90874 de 2014",
        texto: "Se cuenta con registro historial dosimetrico de los trabajadores ocupacionalmente expuestos? Dosis mensual, anual y cada periodo de 5 anos. Se tiene los registros asociados a las lecturas dosimetricas realizadas? Se evalua periodicamente los resultados de las dosimetrias realizadas? Conocen los trabajadores ocupacionalmente expuestos el historico dosimetrico?",
      },
      {
        numero: "6.5",
        titulo: "Resolucion 90874 de 2014 Anexo VI Manual de Proteccion Radiologica Capitulo 3,2,1 Vigilancia radiologica individual",
        texto: "Cuenta la instalacion con proveedor autorizado para lecturas dosimetricas? Cuales son los criterios definidos para la asignacion de dosimetros? Cual es la frecuencia de lectura de los dosimetros definida por la instalacion? Se han definido normas internas para el uso del dosimetro individual?",
      },
      {
        numero: "6.6",
        titulo: "Resolucion 90874 de 2014 Articulo 22 Item F",
        texto: "El establecimiento cuenta con un programa de preparacion y respuesta ante emergencias debidamente documentado? El personal TOE reconoce el debido proceso en caso de emergencias radiologicas?",
      },
      {
        numero: "6.7",
        titulo: "Resolucion 90874 de 2014",
        texto: "Se realizan simulacros de los posibles eventos radiologicos que se puedan presentar? Se tiene registros de los simulacros realizados? Se analizan los resultados de los simulacros?",
      },
      {
        numero: "6.8",
        titulo: "Resolucion 90874 de 2014 / Resolucion 40234 de 2024 / Resolucion 40306 de 2024",
        texto: "El Manual de seguridad fisica se elaborara en conformidad con los niveles de seguridad fisica de las fuentes radiactivas categorias 1, 2, 3; y los requisitos y procedimientos administrativos que deban cumplir las instalaciones en funcion de la categorizacion del material radiactivo que establezca el Ministerio de Minas y Energia. El manual describe las medidas de seguridad fisica durante el transporte de material radiactivo. Se encuentra definido en el manual de seguridad fisica de la instalacion lo siguiente: controles y restricciones de acceso a las areas donde se ubican las fuentes radiactivas; determinar la confiabilidad de las personas autorizadas mediante verificacion de antecedentes del personal autorizado para el ingreso al area en donde se ubican las fuentes y para tener acceso a la informacion confidencial; identificacion y proteccion de la informacion confidencial mediante metodologias internas; se cuenta con un plan de contingencias de seguridad fisica y en este se establece el sistema de notificacion de eventos que atenten contra la seguridad fisica.",
      },
    ],
  },
  {
    nombre: "Comunicacion y manejo de Incidentes",
    orden: 7,
    articulos: [
      {
        numero: "7.1",
        titulo: "Resolucion 90874 de 2014 Articulo 22 Item F",
        texto: "Se establece desde los procedimientos de la instalacion el canal de comunicacion en caso de emergencias radiologicas?",
      },
      {
        numero: "7.2",
        titulo: "Resolucion 0312 de 2019 Capitulo II estandares minimos Identificacion de Peligros y evaluacion y valoracion de riesgos",
        texto: "La matriz de riesgos asociada a radiaciones ionizante es clara y se gestiona de manera continua? Se determinan acciones correctoras para la reduccion de riesgos identificados? Conocen los trabajadores ocupacionalmente expuestos los riesgo al que estan expuestos?",
      },
      {
        numero: "7.3",
        titulo: "Resolucion 90874 de 2014 Articulo 22 Item G Manual de Procedimientos",
        texto: "Los procedimientos de seguridad fisica de la instalacion estan documentados dentro de la evaluacion de seguridad?",
      },
      {
        numero: "7.4",
        titulo: "Resolucion 90874 de 2014 Articulo 22 Item F",
        texto: "Conocen los trabajadores ocupacionalmente expuestos las actividades criticas en el uso, manejo y transporte de material radiactivo?",
      },
      {
        numero: "7.5",
        titulo: "Resolucion 90874 de 2014",
        texto: "Se cuenta con procedimiento de investigacion de accidentes? Se han reportado accidentes con material radiactivo? Se lleva un registro estadistico y analisis de los accidentes/casi accidentes ocurridos?",
      },
      {
        numero: "7.6",
        titulo: "Resolucion 90874 de 2014",
        texto: "Se tiene un programa de inspecciones en proteccion radiologica? Se tiene un registro de las inspecciones realizadas?",
      },
    ],
  },
  {
    nombre: "Gestion y Mejora Continua",
    orden: 8,
    articulos: [
      {
        numero: "8.1",
        titulo: "Resolucion 90874 de 2014 Anexo IV Item 6 Implementacion programa de mejoras",
        texto: "Existe un procedimiento establecido para gestionar la mejora continua del programa de proteccion radiologica?",
      },
      {
        numero: "8.2",
        titulo: "Resolucion 90874 de 2014",
        texto: "Se tiene registro de las acciones de mejora derivadas de los resultados del programa de proteccion radiologica?",
      },
      {
        numero: "8.3",
        titulo: "Resolucion 90874 de 2014 Anexo IV Item 6 Implementacion programa de mejoras",
        texto: "Estan documentados los seguimientos periodicos y planes de accion relacionados al programa de proteccion radiologica?",
      },
      {
        numero: "8.4",
        titulo: "Resolucion 90874 de 2014 Anexo IV Item 6 Implementacion programa de mejoras",
        texto: "Se cuenta con un programa de evolucion sistematica (auditorias internas y externas) con que periodicidad se realiza esta actividad?",
      },
      {
        numero: "8.5",
        titulo: "Resolucion 90874 de 2014 Titulo XV Documentacion y Registros",
        texto: "Tiene definido una evaluacion de seguridad? Se define la metodologia para realizar la evaluacion de seguridad?",
      },
    ],
  },
  {
    nombre: "Gestion Documental",
    orden: 9,
    articulos: [
      {
        numero: "9.1",
        titulo: "Resolucion 90874 de 2014 Titulo IV Politica de Seguridad Numeral 6",
        texto: "El establecimiento cuenta con un sistema de gestion documental donde se conserve y controle la informacion relacionada al programa de Proteccion Radiologica?",
      },
      {
        numero: "9.2",
        titulo: "Resolucion 90874 de 2014 Titulo IV Politica de Seguridad Numeral 6",
        texto: "Se establece claramente en la documentacion control de versiones, titulo, naturaleza, proposito y control de cambios detallados para cada uno de los archivos?",
      },
      {
        numero: "9.3",
        titulo: "Resolucion 90874 de 2014 Titulo IV Politica de Seguridad Numeral 6",
        texto: "Los documentos se encuentran disponibles para la consulta del personal responsable de su manipulacion, en un lugar adecuado que minimice su deterioro y evite su perdida?",
      },
      {
        numero: "9.4",
        titulo: "Decreto 1072 de 2015 Articulo 2.2.4.6.13 Conservacion de documentos",
        texto: "Se tiene establecido y registrado los tiempos de conservacion de los registros y documentos de proteccion radiologica? Se revisan regularmente, se mantienen actualizados los registros y conservados durante el tiempo de vida util y un periodo adicional no menor a dos anos?",
      },
      {
        numero: "9.5",
        titulo: "LO-SGC-0032 - Titulo VI- Condiciones y Limitaciones, Item 5",
        texto: "Se realizan informes referentes a la prestacion del servicio para ser entregados a los entes gubernamentales que lo requieran? Segun licencia.",
      },
    ],
  },
];

async function main() {
  const tipo = await prisma.tipoRequisito.findFirst({
    where: {
      OR: [
        { nombre: { contains: "Auditoria", mode: "insensitive" } },
        { nombre: { contains: "Auditoría", mode: "insensitive" } },
      ],
    },
  });

  if (!tipo) {
    throw new Error("No se encontro el tipo de requisito de auditoria.");
  }

  const existente = await prisma.norma.findFirst({
    where: { codigo: NORMA_CODIGO },
  });

  if (existente) {
    await prisma.articulo.deleteMany({ where: { normaId: existente.id } });
    await prisma.normaGrupo.deleteMany({ where: { normaId: existente.id } });
    await prisma.norma.delete({ where: { id: existente.id } });
  }

  const norma = await prisma.norma.create({
    data: {
      codigo: NORMA_CODIGO,
      titulo: NORMA_TITULO,
      descripcion: NORMA_DESCRIPCION,
      tipoId: tipo.id,
    },
  });

  for (const g of grupos) {
    const grupo = await prisma.normaGrupo.create({
      data: {
        normaId: norma.id,
        nombre: g.nombre,
        orden: g.orden,
        descripcion: "",
      },
    });

    for (const a of g.articulos) {
      await prisma.articulo.create({
        data: {
          normaId: norma.id,
          grupoNormaId: grupo.id,
          numero: a.numero,
          titulo: a.titulo,
          texto: a.texto,
          modo_verificacion: "",
          contenido_entregable: "",
        },
      });
    }
  }

  console.log(`Norma creada: ${norma.titulo} (ID ${norma.id})`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
