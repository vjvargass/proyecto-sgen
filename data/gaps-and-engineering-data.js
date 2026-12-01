/*
 * Datos del diagnóstico de brechas y de los modelos de ingeniería.
 * Caso: planta metalmecánica de autopartes con 60 trabajadores, dos turnos
 * y cuatro procesos principales: corte y prensado, soldadura automatizada,
 * tratamiento térmico, ensamble y embalaje.
 */

window.SGEN_GAPS_DATA = {
  /* ======================================================================= */
  /* 1. RESUMEN EJECUTIVO DEL DIAGNÓSTICO DE BRECHAS                          */
  /* ======================================================================= */
  summaryMetrics: {
    totalClausesEvaluated: 27,
    cumpleTotalmente: 0,
    cumpleParcialmente: 3,
    noCumple: 24,
    overallReadinessPct: 5.6,
    targetSavingsPct: 16.4,
    estimatedAnnualSavingsCOP: 78500000,
    estimatedAnnualEnergySavedMJ: 452600,
    estimatedCO2AvoidedTonsYr: 31.8
  },

  /* ======================================================================= */
  /* MADUREZ POR CAPÍTULO (4–10) */
  /* ======================================================================= */
  chapterMaturity: [
    {
      chapter: "4",
      title: "Contexto de la organización",
      pdca: "Planear",
      currentScore: 12.5,
      targetScore: 100,
      status: "Crítico",
      summary: "La planta reconoce sus procesos, equipos y necesidades de producción, pero todavía no ha documentado el contexto energético, las partes interesadas, el alcance ni la forma de operar el sistema de gestión."
    },
    {
      chapter: "5",
      title: "Liderazgo",
      pdca: "Planear",
      currentScore: 0,
      targetScore: 100,
      status: "Crítico",
      summary: "La dirección aún no ha aprobado una política energética ni ha asignado responsables y recursos. La energía se atiende principalmente al pagar las facturas, sin una conducción común para los dos turnos."
    },
    {
      chapter: "6",
      title: "Planificación",
      pdca: "Planear",
      currentScore: 8.3,
      targetScore: 100,
      status: "Crítico",
      summary: "La planta reúne consumos mensuales generales, pero no ha hecho una revisión energética por proceso ni ha definido usos significativos, indicadores, línea base, metas o planes de acción."
    },
    {
      chapter: "7",
      title: "Apoyo",
      pdca: "Hacer",
      currentScore: 0,
      targetScore: 100,
      status: "Crítico",
      summary: "No hay presupuesto específico, matriz de competencias ni capacitación energética para los 60 trabajadores. También faltan canales de comunicación y un control ordenado de los documentos y registros."
    },
    {
      chapter: "8",
      title: "Operación",
      pdca: "Hacer",
      currentScore: 0,
      targetScore: 100,
      status: "Crítico",
      summary: "Los hornos, la soldadura, el aire comprimido y las prensas operan sin criterios energéticos comunes. Tampoco se incorporan condiciones de eficiencia al diseñar cambios o comprar equipos y servicios."
    },
    {
      chapter: "9",
      title: "Evaluación del desempeño",
      pdca: "Verificar",
      currentScore: 12.5,
      targetScore: 100,
      status: "Crítico",
      summary: "Solo se revisan mensualmente los medidores generales de electricidad y gas. No se comparan los resultados con indicadores, no se audita el sistema y la dirección aún no realiza revisiones periódicas."
    },
    {
      chapter: "10",
      title: "Mejora",
      pdca: "Actuar",
      currentScore: 0,
      targetScore: 100,
      status: "Crítico",
      summary: "La planta no cuenta con un método para registrar desviaciones, investigar sus causas y comprobar las soluciones. Por eso los problemas operativos pueden repetirse sin un ciclo sostenido de mejora."
    }
  ],

  /* ======================================================================= */
  /* MADUREZ POR CAPÍTULO (4–10) */
  /* ======================================================================= */
  gapChecklist: [
    /* ------------------------------ CAPÍTULO 4 --------------------------- */
    {
      id: "gap-4.1",
      clause: "4.1",
      chapter: "4. Contexto de la organización",
      clauseTitle: "Comprensión de la organización y de su contexto",
      pdca: "Planear",
      groupRequirement: "Definir y analizar los factores internos y externos que influyen en el consumo de energía de la planta y en su sistema de gestión.",
      applicationLevel: "Parcial",
      complianceLevel: "Cumple parcialmente",
      complianceScore: 50,
      finding: "La planta conoce de manera informal sus cuatro procesos, sus equipos principales y la presión por controlar costos, pero no ha documentado cómo estos factores afectan el consumo de electricidad y gas.",
      actionProposal: "Realizar un análisis de contexto con producción, mantenimiento y dirección; registrar los factores que pueden cambiar el consumo y revisarlo al menos una vez al año.",
      iso50002Relation: "Una auditoría bajo ISO 50002 comienza entendiendo el contexto y los límites del trabajo. Este análisis ayuda a enfocar la revisión energética en las condiciones reales de la planta.",
      documentedEvidence: "Análisis de contexto energético",
      priority: "Alta"
    },
    {
      id: "gap-4.2",
      clause: "4.2",
      chapter: "4. Contexto de la organización",
      clauseTitle: "Comprensión de las necesidades y expectativas de las partes interesadas",
      pdca: "Planear",
      groupRequirement: "Identificar a las personas y grupos que influyen en la energía o esperan resultados del sistema, y dejar claros sus requisitos.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No existe un registro de partes interesadas. La dirección, los trabajadores de ambos turnos, los clientes y los proveedores no tienen definidos sus compromisos o necesidades relacionadas con la energía.",
      actionProposal: "Crear un registro sencillo de partes interesadas, sus necesidades y la manera de atenderlas; revisarlo cuando cambien los procesos o las condiciones de operación.",
      iso50002Relation: "ISO 50002 considera las expectativas y la información que deben acordarse con la planta antes de una auditoría energética. El sistema de gestión mantiene esta relación de forma continua.",
      documentedEvidence: "Registro de partes interesadas",
      priority: "Alta"
    },
    {
      id: "gap-4.3",
      clause: "4.3",
      chapter: "4. Contexto de la organización",
      clauseTitle: "Determinación del alcance del sistema de gestión de la energía",
      pdca: "Planear",
      groupRequirement: "Definir hasta dónde llega el sistema de gestión: áreas, procesos, personas, equipos y tipos de energía incluidos.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No hay un alcance escrito. La planta de 3.000 m² opera en dos turnos y usa electricidad, gas natural y aire comprimido, pero esos límites no están formalmente definidos.",
      actionProposal: "Documentar un alcance que cubra la nave, los dos turnos, los cuatro procesos principales y los consumos de electricidad y gas; justificar cualquier exclusión.",
      iso50002Relation: "En ISO 50002 se acuerdan el alcance y los límites antes de medir. El alcance del sistema permite que la auditoría energética cubra todas las áreas que afectan el resultado.",
      documentedEvidence: "Documento de alcance y límites del sistema",
      priority: "Alta"
    },
    {
      id: "gap-4.4",
      clause: "4.4",
      chapter: "4. Contexto de la organización",
      clauseTitle: "Sistema de gestión de la energía",
      pdca: "Planear",
      groupRequirement: "Organizar un sistema de gestión que conecte la política, los datos, las responsabilidades, las acciones y la mejora del desempeño energético.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "La planta no tiene un sistema integrado: faltan política, procedimientos, responsables, indicadores y reuniones para gestionar la energía. El gasto energético representa cerca del 15 % de los costos de operación.",
      actionProposal: "Implementar el sistema por etapas: definir responsabilidades, revisar la energía, fijar metas, controlar la operación, medir resultados y revisar las decisiones.",
      iso50002Relation: "ISO 50002 entrega un diagnóstico puntual; el sistema de gestión convierte sus resultados en tareas, responsables y seguimiento permanente.",
      documentedEvidence: "Mapa de procesos del sistema de gestión",
      priority: "Crítica"
    },

    /* ------------------------------ CAPÍTULO 5 --------------------------- */
    {
      id: "gap-5.1",
      clause: "5.1",
      chapter: "5. Liderazgo",
      clauseTitle: "Liderazgo y compromiso",
      pdca: "Planear",
      groupRequirement: "La dirección debe liderar la gestión de la energía, integrar sus decisiones al negocio y asegurar tiempo, personas y presupuesto.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "La dirección no ha formalizado su compromiso ni ha asignado un presupuesto para medir y mejorar. La atención se limita al pago de las facturas mensuales.",
      actionProposal: "Emitir un compromiso escrito, nombrar a una persona coordinadora, crear un equipo de energía y aprobar recursos para medición, capacitación y mejoras.",
      iso50002Relation: "Una auditoría ISO 50002 necesita autorización, acceso a datos y disponibilidad del personal. El liderazgo del sistema garantiza que esas condiciones se mantengan y que las acciones se ejecuten.",
      documentedEvidence: "Acta de compromiso de la dirección",
      priority: "Crítica"
    },
    {
      id: "gap-5.2",
      clause: "5.2",
      chapter: "5. Liderazgo",
      clauseTitle: "Política energética",
      pdca: "Planear",
      groupRequirement: "Contar con una política energética clara, aprobada por la dirección y conocida por todo el personal, que impulse el ahorro y la mejora continua.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No existe una política energética. Por eso los 60 trabajadores de los dos turnos no comparten un mensaje común sobre el uso responsable de la electricidad y el gas.",
      actionProposal: "Redactar una política breve con compromisos medibles, aprobarla, explicarla en ambos turnos y colocarla en los espacios de trabajo.",
      iso50002Relation: "La política orienta los objetivos que se revisan durante una auditoría ISO 50002. Su aplicación cotidiana pertenece a la gestión continua de ISO 50001.",
      documentedEvidence: "Política energética firmada y socializada",
      priority: "Crítica"
    },
    {
      id: "gap-5.3",
      clause: "5.3",
      chapter: "5. Liderazgo",
      clauseTitle: "Roles, responsabilidades y autoridades en la organización",
      pdca: "Planear",
      groupRequirement: "Asignar responsables y autoridad para cada tarea energética, desde la medición y el mantenimiento hasta el reporte a la dirección.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "Nadie tiene asignada formalmente la responsabilidad de los consumos, del compresor, de los hornos, de la soldadura o de las prensas; tampoco existe un reporte periódico para la dirección.",
      actionProposal: "Crear una matriz de responsabilidades, nombrar una coordinación de energía y asignar responsables por proceso y por turno.",
      iso50002Relation: "ISO 50002 define quién participa en la auditoría y qué información aporta. ISO 50001 mantiene esos roles para que las decisiones no dependan de una sola persona.",
      documentedEvidence: "Matriz de roles y responsabilidades",
      priority: "Crítica"
    },

    /* ------------------------------ CAPÍTULO 6 --------------------------- */
    {
      id: "gap-6.1",
      clause: "6.1",
      chapter: "6. Planificación",
      clauseTitle: "Acciones para abordar riesgos y oportunidades",
      pdca: "Planear",
      groupRequirement: "Identificar los riesgos y oportunidades que pueden cambiar el consumo o dificultar la mejora, y convertirlos en acciones con responsables.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No se han analizado riesgos como las fugas del aire comprimido, el uso de gas en los hornos, la operación en dos turnos o los costos de la energía. Tampoco se han priorizado oportunidades.",
      actionProposal: "Construir una matriz simple de riesgos y oportunidades, valorar su impacto y definir una acción, un responsable y una fecha para cada asunto prioritario.",
      iso50002Relation: "La auditoría ISO 50002 aporta datos para reconocer pérdidas y oportunidades. La evaluación y el seguimiento de riesgos forman parte de la gestión continua de ISO 50001.",
      documentedEvidence: "Matriz de riesgos y oportunidades energéticas",
      priority: "Alta"
    },
    {
      id: "gap-6.2",
      clause: "6.2",
      chapter: "6. Planificación",
      clauseTitle: "Objetivos de la energía, metas de la energía y planificación para lograrlos",
      pdca: "Planear",
      groupRequirement: "Fijar objetivos y metas energéticas medibles, con responsables, recursos, plazos e indicadores para saber si se cumplen.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "La planta no tiene metas para reducir consumos, mejorar la operación de hornos y prensas, controlar el aire comprimido o disminuir el costo energético, que representa cerca del 15 % de la operación.",
      actionProposal: "Definir metas por proceso y un plan de acción con presupuesto, responsables, fechas y una revisión mensual de avances.",
      iso50002Relation: "Los resultados de una auditoría ISO 50002 ayudan a escoger metas realistas. La definición, ejecución y revisión de objetivos son tareas propias de ISO 50001.",
      documentedEvidence: "Plan de objetivos, metas y acciones",
      priority: "Alta"
    },
    {
      id: "gap-6.3",
      clause: "6.3",
      chapter: "6. Planificación",
      clauseTitle: "Revisión energética",
      pdca: "Planear",
      groupRequirement: "Revisar con datos cómo se usa y se consume la energía, identificar los usos significativos y encontrar oportunidades concretas de mejora.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No existe una revisión energética por proceso. La planta solo conoce totales mensuales: 38.000 kWh de electricidad y 2.500 m³ de gas natural; no sabe con precisión cuánto corresponde a hornos, soldadura, aire comprimido o prensas.",
      actionProposal: "Realizar una revisión energética con mediciones representativas, balance de electricidad y gas, distribución por proceso y priorización de los usos significativos y sus mejoras.",
      iso50002Relation: "Este punto se revisa directamente en una auditoría energética ISO 50002, durante la recopilación y el análisis de datos. Después, ISO 50001 exige actualizar la revisión cuando cambien las condiciones.",
      documentedEvidence: "Informe de revisión y balance energético",
      priority: "Crítica"
    },
    {
      id: "gap-6.4",
      clause: "6.4",
      chapter: "6. Planificación",
      clauseTitle: "Indicadores de desempeño energético (IDEn)",
      pdca: "Planear",
      groupRequirement: "Definir indicadores sencillos que muestren cómo está funcionando cada proceso y permitan comparar resultados en el tiempo.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "Los registros actuales son generales y mensuales. No hay indicadores por tonelada producida, por horno, por soldadura, por aire comprimido o por prensa.",
      actionProposal: "Crear indicadores por proceso, por ejemplo kWh por tonelada, m³ de gas por tonelada y consumo por hora de operación; mostrarlos en un tablero mensual.",
      iso50002Relation: "ISO 50002 ayuda a seleccionar indicadores a partir de las mediciones y variables relevantes. ISO 50001 los usa después para vigilar el desempeño de forma continua.",
      documentedEvidence: "Tablero de indicadores energéticos",
      priority: "Crítica"
    },
    {
      id: "gap-6.5",
      clause: "6.5",
      chapter: "6. Planificación",
      clauseTitle: "Línea de base energética (LBEn)",
      pdca: "Planear",
      groupRequirement: "Establecer una referencia de consumo relacionada con la producción para distinguir el efecto del volumen fabricado del efecto de una mejora o una pérdida.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No hay una línea base. Aunque se cuenta con consumos mensuales, no se han comparado de manera consistente con la producción aproximada de 125 toneladas por mes.",
      actionProposal: "Construir una línea base con los datos históricos de energía y producción, revisarla cuando cambien las condiciones y usarla para verificar los ahorros.",
      iso50002Relation: "La auditoría ISO 50002 puede aportar los datos y el análisis estadístico inicial. La línea base se mantiene y se utiliza para demostrar mejoras dentro de ISO 50001.",
      documentedEvidence: "Línea base energética y método de cálculo",
      priority: "Crítica"
    },
    {
      id: "gap-6.6",
      clause: "6.6",
      chapter: "6. Planificación",
      clauseTitle: "Planificación de la recopilación de los datos de la energía",
      pdca: "Planear",
      groupRequirement: "Planificar qué datos se medirán, con qué equipo, con qué frecuencia, quién los registrará y cómo se conservarán.",
      applicationLevel: "Parcial",
      complianceLevel: "Cumple parcialmente",
      complianceScore: 50,
      finding: "La planta conserva lecturas mensuales generales de electricidad y gas, pero no tiene un plan de medición, responsables, submedición por proceso ni registros de producción asociados.",
      actionProposal: "Crear un plan de medición con puntos, frecuencias, responsables, equipos y controles de calidad; comenzar con los hornos, soldadura, aire comprimido y prensas.",
      iso50002Relation: "ISO 50002 revisa el plan de medición, la calidad de los equipos y la recopilación de datos durante la auditoría. ISO 50001 convierte ese plan en una rutina permanente.",
      documentedEvidence: "Plan de medición y registro de datos",
      priority: "Crítica"
    },

    /* ------------------------------ CAPÍTULO 7 --------------------------- */
    {
      id: "gap-7.1",
      clause: "7.1",
      chapter: "7. Apoyo",
      clauseTitle: "Recursos",
      pdca: "Hacer",
      groupRequirement: "Asignar los recursos humanos, técnicos y económicos necesarios para poner en marcha y mantener la gestión de la energía.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No hay presupuesto específico para submedición, capacitación, mantenimiento energético o mejoras en hornos, compresores, soldadura y prensas.",
      actionProposal: "Aprobar un presupuesto por etapas para medición, formación, mantenimiento y mejoras con mayor impacto; revisar su ejecución junto con los resultados.",
      iso50002Relation: "ISO 50002 necesita instrumentos, tiempo y personal para obtener datos confiables. ISO 50001 asegura que esos recursos sigan disponibles para mejorar.",
      documentedEvidence: "Presupuesto y plan de recursos energéticos",
      priority: "Alta"
    },
    {
      id: "gap-7.2",
      clause: "7.2",
      chapter: "7. Apoyo",
      clauseTitle: "Competencia",
      pdca: "Hacer",
      groupRequirement: "Asegurar que las personas que afectan el consumo tengan los conocimientos y habilidades necesarios para trabajar de manera eficiente.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "Los 60 trabajadores de los dos turnos no cuentan con una matriz de competencias ni con capacitación específica sobre hornos, soldadura, aire comprimido, prensas y registro de datos.",
      actionProposal: "Definir competencias por puesto y capacitar a ambos turnos en operación eficiente, detección de fugas, lectura de indicadores y respuesta ante desviaciones.",
      iso50002Relation: "ISO 50002 requiere personal competente para medir, entrevistar y analizar. ISO 50001 amplía esa competencia a todas las personas cuyo trabajo afecta el consumo.",
      documentedEvidence: "Matriz de competencias y plan de capacitación",
      priority: "Crítica"
    },
    {
      id: "gap-7.3",
      clause: "7.3",
      chapter: "7. Apoyo",
      clauseTitle: "Toma de conciencia",
      pdca: "Hacer",
      groupRequirement: "Lograr que cada trabajador entienda la política, su aporte al ahorro, los beneficios de mejorar y las consecuencias de operar mal los equipos.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No se realizan campañas de sensibilización. El personal no recibe información sobre el peso del gasto energético ni sobre prácticas como evitar fugas, apagar equipos en espera o usar bien los hornos.",
      actionProposal: "Realizar charlas breves por turno, colocar mensajes cerca de los equipos y compartir resultados sencillos de consumo y ahorro.",
      iso50002Relation: "La participación del personal mejora la calidad de la información que se recoge en una auditoría ISO 50002. La sensibilización diaria corresponde al sistema de gestión.",
      documentedEvidence: "Registro de sensibilización energética",
      priority: "Crítica"
    },
    {
      id: "gap-7.4",
      clause: "7.4",
      chapter: "7. Apoyo",
      clauseTitle: "Comunicación",
      pdca: "Hacer",
      groupRequirement: "Organizar qué información energética se comunica, a quién, por qué medio y con qué frecuencia.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "Los resultados de consumo, las metas y los avances no se comparten de forma regular entre los turnos, producción, mantenimiento y dirección.",
      actionProposal: "Establecer un reporte mensual con consumos, indicadores, avances y alertas; presentarlo a los equipos de ambos turnos y a la dirección.",
      iso50002Relation: "ISO 50002 incluye la comunicación de resultados de la auditoría. ISO 50001 define la comunicación periódica que sostiene las decisiones y la participación.",
      documentedEvidence: "Plan de comunicación energética",
      priority: "Media"
    },
    {
      id: "gap-7.5",
      clause: "7.5",
      chapter: "7. Apoyo",
      clauseTitle: "Información documentada",
      pdca: "Hacer",
      groupRequirement: "Controlar la creación, actualización, acceso y conservación de los documentos y registros que prueban cómo se gestiona la energía.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "La planta guarda facturas, pero no tiene un control común para versiones, responsables o tiempos de conservación. Faltan registros ordenados de medición, capacitación, acciones y revisiones.",
      actionProposal: "Crear un listado maestro y un procedimiento sencillo para nombrar, aprobar, actualizar, guardar y retirar documentos y registros.",
      iso50002Relation: "La auditoría ISO 50002 entrega informes y mediciones que deben conservarse. ISO 50001 exige controlar esa información durante toda la operación del sistema.",
      documentedEvidence: "Procedimiento y listado maestro de documentos",
      priority: "Alta"
    },

    /* ------------------------------ CAPÍTULO 8 --------------------------- */
    {
      id: "gap-8.1",
      clause: "8.1",
      chapter: "8. Operación",
      clauseTitle: "Planificación y control operacional",
      pdca: "Hacer",
      groupRequirement: "Establecer y aplicar reglas de operación y mantenimiento para los equipos que más energía consumen.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "Los hornos, la soldadura, el compresor y las prensas no tienen criterios energéticos documentados. Se observan fugas de aire, marcha en vacío y condiciones eléctricas que aumentan el consumo.",
      actionProposal: "Definir instrucciones de operación, mantenimiento y apagado para cada proceso; reparar fugas, ajustar temperaturas y presiones, y evitar que las prensas trabajen sin producción.",
      iso50002Relation: "ISO 50002 identifica en campo las pérdidas y prácticas que deben corregirse. ISO 50001 las convierte en controles operativos, rutinas y registros.",
      documentedEvidence: "Procedimientos de control operacional por proceso",
      priority: "Crítica"
    },
    {
      id: "gap-8.2",
      clause: "8.2",
      chapter: "8. Operación",
      clauseTitle: "Diseño",
      pdca: "Hacer",
      groupRequirement: "Incluir el desempeño energético al diseñar, ampliar o modificar instalaciones, equipos y procesos.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "Las decisiones de diseño se toman sin comparar el consumo durante la vida útil. No se evalúan de forma sistemática motores eficientes, variadores, aislamiento o recuperación de calor.",
      actionProposal: "Agregar una revisión energética a cada proyecto y comparar alternativas por consumo, mantenimiento, vida útil y costo total.",
      iso50002Relation: "Las oportunidades encontradas en una auditoría ISO 50002 pueden orientar los diseños. ISO 50001 pide conservar ese criterio para futuras modificaciones.",
      documentedEvidence: "Lista de verificación para diseño energético",
      priority: "Media"
    },
    {
      id: "gap-8.3",
      clause: "8.3",
      chapter: "8. Operación",
      clauseTitle: "Adquisición",
      pdca: "Hacer",
      groupRequirement: "Comprar equipos y servicios considerando su consumo, eficiencia, mantenimiento y efecto sobre el desempeño energético.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "Las compras se enfocan principalmente en el precio inicial. No se piden condiciones de eficiencia para motores, compresores, equipos de soldadura ni servicios de mantenimiento.",
      actionProposal: "Incluir requisitos energéticos en las solicitudes de compra, comparar el costo total y evaluar a los proveedores por el desempeño de lo entregado.",
      iso50002Relation: "ISO 50002 ayuda a precisar qué equipos y mediciones hacen falta. ISO 50001 aplica esos criterios a las compras que pueden cambiar el consumo.",
      documentedEvidence: "Procedimiento de compras con criterios energéticos",
      priority: "Alta"
    },

    /* ------------------------------ CAPÍTULO 9 --------------------------- */
    {
      id: "gap-9.1.1",
      clause: "9.1.1",
      chapter: "9. Evaluación del desempeño",
      clauseTitle: "Seguimiento, medición, análisis y evaluación del desempeño energético y del SGEn — Generalidades",
      pdca: "Verificar",
      groupRequirement: "Medir, analizar y revisar periódicamente el consumo y el desempeño del sistema con métodos, frecuencias y equipos confiables.",
      applicationLevel: "Parcial",
      complianceLevel: "Cumple parcialmente",
      complianceScore: 50,
      finding: "Actualmente solo se leen una vez al mes el medidor general de electricidad y el de gas: 38.000 kWh y 2.500 m³. No hay medición por proceso, indicadores ni análisis de desviaciones.",
      actionProposal: "Verificar los medidores, instalar submedición en los procesos prioritarios, registrar producción y revisar cada mes los indicadores frente a la línea base.",
      iso50002Relation: "ISO 50002 establece cómo medir y analizar durante una auditoría. ISO 50001 mantiene este seguimiento y lo convierte en una revisión periódica del desempeño.",
      documentedEvidence: "Informe mensual de seguimiento energético",
      priority: "Crítica"
    },
    {
      id: "gap-9.1.2",
      clause: "9.1.2",
      chapter: "9. Evaluación del desempeño",
      clauseTitle: "Evaluación del cumplimiento de los requisitos legales y otros requisitos",
      pdca: "Verificar",
      groupRequirement: "Revisar de manera periódica los requisitos que aplican a la energía y conservar evidencia de su cumplimiento.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "La planta no tiene un registro de requisitos ni una rutina para comprobarlos. Las condiciones observadas en las instalaciones eléctricas y en la operación no se revisan con un criterio documentado.",
      actionProposal: "Crear un registro de requisitos aplicables, asignar responsables, programar revisiones y documentar las acciones necesarias ante cualquier incumplimiento.",
      iso50002Relation: "Una auditoría ISO 50002 puede señalar condiciones que requieren revisión. La identificación y evaluación periódica de requisitos pertenece a la gestión de ISO 50001.",
      documentedEvidence: "Registro de requisitos y evaluación de cumplimiento",
      priority: "Alta"
    },
    {
      id: "gap-9.2",
      clause: "9.2",
      chapter: "9. Evaluación del desempeño",
      clauseTitle: "Auditoría interna",
      pdca: "Verificar",
      groupRequirement: "Realizar auditorías internas planificadas para comprobar que el sistema se aplica y funciona como se espera.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No se realizan auditorías internas porque la planta todavía no cuenta con un sistema de gestión establecido ni con un programa, alcance o personal auditor definido.",
      actionProposal: "Crear un programa anual, formar auditores internos y revisar por muestras la documentación, los procesos, los indicadores y las acciones.",
      iso50002Relation: "ISO 50002 es una auditoría energética de diagnóstico, no una auditoría del sistema de gestión. La auditoría interna del sistema es una actividad propia de ISO 50001.",
      documentedEvidence: "Programa e informes de auditoría interna",
      priority: "Media"
    },
    {
      id: "gap-9.3",
      clause: "9.3",
      chapter: "9. Evaluación del desempeño",
      clauseTitle: "Revisión por la dirección",
      pdca: "Verificar",
      groupRequirement: "Revisar periódicamente en la dirección los resultados, avances, problemas, recursos y decisiones necesarias para mejorar.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No hay reuniones formales de dirección sobre energía ni actas con decisiones. Los consumos generales, las acciones pendientes y las necesidades de los dos turnos no se revisan juntos.",
      actionProposal: "Programar una revisión semestral con indicadores, resultados de auditorías, estado de acciones, recursos y decisiones; registrar responsables y fechas.",
      iso50002Relation: "El informe de una auditoría ISO 50002 puede ser una entrada útil. La revisión y las decisiones de dirección son parte de la gestión continua de ISO 50001.",
      documentedEvidence: "Acta de revisión por la dirección",
      priority: "Alta"
    },

    /* ------------------------------ CAPÍTULO 10 -------------------------- */
    {
      id: "gap-10.1",
      clause: "10.1",
      chapter: "10. Mejora",
      clauseTitle: "No conformidad y acción correctiva",
      pdca: "Actuar",
      groupRequirement: "Registrar cada desviación, encontrar su causa, aplicar una solución y comprobar que el problema no vuelva a presentarse.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No existe un proceso de acciones correctivas. Las fugas de aire, la marcha en vacío de las prensas, los problemas de los hornos y las variaciones de consumo no se analizan con una causa y un responsable.",
      actionProposal: "Crear un registro de desviaciones, investigar la causa con el equipo del proceso, asignar acciones y verificar su resultado en las mediciones siguientes.",
      iso50002Relation: "ISO 50002 entrega hallazgos y oportunidades. ISO 50001 establece el proceso continuo para corregirlos y comprobar la eficacia de cada solución.",
      documentedEvidence: "Registro de no conformidades y acciones correctivas",
      priority: "Crítica"
    },
    {
      id: "gap-10.2",
      clause: "10.2",
      chapter: "10. Mejora",
      clauseTitle: "Mejora continua",
      pdca: "Actuar",
      groupRequirement: "Mejorar de manera sostenida el sistema y demostrar con datos que el desempeño energético avanza.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "La planta no tiene un ciclo que conecte medición, análisis, acciones y revisión. Sin indicadores ni metas no puede demostrar si los cambios reducen el consumo por unidad producida.",
      actionProposal: "Cerrar el ciclo planear-hacer-verificar-actuar: medir, ejecutar mejoras, revisar resultados, corregir desviaciones y actualizar metas según la experiencia.",
      iso50002Relation: "Una auditoría ISO 50002 puede abrir el primer ciclo de mejoras. La continuidad, la comparación de resultados y la mejora sostenida son responsabilidades de ISO 50001.",
      documentedEvidence: "Plan de mejora continua y seguimiento",
      priority: "Alta"
    }
  ],

  /* ======================================================================= */
  /* 4. INFORME BREVE — LAS 3 PRINCIPALES BRECHAS                           */
  /* ======================================================================= */
  topThreeGaps: [
    {
      id: "top-gap-1",
      rank: 1,
      title: "Falta de una revisión energética y de identificación de los usos significativos de energía",
      iso50001Clauses: ["6.3"],
      iso50002Clauses: ["5.4", "5.6", "5.7"],
      problemStatement: "La planta conoce sus consumos totales, pero no sabe cómo se reparten entre los hornos, la soldadura, el aire comprimido y las prensas. Sin esa revisión, las decisiones se toman con promedios generales y se pueden dejar sin atender las mayores pérdidas de energía.",
      recommendedAction: "Realizar una revisión energética con mediciones representativas, balance de electricidad y gas, diagrama de flujo, censo de carga e identificación de los usos significativos. Priorizar después las mejoras por impacto, costo y facilidad de ejecución.",
      technicalJustification: "Los hornos concentran el mayor uso de gas; la soldadura demanda mucha electricidad; el compresor puede perder energía por fugas y las prensas consumen durante los tiempos muertos. Medir cada sistema permite actuar primero donde hay más ahorro y mantener la producción en los dos turnos.",
      activities: [
        {
          step: 1,
          activity: "Definir alcance, límites y contrato de la auditoría energética ISO 50002 (Tipo 2)",
          description: "Establecer los límites físicos (nave 3.000 m², 2 turnos) y organizacionales, los portadores (electricidad y gas natural), el periodo de análisis (12 meses) y contratar un equipo auditor competente conforme a ISO 50002.",
          responsible: "Alta Dirección + Coordinador de Energía (por designar)",
          timeline: "Mes 1",
          resources: "Contrato de consultoría de auditoría energética; acceso a facturas y planta",
          verificationMethod: "Documento de alcance y límites firmado; contrato de auditoría",
          evaluationEnPI: "Sin IDEn aún (se definen en la actividad 5); verificación documental",
          budgetCOP: 18000000
        },
        {
          step: 2,
          activity: "Levantamiento de datos y campaña de medición (submedición temporal por proceso/área)",
          description: "Instalar medidores portátiles de energía activa/reactiva, analizador de red (FP/THD) y medición de gas por horno, para levantar el perfil de carga de los 229,950 MJ/mes durante un ciclo productivo representativo.",
          responsible: "Equipo auditor + Mantenimiento",
          timeline: "Mes 2",
          resources: "Medidores portátiles, pinzas amperimétricas, analizador de red y medidor de gas",
          verificationMethod: "Registros de medición por proceso y verificación de la precisión de equipos",
          evaluationEnPI: "Reconstrucción del perfil de carga (kWh/mes y m³/mes por proceso)",
          budgetCOP: 9000000
        },
        {
          step: 3,
          activity: "Construcción del balance energético multi-portador y diagrama de Sankey",
          description: "Consolidar el balance eléctrico (38,000 kWh/mes) y térmico (2,500 m³/mes) con su conversión a MJ (229,950 MJ/mes) y modelar las transformaciones internas (aire comprimido) y las pérdidas (chimenea, radiación, fugas, reactivos/armónicos, vacío) en un diagrama de Sankey.",
          responsible: "Equipo auditor + Coordinador de Energía",
          timeline: "Mes 2-3",
          resources: "Software de balance energético / hoja de cálculo + datos de medición",
          verificationMethod: "Balance cerrado (entradas = útil + pérdidas) y conciliación con facturas",
          evaluationEnPI: "Eficiencia global estimada ~58.2%; reparto de pérdidas por sistema",
          budgetCOP: 6000000
        },
        {
          step: 4,
          activity: "Identificación y priorización de Usos Significativos de la Energía (USE) y mejoras",
          description: "Aplicar el criterio de significancia (participación en el consumo, potencial de mejora, requisitos legales) para declarar USEs: hornos, soldadura, aire comprimido y prensas; y listar Oportunidades de Mejora priorizadas con su potencial de ahorro.",
          responsible: "Equipo auditor + Comité de Energía",
          timeline: "Mes 3",
          resources: "Matriz de significancia y matriz de oportunidades (costo-beneficio)",
          verificationMethod: "Listado de USEs aprobado y registro de oportunidades priorizadas",
          evaluationEnPI: "USEs identificados (≥80% del consumo cubierto) y potencial de ahorro (16.4%)",
          budgetCOP: 3000000
        },
        {
          step: 5,
          activity: "Definición de LBEn e IDEn preliminares a partir de la revisión energética",
          description: "Construir la LBEn por regresión (electricidad y gas vs producción ~125 t/mes) y definir los IDEn preliminares (kWh/t, m³ gas/t, FP, THD, kWh/m³ aire) que servirán de base a las cláusulas 6.4 y 6.5 del SGEn.",
          responsible: "Coordinador de Energía + Equipo auditor",
          timeline: "Mes 3",
          resources: "Datos de 12 meses de facturas + producción; herramienta de regresión",
          verificationMethod: "Gráficas E vs Producción con R² ≥ 0.89 y Línea Meta trazada",
          evaluationEnPI: "Ecuaciones E_elec=212.0·P+11,500 (R²=0.914) y E_gas=14.8·P+650 (R²=0.892)",
          budgetCOP: 2000000
        }
      ],
      expectedImpact: {
        energySavingsPerMonth: 4800,
        costSavingsPctOfOpex: 2.1,
        paybackMonths: 24,
        vanCOP: 28500000,
        tirPct: 18.5,
      }
    },
    {
      id: "top-gap-2",
      rank: 2,
      title: "Registros de consumo mensuales y generales, sin medición por proceso, línea base ni indicadores",
      iso50001Clauses: ["6.4", "6.5", "6.6", "9.1"],
      iso50002Clauses: ["5.5", "5.6", "5.7"],
      problemStatement: "La planta solo registra al mes 38.000 kWh de electricidad y 2.500 m³ de gas en medidores generales. Sin datos por proceso ni relación con la producción, no puede distinguir un aumento normal por fabricar más de un aumento causado por ineficiencia.",
      recommendedAction: "Instalar submedición en los procesos prioritarios, relacionar cada registro con la producción y construir una línea base. Definir indicadores por proceso y revisar mensualmente las desviaciones para activar acciones.",
      technicalJustification: "Una línea base permite comparar meses con volúmenes distintos. Los indicadores por tonelada, por hora de horno y por unidad producida muestran dónde se pierde energía y ayudan a verificar si las mejoras en hornos, soldadura, aire comprimido y prensas funcionan.",
      activities: [
        {
          step: 1,
          activity: "Instalación de la red de submedición por proceso y área",
          description: "Instalar medidores de energía activa/reactiva (y analizador de red en soldadura) y submedidores de gas por horno, cubriendo los 6 sistemas del censo de carga (hornos, aire comprimido, soldadura, prensas, ensamble, iluminación), con comunicación para registro automático.",
          responsible: "Coordinador de Energía + Mantenimiento",
          timeline: "Mes 2-4",
          resources: "Medidores fijos, transformadores de corriente, sistema de registro/SCADA básico",
          verificationMethod: "Verificación de lecturas y conciliación con el medidor principal (38,000 kWh / 2,500 m³)",
          evaluationEnPI: "Cobertura de submedición ≥95% del consumo; datos por proceso",
          budgetCOP: 42000000
        },
        {
          step: 2,
          activity: "Construcción de la LBEn normalizada por regresión lineal (energía vs producción)",
          description: "Consolidar 12 meses de datos (energía y producción equivalente en t) y ajustar los modelos de regresión de electricidad y gas, definiendo los coeficientes (pendiente e intercepto) y el coeficiente de determinación (R²).",
          responsible: "Coordinador de Energía",
          timeline: "Mes 4",
          resources: "Datos históricos (12 meses) + producción; herramienta de regresión/hoja de cálculo",
          verificationMethod: "Gráficas de dispersión y validación estadística (R², residuos)",
          evaluationEnPI: "E_elec=212.0·P+11,500 (R²=0.914); E_gas=14.8·P+650 (R²=0.892)",
          budgetCOP: 3000000
        },
        {
          step: 3,
          activity: "Definición de IDEn, Línea Meta y metas de desempeño",
          description: "Definir IDEn por USE (kWh/t, m³ gas/t, kWh/m³ aire comprimido, FP, THD, kWh/m²) y trazar la línea meta para electricidad (208.5·P+9,200) y gas (14.2·P+480), fijando metas de reducción del consumo específico.",
          responsible: "Coordinador de Energía + Comité de Energía",
          timeline: "Mes 4-5",
          resources: "Modelos de regresión + definición de metas por proceso",
          verificationMethod: "Documento de IDEn y Línea Meta aprobado por la dirección",
          evaluationEnPI: "IDEn definidos y metas trazadas (ahorro fijo 2,300 kWh/mes y 170 m³/mes)",
          budgetCOP: 2000000
        },
        {
          step: 4,
          activity: "Implementación del Plan de Recopilación de Datos (6.6) y del seguimiento (9.1)",
          description: "Documentar el plan de medición (qué, cómo, cuándo, quién), definir la frecuencia de registro (diaria/mensual) y los responsables, y establecer el cálculo mensual de IDEn con control de calidad del dato.",
          responsible: "Coordinador de Energía",
          timeline: "Mes 5",
          resources: "Procedimiento de recopilación de datos + formatos de registro",
          verificationMethod: "Plan aprobado y registros mensuales completos",
          evaluationEnPI: "Disponibilidad y calidad de datos ≥95%",
          budgetCOP: 1000000
        },
        {
          step: 5,
          activity: "Seguimiento continuo de indicadores y análisis de desviaciones",
          description: "Calcular cada mes los indicadores y la desviación acumulada frente a la línea base para detectar tendencias anómalas y activar el análisis de causas y las acciones correctivas.",
          responsible: "Coordinador de Energía",
          timeline: "Mes 6 en adelante",
          resources: "Tablero de indicadores y rutina mensual de análisis",
          verificationMethod: "Reportes mensuales de indicadores y desviaciones, con actas de análisis",
          evaluationEnPI: "Desviaciones controladas y ahorro verificado frente a la línea meta",
          budgetCOP: 1000000
        }
      ],
      expectedImpact: {
        energySavingsPerMonth: 15200,
        costSavingsPctOfOpex: 6.6,
        paybackMonths: 30,
        vanCOP: 96000000,
        tirPct: 24.8,
      }
    },
    {
      id: "top-gap-3",
      rank: 3,
      title: "Falta de política energética, capacitación del personal en los dos turnos y control operativo",
      iso50001Clauses: ["5.2", "5.3", "7.2", "7.3", "8.1", "10.1"],
      iso50002Clauses: ["4.2", "4.5", "5.6"],
      problemStatement: "No hay una política ni responsables claros, y los 60 trabajadores de los dos turnos no han recibido una orientación común. Así continúan las fugas del aire comprimido, la marcha en vacío de las prensas y una operación poco controlada de hornos y soldadura.",
      recommendedAction: "Aprobar una política, asignar responsables, capacitar a los 60 trabajadores por turno y poner en marcha instrucciones de operación y un registro de acciones correctivas para cada proceso.",
      technicalJustification: "El comportamiento diario define gran parte del consumo. Ajustar hornos, detectar fugas, apagar prensas en espera y operar correctamente soldadura reduce pérdidas sin detener la producción; el seguimiento por turno ayuda a sostener los resultados.",
      activities: [
        {
          step: 1,
          activity: "Definición de la Política Energética y conformación del Comité de Energía",
          description: "Redactar y aprobar la política energética (compromisos medibles: reducir 16.4% el consumo, corregir FP a ≥0.92, capacitar al 100% del personal) y conformar el Comité de Energía con representación de gerencia, producción y mantenimiento.",
          responsible: "Alta Dirección",
          timeline: "Mes 1",
          resources: "Sesiones de dirección; modelo de política energética",
          verificationMethod: "Política firmada, publicada y comunicada; acta del Comité",
          evaluationEnPI: "Compromisos cuantificables definidos (base para objetivos 6.2)",
          budgetCOP: 1000000
        },
        {
          step: 2,
          activity: "Asignación de roles, responsabilidades y autoridades (matriz RACI)",
          description: "Designar al Representante de la Dirección, al Coordinador de Energía y a responsables por área/proceso, comunicando formalmente sus autoridades y deberes de reporte a la dirección.",
          responsible: "Alta Dirección + RRHH",
          timeline: "Mes 1-2",
          resources: "Matriz RACI y comunicados internos",
          verificationMethod: "Matriz RACI aprobada y comunicada; actas de designación",
          evaluationEnPI: "Roles cubiertos en 100% de los USEs",
          budgetCOP: 1000000
        },
        {
          step: 3,
          activity: "Programa de capacitación en eficiencia energética (60 empleados, 2 turnos)",
          description: "Diseñar y ejecutar formación por turno sobre: operación eficiente de hornos, detección/reparación de fugas de aire, interpretación de FP/THD, registro de datos y lectura de IDEn; con evaluación de competencias y registro documentado.",
          responsible: "Coordinador de Energía + RRHH",
          timeline: "Mes 2-4",
          resources: "Instructores, material didáctico, cronograma de 2 turnos",
          verificationMethod: "Registros de asistencia y evaluaciones de competencia",
          evaluationEnPI: "100% del personal capacitado y competente (matriz de competencias)",
          budgetCOP: 8000000
        },
        {
          step: 4,
          activity: "Definición de criterios de control operacional en los USEs",
          description: "Documentar criterios por USE: setpoints de temperatura y relación aire/combustible (hornos), presión mínima y programa de reparación de fugas (aire comprimido, de 28% a <8%), corrección de FP y filtrado de armónicos (soldadura), y apagado automático en vacío (prensas).",
          responsible: "Coordinador de Energía + Mantenimiento + Producción",
          timeline: "Mes 3-5",
          resources: "Procedimientos operativos; equipos de corrección (VFD, banco de condensadores)",
          verificationMethod: "Procedimientos aprobados y criterios verificados en campo",
          evaluationEnPI: "FP ≥0.92, THD <5%, fugas <8%, vacío <10%",
          budgetCOP: 55000000
        },
        {
          step: 5,
          activity: "Sistema de No Conformidades, Acciones Correctivas y mejora continua",
          description: "Implementar el proceso NC/AC: registrar desvíos frente a LBEn/IDEn, analizar causa raíz (5 porqués), ejecutar correctivas, verificar eficacia y retroalimentar la revisión por la dirección (9.3) para sostener la mejora continua.",
          responsible: "Coordinador de Energía + Comité de Energía",
          timeline: "Mes 5 en adelante",
          resources: "Formato NC/AC; rutina de seguimiento",
          verificationMethod: "Registros NC/AC cerrados y eficacia verificada",
          evaluationEnPI: "Reducción sostenida del consumo específico (kWh/t y m³/t)",
          budgetCOP: 2000000
        }
      ],
      expectedImpact: {
        energySavingsPerMonth: 17712,
        costSavingsPctOfOpex: 7.7,
        paybackMonths: 26,
        vanCOP: 121000000,
        tirPct: 27.2,
      }
    }
  ],

  /* ======================================================================= */
  /* 5. MODELOS DE INGENIERÍA — DIAGNÓSTICO CUANTITATIVO Y SIMULACIÓN        */
  /* ======================================================================= */
  engineeringModels: {
    /* --------------------------------------------------------------------- */
    /* 5.1 Matriz energética: comparación física (MJ) vs económica (COP)      */
    /* --------------------------------------------------------------------- */
    energyMatrix: [
      {
        energyCarrier: "Energía eléctrica (red)",
        monthlyQuantity: 38000,
        unit: "kWh/mes",
        conversionFactor: 3.6,
        conversionUnit: "MJ/kWh",
        mjPerMonth: 136800,
        pctOfTotal: 59.5,
        economicCostCopPerMonth: 30500000,
        costPerMjCop: 223.0,
        costBasis: "COP 700/kWh de energía + recargo estimado por bajo factor de potencia (FP 0.48) y demanda",
        notes: "La electricidad es el portador más costoso por unidad. Corregir el factor de potencia y revisar los armónicos puede reducir pérdidas y cargos asociados."
      },
      {
        energyCarrier: "Gas natural",
        monthlyQuantity: 2500,
        unit: "m³/mes",
        conversionFactor: 37.26,
        conversionUnit: "MJ/m³ (PCS)",
        mjPerMonth: 93150,
        pctOfTotal: 40.5,
        economicCostCopPerMonth: 7500000,
        costPerMjCop: 80.5,
        costBasis: "COP 3,000/m³",
        notes: "El gas alimenta principalmente los hornos y puede perderse por gases calientes y radiación. Mejorar el aislamiento y recuperar parte de ese calor puede bajar el consumo sin afectar la producción."
      }
    ],

    /* --------------------------------------------------------------------- */
    /* 5.2 Censo de carga y diagrama de Pareto (38,000 kWh + 2,500 m³)       */
    /* --------------------------------------------------------------------- */
    loadCensusAndPareto: [
      {
        rank: 1,
        id: "hornos-tt",
        system: "Hornos de tratamiento térmico",
        energyCarrier: ["Gas natural", "Electricidad (auxiliares)"],
        gasM3PerMonth: 2500,
        elecKwhPerMonth: 2200,
        mjPerMonth: 101070,
        pctOfTotalEnergy: 43.95,
        cumulativePct: 43.95,
        pctOfElectricity: 5.8,
        keyEquipment: "Hornos de recocido/temple, quemadores de gas natural, ventiladores y transportadores auxiliares",
        improvementOpportunity: "Ajustar la mezcla de aire y combustible, revisar el aislamiento y aprovechar parte del calor de salida para reducir el consumo de gas.",
        priority: "Crítica"
      },
      {
        rank: 2,
        id: "soldadura",
        system: "Celdas de soldadura automatizada",
        energyCarrier: ["Electricidad"],
        gasM3PerMonth: 0,
        elecKwhPerMonth: 11400,
        mjPerMonth: 41040,
        pctOfTotalEnergy: 17.85,
        cumulativePct: 61.8,
        pctOfElectricity: 30.0,
        keyEquipment: "11 celdas de soldadura robotizada (MIG/MAG), transformadores de soldadura",
        improvementOpportunity: "Revisar la alimentación eléctrica de las celdas, corregir el factor de potencia, reducir armónicos y ordenar las secuencias de trabajo.",
        priority: "Crítica"
      },
      {
        rank: 3,
        id: "aire-comprimido",
        system: "Sistema de aire comprimido",
        energyCarrier: ["Electricidad"],
        gasM3PerMonth: 0,
        elecKwhPerMonth: 10450,
        mjPerMonth: 37620,
        pctOfTotalEnergy: 16.36,
        cumulativePct: 78.16,
        pctOfElectricity: 27.5,
        keyEquipment: "Compresor de tornillo de 40 HP + secador de aire",
        improvementOpportunity: "Localizar y reparar fugas, ajustar la presión a la necesidad real y controlar el compresor según la demanda; valorar un variador y el aprovechamiento de su calor.",
        priority: "Crítica"
      },
      {
        rank: 4,
        id: "prensas",
        system: "Prensas mecánicas/hidráulicas y cizallas de corte de lámina",
        energyCarrier: ["Electricidad"],
        gasM3PerMonth: 0,
        elecKwhPerMonth: 9120,
        mjPerMonth: 32832,
        pctOfTotalEnergy: 14.28,
        cumulativePct: 92.44,
        pctOfElectricity: 24.0,
        keyEquipment: "Prensas mecánicas e hidráulicas, cizallas de corte",
        improvementOpportunity: "Evitar que las prensas permanezcan encendidas entre lotes y evaluar motores y controles más eficientes cuando corresponda.",
        priority: "Alta"
      },
      {
        rank: 5,
        id: "iluminacion",
        system: "Iluminación industrial de la nave (3.000 m², 2 turnos) y servicios administrativos",
        energyCarrier: ["Electricidad"],
        gasM3PerMonth: 0,
        elecKwhPerMonth: 2550,
        mjPerMonth: 9180,
        pctOfTotalEnergy: 3.99,
        cumulativePct: 96.43,
        pctOfElectricity: 6.7,
        keyEquipment: "Luminarias fluorescentes/T8 de alta bahía + cargas administrativas y de cómputo",
        improvementOpportunity: "Cambiar progresivamente a iluminación eficiente, aprovechar la luz natural y apagar las áreas que no se usan.",
        priority: "Media"
      },
      {
        rank: 6,
        id: "ensamble",
        system: "Línea de ensamble, embalaje y transporte interno",
        energyCarrier: ["Electricidad"],
        gasM3PerMonth: 0,
        elecKwhPerMonth: 2280,
        mjPerMonth: 8208,
        pctOfTotalEnergy: 3.57,
        cumulativePct: 100.0,
        pctOfElectricity: 6.0,
        keyEquipment: "Bandas transportadoras, estaciones de ensamble, montacargas eléctricos y equipos de embalaje",
        improvementOpportunity: "Coordinar arranques y paradas de bandas, mantener alineados los equipos y revisar motores y rodamientos.",
        priority: "Media"
      }
    ],

    /* --------------------------------------------------------------------- */
    /* 5.3 Diagrama de Sankey (MJ/mes): entradas → transformación → útil/pérdidas */
    /* --------------------------------------------------------------------- */
    sankeyFlows: {
      nodes: [
        { id: "gasNatural", name: "Gas natural (entrada primaria)", mjPerMonth: 93150, type: "input" },
        { id: "electricidad", name: "Energía eléctrica (red)", mjPerMonth: 136800, type: "input" },
        { id: "hornos", name: "Hornos de tratamiento térmico", mjPerMonth: 101070, type: "process" },
        { id: "aireComprimido", name: "Aire comprimido (compresor 40 HP + secador)", mjPerMonth: 37620, type: "process" },
        { id: "soldadura", name: "Celdas de soldadura automatizada", mjPerMonth: 41040, type: "process" },
        { id: "prensas", name: "Prensas y cizallas de corte", mjPerMonth: 32832, type: "process" },
        { id: "ensamble", name: "Ensamble, embalaje y transporte interno", mjPerMonth: 8208, type: "process" },
        { id: "iluminacion", name: "Iluminación + servicios administrativos", mjPerMonth: 9180, type: "process" },
        { id: "usoUtilTermico", name: "Energía útil — calor transferido a la carga", mjPerMonth: 48514, type: "useful" },
        { id: "usoUtilMecanico", name: "Energía útil — trabajo mecánico + iluminación", mjPerMonth: 85368, type: "useful" },
        { id: "perdidaChimenea", name: "Pérdidas — gases de chimenea + radiación de paredes (hornos)", mjPerMonth: 52556, type: "loss" },
        { id: "perdidaFugasAire", name: "Pérdidas — fugas y sobrepresión (aire comprimido)", mjPerMonth: 15048, type: "loss" },
        { id: "perdidaElectrica", name: "Pérdidas — reactivas/armónicos + motores IE1/IE2", mjPerMonth: 15331, type: "loss" },
        { id: "perdidaVacio", name: "Pérdidas — marcha en vacío entre lotes (prensas)", mjPerMonth: 13133, type: "loss" }
      ],
      links: [
        { source: "gasNatural", target: "hornos", value: 93150, label: "2.500 m³/mes" },
        { source: "electricidad", target: "hornos", value: 7920, label: "2,200 kWh aux" },
        { source: "electricidad", target: "aireComprimido", value: 37620, label: "10.450 kWh" },
        { source: "electricidad", target: "soldadura", value: 41040, label: "11.400 kWh" },
        { source: "electricidad", target: "prensas", value: 32832, label: "9.120 kWh" },
        { source: "electricidad", target: "ensamble", value: 8208, label: "2.280 kWh" },
        { source: "electricidad", target: "iluminacion", value: 9180, label: "2.550 kWh" },
        { source: "hornos", target: "usoUtilTermico", value: 48514, label: "48,0 % de eficiencia" },
        { source: "hornos", target: "perdidaChimenea", value: 52556, label: "52,0 % de pérdida" },
        { source: "aireComprimido", target: "usoUtilMecanico", value: 22572, label: "60,0 % útil" },
        { source: "aireComprimido", target: "perdidaFugasAire", value: 15048, label: "40,0 % pérdidas (28 % fugas)" },
        { source: "soldadura", target: "usoUtilMecanico", value: 28728, label: "70,0 % útil" },
        { source: "soldadura", target: "perdidaElectrica", value: 12312, label: "30,0 % (FP 0,48 · THD 18 %)" },
        { source: "prensas", target: "usoUtilMecanico", value: 19699, label: "60,0 % útil" },
        { source: "prensas", target: "perdidaVacio", value: 13133, label: "40,0 % (35 % vacío + motor)" },
        { source: "ensamble", target: "usoUtilMecanico", value: 6566, label: "80,0 % útil" },
        { source: "ensamble", target: "perdidaElectrica", value: 1642, label: "20,0 % motor" },
        { source: "iluminacion", target: "usoUtilMecanico", value: 7803, label: "85,0 % útil" },
        { source: "iluminacion", target: "perdidaElectrica", value: 1377, label: "15,0 % balasto" }
      ],
      totals: {
        totalInputMJ: 229950,
        totalUsefulMJ: 133882,
        totalLossesMJ: 96068,
        overallEfficiencyPct: 58.2
      }
    },

    /* --------------------------------------------------------------------- */
    /* 5.4 Línea de base energética — regresión (12 meses, E vs Producción)   */
    /* --------------------------------------------------------------------- */
    baselineRegression: {
      meta: {
        meanElectricityKwh: 38000,
        meanGasM3: 2500,
        meanPEquivalentTons: 124.6,
        pEqRangeTons: [95, 155],
        energyElectricityKwhToMj: 3.6,
        energyGasM3ToMj: 37.26
      },
      electricityModel: {
        label: "E_elec = m_elec · P_eq + E0_elec",
        slopeKwhPerTon: 212.0,
        interceptKwh: 11500,
        r2: 0.914,
        targetLabel: "E_meta_elec = 208.5 · P_eq + 9,200",
        targetSlopeKwhPerTon: 208.5,
        targetInterceptKwh: 9200,
        baselineFixedSavingsKwhPerMonth: 2300,
        note: "Ahorro operacional potencial de 2,300 kWh/mes (E0_base − E0_meta) replicando los mejores turnos históricos."
      },
      gasModel: {
        label: "E_gas = m_gas · P_term + E0_gas",
        slopeM3PerTon: 14.8,
        interceptM3: 650,
        r2: 0.892,
        targetLabel: "E_meta_gas = 14.2 · P_term + 480",
        targetSlopeM3PerTon: 14.2,
        targetInterceptM3: 480,
        baselineFixedSavingsM3PerMonth: 170,
        note: "Ahorro operacional potencial de 170 m³/mes (E0_base − E0_meta) en la línea meta de gas natural."
      },
      monthlyData: [
        { month: "Ene", pEqTons: 95,  elecRealKwh: 31790, elecExpectedLBE: 31640, elecTargetMeta: 19807.5, index100Elec: 100.5, cumulativeDeviationElec: 150,   gasRealM3: 2066.0, gasExpectedLBE: 2056.0, gasTargetMeta: 1829.0, index100Gas: 100.5, cumulativeDeviationGas: 10 },
        { month: "Feb", pEqTons: 105, elecRealKwh: 33680, elecExpectedLBE: 33760, elecTargetMeta: 21892.5, index100Elec: 99.8,  cumulativeDeviationElec: 70,    gasRealM3: 2199.0, gasExpectedLBE: 2204.0, gasTargetMeta: 1971.0, index100Gas: 99.8,  cumulativeDeviationGas: 5 },
        { month: "Mar", pEqTons: 112, elecRealKwh: 35544, elecExpectedLBE: 35244, elecTargetMeta: 23352.0, index100Elec: 100.9, cumulativeDeviationElec: 370,   gasRealM3: 2325.6, gasExpectedLBE: 2307.6, gasTargetMeta: 2070.4, index100Gas: 100.8, cumulativeDeviationGas: 23 },
        { month: "Abr", pEqTons: 120, elecRealKwh: 36740, elecExpectedLBE: 36940, elecTargetMeta: 25020.0, index100Elec: 99.5,  cumulativeDeviationElec: 170,   gasRealM3: 2414.0, gasExpectedLBE: 2426.0, gasTargetMeta: 2184.0, index100Gas: 99.5,  cumulativeDeviationGas: 11 },
        { month: "May", pEqTons: 128, elecRealKwh: 39056, elecExpectedLBE: 38636, elecTargetMeta: 26688.0, index100Elec: 101.1, cumulativeDeviationElec: 590,   gasRealM3: 2564.4, gasExpectedLBE: 2544.4, gasTargetMeta: 2297.6, index100Gas: 100.8, cumulativeDeviationGas: 31 },
        { month: "Jun", pEqTons: 135, elecRealKwh: 40000, elecExpectedLBE: 40120, elecTargetMeta: 28147.5, index100Elec: 99.7,  cumulativeDeviationElec: 470,   gasRealM3: 2642.0, gasExpectedLBE: 2648.0, gasTargetMeta: 2397.0, index100Gas: 99.8,  cumulativeDeviationGas: 25 },
        { month: "Jul", pEqTons: 142, elecRealKwh: 41864, elecExpectedLBE: 41604, elecTargetMeta: 29607.0, index100Elec: 100.6, cumulativeDeviationElec: 730,   gasRealM3: 2766.6, gasExpectedLBE: 2751.6, gasTargetMeta: 2496.4, index100Gas: 100.5, cumulativeDeviationGas: 40 },
        { month: "Ago", pEqTons: 148, elecRealKwh: 43216, elecExpectedLBE: 42876, elecTargetMeta: 30858.0, index100Elec: 100.8, cumulativeDeviationElec: 1070,  gasRealM3: 2862.4, gasExpectedLBE: 2840.4, gasTargetMeta: 2581.6, index100Gas: 100.8, cumulativeDeviationGas: 62 },
        { month: "Sep", pEqTons: 152, elecRealKwh: 43544, elecExpectedLBE: 43724, elecTargetMeta: 31692.0, index100Elec: 99.6,  cumulativeDeviationElec: 890,   gasRealM3: 2889.6, gasExpectedLBE: 2899.6, gasTargetMeta: 2638.4, index100Gas: 99.7,  cumulativeDeviationGas: 52 },
        { month: "Oct", pEqTons: 138, elecRealKwh: 40966, elecExpectedLBE: 40756, elecTargetMeta: 28773.0, index100Elec: 100.5, cumulativeDeviationElec: 1100,  gasRealM3: 2700.4, gasExpectedLBE: 2692.4, gasTargetMeta: 2439.6, index100Gas: 100.3, cumulativeDeviationGas: 60 },
        { month: "Nov", pEqTons: 118, elecRealKwh: 36416, elecExpectedLBE: 36516, elecTargetMeta: 24603.0, index100Elec: 99.7,  cumulativeDeviationElec: 1000,  gasRealM3: 2392.4, gasExpectedLBE: 2396.4, gasTargetMeta: 2155.6, index100Gas: 99.8,  cumulativeDeviationGas: 56 },
        { month: "Dic", pEqTons: 102, elecRealKwh: 33184, elecExpectedLBE: 33124, elecTargetMeta: 21267.0, index100Elec: 100.2, cumulativeDeviationElec: 1060,  gasRealM3: 2177.6, gasExpectedLBE: 2159.6, gasTargetMeta: 1928.4, index100Gas: 100.8, cumulativeDeviationGas: 74 }
      ]
    },

    /* --------------------------------------------------------------------- */
    /* CONFIGURADOR Y DATOS COMPLEMENTARIOS */
    /* --------------------------------------------------------------------- */
    },

  /* ======================================================================= */
  /* CONFIGURADOR DEL CASO */
  /* ======================================================================= */
  caseStudyConfig: {
    kwhMonth: { label: "Consumo de Energía Eléctrica", unit: "kWh/mes", icon: "⚡", min: 15000, max: 60000, step: 500, default: 38000, description: "Demanda eléctrica mensual total de la planta." },
    gasM3Month: { label: "Consumo de Gas Natural", unit: "m³/mes", icon: "🔥", min: 800, max: 4500, step: 50, default: 2500, description: "Volumen mensual de gas natural para hornos de tratamiento térmico." },
    employees: { label: "Número de Empleados", unit: "trabajadores", icon: "👥", min: 20, max: 150, step: 5, default: 60, description: "Personal total operando en los 2 turnos." },
    areaM2: { label: "Área Construida", unit: "m²", icon: "🏭", min: 1500, max: 6000, step: 100, default: 3000, description: "Área total de la nave industrial y zonas administrativas." },
    shifts: { label: "Régimen de Turnos", type: "select", options: ["1 turno (8 h)", "2 turnos (16 h)", "3 turnos (24 h)"], default: "2 turnos (16 h)", icon: "🕒", description: "Turnos diarios de operación." },
    elecTariffCOP: { label: "Tarifa Eléctrica", unit: "COP/kWh", icon: "💰", min: 350, max: 1100, step: 10, default: 680, description: "Costo de energía eléctrica por kWh en COP." },
    gasTariffCOP: { label: "Tarifa Gas Natural", unit: "COP/m³", icon: "💰", min: 1200, max: 3500, step: 20, default: 2160, description: "Costo del gas natural por m³ en COP." },
    energyOpexPct: { label: "Peso Energético en OPEX", unit: "%", icon: "📊", min: 5, max: 25, step: 1, default: 15, description: "Participación de los costos energéticos sobre los costos de operación totales." }
  },

  /* ======================================================================= */
  /* PRESETS DE SIMULACIÓN */
  /* ======================================================================= */
  simulationPresets: [
    {
      id: "pyme-metalurgica",
      label: "PYME Metalúrgica (Caso Base)",
      icon: "🏭",
      description: "Planta metalmecánica de autopartes con los parámetros de referencia del caso simulado.",
      params: {
        kwhMonth: 38000,
        gasM3Month: 2500,
        employees: 60,
        areaM2: 3000,
        shifts: "2 turnos (16 h)",
        elecTariffCOP: 680,
        gasTariffCOP: 2160,
        energyOpexPct: 15
      }
    },
    {
      id: "alta-demanda",
      label: "Alta Demanda",
      icon: "🔥",
      description: "Operación a 3 turnos con mayor producción, tarifas elevadas y mayor peso energético en OPEX.",
      params: {
        kwhMonth: 48000,
        gasM3Month: 2800,
        employees: 90,
        areaM2: 4500,
        shifts: "3 turnos (24 h)",
        elecTariffCOP: 900,
        gasTariffCOP: 3200,
        energyOpexPct: 18
      }
    },
    {
      id: "eficiencia-maxima",
      label: "Eficiencia Máxima",
      icon: "📉",
      description: "Planta optimizada: menor consumo específico, tarifas moderadas y menor peso energético.",
      params: {
        kwhMonth: 24000,
        gasM3Month: 1500,
        employees: 40,
        areaM2: 2200,
        shifts: "2 turnos (16 h)",
        elecTariffCOP: 500,
        gasTariffCOP: 1800,
        energyOpexPct: 11
      }
    }
  ],

  /* ======================================================================= */

  /* ======================================================================= */

  /* ======================================================================= */

  /* ======================================================================= */
};
