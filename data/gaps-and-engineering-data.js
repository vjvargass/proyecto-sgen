/*
 * gaps-and-engineering-data.js
 * ---------------------------------------------------------------------------
 * Dataset for Activity 2 of "GUÍA DE TRABAJO.docx" — Proyecto SGEn ISO 50001 /
 * ISO 50002 (Curso_SGEn, Doctorado).
 *
 * Contents:
 *  1. summaryMetrics       — Header KPIs of the gap assessment.
 *  2. chapterMaturity      — Maturity per chapter (4–10) of NTC-ISO 50001:2019.
 *  3. gapChecklist         — 27 rows, one per subclause of NTC-ISO 50001:2019.
 *  4. topThreeGaps         — Informe breve: 3 principales brechas, acciones y
 *                            actividades (Plan de Acción, Tabla 12 Guía RECIEE p.67).
 *  5. engineeringModels    — Diagnostic & simulation models (energía, Pareto,
 *                            Sankey, regresión LBEn, incentivos UPME).
 *
 * Reference case (Ficha Técnica simulada — Planta metalmecánica de autopartes):
 *   - Energía eléctrica : 38,000 kWh/mes  = 136,800 MJ/mes  (1 kWh = 3.6 MJ)
 *   - Gas natural       :  2,500 m³/mes  =  93,150 MJ/mes  (1 m³ = 37.26 MJ PCS)
 *   - Energía total     : 229,950 MJ/mes
 *   - Producción equiv. : ~125 t/mes (rango 95–155 t/mes de componentes metálicos)
 *   - Personal          : 60 empleados en 2 turnos | Nave industrial de 3.000 m²
 *   - Tarifa eléctrica  : COP 700/kWh (con recargo por FP 0.48) | Gas COP 3,000/m³
 *   - OPEX energético   : ~COP 479 M/año (~COP 39.9 M/mes)
 *
 * Consistency invariants verified by the author:
 *   38,000 kWh × 3.6 = 136,800 MJ  and  2,500 m³ × 37.26 = 93,150 MJ
 *   136,800 + 93,150  = 229,950 MJ
 *   2,200 + 10,450 + 11,400 + 9,120 + 2,280 + 2,550 = 38,000 kWh (censo de carga)
 *   Suma de % energía total = 100.0 % (Pareto)
 * ---------------------------------------------------------------------------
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
  /* 2. MADUREZ POR CAPÍTULO (4–10) DE NTC-ISO 50001:2019                    */
  /* ======================================================================= */
  chapterMaturity: [
    {
      chapter: "4",
      title: "Contexto de la organización",
      pdca: "Planear",
      currentScore: 12.5,
      targetScore: 100,
      status: "Crítico",
      summary: "La planta conoce informalmente su contexto de mercado (sector autopartista, presión por eficiencia) y sus principales equipos consumidores, pero no ha determinado de forma documentada las cuestiones internas y externas (4.1, cumplimiento parcial), ni las partes interesadas, el alcance ni el SGEn como tal (4.2–4.4 no cumplen)."
    },
    {
      chapter: "5",
      title: "Liderazgo",
      pdca: "Planear",
      currentScore: 0,
      targetScore: 100,
      status: "Crítico",
      summary: "No existe política energética, ni compromiso demostrable de la alta dirección, ni roles/compromisos/responsabilidades asignados (5.1–5.3 no cumplen). La energía se gestiona de forma reactiva, limitada al pago de facturas (COP ~479 M/año) sin gobernanza."
    },
    {
      chapter: "6",
      title: "Planificación",
      pdca: "Planear",
      currentScore: 8.3,
      targetScore: 100,
      status: "Crítico",
      summary: "No hay revisión energética, balance energético, LBEn ni IDEn (6.3–6.5 no cumplen); solo existe una recopilación mensual agregada de facturas (6.6 parcial). Sin riesgos/oportunidades ni objetivos/planes de acción (6.1–6.2 no cumplen)."
    },
    {
      chapter: "7",
      title: "Apoyo",
      pdca: "Hacer",
      currentScore: 0,
      targetScore: 100,
      status: "Crítico",
      summary: "Sin presupuesto específico de energía, sin matriz de competencias ni capacitación de los 60 empleados en los 2 turnos, sin toma de conciencia, comunicación energética ni control de la información documentada (7.1–7.5 no cumplen)."
    },
    {
      chapter: "8",
      title: "Operación",
      pdca: "Hacer",
      currentScore: 0,
      targetScore: 100,
      status: "Crítico",
      summary: "No hay criterios de control operacional sobre los usos significativos (hornos, compresor con 28% de fugas, soldadura con FP 0.48/THD 18%, prensas con 35% de marcha en vacío), ni consideraciones energéticas en diseño (8.2) o compras (8.3)."
    },
    {
      chapter: "9",
      title: "Evaluación del desempeño",
      pdca: "Verificar",
      currentScore: 12.5,
      targetScore: 100,
      status: "Crítico",
      summary: "Solo se realiza lectura mensual del medidor principal de energía y del medidor de gas (9.1.1 parcial). No hay evaluación de cumplimiento legal (9.1.2), auditoría interna del SGEn (9.2) ni revisión por la dirección (9.3)."
    },
    {
      chapter: "10",
      title: "Mejora",
      pdca: "Actuar",
      currentScore: 0,
      targetScore: 100,
      status: "Crítico",
      summary: "No existen procesos de no conformidad/acción correctiva ni de mejora continua; los desvíos energéticos (consumo, FP, THD) se aceptan sin análisis de causa raíz ni acciones correctivas (10.1–10.2 no cumplen)."
    }
  ],

  /* ======================================================================= */
  /* 3. CHECKLIST DE BRECHAS — 27 SUBCLÁUSULAS NTC-ISO 50001:2019            */
  /* ======================================================================= */
  gapChecklist: [
    /* ------------------------------ CAPÍTULO 4 --------------------------- */
    {
      id: "gap-4.1",
      clause: "4.1",
      chapter: "4. Contexto de la organización",
      clauseTitle: "Comprensión de la organización y de su contexto",
      pdca: "Planear",
      groupRequirement: "La organización debe determinar las cuestiones externas e internas que son pertinentes para su propósito y que afectan su capacidad para lograr los resultados previstos del SGEn, y debe revisar esta determinación cuando existan cambios.",
      applicationLevel: "Parcial",
      complianceLevel: "Cumple parcialmente",
      complianceScore: 50,
      finding: "La gerencia conoce informalmente el mercado autopartista (presión de OEM por costos y descarbonización) y dispone de un inventario de equipos (hornos, compresor 40 HP, 11 celdas de soldadura, prensas y cizallas), pero este contexto NO está documentado ni vinculado al desempeño energético. No hay análisis de variables como la tarifa con penalización por FP 0.48, la evolución del precio del gas natural o la regulación (Ley 1715/2014, Res. UPME 463/2018).",
      actionProposal: "Elaborar una Matriz de Contexto (DOFA energética) que integre: presión de clientes OEM, marco regulatorio (Ley 1715, Res. UPME 463/2018), tecnología disponible (VFD, IE3/IE4, recuperación de calor) y el desempeño real de los 229,950 MJ/mes. Revisar la matriz al menos una vez al año o ante cambios de producción.",
      iso50002Relation: "ISO 50002 5.3 (definición de alcance, límites y objetivos de la auditoría) y 5.4 requieren que el equipo auditor comprenda el contexto y los límites de la organización; la cláusula 4.1 del SGEn alimenta precisamente esa entrada de la auditoría energética.",
      documentedEvidence: "Matriz DOFA energética / Análisis de contexto (Etapa 1 – Diagnóstico, Guía RECIEE-UPME-ONUDI 2019).",
      priority: "Alta"
    },
    {
      id: "gap-4.2",
      clause: "4.2",
      chapter: "4. Contexto de la organización",
      clauseTitle: "Comprensión de las necesidades y expectativas de las partes interesadas",
      pdca: "Planear",
      groupRequirement: "La organización debe determinar las partes interesadas pertinentes al SGEn, sus requisitos pertinentes y cuáles de ellos aborda mediante el SGEn.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No existe un registro de partes interesadas. Se desconocen formalmente los requisitos energéticos de clientes OEM (exigencias de sostenibilidad y huella de carbono), de la autoridad ambiental, del operador de red (límites de FP), de los 60 empleados y de la alta dirección. Los recargos por bajo factor de potencia (FP 0.48) evidencian requisitos regulatorios incumplidos que nadie gestiona.",
      actionProposal: "Construir un Registro de Partes Interesadas con sus requisitos (regulatorios, contractuales, internos) y priorizar los que se traducen en requisitos legales energéticos o en compromisos de cliente. Vincularlos a la matriz de cumplimiento legal (9.1.2) y al presupuesto de energía.",
      iso50002Relation: "ISO 50002 5.2 (contacto inicial con el auditado) exige identificar a las partes y sus expectativas sobre confidencialidad, alcance y entrega de resultados; el registro de partes interesadas del SGEn facilita esta etapa.",
      documentedEvidence: "Registro de partes interesadas y sus requisitos (formato de planificación del SGEn).",
      priority: "Alta"
    },
    {
      id: "gap-4.3",
      clause: "4.3",
      chapter: "4. Contexto de la organización",
      clauseTitle: "Determinación del alcance del sistema de gestión de la energía",
      pdca: "Planear",
      groupRequirement: "La organización debe determinar los límites y la aplicabilidad del SGEn para establecer su alcance, y debe conservar esta información documentada; el alcance no puede excluir actividades que afecten el desempeño energético.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No hay SGEn, por tanto no existe alcance definido ni documentado. Tampoco se han delimitado los límites físicos (nave de 3.000 m², 2 turnos) ni los límites organizacionales del control energético. Sin alcance, no es posible delimitar los 229,950 MJ/mes que debería gobernar el sistema.",
      actionProposal: "Definir y documentar el alcance del SGEn cubriendo la nave industrial de 3.000 m², los 2 turnos, todos los portadores (electricidad 136,800 MJ/mes y gas natural 93,150 MJ/mes) y todos los procesos productivos; declarar explícitamente cualquier exclusión justificada.",
      iso50002Relation: "ISO 50002 5.3 (definición del alcance y los límites de la auditoría energética) es el equivalente puntual: el alcance del SGEn define los límites que la auditoría energética debe cubrir para ser útil.",
      documentedEvidence: "Documento de alcance y límites del SGEn (con organigrama energético de procesos/áreas).",
      priority: "Alta"
    },
    {
      id: "gap-4.4",
      clause: "4.4",
      chapter: "4. Contexto de la organización",
      clauseTitle: "Sistema de gestión de la energía",
      pdca: "Planear",
      groupRequirement: "La organización debe establecer, implementar, mantener y mejorar continuamente un SGEn, incluidos los procesos necesarios y sus interacciones, de acuerdo con los requisitos de esta norma.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No existe SGEn alguno: no hay política, procedimientos, indicadores ni estructura documental. La energía se administra como gasto operativo (COP ~479 M/año) y no como recurso gestionado. El nivel de preparación global estimado es de apenas 5,6% frente a los requisitos de la norma.",
      actionProposal: "Diseñar e implementar un SGEn por fases PHVA (Planear-Hacer-Verificar-Actuar) partiendo de la revisión energética (6.3) y de la línea base (6.5), alineado a la certificación NTC-ISO 50001:2019 y apoyado en la auditoría energética ISO 50002 como diagnóstico de arranque.",
      iso50002Relation: "Relación indirecta: ISO 50002 es una auditoría energética puntual (no un sistema de gestión). La cláusula 4.4 del SGEn es el marco permanente dentro del cual los hallazgos de la auditoría ISO 50002 se convierten en acciones sostenibles.",
      documentedEvidence: "Manual del SGEn y mapa de procesos PHVA (referencia: Guía RECIEE 2019, Estructura del SGEn).",
      priority: "Crítica"
    },

    /* ------------------------------ CAPÍTULO 5 --------------------------- */
    {
      id: "gap-5.1",
      clause: "5.1",
      chapter: "5. Liderazgo",
      clauseTitle: "Liderazgo y compromiso",
      pdca: "Planear",
      groupRequirement: "La alta dirección debe demostrar liderazgo y compromiso con respecto al SGEn asegurando la integración de los requisitos en los procesos de negocio, asignando recursos y promoviendo la mejora continua del desempeño energético.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "La alta dirección no ha manifestado compromiso formal con la gestión de la energía: no ha aprobado política, no ha designado un representante de la dirección ni ha asignado presupuesto específico. Las decisiones energéticas se limitan al pago mensual de las facturas (electricidad y gas) sin objetivos de mejora, a pesar de un potencial de ahorro del 16.4% (~COP 78.5 M/año).",
      actionProposal: "Lograr una carta de compromiso de la alta dirección, designar un representante de la dirección con autoridad, conformar un Comité de Energía y asignar un presupuesto inicial para el SGEn y la submedición. Presentar a gerencia el caso de negocio (ahorro 16.4%, TIR > 18%).",
      iso50002Relation: "ISO 50002 5.2 (contacto inicial) y el principio de 4.x requieren autorización y apoyo de la alta dirección para acceder a datos y garantizar la disponibilidad del personal; el compromiso de 5.1 habilita esa colaboración.",
      documentedEvidence: "Acta de compromiso gerencial y Acta de constitución del Comité de Energía.",
      priority: "Crítica"
    },
    {
      id: "gap-5.2",
      clause: "5.2",
      chapter: "5. Liderazgo",
      clauseTitle: "Política energética",
      pdca: "Planear",
      groupRequirement: "La alta dirección debe establecer una política energética que sea apropiada al propósito de la organización, incluya el compromiso de mejora continua del desempeño energético y el cumplimiento de requisitos legales, y esté documentada y comunicada.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No existe política energética. En consecuencia no hay un marco de compromiso para la mejora del desempeño energético ni para el cumplimiento legal (recargo por FP 0.48, THD 18%). Los 60 empleados no conocen ningún compromiso corporativo en materia de energía.",
      actionProposal: "Redactar, aprobar y divulgar una Política Energética que incluya compromisos medibles (reducir 16.4% el consumo, corregir FP a ≥0.92, capacitar al 100% del personal) y que sea firmada por la alta dirección y publicada en la planta.",
      iso50002Relation: "ISO 50002 5.4 (objetivos de la auditoría) recomienda alinear los objetivos del diagnóstico con la política energética de la organización; su ausencia obliga a definir objetivos ad hoc, menos estratégicos.",
      documentedEvidence: "Política energética documentada, firmada y difundida (cartelera, inducción).",
      priority: "Crítica"
    },
    {
      id: "gap-5.3",
      clause: "5.3",
      chapter: "5. Liderazgo",
      clauseTitle: "Roles, responsabilidades y autoridades en la organización",
      pdca: "Planear",
      groupRequirement: "La alta dirección debe asegurar que se asignen y comuniquen las responsabilidades y autoridades para los roles pertinentes al SGEn, incluida la responsabilidad de reportar el desempeño del SGEn a la alta dirección.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No hay responsables designados para la gestión energética: nadie es dueño del dato de consumo, del mantenimiento de compresores (28% de fugas) ni de la corrección del factor de potencia (FP 0.48). No existe un rol que reporte desempeño energético a la gerencia.",
      actionProposal: "Definir una Matriz RACI energética asignando: (i) Representante de la Dirección, (ii) Coordinador de Energía, (iii) responsables de área por proceso (hornos, compresores, soldadura, prensas) y (iv) un equipo de submedición y reporte. Comunicar formalmente las autoridades.",
      iso50002Relation: "ISO 50002 5.4 (equipo auditor y roles) y Anexo A.6 (competencia) definen roles para el diagnóstico; la cláusula 5.3 institucionaliza roles permanentes equivalentes dentro de la planta.",
      documentedEvidence: "Matriz de roles, responsabilidades y autoridades (RACI energético) aprobada.",
      priority: "Crítica"
    },

    /* ------------------------------ CAPÍTULO 6 --------------------------- */
    {
      id: "gap-6.1",
      clause: "6.1",
      chapter: "6. Planificación",
      clauseTitle: "Acciones para abordar riesgos y oportunidades",
      pdca: "Planear",
      groupRequirement: "La organización debe determinar los riesgos y oportunidades relacionados con el desempeño energético y el SGEn, y planificar acciones para abordarlos, integrándolas en los procesos del SGEn.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No se han identificado riesgos (p. ej. volatilidad del precio del gas, recargo por bajo FP, obsolescencia de motores IE1/IE2) ni oportunidades (incentivos Ley 1715/2014 y Res. UPME 463/2018, recuperación de calor en hornos). El recargo por FP 0.48 es un riesgo materializado y no gestionado.",
      actionProposal: "Elaborar una Matriz de Riesgos y Oportunidades energéticas con probabilidad/impacto, priorizando: penalización por FP, fugas de aire comprimido (28%), dependencia de gas natural y acceso a incentivos tributarios. Definir acciones y responsables.",
      iso50002Relation: "ISO 50002 5.6.1 (recopilación de datos) y 5.7 (análisis) proveen la evidencia que permite valorar riesgos y oportunidades; las oportunidades de ahorro detectadas en la auditoría alimentan esta matriz.",
      documentedEvidence: "Matriz de riesgos y oportunidades energéticas (con criterios de evaluación).",
      priority: "Alta"
    },
    {
      id: "gap-6.2",
      clause: "6.2",
      chapter: "6. Planificación",
      clauseTitle: "Objetivos de la energía, metas de la energía y planificación para lograrlos",
      pdca: "Planear",
      groupRequirement: "La organización debe establecer objetivos energéticos en las funciones y niveles pertinentes, coherentes con la política, medibles y con plazos; y debe planificar cómo lograrlos (recursos, responsables, indicadores).",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No hay objetivos ni metas energéticas (p. ej. reducir consumo específico de kWh/t, corregir FP, recuperar calor). Sin objetivos no existe el Plan de Acción (Tabla 12, Guía RECIEE p. 67) ni se materializa el potencial de ahorro del 16.4% (~COP 78.5 M/año).",
      actionProposal: "Definir 3–4 objetivos energéticos medibles (reducir 16.4% el consumo total, llevar FP de 0.48 a ≥0.92, reducir 28% de fugas de aire a <8%, recuperar ≥15% del calor de hornos) y desplegarlos en un Plan de Acción con presupuesto y responsables.",
      iso50002Relation: "ISO 50002 5.7 (análisis de datos y oportunidades) y 7.x (informe de auditoría) entregan las oportunidades priorizadas que se convierten en objetivos; el informe de auditoría es la fuente natural de las metas.",
      documentedEvidence: "Tabla de objetivos/metas/IDEn + Plan de Acción (Tabla 12, Guía RECIEE 2019, p. 67).",
      priority: "Alta"
    },
    {
      id: "gap-6.3",
      clause: "6.3",
      chapter: "6. Planificación",
      clauseTitle: "Revisión energética",
      pdca: "Planear",
      groupRequirement: "La organización debe desarrollar y documentar una revisión energética basada en datos medidos que determine el uso y consumo de la energía, identifique los usos significativos de la energía (USE), sus variables relevantes y las oportunidades de mejora (OEM).",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No se ha realizado revisión energética ni balance energético. Se desconoce la distribución real de los 229,950 MJ/mes entre procesos; no se han identificado formalmente los USE (hornos 43.95%, soldadura 17.85%, aire comprimido 16.36%, prensas 14.28%) ni priorizado oportunidades. Sin este requisito (brecha Nº 1) es imposible sustentar LBEn, IDEn u objetivos.",
      actionProposal: "Ejecutar una revisión energética conforme a ISO 50002 (nivel Tipo 2): campaña de medición, balance energético multi-portador, diagrama de Sankey, identificación y priorización de USE y de oportunidades de mejora del desempeño (OEM) con su potencial de ahorro.",
      iso50002Relation: "Brecha Nº 1 — vínculo directo con ISO 50002 5.4, 5.6, 5.7 y Anexo A (Tabla A.1, Tipo 2): la revisión energética del SGEn equivale a una auditoría energética interna; comparte balance energético e identificación de USE.",
      documentedEvidence: "Informe de Revisión Energética + Balance energético + Diagrama de Sankey (Guía RECIEE 2019 / Guía GIZ 2019).",
      priority: "Crítica"
    },
    {
      id: "gap-6.4",
      clause: "6.4",
      chapter: "6. Planificación",
      clauseTitle: "Indicadores de desempeño energético (IDEn)",
      pdca: "Planear",
      groupRequirement: "La organización debe determinar y mantener IDEn adecuados para medir y vigilar el desempeño energético, basados en la revisión energética y en la naturaleza del uso y consumo.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No existen IDEn (consumo específico kWh/t, MJ/t, m³ gas/t, factor de potencia, THD). Solo se dispone del consumo agregado mensual (38,000 kWh y 2,500 m³). Sin IDEn no es posible evaluar si las mejoras impactan el desempeño ni reportar el avance frente a las metas.",
      actionProposal: "Definir IDEn por proceso y portador: kWh/t y m³ gas/t (horno), kWh/m³ de aire comprimido, FP y THD (soldadura), kWh/pieza (prensas) y kWh/m² (iluminación); normalizados por la producción equivalente (~125 t/mes) según Guía RECIEE 2019.",
      iso50002Relation: "Brecha Nº 2 — ISO 50002 5.7.2 (análisis de datos, indicadores y balance por portador) y Anexo A.7 (plan de medición) generan los IDEn; la auditoría energética aporta la base técnica para definirlos.",
      documentedEvidence: "Tablero de IDEn (consumo específico por proceso y portador) — Guía RECIEE 2019.",
      priority: "Crítica"
    },
    {
      id: "gap-6.5",
      clause: "6.5",
      chapter: "6. Planificación",
      clauseTitle: "Línea de base energética (LBEn)",
      pdca: "Planear",
      groupRequirement: "La organización debe establecer una LBEn utilizando la información de la revisión energética, considerando un periodo de datos adecuado y normalizando cuando las variables relevantes cambien significativamente.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No existe LBEn. Se dispone de 12 meses de facturas agregadas, pero no se han correlacionado con la producción (~125 t/mes) ni normalizado. Sin LBEn no es posible cuantificar ahorros (p. ej. los 2,300 kWh/mes y 170 m³/mes de ahorro operacional identificables por regresión) ni verificar el desempeño.",
      actionProposal: "Construir una LBEn por regresión lineal (energía vs producción) según la metodología ASNM/regresión de UPME 2007: E_elec = 212.0·P + 11,500 (R²=0.914) y E_gas = 14.8·P + 650 (R²=0.892), con su Línea Meta (RECIEE p. 69) para cuantificar la mejora.",
      iso50002Relation: "Brecha Nº 2 — ISO 50002 5.7.2 (análisis estadístico/regresión de datos históricos) es la base metodológica de la LBEn; el periodo de 12 meses coincide con el horizonte recomendado en Anexo A.7.",
      documentedEvidence: "LBEn con regresión lineal y Línea Meta (Gráfica E vs Producción) — UPME 2007 / Guía RECIEE 2019 p. 69.",
      priority: "Crítica"
    },
    {
      id: "gap-6.6",
      clause: "6.6",
      chapter: "6. Planificación",
      clauseTitle: "Planificación de la recopilación de los datos de la energía",
      pdca: "Planear",
      groupRequirement: "La organización debe planificar y mantener la recopilación de los datos necesarios para demostrar la mejora del desempeño energético, definiendo qué medir, cómo, cuándo y quién, y conservando la información documentada.",
      applicationLevel: "Parcial",
      complianceLevel: "Cumple parcialmente",
      complianceScore: 50,
      finding: "Existe una recopilación mensual agregada de facturas (38,000 kWh y 2,500 m³) a partir de un único medidor principal de energía y un medidor de gas, pero NO hay plan formal de recopilación: no se definen frecuencias, responsables, equipos de medición, ni asignación del consumo a USEs. No se registra la producción para normalizar.",
      actionProposal: "Formalizar un Plan de Medición y Recopilación de Datos que especifique: qué medir (energía activa, FP, THD, gas, producción en t), dónde (submedición por proceso/área), con qué frecuencia (diaria/mensual), quién y con qué equipos verificados; conservando registros trazables.",
      iso50002Relation: "ISO 50002 5.5 (plan de medición), 5.6 (recopilación de datos y equipos) y Anexo A.7 (plan de medición) definen exactamente el contenido del plan de recopilación de datos que el SGEn requiere.",
      documentedEvidence: "Plan de medición y recopilación de datos (frecuencia, responsables, equipos) — Guía RECIEE 2019.",
      priority: "Crítica"
    },

    /* ------------------------------ CAPÍTULO 7 --------------------------- */
    {
      id: "gap-7.1",
      clause: "7.1",
      chapter: "7. Apoyo",
      clauseTitle: "Recursos",
      pdca: "Hacer",
      groupRequirement: "La organización debe determinar y proporcionar los recursos necesarios para el establecimiento, implementación, mantenimiento y mejora del SGEn y del desempeño energético.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No hay presupuesto asignado a gestión energética: no se han adquirido submedidores, VFD, motores IE3/IE4, banco de condensadores ni equipos de medición. El único 'recurso' es el pago de facturas (~COP 39.9 M/mes), lo que impide capturar el potencial de ahorro del 16.4%.",
      actionProposal: "Asignar un presupuesto CAPEX/OPEX para: red de submedición, corrección de FP, VFD en compresor, motores eficientes y capacitación. Financiar parcialmente con los incentivos de Ley 1715/2014 y Res. UPME 463/2018 (deducción 50%, exclusión IVA, depreciación acelerada).",
      iso50002Relation: "ISO 50002 5.4 (recursos para el equipo auditor) y 6.x (equipos de medición) muestran que el diagnóstico también exige recursos; el SGEn los institucionaliza de forma permanente.",
      documentedEvidence: "Presupuesto de energía (CAPEX/OPEX) y plan de adquisición de medidores/equipos.",
      priority: "Alta"
    },
    {
      id: "gap-7.2",
      clause: "7.2",
      chapter: "7. Apoyo",
      clauseTitle: "Competencia",
      pdca: "Hacer",
      groupRequirement: "La organización debe determinar la competencia necesaria de las personas que realizan trabajos que afectan el desempeño energético y el SGEn, y asegurar que sean competentes con base en educación, formación o experiencia, conservando evidencia.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No existe matriz de competencias ni programa de formación en energía. Los 60 empleados de los 2 turnos operan hornos, compresores, soldadura y prensas sin criterios de eficiencia energética; se desconoce el impacto de operar con 28% de fugas o FP 0.48. No hay evidencia de competencia del personal clave.",
      actionProposal: "Definir la Matriz de Competencias energéticas por rol y ejecutar un Programa de Capacitación en 2 turnos (60 empleados) sobre: operación eficiente de hornos, detección de fugas de aire, interpretación de FP/THD, registro de datos e IDEn; conservando certificados de formación.",
      iso50002Relation: "Brecha Nº 3 — ISO 50002 4.5 (principio de competencia) y Anexo A.6 (competencia del equipo auditor) exigen personal competente; la cláusula 7.2 extiende esta exigencia a todo el personal que afecta la energía.",
      documentedEvidence: "Matriz de competencias + Programa de capacitación (60 empleados, 2 turnos) con registros de asistencia.",
      priority: "Crítica"
    },
    {
      id: "gap-7.3",
      clause: "7.3",
      chapter: "7. Apoyo",
      clauseTitle: "Toma de conciencia",
      pdca: "Hacer",
      groupRequirement: "La organización debe asegurar que las personas tomen conciencia de la política energética, su contribución al SGEn, los beneficios de la mejora del desempeño energético y las consecuencias de no cumplir los requisitos.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No hay campañas de sensibilización ni comunicación de la política (inexistente). El personal no es consciente de que el consumo equivale a ~COP 39.9 M/mes ni del impacto de sus decisiones operativas (dejar el compresor presurizado, marcha en vacío del 35% en prensas).",
      actionProposal: "Implementar un Programa de Toma de Conciencia: divulgación de la política, carteleras con consumos e IDEn, talleres por turno y reconocimiento de buenas prácticas; medir la percepción antes/después.",
      iso50002Relation: "ISO 50002 4.5 (transparencia y comunicación) y 5.2 (contacto inicial e involucramiento del personal) resaltan que el compromiso del personal es condición para un diagnóstico fiable; el SGEn lo sistematiza.",
      documentedEvidence: "Programa de toma de conciencia y registro de sensibilización (charlas por turno).",
      priority: "Crítica"
    },
    {
      id: "gap-7.4",
      clause: "7.4",
      chapter: "7. Apoyo",
      clauseTitle: "Comunicación",
      pdca: "Hacer",
      groupRequirement: "La organización debe determinar las comunicaciones internas y externas pertinentes al SGEn (qué, cuándo, a quién, cómo) y asegurar que quienes lo hacen son competentes.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No existe plan de comunicación energética. Los resultados del consumo, las metas o los logros no se comunican internamente (turnos) ni externamente (clientes, operador de red). Tampoco se comunica el desempeño de FP/THD, lo que perpetúa los recargos.",
      actionProposal: "Definir un Plan de Comunicación energética: reporte mensual interno de consumos e IDEn por área, comunicación a gerencia (revisión por la dirección) y comunicación externa de compromisos (clientes, entidad reguladora) cuando aplique.",
      iso50002Relation: "ISO 50002 4.5 (transparencia) y 7.x (informe de auditoría y comunicación de resultados) definen los principios de comunicación que el SGEn institucionaliza en la cláusula 7.4.",
      documentedEvidence: "Plan de comunicación energética (matriz qué/cuándo/a quién/cómo).",
      priority: "Media"
    },
    {
      id: "gap-7.5",
      clause: "7.5",
      chapter: "7. Apoyo",
      clauseTitle: "Información documentada",
      pdca: "Hacer",
      groupRequirement: "El SGEn debe incluir la información documentada requerida por la norma y la que la organización determine necesaria; debe controlarse su creación, actualización, distribución, acceso, conservación y disposición.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "Solo se conservan facturas de servicios públicos sin control documental. No hay procedimiento de control de documentos/registros: no existen formatos de política, revisión energética, LBEn, IDEn, planes de acción, ni trazabilidad de los datos. La información energética está dispersa y sin versionamiento.",
      actionProposal: "Establecer un Procedimiento de Control de Información Documentada y un Listado Maestro de documentos/registros del SGEn (política, revisión energética, LBEn, IDEn, planes, NC/AC), con responsables, versiones, retención y disposición.",
      iso50002Relation: "ISO 50002 7.x (informe de auditoría energética como información documentada) y 6.x (registros de medición) generan los registros que el SGEn debe controlar bajo 7.5.",
      documentedEvidence: "Procedimiento de control documental + Listado maestro de documentos y registros.",
      priority: "Alta"
    },

    /* ------------------------------ CAPÍTULO 8 --------------------------- */
    {
      id: "gap-8.1",
      clause: "8.1",
      chapter: "8. Operación",
      clauseTitle: "Planificación y control operacional",
      pdca: "Hacer",
      groupRequirement: "La organización debe planificar, implementar y controlar los procesos relacionados con los USE mediante criterios operacionales, controlándolos y comunicándolos, incluyendo mantenimiento, y manteniendo información documentada.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No existen criterios de control operacional para los USE: hornos operan sin control de relación aire/combustible ni recuperación de calor; el compresor de 40 HP trabaja con 28% de fugas y sobrepresión; la soldadura opera con FP 0.48 y THD 18% sin corrección; las prensas presentan 35% de marcha en vacío entre lotes.",
      actionProposal: "Definir criterios operacionales por USE: setpoints de temperatura y relación aire/combustible en hornos, presión mínima del sistema de aire (reducir sobrepresión y reparar fugas), corrección de FP y filtrado de armónicos en soldadura, y apagado automático de prensas en vacío.",
      iso50002Relation: "Brecha Nº 3 — ISO 50002 5.6.1 (levantamiento de datos operativos) y 5.7 (análisis) identifican las ineficiencias operativas que el SGEn debe controlar mediante 8.1.",
      documentedEvidence: "Procedimientos operativos y criterios de control por USE (hornos, compresor, soldadura, prensas).",
      priority: "Crítica"
    },
    {
      id: "gap-8.2",
      clause: "8.2",
      chapter: "8. Operación",
      clauseTitle: "Diseño",
      pdca: "Hacer",
      groupRequirement: "Al diseñar instalaciones, equipos o procesos nuevos o modificados que afecten significativamente el desempeño energético, la organización debe considerar la mejora del desempeño energético y los criterios operacionales.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No se incorporan criterios energéticos en el diseño o modificación de equipos: las ampliaciones/renovaciones de líneas no evalúan eficiencia (motores IE3/IE4, VFD, recuperación de calor). Las inversiones se deciden por costo inicial sin análisis de costo de ciclo de vida.",
      actionProposal: "Incluir criterios energéticos en el proceso de diseño (eficiencia mínima IE3/IE4, disponibilidad de VFD, recuperación de calor en hornos, iluminación LED) y exigir un análisis de costo de ciclo de vida antes de aprobar modificaciones.",
      iso50002Relation: "ISO 50002 7.x (recomendaciones de mejora del informe) alimenta las decisiones de diseño; el SGEn exige que dichas mejoras se consideren en 8.2 al momento de diseñar.",
      documentedEvidence: "Lista de verificación de diseño energético / criterios de eco-diseño y costo de ciclo de vida.",
      priority: "Media"
    },
    {
      id: "gap-8.3",
      clause: "8.3",
      chapter: "8. Operación",
      clauseTitle: "Adquisición",
      pdca: "Hacer",
      groupRequirement: "Al adquirir productos y servicios que afecten significativamente el desempeño energético, la organización debe informar a los proveedores que su desempeño será evaluado y establecer criterios de adquisición considerando el desempeño energético.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "Las compras de energía, equipos y servicios no consideran el desempeño energético: no se exige eficiencia a proveedores de motores, compresores ni servicios de mantenimiento. Se compran repuestos y equipos por precio sin especificación de eficiencia, perpetuando tecnologías ineficientes (IE1/IE2).",
      actionProposal: "Definir un Procedimiento de Compras con criterios energéticos (eficiencia mínima, VFD, LED, quemadores eficientes) e informar a los proveedores que su desempeño energético será evaluado; incluir cláusulas de eficiencia en contratos.",
      iso50002Relation: "ISO 50002 5.6 (calidad de datos y equipos de medición) y Anexo A.7 (especificación de equipos) orientan la adquisición de instrumentación; el SGEn extiende el criterio a todas las compras que afectan la energía.",
      documentedEvidence: "Procedimiento de compras con criterios de desempeño energético + evaluación de proveedores.",
      priority: "Alta"
    },

    /* ------------------------------ CAPÍTULO 9 --------------------------- */
    {
      id: "gap-9.1.1",
      clause: "9.1.1",
      chapter: "9. Evaluación del desempeño",
      clauseTitle: "Seguimiento, medición, análisis y evaluación del desempeño energético y del SGEn — Generalidades",
      pdca: "Verificar",
      groupRequirement: "La organización debe hacer seguimiento, medir, analizar y evaluar su desempeño energético y el SGEn, determinando qué se necesita medir, los métodos, los criterios de evaluación, cuándo y la precisión/repetibilidad de los equipos de medición.",
      applicationLevel: "Parcial",
      complianceLevel: "Cumple parcialmente",
      complianceScore: 50,
      finding: "Se realiza lectura mensual del medidor principal de energía (38,000 kWh) y del medidor de gas (2,500 m³), archivando facturas. Sin embargo, NO hay seguimiento del desempeño energético contra IDEn/LBEn (inexistentes), no hay submedición por proceso/área, no se verifica la precisión de los medidores ni se analizan desviaciones (CUSUM/IBEn).",
      actionProposal: "Establecer un sistema de seguimiento y medición: verificación de medidores, submedición por USE, registro mensual de energía y producción, cálculo de IDEn y desviaciones (CUSUM/IBEn) y análisis periódico del desempeño energético.",
      iso50002Relation: "Brecha Nº 2 — ISO 50002 5.5 (plan de medición), 5.6 (recopilación y equipos) y 5.7.2 (análisis) definen el ciclo medir-analizar-evaluar que el SGEn mantiene de forma continua en 9.1.1.",
      documentedEvidence: "Plan de medición + registros de consumo y producción (datos mensuales) + tablero de IDEn.",
      priority: "Crítica"
    },
    {
      id: "gap-9.1.2",
      clause: "9.1.2",
      chapter: "9. Evaluación del desempeño",
      clauseTitle: "Evaluación del cumplimiento de los requisitos legales y otros requisitos",
      pdca: "Verificar",
      groupRequirement: "La organización debe evaluar periódicamente el cumplimiento de los requisitos legales y otros requisitos relacionados con la eficiencia energética, el uso y consumo de la energía y el SGEn, y conservar la información documentada de los resultados.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No existe matriz de requisitos legales energéticos ni evaluación de cumplimiento. Se desconocen obligaciones como el límite de factor de potencia (incumplido: FP 0.48 genera recargo), la Ley 1715/2014 y la Res. UPME 463/2018, y posibles obligaciones de auditoría energética. No hay evidencia de evaluación periódica.",
      actionProposal: "Construir una Matriz de Requisitos Legales energéticos (Ley 1715/2014, Res. UPME 463/2018, regulación de FP y calidad de potencia) y programar evaluaciones periódicas de cumplimiento con evidencia documentada y acciones ante desvíos.",
      iso50002Relation: "ISO 50002 5.6.1 (recopilación de datos de cumplimiento) y 6.x (verificación) consideran el marco legal; en varios países la auditoría energética es en sí un requisito legal que el SGEn debe vigilar en 9.1.2.",
      documentedEvidence: "Matriz de requisitos legales energéticos + registro de evaluación de cumplimiento.",
      priority: "Alta"
    },
    {
      id: "gap-9.2",
      clause: "9.2",
      chapter: "9. Evaluación del desempeño",
      clauseTitle: "Auditoría interna",
      pdca: "Verificar",
      groupRequirement: "La organización debe llevar a cabo auditorías internas del SGEn a intervalos planificados para verificar su conformidad con la norma y su implementación y mantenimiento eficaces, conservando información documentada.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No se realizan auditorías internas del SGEn (no existe SGEn). La única 'auditoría' posible sería la energética (ISO 50002), pero no hay programa, alcance ni criterios definidos, ni auditores formados.",
      actionProposal: "Definir un Programa de Auditoría Interna del SGEn (frecuencia, alcance, criterios, auditores competentes e independientes) y ejecutar la primera auditoría interna tras 6–12 meses de implementación del sistema.",
      iso50002Relation: "Relación EXCLUSIVA del SGEn: la Cláusula 1 (Alcance) de ISO 50002 excluye explícitamente las auditorías de sistemas de gestión de la energía (SGEn). ISO 50002 cubre la 'auditoría energética' (diagnóstico), mientras que 9.2 regula la auditoría del propio sistema de gestión.",
      documentedEvidence: "Programa y plan de auditoría interna del SGEn + informes de auditoría.",
      priority: "Media"
    },
    {
      id: "gap-9.3",
      clause: "9.3",
      chapter: "9. Evaluación del desempeño",
      clauseTitle: "Revisión por la dirección",
      pdca: "Verificar",
      groupRequirement: "La alta dirección debe revisar el SGEn a intervalos planificados, considerando entradas (estado de acciones, desempeño energético, IDEn, cumplimiento legal, oportunidades) y generando salidas (decisiones y acciones de mejora), conservando información documentada.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "La alta dirección no revisa el desempeño energético ni el SGEn. No existen actas de revisión, ni análisis de entradas (desempeño, IDEn, LBEn, cumplimiento legal, oportunidades de ahorro del 16.4%) ni decisiones de salida.",
      actionProposal: "Instaurar una Revisión por la Dirección semestral con agenda definida (desempeño energético vs LBEn/IDEn, estado de planes de acción, cumplimiento legal, oportunidades y recursos) y actas con decisiones y responsables.",
      iso50002Relation: "ISO 50002 7.x (informe de auditoría) es una entrada clave para la revisión por la dirección; sin embargo la revisión por la dirección en sí es exclusiva del SGEn (no existe en una auditoría energética puntual).",
      documentedEvidence: "Acta de revisión por la dirección (formato entradas/salidas) con decisiones.",
      priority: "Alta"
    },

    /* ------------------------------ CAPÍTULO 10 -------------------------- */
    {
      id: "gap-10.1",
      clause: "10.1",
      chapter: "10. Mejora",
      clauseTitle: "No conformidad y acción correctiva",
      pdca: "Actuar",
      groupRequirement: "Al ocurrir una no conformidad, la organización debe reaccionar, evaluar la necesidad de acciones para eliminar la causa, implementarlas, revisar su eficacia y actualizar los riesgos y oportunidades, conservando información documentada.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No existe proceso de no conformidades ni acciones correctivas. Desviaciones recurrentes (FP 0.48, 28% de fugas, THD 18%, 35% de marcha en vacío, consumos por encima de la línea meta) se aceptan sin análisis de causa raíz ni corrección, lo que perpetúa el sobrecosto de ~COP 78.5 M/año.",
      actionProposal: "Implementar un Procedimiento de No Conformidad y Acción Correctiva (NC/AC): registro de desvíos frente a LBEn/IDEn, análisis de causa raíz (p. ej. 5 porqués), definición e implementación de correctivas y verificación de eficacia.",
      iso50002Relation: "Brecha Nº 3 — ISO 50002 7.x (recomendaciones del informe) origina acciones de mejora, pero el proceso sistemático de NC/AC (10.1) es exclusivo del SGEn; la auditoría energética entrega hallazgos, no el sistema de corrección.",
      documentedEvidence: "Formato de No Conformidad y Acción Correctiva (NC/AC) con trazabilidad.",
      priority: "Crítica"
    },
    {
      id: "gap-10.2",
      clause: "10.2",
      chapter: "10. Mejora",
      clauseTitle: "Mejora continua",
      pdca: "Actuar",
      groupRequirement: "La organización debe mejorar continuamente la idoneidad, adecuación y eficacia del SGEn y demostrar la mejora continua del desempeño energético.",
      applicationLevel: "No",
      complianceLevel: "No cumple",
      complianceScore: 0,
      finding: "No existe ciclo de mejora continua del desempeño energético. Sin revisión energética, LBEn, IDEn ni objetivos, no es posible demostrar mejora. El desempeño energético permanece estático (38,000 kWh/mes y 2,500 m³/mes) sin tendencia de reducción ni metas (16.4% sin capturar).",
      actionProposal: "Cerrar el ciclo PHVA: consolidar SGEn, LBEn e IDEn, ejecutar planes de acción, medir resultados, corregir desvíos (10.1) y revisar (9.3) para sostener la mejora continua; meta demostrable de reducción del 16.4% del consumo en 18–24 meses.",
      iso50002Relation: "ISO 50002 7.x (informe con plan de mejora) es el punto de partida de la mejora continua, pero el ciclo permanente de mejora (10.2) es propio del SGEn.",
      documentedEvidence: "Plan de mejora continua + seguimiento de indicadores y tendencias (CUSUM/IBEn).",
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
      title: "Ausencia de Revisión Energética formal, Balance Energético e identificación de Usos Significativos de la Energía (USE)",
      iso50001Clauses: ["6.3"],
      iso50002Clauses: ["5.4", "5.6", "5.7", "Anexo A (Tabla A.1 - Tipo 2)"],
      problemStatement: "La planta metalmecánica no dispone de una revisión energética formal: no conoce la distribución real de sus 229,950 MJ/mes (136,800 MJ de electricidad + 93,150 MJ de gas natural) entre procesos, no ha identificado los Usos Significativos de la Energía (hornos de tratamiento térmico 43.95%, celdas de soldadura 17.85%, aire comprimido 16.36% y prensas 14.28%) ni cuantificado sus pérdidas (gases de chimenea, radiación en paredes, 28% de fugas de aire, FP 0.48/THD 18%, 35% de marcha en vacío). La causa raíz es doble: (i) de gestión — ausencia de SGEn (4.4/5.1) que exija la planificación energética; y (ii) de ingeniería — inexistencia de balance energético multi-portador y de medición (solo un medidor principal). Sin este requisito habilitador, los IDEn (6.4), la LBEn (6.5) y los objetivos (6.2) carecen de sustento técnico, bloqueando todo el ciclo de mejora.",
      recommendedAction: "Contratar y ejecutar una auditoría energética conforme a ISO 50002 (nivel Tipo 2), con campaña de medición temporal y submedición, que produzca: (a) un balance energético multi-portador (electricidad + gas) con diagrama de Sankey, (b) el censo de carga y la identificación/priorización de USEs, y (c) el listado priorizado de Oportunidades de Mejora del desempeño (OEM) con potencial de ahorro; para luego institucionalizar esta revisión dentro del SGEn (6.3).",
      technicalJustification: "Según la Guía RECIEE-UPME-ONUDI 2019, la revisión energética es el requisito técnico central del ciclo de Planear: sin balance energético no es posible fijar LBEn ni IDEn confiables. La metodología de UPME 2007 (ASNM/regresión) permite construir la línea base energía-producción; el balance multi-portador de la Guía GIZ 2019 exige cuantificar cada portador y su conversión a uso útil vs pérdidas. El censo de carga de la planta muestra que el 78.2% de la energía se concentra en 3 sistemas (hornos + soldadura + aire comprimido), por lo que la revisión energética prioriza acciones de alto impacto y sustenta un ahorro potencial total de 16.4% (~37,712 MJ/mes, ~COP 78.5 M/año).",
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
          activity: "Identificación y priorización de Usos Significativos de la Energía (USE) y OEM",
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
        upmeIncentive: "Deducción especial de renta (hasta 50%) aplicable a servicios de consultoría e implementación de gestión eficiente de la energía, y exclusión de IVA para equipos de medición (Ley 1715/2014, Art. 11-13; Res. UPME 463/2018, Tabla 23 Guía RECIEE p. 130)."
      }
    },
    {
      id: "top-gap-2",
      rank: 2,
      title: "Registros mensuales agregados sin Plan de Submedición, Línea de Base Energética (LBEn) normalizada ni Indicadores de Desempeño Energético (IDEn)",
      iso50001Clauses: ["6.4", "6.5", "6.6", "9.1"],
      iso50002Clauses: ["5.5", "5.7.2", "Anexo A.7"],
      problemStatement: "La planta solo dispone de lecturas mensuales agregadas (38,000 kWh y 2,500 m³) de un único medidor principal, sin plan de submedición ni asignación del consumo a los USEs. No existe una LBEn normalizada que relacione la energía con la producción (~125 t/mes, rango 95–155 t/mes), por lo que es imposible distinguir el efecto de la variación de producción del efecto de la gestión: un mes con mayor consumo puede deberse a mayor producción o a mayor ineficiencia, y nadie lo distingue. Tampoco existen IDEn (kWh/t, m³ gas/t, FP, THD) que permitan vigilar y reportar el desempeño. Las causas raíz son la ausencia de instrumentación (submedición) y la falta de analítica energética (regresión ASNM/IBEn-CUSUM), sumado a la ausencia del SGEn (6.4–6.6). Consecuencia: no hay verificación de ahorros ni control de gestión, y las oportunidades (2,300 kWh/mes y 170 m³/mes de ahorro operacional por réplica de los mejores turnos históricos) quedan sin detectar.",
      recommendedAction: "Implementar una red de submedición por proceso/área y construir la LBEn normalizada por regresión lineal (energía vs producción) con su Línea Meta (RECIEE p. 69), definiendo IDEn por USE y un plan de recopilación de datos (6.6) con seguimiento continuo mediante IBEn y CUSUM (9.1).",
      technicalJustification: "La metodología de regresión de UPME 2007 (ASNM) permite separar el consumo fijo (E0) del variable (m·P): para electricidad E_elec = 212.0·P + 11,500 kWh/mes (R²=0.914) y para gas E_gas = 14.8·P + 650 m³/mes (R²=0.892). La Línea Meta (E_meta_elec = 208.5·P + 9,200) revela un ahorro fijo de 2,300 kWh/mes solo por replicar los mejores turnos históricos; para gas, la meta (14.2·P + 480) revela 170 m³/mes. La Guía RECIEE 2019 (Tabla 12, p. 67 y p. 69) exige submedición para que la LBEn y los IDEn sean trazables, y la Guía GIZ 2019 refuerza el balance multi-portador con datos submedidos. El seguimiento CUSUM/IBEn permite detectar desviaciones tempranas y disparar acciones correctivas (10.1).",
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
          description: "Definir IDEn por USE (kWh/t, m³ gas/t, kWh/m³ aire comprimido, FP, THD, kWh/m²) y trazar la Línea Meta (RECIEE p. 69) para electricidad (208.5·P+9,200) y gas (14.2·P+480), fijando metas de reducción del consumo específico.",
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
          activity: "Seguimiento continuo con IBEn y CUSUM y análisis de desviaciones",
          description: "Calcular mensualmente el Índice Base 100 (IBEn) y el CUSUM de desviación acumulada frente a la LBEn, para detectar tendencias anómalas y disparar análisis de causa raíz y acciones correctivas (10.1).",
          responsible: "Coordinador de Energía",
          timeline: "Mes 6 en adelante",
          resources: "Tablero de indicadores y rutina mensual de análisis",
          verificationMethod: "Reportes mensuales de IBEn/CUSUM y actas de análisis",
          evaluationEnPI: "Desviación acumulada CUSUM controlada; ahorro verificado vs Línea Meta",
          budgetCOP: 1000000
        }
      ],
      expectedImpact: {
        energySavingsPerMonth: 15200,
        costSavingsPctOfOpex: 6.6,
        paybackMonths: 30,
        vanCOP: 96000000,
        tirPct: 24.8,
        upmeIncentive: "Exclusión de IVA y deducción especial de renta (50%) para sistema de submedición y equipos de gestión eficiente de la energía; depreciación acelerada para instrumentación (Ley 1715/2014; Res. UPME 463/2018)."
      }
    },
    {
      id: "top-gap-3",
      rank: 3,
      title: "Vacío de Gobernanza (Política y Comité), Capacitación en los 2 turnos (60 empleados) y Control Operacional / Acciones Correctivas en los USEs",
      iso50001Clauses: ["5.2", "5.3", "7.2", "7.3", "8.1", "10.1"],
      iso50002Clauses: ["4.2", "4.5", "5.6.1", "Anexo A.6"],
      problemStatement: "No existe gobernanza energética: sin política (5.2) ni roles/responsabilidades (5.3), nadie es dueño del desempeño energético. Los 60 empleados de los 2 turnos no han recibido formación en eficiencia energética (7.2/7.3), por lo que operan los USEs sin criterios: el compresor de 40 HP mantiene 28% de fugas y sobrepresión, la soldadura opera con FP 0.48 y THD 18% (generando recargo y pérdidas), y las prensas registran 35% de marcha en vacío entre lotes. No hay control operacional (8.1) ni proceso de no conformidades/acciones correctivas (10.1), de modo que estas ineficiencias persisten indefinidamente. La causa raíz es la ausencia de un sistema de gestión que institucionalice la responsabilidad y la competencia; el resultado es que el potencial técnico detectado (16.4% = ~37,712 MJ/mes) no puede sostenerse sin personas formadas y procesos de control.",
      recommendedAction: "Establecer la gobernanza energética (política, comité y matriz RACI), ejecutar un programa de capacitación en los 2 turnos para los 60 empleados, y desplegar criterios de control operacional y un sistema de NC/AC sobre los USEs, cerrando el ciclo PHVA (Actuar).",
      technicalJustification: "La Guía BCIE/GIZ 2015 establece que el factor de potencia debe mantenerse ≥0.92 y la distorsión armónica (THD) <5% para evitar recargos y pérdidas: la planta presenta FP 0.48 y THD 18%, claramente fuera de umbral. La misma guía define umbrales de eficiencia motriz que justifican motores IE3/IE4 y variadores de frecuencia (VFD) en cargas de bombeo/compresión. La Guía RECIEE 2019 (Tabla 12, Plan de Acción p. 67) estructura las acciones con responsables, plazos y presupuestos. El control operacional de hornos (relación aire/combustible, aislamiento refractario) y de aire comprimido (reducción de fugas de 28% a <8%) se sustenta en el balance energético de la Guía GIZ 2019. Sin competencia (ISO 50002 4.5 y Anexo A.6) el desempeño no es sostenible.",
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
        upmeIncentive: "Deducción especial de renta (50%) y exclusión de IVA para recuperación de calor, aislamiento refractario, VFD y motores IE3/IE4, y banco de condensadores/filtro activo; exención arancelaria para equipos importados (Ley 1715/2014; Res. UPME 463/2018)."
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
        notes: "Portador de mayor costo unitario (~COP 223/MJ). El recargo por FP 0.48 encarece la energía activa; la corrección a FP ≥0.92 y el filtrado de armónicos (THD 18%) son oportunidades inmediatas."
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
        notes: "Portador de menor costo unitario (~COP 80.5/MJ) pero con alto potencial de pérdida térmica en hornos (gases de chimenea + radiación). La recuperación de calor y los quemadores eficientes reducen el consumo sin afectar producción."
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
        improvementOpportunity: "Mejorar relación aire/combustible, instalar quemadores regenerativos/recuperativos, aislamiento refractario y recuperación de calor de gases de escape (precalentamiento de carga o de aire de combustión).",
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
        improvementOpportunity: "Corregir factor de potencia (FP 0.48 → ≥0.92) con banco automático de condensadores y mitigar armónicos (THD 18% → <5%) con filtro activo; optimizar secuencias de soldadura.",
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
        improvementOpportunity: "Reparar fugas (28% → <8%), reducir sobrepresión del sistema, instalar variador de frecuencia (VFD) y control de presión en cascada; recuperar calor del compresor.",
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
        improvementOpportunity: "Eliminar la marcha en vacío entre lotes (35% → <10%) con apagado automático; sustituir motores IE1/IE2 por IE3/IE4 y aplicar VFD en bombas hidráulicas.",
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
        improvementOpportunity: "Sustitución por iluminación LED de alta eficiencia con sensores de presencia y aprovechamiento de luz natural; gestión de apagado en turnos no productivos.",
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
        improvementOpportunity: "Optimizar arranques/paradas de bandas (sensor de presencia), motores eficientes y mantenimiento de rodamientos/alineación.",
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
        { month: "Ene", pEqTons: 95,  elecRealKwh: 31790, elecExpectedLBE: 31640, elecTargetMeta: 19807.5, ib100Elec: 100.5, cusumElec: 150,   gasRealM3: 2066.0, gasExpectedLBE: 2056.0, gasTargetMeta: 1829.0, ib100Gas: 100.5, cusumGas: 10 },
        { month: "Feb", pEqTons: 105, elecRealKwh: 33680, elecExpectedLBE: 33760, elecTargetMeta: 21892.5, ib100Elec: 99.8,  cusumElec: 70,    gasRealM3: 2199.0, gasExpectedLBE: 2204.0, gasTargetMeta: 1971.0, ib100Gas: 99.8,  cusumGas: 5 },
        { month: "Mar", pEqTons: 112, elecRealKwh: 35544, elecExpectedLBE: 35244, elecTargetMeta: 23352.0, ib100Elec: 100.9, cusumElec: 370,   gasRealM3: 2325.6, gasExpectedLBE: 2307.6, gasTargetMeta: 2070.4, ib100Gas: 100.8, cusumGas: 23 },
        { month: "Abr", pEqTons: 120, elecRealKwh: 36740, elecExpectedLBE: 36940, elecTargetMeta: 25020.0, ib100Elec: 99.5,  cusumElec: 170,   gasRealM3: 2414.0, gasExpectedLBE: 2426.0, gasTargetMeta: 2184.0, ib100Gas: 99.5,  cusumGas: 11 },
        { month: "May", pEqTons: 128, elecRealKwh: 39056, elecExpectedLBE: 38636, elecTargetMeta: 26688.0, ib100Elec: 101.1, cusumElec: 590,   gasRealM3: 2564.4, gasExpectedLBE: 2544.4, gasTargetMeta: 2297.6, ib100Gas: 100.8, cusumGas: 31 },
        { month: "Jun", pEqTons: 135, elecRealKwh: 40000, elecExpectedLBE: 40120, elecTargetMeta: 28147.5, ib100Elec: 99.7,  cusumElec: 470,   gasRealM3: 2642.0, gasExpectedLBE: 2648.0, gasTargetMeta: 2397.0, ib100Gas: 99.8,  cusumGas: 25 },
        { month: "Jul", pEqTons: 142, elecRealKwh: 41864, elecExpectedLBE: 41604, elecTargetMeta: 29607.0, ib100Elec: 100.6, cusumElec: 730,   gasRealM3: 2766.6, gasExpectedLBE: 2751.6, gasTargetMeta: 2496.4, ib100Gas: 100.5, cusumGas: 40 },
        { month: "Ago", pEqTons: 148, elecRealKwh: 43216, elecExpectedLBE: 42876, elecTargetMeta: 30858.0, ib100Elec: 100.8, cusumElec: 1070,  gasRealM3: 2862.4, gasExpectedLBE: 2840.4, gasTargetMeta: 2581.6, ib100Gas: 100.8, cusumGas: 62 },
        { month: "Sep", pEqTons: 152, elecRealKwh: 43544, elecExpectedLBE: 43724, elecTargetMeta: 31692.0, ib100Elec: 99.6,  cusumElec: 890,   gasRealM3: 2889.6, gasExpectedLBE: 2899.6, gasTargetMeta: 2638.4, ib100Gas: 99.7,  cusumGas: 52 },
        { month: "Oct", pEqTons: 138, elecRealKwh: 40966, elecExpectedLBE: 40756, elecTargetMeta: 28773.0, ib100Elec: 100.5, cusumElec: 1100,  gasRealM3: 2700.4, gasExpectedLBE: 2692.4, gasTargetMeta: 2439.6, ib100Gas: 100.3, cusumGas: 60 },
        { month: "Nov", pEqTons: 118, elecRealKwh: 36416, elecExpectedLBE: 36516, elecTargetMeta: 24603.0, ib100Elec: 99.7,  cusumElec: 1000,  gasRealM3: 2392.4, gasExpectedLBE: 2396.4, gasTargetMeta: 2155.6, ib100Gas: 99.8,  cusumGas: 56 },
        { month: "Dic", pEqTons: 102, elecRealKwh: 33184, elecExpectedLBE: 33124, elecTargetMeta: 21267.0, ib100Elec: 100.2, cusumElec: 1060,  gasRealM3: 2177.6, gasExpectedLBE: 2159.6, gasTargetMeta: 1928.4, ib100Gas: 100.8, cusumGas: 74 }
      ]
    },

    /* --------------------------------------------------------------------- */
    /* 5.5 Incentivos tributarios — Ley 1715/2014 y Res. UPME 463/2018       */
    /* --------------------------------------------------------------------- */
    taxIncentivesUPME: [
      {
        investment: "Submedición y SGEn / Certificación NTC-ISO 50001",
        applicableIncentives: [
          "Deducción especial de renta (hasta 50% de la inversión)",
          "Exclusión de IVA en equipos de medición y servicios de gestión eficiente de la energía",
          "Depreciación acelerada de instrumentación"
        ],
        baseLegal: "Ley 1715/2014 (Art. 11, 12, 14) y Res. UPME 463/2018 (Tabla 23 Guía RECIEE p. 130)",
        condition: "La inversión en el sistema de submedición y en la implementación/certificación del SGEn NTC-ISO 50001 califica como gestión eficiente de la energía; se debe obtener la certificación/verificación ante la UPME para acceder a los beneficios.",
        estimatedBenefitCopPerYear: 9000000,
        note: "Reduce el costo neto del sistema de gestión y medición, mejorando el VAN del proyecto."
      },
      {
        investment: "Quemadores eficientes, aislamiento refractario y recuperación de calor en hornos de gas natural",
        applicableIncentives: [
          "Deducción especial de renta (hasta 50%)",
          "Exclusión de IVA en equipos",
          "Exención arancelaria para equipos importados no producidos nacionalmente"
        ],
        baseLegal: "Ley 1715/2014 (Art. 11, 12, 13) y Res. UPME 463/2018 (Tabla 23 Guía RECIEE p. 130)",
        condition: "Los quemadores regenerativos/recuperativos, el aislamiento refractario y los intercambiadores de recuperación de calor califican como medidas de gestión eficiente de la energía (reducción de consumo de gas natural en hornos).",
        estimatedBenefitCopPerYear: 12500000,
        note: "Ataca el mayor consumo de la planta (hornos = 43.95% de la energía total) mejorando la eficiencia térmica del ~48% al >65%."
      },
      {
        investment: "Variador de frecuencia (VFD) en compresor y motores IE3/IE4 en prensas",
        applicableIncentives: [
          "Deducción especial de renta (hasta 50%)",
          "Exclusión de IVA",
          "Exención arancelaria para equipos importados"
        ],
        baseLegal: "Ley 1715/2014 (Art. 11, 12, 13) y Res. UPME 463/2018 (Tabla 23 Guía RECIEE p. 130)",
        condition: "Los variadores de frecuencia y los motores de alta eficiencia (IE3/IE4) califican dentro del listado de equipos de gestión eficiente de la energía de la UPME.",
        estimatedBenefitCopPerYear: 7000000,
        note: "El VFD en el compresor (40 HP) y los motores IE3/IE4 reducen el consumo del sistema de aire comprimido y de prensas, eliminando sobrepresión y pérdidas por marcha en vacío."
      },
      {
        investment: "Banco automático de condensadores desafinados y filtro activo de armónicos en soldadura",
        applicableIncentives: [
          "Deducción especial de renta (hasta 50%)",
          "Exclusión de IVA",
          "Depreciación acelerada"
        ],
        baseLegal: "Ley 1715/2014 (Art. 11, 12, 14) y Res. UPME 463/2018 (Tabla 23 Guía RECIEE p. 130)",
        condition: "La corrección del factor de potencia y el filtrado de armónicos califican como mejora de la calidad y eficiencia del uso de la energía eléctrica, eliminando los recargos por bajo FP y THD.",
        estimatedBenefitCopPerYear: 6000000,
        note: "Corrige FP 0.48 → ≥0.92 y THD 18% → <5% en soldadura, eliminando el recargo tarifario y reduciendo pérdidas en conductores y transformadores."
      }
    ]
  },

  /* ======================================================================= */
  /* 6. CONFIGURADOR INTERACTIVO DEL CASO (parámetros de simulación)         */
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
  /* 7. PRESETS DE SIMULACIÓN (valores predefinidos del configurador)        */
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
  /* 8. GUÍA RÁPIDA DE USO (manual interactivo paso a paso)                  */
  /* ======================================================================= */
  userManual: [
    {
      id: "inicio",
      step: "01",
      title: "Inicio y Navegación",
      icon: "🧭",
      visualSrc: "assets/img/manual-inicio.svg",
      summary: "Pantalla de bienvenida con el resumen del caso y una barra de herramientas global para saltar entre los seis módulos interactivos.",
      steps: [
        "Revisa las tarjetas de resumen (KPI) del caso metalmecánico en el panel de inicio.",
        "Usa la barra superior para cambiar entre Configurador, Términos, Laboratorio, Checklist y Exportar.",
        "Familiarízate con el glosario visual y los iconos de cada módulo antes de profundizar."
      ],
      tip: "El botón 'Inicio' siempre te devuelve al panel principal sin perder el estado de tu caso."
    },
    {
      id: "configurador",
      step: "02",
      title: "Configurador y Generador del Caso",
      icon: "🎛️",
      visualSrc: "assets/img/manual-config.svg",
      summary: "Ajusta los parámetros del caso (consumos, empleados, tarifas) y aplica un preset para regenerar los cálculos en tiempo real.",
      steps: [
        "Elige un preset (PYME, Alta Demanda o Eficiencia Máxima) o ajusta cada control deslizante.",
        "Modifica kWh, gas, empleados, área, turnos y tarifas con los sliders y selectores.",
        "Observa cómo se recalculan automáticamente la matriz energética y los indicadores.",
        "Pulsa 'Generar caso' para congelar la configuración y propagarla a los demás módulos."
      ],
      tip: "Usa 'Eficiencia Máxima' para contrastar el escenario optimizado con el caso base."
    },
    {
      id: "terminos",
      step: "03",
      title: "Explorador de Definiciones",
      icon: "🔍",
      visualSrc: "assets/img/manual-terms.svg",
      summary: "Navega las 55 definiciones de ISO 50001 e ISO 50002 con tarjetas visuales rápidas y fichas profundas.",
      steps: [
        "Filtra por norma (50001/50002) o por categoría (3.1–3.5) para acotar el listado.",
        "Toca una tarjeta para alternar entre la vista 'quick' (concepto, icono, referencias) y la ficha completa.",
        "Sigue las comparaciones y falsos amigos entre términos emparejados de ambas normas."
      ],
      tip: "El modo 'quick' es ideal para repasar antes de un seminario o exposición."
    },
    {
      id: "laboratorio",
      step: "04",
      title: "Laboratorio Cuantitativo (Pareto · LBEn · IB100 · CUSUM)",
      icon: "📊",
      visualSrc: "assets/img/manual-lab.svg",
      summary: "Explora los modelos de ingeniería: matriz energética, diagrama de Pareto, Sankey, regresión de línea base y gráficas IB100/CUSUM.",
      steps: [
        "Inspecciona el censo de carga y el Pareto para ver la contribución de cada sistema.",
        "Navega el Sankey para localizar las pérdidas (chimenea, fugas, reactivos, vacío).",
        "Ajusta la producción y observa la regresión LBEn y la Línea Meta.",
        "Interpreta las series IB100 y CUSUM para detectar desviaciones de tendencia."
      ],
      tip: "Compara el CUSUM acumulado contra cero: un alejamiento sostenido indica una desviación real."
    },
    {
      id: "checklist",
      step: "05",
      title: "Checklist de Brechas Interactivo",
      icon: "📋",
      visualSrc: "assets/img/manual-check.svg",
      summary: "Evalúa las 27 subcláusulas de NTC-ISO 50001:2019 con estados de cumplimiento, hallazgos y planes de acción.",
      steps: [
        "Recorre los capítulos 4–10 y marca el nivel de cumplimiento de cada subcláusula.",
        "Lee el hallazgo, la propuesta de acción y la evidencia documentada asociada.",
        "Prioriza con el semáforo (Crítica/Alta/Media) y revisa el resumen de madurez por capítulo."
      ],
      tip: "El indicador de preparación global (5,6%) sube a medida que avanzas en el plan de acción."
    },
    {
      id: "exportar",
      step: "06",
      title: "Exportar y Compartir",
      icon: "📤",
      visualSrc: "assets/img/manual-export.svg",
      summary: "Genera un informe consolidado del caso, los indicadores y el diagnóstico para compartir o archivar.",
      steps: [
        "Revisa el resumen ejecutivo con métricas, madurez y ahorros estimados.",
        "Selecciona los módulos a incluir (matriz, Pareto, LBEn, checklist, glosario).",
        "Exporta a PDF/impresión o copia el enlace del caso para compartirlo."
      ],
      tip: "Exporta antes de cambiar parámetros si quieres conservar una versión concreta del análisis."
    }
  ],

  /* ======================================================================= */
  /* 9. GLOSARIO VISUAL RÁPIDO (tarjetas de conceptos núcleo)                */
  /* ======================================================================= */
  quickGlossary: [
    { id: "gloss-sgen", term: "SGEn", icon: "⚡", visualSrc: "assets/img/gloss-sgen.svg", conciseDef: "Sistema de gestión que convierte la política energética en objetivos, metas y planes de acción.", ref: "NTC-ISO 50001:2019, 3.2.2" },
    { id: "gloss-revision", term: "Revisión Energética", icon: "🔍", visualSrc: "assets/img/gloss-revision.svg", conciseDef: "Análisis de consumo, uso y eficiencia que identifica USE y oportunidades de mejora.", ref: "NTC-ISO 50001:2019, 3.5.5" },
    { id: "gloss-use", term: "USE", icon: "🎯", visualSrc: "assets/img/gloss-use.svg", conciseDef: "Uso significativo de energía con consumo sustancial o alto potencial de mejora.", ref: "NTC-ISO 50001:2019, 3.5.6" },
    { id: "gloss-iden", term: "IDEn", icon: "🧮", visualSrc: "assets/img/gloss-iden.svg", conciseDef: "Regla de medición del desempeño energético: métrica simple, ratio o modelo.", ref: "NTC-ISO 50001:2019, 3.4.4" },
    { id: "gloss-valor-iden", term: "Valor del IDEn", icon: "📉", visualSrc: "assets/img/gloss-valor-iden.svg", conciseDef: "Cuantificación numérica del IDEn en un punto o periodo de tiempo.", ref: "NTC-ISO 50001:2019, 3.4.5" },
    { id: "gloss-lben", term: "LBEn", icon: "📐", visualSrc: "assets/img/gloss-lben.svg", conciseDef: "Referencia cuantitativa para comparar el desempeño energético y demostrar mejora.", ref: "NTC-ISO 50001:2019, 3.4.7" },
    { id: "gloss-ib100", term: "Indicador Base 100", icon: "📈", visualSrc: "assets/img/gloss-ib100.svg", conciseDef: "Índice que expresa el consumo como porcentaje frente a una línea base.", ref: "Guía RECIEE 2019" },
    { id: "gloss-cusum", term: "CUSUM", icon: "📊", visualSrc: "assets/img/gloss-cusum.svg", conciseDef: "Suma acumulada de desviaciones que detecta cambios de tendencia en el consumo.", ref: "Guía RECIEE 2019" },
    { id: "gloss-variable", term: "Variable Relevante", icon: "🌡️", visualSrc: "assets/img/gloss-variable.svg", conciseDef: "Factor cuantificable y cambiante que impacta el desempeño energético.", ref: "NTC-ISO 50001:2019, 3.4.9" },
    { id: "gloss-factor", term: "Factor Estático", icon: "🏭", visualSrc: "assets/img/gloss-factor.svg", conciseDef: "Factor que impacta el desempeño y no cambia rutinariamente.", ref: "NTC-ISO 50001:2019, 3.4.8" }
  ]
};
