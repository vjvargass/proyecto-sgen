/**
 * terms-data.js
 * Dataset doctoral — Actividad 1 de la GUÍA DE TRABAJO
 * "Análisis de definiciones clave de la norma ISO 50001:2018 / NTC-ISO 50001:2019
 *  e INTE/ISO 50002:2018 / ISO 50002:2014"
 *
 * Caso simulado: MetalMecánica Automotriz de Colombia S.A.S.
 *
 * Contenido:
 *   - caseStudy: contexto técnico-económico del caso simulado.
 *   - categories: 5 categorías taxonómicas (3.1 a 3.5) con conteos por norma.
 *   - epistemologicalPillars: 5 tarjetas de comparación analítica profunda.
 *   - terms: 55 términos completos (41 de ISO 50001:2018 + 14 de ISO 50002:2014).
 *   - conceptMap: grafo conceptual (nodos y vínculos dirigidos) PDCA / ISO 50001 /
 *     ISO 50002 / ISO 50006 / ISO 50015 / ISO 50003 & 19011 / Guía RECIEE.
 *
 * Contrato de exportación: window.SGEN_TERMS_DATA
 */

window.SGEN_TERMS_DATA = {
  caseStudy: {
    name: "MetalMecánica Automotriz de Colombia S.A.S. (Caso Simulado)",
    location: "Zona industrial, región urbana de Colombia",
    sector: "Manufactura de componentes metálicos para el sector automotriz (CIIU 2930 / 2599)",
    employees: 60,
    areaM2: 3000,
    shifts: "2 turnos (día y noche), 6 días a la semana (~416 h/mes | ~4.992 h/año)",
    primaryEnergy: "Energía eléctrica (38.000 kWh/mes = 136.800 MJ/mes | 59,5% de la matriz física | ~83,5% del costo energético)",
    secondaryEnergies: [
      "Gas natural para hornos de tratamiento térmico (2.500 m³/mes = 93.150 MJ/mes a 35.315 BTU/m³ UPME | 40,5% de la matriz física | ~16,5% del costo energético)",
      "Aire comprimido (generado internamente mediante compresores eléctricos; energético secundario crítico con alta incidencia en pérdidas por fugas y presión)"
    ],
    totalMonthlyEnergyMJ: 229950,
    totalMonthlyEnergyKwhEq: 63875,
    processes: [
      { id: "corte_prensado", name: "Corte y prensado de láminas", mainEnergy: "Energía eléctrica + Aire comprimido", keyIssues: "Cargas cíclicas/intermitentes, trabajo en vacío de prensas, motores sobredimensionados (>25%)" },
      { id: "soldadura", name: "Soldadura automatizada", mainEnergy: "Energía eléctrica + Aire comprimido", keyIssues: "Bajo factor de potencia (FP = 0,35 - 0,60), distorsión armónica (THD), picos de demanda" },
      { id: "tratamiento_termico", name: "Tratamiento térmico de piezas", mainEnergy: "Gas natural (hornos) + Electricidad (ventiladores/controles)", keyIssues: "Pérdidas en gases de chimenea, exceso de aire de combustión (efecto altitud ASNM), aislamiento refractario, operación con carga parcial" },
      { id: "aire_comprimido", name: "Generación y red de aire comprimido", mainEnergy: "Energía eléctrica (generación interna)", keyIssues: "Fugas en red y acoples neumáticos (25-30%), sobrepresión de descarga, operación en vacío sin control VFD" },
      { id: "ensamble_embalaje", name: "Ensamble y embalaje", mainEnergy: "Energía eléctrica + Aire comprimido", keyIssues: "Herramientas neumáticas, iluminación industrial de nave (3.000 m²), bandas transportadoras" }
    ],
    currentSituation: [
      "No existe una política energética formal.",
      "No se han identificado formalmente los usos significativos de energía (USE).",
      "Los registros de consumo son mensuales y generales (38.000 kWh/mes y 2.500 m³/mes).",
      "No hay indicadores (IDEn) ni metas energéticas ni línea de base energética (LBEn).",
      "El personal (60 empleados en 2 turnos) no ha sido capacitado en eficiencia energética.",
      "No existe monitoreo continuo ni acción correctiva documentada.",
      "Meta financiera: reducir los costos energéticos, que representan el 15% de los costos de operación."
    ]
  },

  categories: [
    { id: "organizacion", code: "3.1", name: "Términos relacionados con la organización", count50001: 5, count50002: 3, color: "#3b82f6", summary: "Delimitan el sujeto organizacional, el liderazgo de alta dirección, las fronteras físicas/organizacionales (límites y alcance) y los actores internos/externos (partes interesadas)." },
    { id: "sistema_gestion", code: "3.2", name: "Términos relacionados con el sistema de gestión", count50001: 5, count50002: 1, color: "#8b5cf6", summary: "Estructuran la gobernanza continua del SGEn, la política energética y el equipo humano responsable, frente a la figura técnica puntual del auditor energético en ISO 50002." },
    { id: "requisitos", code: "3.3", name: "Términos relacionados con los requisitos", count50001: 9, count50002: 2, color: "#f59e0b", summary: "Establecen la arquitectura de conformidad, no conformidad, acción correctiva, información documentada, procesos, seguimiento, externalización y la distinción crítica entre auditoría interna del SGEn (ISO 50001) y auditoría energética técnica (ISO 50002)." },
    { id: "desempeno", code: "3.4", name: "Términos relacionados con el desempeño", count50001: 16, count50002: 3, color: "#10b981", summary: "Constituyen el núcleo cuantitativo y metrológico: medición, desempeño energético, IDEn, valor del IDEn, LBEn, variables relevantes, factores estáticos, normalización, objetivos y metas energéticas." },
    { id: "energia", code: "3.5", name: "Términos relacionados con la energía", count50001: 6, count50002: 5, color: "#ef4444", summary: "Definen los fenómenos físicos y diagnósticos: energía, consumo, eficiencia, uso, USE y revisión energética en ISO 50001, complementados en ISO 50002 por balance energético, flujo energético y auditoría energética." }
  ],

  epistemologicalPillars: [
    {
      id: "p1",
      title: "Evolución de la Estructura de Alto Nivel (HLS) frente a la base 2011",
      theme: "ISO 50001:2018 reorganiza 28 términos (edición 2011) en 41 términos alineados al Anexo SL; ISO 50002:2014 conserva 14 definiciones ancladas en la base 2011.",
      codes: ["ISO 50001: 3.1.1", "ISO 50002: 3.13"],
      terms: ["organización", "desempeño energético", "indicador de desempeño energético (IDEn)", "uso de la energía"],
      analysis: "La edición 2018 de ISO 50001 migró su vocabulario de una lista alfabética única (28 términos en 2011) a una taxonomía de cinco cláusulas (3.1–3.5) heredera de la Estructura de Alto Nivel (HLS/Annex SL), introduciendo términos HLS como 'sistema de gestión', 'política' (genérica), 'requisito', 'conformidad', 'riesgo', 'competencia', 'información documentada', 'seguimiento' y 'auditoría'. ISO 50002:2014, publicada antes de la edición 2018, retiene la redacción de la base 2011 —por ejemplo, 'organización' (3.13) y 'desempeño energético' (3.10) con notas suprimidas por ser específicas de la gestión—. Esta asimetría temporal es metodológicamente fértil: obliga al doctorando a distinguir cuándo una diferencia de redacción es evolución conceptual y cuándo es mera inercia editorial.",
      thesis: "ISO 50002 no es una norma 'desactualizada' sino una instantánea de la familia ISO 50000 previa a la HLS, lo que convierte su lectura cruzada en un ejercicio de arqueología terminológica.",
      seminarPrompt: "¿Qué consecuencias epistemológicas tiene leer un término 'idéntico' (p. ej. organización) a través de dos ediciones con arquitecturas taxonómicas distintas?"
    },
    {
      id: "p2",
      title: "Variable Relevante, Factor Estático y Normalización vs. Variable Pertinente",
      theme: "La metrología del desempeño energético (ISO 50001: 3.4.8, 3.4.9 y 3.4.10) frente a la variable de contexto de la auditoría (ISO 50002: 3.14).",
      codes: ["ISO 50001: 3.4.8 / 3.4.9 / 3.4.10", "ISO 50002: 3.14", "ISO 50006: LBEn & IDEn"],
      terms: ["factor estático", "variable relevante", "normalización", "variable pertinente"],
      analysis: "ISO 50001:2018 desdobla el determinante del consumo en una dupla complementaria: el 'factor estático' (3.4.8, identificado, no cambia rutinariamente: tamaño de instalación, diseño de equipos, número de turnos semanales, gama de productos) y la 'variable relevante' (3.4.9, cuantificable y que cambia rutinariamente: clima, temperatura interior, horas de trabajo, producción), articulados por la 'normalización' (3.4.10), que modifica los datos para comparar el desempeño en condiciones equivalentes. ISO 50002:2014, en cambio, usa una sola 'variable pertinente' (3.14) —parámetro cuantificable que impacta el consumo— con fines de análisis causal dentro de la auditoría, sin la exigencia estadística de construir una línea de base normalizada. La distinción 'estático/relevante' es un producto de ISO 50006 (EnPI/LBEn) y de ISO 50015 (M&V), que el SGEn exige y la auditoría sólo aprovecha.",
      thesis: "La diferencia no es léxica sino funcional: el SGEn necesita separar lo que varía de lo que no varía para aislar la mejora; la auditoría necesita correlacionar consumo con contexto para explicar el presente.",
      seminarPrompt: "¿Por qué la normalización (3.4.10) es condición de posibilidad del propio concepto de 'mejora del desempeño energético' (3.4.6) y no un refinamiento estadístico opcional?"
    },
    {
      id: "p3",
      title: "Desdoblamiento del IDEn: regla/modelo frente a valor puntual",
      theme: "ISO 50001 separa el IDEn (3.4.4) de su valor (3.4.5); ISO 50002:2014 conserva un IDEn unitario (3.11) y los modelos RECIEE (IB100, CUSUM) operacionalizan ambos.",
      codes: ["ISO 50001: 3.4.4 / 3.4.5 / 3.4.7", "ISO 50002: 3.11", "Guía RECIEE (IB100, CUSUM)", "ISO 50006"],
      terms: ["indicador de desempeño energético (IDEn)", "valor del IDEn", "línea de base energética (LBEn)"],
      analysis: "La edición 2018 introduce un desdoblamiento conceptual inédito: el IDEn (3.4.4) es la 'medida o unidad del desempeño energético' —puede ser métrica simple, ratio o modelo—, mientras que el 'valor del IDEn' (3.4.5) es su 'cuantificación en un punto o período'. ISO 50002:2014 (3.11) define el IDEn como 'valor cuantitativo o medida' de manera unitaria, sin desdoblar la regla del dato. Este matiz es la puerta de entrada a la econometría energética: los modelos de la Guía RECIEE (Índice Base 100 'IB100' para comparar la evolución temporal y CUSUM para detectar cambios de tendencia en el consumo ajustado por variables relevantes) requieren exactamente la arquitectura 'regla + valor + LBEn' que ISO 50001 instaura y que ISO 50006 formaliza.",
      thesis: "El desdoblamiento 3.4.4/3.4.5 es el requisito lógico que permite pasar de 'medir energía' a 'modelar el desempeño energético' mediante IB100 y CUSUM.",
      seminarPrompt: "¿Habilita la distinción entre IDEn y valor del IDEn una epistemología del desempeño distinta (regla vs. dato) o es una mera precisión editorial sin consecuencias analíticas?"
    },
    {
      id: "p4",
      title: "Falsos Amigos Normativos: auditoría del SGEn vs. auditoría energética, y límites/alcance",
      theme: "La auditoría interna del SGEn (ISO 50001: 3.3.8, cláusula 9.2) no es la auditoría energética (ISO 50002: 3.3); los límites y el alcance del SGEn no son los límites y el alcance de la auditoría.",
      codes: ["ISO 50001: 3.3.8 / 3.1.3 / 3.1.4 / cláusula 9.2", "ISO 50002: 3.3 / 3.2 / 3.4 / cláusula 5.2"],
      terms: ["auditoría", "auditoría energética", "límite", "alcance del SGEn", "alcance de la auditoría energética"],
      analysis: "El término 'auditoría' (ISO 50001, 3.3.8) se define como proceso sistemático, independiente y documentado para evaluar objetivamente el cumplimiento de criterios, y su Nota 4 advierte explícitamente que en esta norma 'auditoría' significa la auditoría interna del SGEn y 'es diferente de una auditoría energética'. La 'auditoría energética' (ISO 50002, 3.3) es un análisis técnico sistemático del uso y consumo de energía dentro de un alcance definido para identificar, cuantificar e informar oportunidades de mejora del desempeño. El mismo deslinde se replica en la frontera: el 'límite' (3.1.3) y el 'alcance del SGEn' (3.1.4) de ISO 50001 no admiten exclusión de tipos de energía, mientras que el 'límite' (3.2) y el 'alcance de la auditoría energética' (3.4) de ISO 50002 pueden acotarse a un sistema, equipo o proceso concreto (ej. 'solo la planta de calderas'). Confundirlos es el error metodológico más costoso en la práctica: el SGEn abarca todo, la auditoría puede recortar.",
      thesis: "La homonimia 'auditoría' y 'alcance' encubre dos objetos ontológicamente distintos —gobernanza del sistema vs. diagnóstico técnico—, cuya fusión invalida tanto la certificación como el plan de inversión.",
      seminarPrompt: "Si el alcance del SGEn no admite exclusión de energéticos pero el alcance de la auditoría sí puede acotarse, ¿cómo se garantiza la trazabilidad lógica entre el diagnóstico parcial de la auditoría y la mejora integral exigida por el SGEn?"
    },
    {
      id: "p5",
      title: "Sinergia Termodinámica: balance y flujo energético como operacionalización de la revisión energética",
      theme: "El balance energético (ISO 50002: 3.6) y el flujo energético (3.9) proveen el aparato físico que convierte la revisión energética (ISO 50001: 3.5.5) y los USE (3.5.6) en magnitudes verificables.",
      codes: ["ISO 50002: 3.6 / 3.9", "ISO 50001: 3.5.5 / 3.5.6", "ISO 50015 (M&V)"],
      terms: ["balance energético", "flujo energético", "revisión energética", "uso significativo de la energía (USE)"],
      analysis: "La 'revisión energética' (ISO 50001, 3.5.5) es un análisis de eficiencia, uso y consumo basado en datos que conduce a identificar los USE (3.5.6) y las oportunidades de mejora; pero la norma de gestión no prescribe el instrumental físico para ejecutarla. ISO 50002 lo aporta: el 'balance energético' (3.6) es la contabilidad de entradas/generación frente a salidas de energía, que reconcilia toda la energía, los bienes y los productos que atraviesan el límite del sistema (incluida la energía almacenada, la de los flujos de material y la residual desperdiciada); el 'flujo energético' (3.9) es la descripción o el mapa de los procesos de transferencia y conversión de energía dentro del alcance. Juntos convierten la revisión energética de un enunciado normativo en un modelo termodinámico cerrado: sin balance no hay identificación cuantitativa de los USE, y sin flujo no hay localización espacial de las pérdidas (fugas, chimenea, sobrepresión).",
      thesis: "ISO 50002 entrega el 'cómo' físico (balance + flujo) de lo que ISO 50001 exige 'qué' hacer (revisión energética → USE); su acoplamiento es la condición para que la mejora del desempeño sea medible y verificable (ISO 50015).",
      seminarPrompt: "¿Es legítimo afirmar que la revisión energética (3.5.5) sin balance energético (3.6) degenera en un inventario nominal de usos, y que sólo el cierre del balance convierte los USE en entidades cuantitativamente demostrables?"
    }
  ],

  terms: [
    /* =====================================================================
       ISO 50001:2018 — 3.1 Términos relacionados con la organización (5)
       ===================================================================== */
    {
      id: "iso50001-3.1.1",
      standard: "ISO 50001:2018",
      code: "3.1.1",
      term: "organización",
      englishTerm: "organization",
      category: "organizacion",
      normativeReference: "ISO 50001:2018, 3.1.1: 'Persona o grupo de personas que tiene sus propias funciones con responsabilidades, autoridades y relaciones para lograr sus objetivos (3.4.13)'. La Nota 1 incluye, sin limitarse a, trabajador independiente, compañía, corporación, firma, empresa, autoridad, sociedad, entidad benéfica o institución, pública o privada, o parte o combinación de ellas.",
      ownWords: "La organización es el sujeto ontológico del SGEn: una entidad dotada de funciones, autoridades y relaciones propias orientadas teleológicamente a sus objetivos. El recurso a 'parte o combinación de ellas' permite que el SGEn se aplique a un segmento organizacional con fronteras definidas, no necesariamente a la persona jurídica completa. Es, además, el término-raíz de toda la taxonomía 3.1–3.5, pues casi todas las definiciones restantes la referencian como ancla.",
      caseApplication: "MetalMecánica Automotriz de Colombia S.A.S. es una organización manufacturera de 60 empleados que opera 3.000 m² en dos turnos (día y noche) de 6 días/semana (~416 h/mes). Su función central —transformar lámina metálica en componentes automotrices— define una frontera energética que abarca cinco procesos: corte/prensado, soldadura automatizada, tratamiento térmico, aire comprimido y ensamble/embalaje. Dado que el 15% del costo de operación corresponde a energía, la organización tiene un incentivo financiero directo para constituirse en el sujeto responsable del SGEn, delimitando qué planta, procesos y energéticos quedan dentro de su control.",
      relationType: "Evolución 2011→2018",
      pairedTermCode: "ISO 50002: 3.13",
      isoComparison: "ISO 50002:2014 (3.13) define 'organización' con redacción heredada de ISO 50001:2011, añadiendo el atributo clave 'que tiene la autoridad para controlar su uso y consumo de energía', ausente de forma explícita en 3.1.1. La edición 2018, alineada al HLS, subordina la definición al logro de 'objetivos (3.4.13)' y remite la autoridad de control a las cláusulas de operación y límites (3.1.3). La Guía RECIEE asume esta noción amplia de organización para exigir la imputación inequívoca de consumos a una unidad de control.",
      discussionQuestion: "¿Es el atributo 'autoridad para controlar su uso y consumo de energía' (ISO 50002, 3.13) una condición implícita de la definición HLS de organización, o introduce ISO 50001 una laguna al no explicitarla?",
      discussionKeyPoints: "El control energético en ISO 50001 se materializa indirectamente a través de los límites (3.1.3), el alcance del SGEn (3.1.4) y la cláusula de control operacional, por lo que no hay laguna normativa sino desplazamiento del criterio de la definición a los requisitos. La explicitación de ISO 50002 responde a que la auditoría necesita un sujeto que responda causalmente por el consumo, distinto del sujeto que gobierna el sistema.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Entidad con funciones, responsabilidades y autoridades propias que logra sus objetivos; sujeto responsable del SGEn.",
        citedRef: "NTC-ISO 50001:2019, 3.1.1",
        keywords: ["entidad","responsabilidad","autoridad","objetivos"],
        visualIcon: "🏭"
      }
    },
    {
      id: "iso50001-3.1.2",
      standard: "ISO 50001:2018",
      code: "3.1.2",
      term: "alta dirección",
      englishTerm: "top management",
      category: "organizacion",
      normativeReference: "ISO 50001:2018, 3.1.2: 'Persona o grupo de personas que dirige y controla una organización (3.1.1) al más alto nivel'. La Nota 2 precisa que si el alcance del SGEn cubre sólo parte de la organización, la alta dirección es quien dirige esa parte; la Nota 3 señala que controla la organización según el alcance (3.1.4) y los límites (3.1.3) del SGEn.",
      ownWords: "La alta dirección es el vértice de gobernanza que detenta la responsabilidad última de dirigir y controlar, con potestad delegada de asignar recursos y autoridad. No es un cargo nominal sino una función de rendición de cuentas: sin su compromiso demostrable, el SGEn carece de la condición de posibilidad para integrarse en los procesos de negocio. Las Notas 2 y 3 atan su ámbito de actuación a los límites y alcance efectivamente declarados del sistema.",
      caseApplication: "En la empresa, la alta dirección —conformada por la gerencia general y los responsables de producción y mantenimiento— decide sobre los 38.000 kWh/mes de electricidad y los 2.500 m³/mes de gas natural que alimentan la planta. Su compromiso es el punto de partida para redactar una política energética hoy inexistente y para destinar capital a corregir el sobredimensionamiento de motores (>25%) o las fugas de aire comprimido (25–30%). Como el costo energético representa el 15% del OPEX, la alta dirección es también el actor con incentivo económico para liderar la implantación del SGEn en los 3.000 m² y 60 empleados.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente (cf. 4.5 roles y responsabilidades)",
      isoComparison: "ISO 50002:2014 no define 'alta dirección'; en su lugar, la cláusula 4.5 asigna roles, responsabilidades y autoridad entre organización y auditor durante la auditoría, y el término 'organización' (3.13) absorbe la función directiva. La noción de liderazgo al más alto nivel es exclusiva del enfoque de gestión (HLS/cláusula 5 de ISO 50001), inexistente en una norma de diagnóstico técnico donde el sujeto central es el auditor, no el directivo.",
      discussionQuestion: "¿Qué pierde metodológicamente una norma de auditoría (ISO 50002) al prescindir del concepto de 'alta dirección', si la aceptación e implementación de las oportunidades detectadas depende precisamente de ese liderazgo?",
      discussionKeyPoints: "ISO 50002 delega esa mediación en la cláusula 4.5 (roles y autoridad) y en el compromiso contractual del alcance y objetivos (3.1), asumiendo que la organización ya aporta el respaldo directivo necesario para ejecutar la auditoría. La ausencia del término revela la división del trabajo entre la familia ISO 50000: la gestión del compromiso es territorio del SGEn, mientras la auditoría se limita a producir evidencia técnica para la decisión directiva.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Persona o grupo que dirige y controla la organización al más alto nivel; compromete el SGEn.",
        citedRef: "NTC-ISO 50001:2019, 3.1.2",
        keywords: ["liderazgo","control","compromiso","gobernanza"],
        visualIcon: "🧠"
      }
    },
    {
      id: "iso50001-3.1.3",
      standard: "ISO 50001:2018",
      code: "3.1.3",
      term: "límite",
      englishTerm: "boundary",
      category: "organizacion",
      normativeReference: "ISO 50001:2018, 3.1.3: 'Límites físicos u organizacionales'. Ejemplos: un proceso (3.3.6), un grupo de procesos, un sitio, múltiples sitios bajo el control de la organización o la organización completa. La Nota 1 establece que la organización define los límites de su SGEn.",
      ownWords: "El límite es la frontera física u organizacional que la organización traza para acotar el territorio de aplicación del SGEn. Es una decisión de diseño, no una propiedad objetiva del mundo: la misma planta puede declararse como un límite único o como varios límites (por proceso o por sitio). Su función es delimitar qué energéticos, equipos y actividades quedan dentro de la responsabilidad del sistema y, por tanto, de la contabilidad energética.",
      caseApplication: "MetalMecánica debe decidir si su límite abarca la nave completa de 3.000 m² (los cinco procesos y los dos energéticos, electricidad y gas natural) o si establece sub-límites por proceso. Dado que el aire comprimido es generado internamente y redistribuido a corte, soldadura y ensamble, un límite único es más coherente para no duplicar el consumo eléctrico de los compresores. La frontera elegida determina el universo de los 229.950 MJ/mes (63.875 kWh-eq/mes) que deberá contabilizar el SGEn.",
      relationType: "Contraste / Falso Amigo",
      pairedTermCode: "ISO 50002: 3.2",
      isoComparison: "Ambas normas definen 'límite' como límite físico u organizacional (ISO 50001, 3.1.3; ISO 50002, 3.2), pero con distinta función: en ISO 50001 el límite define el perímetro permanente del SGEn, mientras que en ISO 50002 la Nota 1 advierte que 'el límite de un SGEn puede ser diferente del límite de una auditoría energética', y que una auditoría puede abarcar uno o varios límites. El falso amigo radica en suponer que el límite del SGEn y el límite de la auditoría son el mismo objeto.",
      discussionQuestion: "Si el límite es una decisión de la organización y no una propiedad física, ¿qué criterios técnicos y de gobernanza deberían prevalecer al fijarlo para evitar que consumos relevantes queden fuera del SGEn?",
      discussionKeyPoints: "El criterio dominante es la autoridad de control y la significancia energética: todo energético y proceso bajo control operativo con aporte relevante (aquí, electricidad y gas natural más el aire comprimido interno) debe quedar dentro. Excluir por conveniencia contable un energético significativo —como el gas natural de los hornos (40,5% de la matriz)— vaciaría de contenido la mejora del desempeño y la revisión energética.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Frontera física u organizacional que acota qué energéticos y procesos quedan dentro del SGEn.",
        citedRef: "NTC-ISO 50001:2019, 3.1.3",
        keywords: ["frontera","sitio","proceso","perímetro"],
        visualIcon: "🗺️"
      }
    },
    {
      id: "iso50001-3.1.4",
      standard: "ISO 50001:2018",
      code: "3.1.4",
      term: "alcance del sistema de gestión de la energía (alcance del SGEn)",
      englishTerm: "energy management system scope (EnMS scope)",
      category: "organizacion",
      normativeReference: "ISO 50001:2018, 3.1.4: 'Conjunto de actividades que una organización (3.1.1) aborda mediante un sistema de gestión de la energía (3.2.2)'. La Nota 1 indica que el alcance del SGEn puede incluir varios límites (3.1.3) y operaciones de transporte. La Nota 3 de 3.2.1 precisa que el alcance incluye todos los tipos de energía dentro de sus límites.",
      ownWords: "El alcance del SGEn es el conjunto de actividades, energéticos y operaciones que la organización decide gobernar a través del sistema, pudiendo comprender múltiples límites e incluso el transporte. A diferencia del alcance de una auditoría, el alcance del SGEn no admite la exclusión discrecional de un tipo de energía: la Nota 3 de 3.2.1 lo vincula a 'todos los tipos de energía dentro de sus límites'. Es el documento maestro que fija el perímetro de certificabilidad del sistema.",
      caseApplication: "El alcance del SGEn de la empresa debería cubrir las cinco actividades —corte/prensado, soldadura, tratamiento térmico, generación de aire comprimido y ensamble/embalaje— y los dos energéticos adquiridos (electricidad 38.000 kWh/mes y gas natural 2.500 m³/mes), más el aire comprimido como energético secundario interno. No podría, por ejemplo, excluir el gas natural de los hornos so pretexto de que representa 'sólo' el 16,5% del costo, porque su 40,5% de la matriz física lo hace materialmente significativo. El alcance debe documentarse conforme a la cláusula 4.3 y ser coherente con los límites declarados.",
      relationType: "Contraste / Falso Amigo",
      pairedTermCode: "ISO 50002: 3.4",
      isoComparison: "El 'alcance del SGEn' (ISO 50001, 3.1.4) abarca todas las actividades y todos los energéticos dentro de los límites, mientras que el 'alcance de la auditoría energética' (ISO 50002, 3.4) es el conjunto de usos y actividades incluidas en una auditoría concreta, definido por la organización en consulta con el auditor y susceptible de acotarse a una instalación, equipo, sistema o proceso. El SGEn mira la totalidad gobernable; la auditoría puede recortar por razones de profundidad, costo o enfoque. Confundir ambos alcances es un falso amigo normativo recurrente.",
      discussionQuestion: "¿Qué tensiones de coherencia surgen cuando el alcance de una auditoría energética (ISO 50002, 3.4) se recorta a un solo proceso, mientras el alcance del SGEn (ISO 50001, 3.1.4) exige la cobertura integral de todos los energéticos?",
      discussionKeyPoints: "La tensión se resuelve entendiendo que la auditoría es un instrumento puntual de diagnóstico, no el perímetro de gestión: un recorte legítimo (p. ej. auditar sólo el tratamiento térmico) sigue alimentando la revisión energética integral del SGEn si los resultados se integran en la LBEn y los IDEn globales. El riesgo es el 'efecto foco': priorizar un proceso auditado y desatender el resto, por lo que la trazabilidad entre auditoría y revisión energética debe documentarse explícitamente.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Conjunto de actividades y energéticos gobernados por el SGEn; no admite exclusión de tipos de energía.",
        citedRef: "NTC-ISO 50001:2019, 3.1.4",
        keywords: ["actividades","energéticos","límites","certificación"],
        visualIcon: "📏"
      }
    },
    {
      id: "iso50001-3.1.5",
      standard: "ISO 50001:2018",
      code: "3.1.5",
      term: "parte interesada (término preferido) / interesado (término admitido)",
      englishTerm: "interested party (preferred term) / stakeholder (admitted term)",
      category: "organizacion",
      normativeReference: "ISO 50001:2018, 3.1.5: 'Persona u organización (3.1.1) que puede afectar, verse afectada o percibirse a sí misma como afectada por una decisión o actividad'. Se declara 'interested party' como término preferido y 'stakeholder' como término admitido.",
      ownWords: "La parte interesada es cualquier actor, interno o externo, con capacidad de afectar, ser afectado o percibirse afectado por las decisiones y actividades energéticas de la organización. El matiz 'percibirse a sí misma como afectada' amplía el universo de actores más allá de las relaciones contractuales, incorporando a quienes detentan expectativas legítimas sin vínculo formal. En el SGEn, su relevancia radica en la identificación de requisitos (legales, regulatorios, de clientes) que condicionan la planificación energética.",
      caseApplication: "Para MetalMecánica, las partes interesadas incluyen al regulador eléctrico (CREG) y al marco RETIE (seguridad de instalaciones), a los comercializadores de energía y gas, a la UPME como fuente de factores de conversión (35.315 BTU/m³), a los clientes automotrices que exigen compromisos de sostenibilidad y al propio personal de 60 empleados en dos turnos. La presión del cliente por descarbonizar la cadena automotriz puede convertir la mejora energética en un requisito comercial, no sólo en un ahorro del 15% del OPEX. Su identificación y sus requisitos alimentan la cláusula 4.2 del SGEn.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente directo (cf. 4.4 comunicación)",
      isoComparison: "ISO 50002:2014 no define 'parte interesada'; gestiona el vínculo con los actores mediante la cláusula 4.4 (comunicación entre auditor y organización) y 4.5 (roles y autoridad), centradas en el binomio organización-auditor. La noción amplia de partes interesadas es exclusiva del HLS de ISO 50001 (cláusula 4.2), donde se usa para mapear requisitos; en ISO 50002 el énfasis comunicacional es operativo, no estratégico.",
      discussionQuestion: "¿Debería la noción de parte interesada del SGEn incorporar a la generación futura o al entorno climático como 'perceptores afectados', y qué implicaría ello para la definición de los objetivos energéticos de una planta manufacturera?",
      discussionKeyPoints: "Incorporar actores sin voz (clima, comunidad local, generaciones futuras) reconfigura la teleología del SGEn: de minimizar costos (15% OPEX) a internalizar externalidades, lo que conecta ISO 50001 con las metas corporativas de descarbonización. Sin embargo, el estándar no exige esta ampliación; sólo obliga a identificar a quienes pueden afectar o verse afectados, dejando el alcance ético a la política energética de la organización.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Persona u organización que afecta, es afectada o se percibe afectada por decisiones energéticas.",
        citedRef: "NTC-ISO 50001:2019, 3.1.5",
        keywords: ["actor","requisitos","cliente","regulador"],
        visualIcon: "🤝"
      }
    },

    /* =====================================================================
       ISO 50001:2018 — 3.2 Términos relacionados con el sistema de gestión (5)
       ===================================================================== */
    {
      id: "iso50001-3.2.1",
      standard: "ISO 50001:2018",
      code: "3.2.1",
      term: "sistema de gestión",
      englishTerm: "management system",
      category: "sistema_gestion",
      normativeReference: "ISO 50001:2018, 3.2.1: 'Conjunto de elementos de una organización (3.1.1) interrelacionados o que interactúan, para establecer políticas (3.2.3) y objetivos (3.4.13) y procesos (3.3.6) para lograr dichos objetivos'. Las Notas indican que puede abordar una o varias disciplinas e incluir estructura, roles, planificación y operación.",
      ownWords: "El sistema de gestión es la arquitectura genérica —heredada del Anexo SL— que articula política, objetivos, procesos y recursos de una organización. Es un constructo de gobernanza: no produce piezas ni energía, sino que configura las condiciones de decisión para que otros elementos las produzcan de manera coordinada. Su genericidad permite la integración del SGEn con sistemas de calidad o ambiente bajo una estructura común.",
      caseApplication: "La empresa no dispone aún de un sistema de gestión formal, por lo que su arquitectura de gobernanza energética es implícita y reactiva: los consumos (38.000 kWh/mes y 2.500 m³/mes) se registran sin que medie política, objetivo o proceso documentado que los gobierne. Implantar el SGEn exige erigir primero un sistema de gestión mínimo —estructura de roles, planificación y control— sobre el cual asentar los elementos energéticos específicos. El PDCA (Planificar-Hacer-Verificar-Actuar) de ISO 50001 es la plantilla de esa arquitectura en los 3.000 m² de planta.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente (cf. cláusula 5 proceso de auditoría)",
      isoComparison: "ISO 50002:2014 no define 'sistema de gestión' ni exige su existencia: su objeto es el proceso puntual de auditoría (cláusula 5), no la gobernanza continua. La noción de sistema de gestión es exclusiva del HLS y de ISO 50001; ISO 50002 asume, a lo sumo, la coexistencia con un SGEn preexistente (véase 5.2.b.4, que pide al auditor consultar los sistemas de gestión existentes).",
      discussionQuestion: "¿Puede una organización lograr 'mejora del desempeño energético' sostenida sin un sistema de gestión formal, o es éste la condición trascendental de toda mejora que pretenda ser sistemática y no episódica?",
      discussionKeyPoints: "La mejora episódica (p. ej. reparar fugas una vez) es posible sin sistema, pero la mejora sostenida exige la retroalimentación PDCA que sólo un sistema de gestión institucionaliza. Por eso ISO 50001 condiciona la certificación a la existencia del sistema, mientras la auditoría (ISO 50002) puede detectar oportunidades puntuales sin presuponer gobernanza alguna.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Elementos interrelacionados que establecen política, objetivos y procesos para lograr resultados.",
        citedRef: "NTC-ISO 50001:2019, 3.2.1",
        keywords: ["estructura","política","objetivos","procesos"],
        visualIcon: "🧩"
      }
    },
    {
      id: "iso50001-3.2.2",
      standard: "ISO 50001:2018",
      code: "3.2.2",
      term: "sistema de gestión de la energía (SGEn)",
      englishTerm: "energy management system (EnMS)",
      category: "sistema_gestion",
      normativeReference: "ISO 50001:2018, 3.2.2: 'Sistema de gestión (3.2.1) para establecer una política energética (3.2.4), objetivos (3.4.13), metas energéticas (3.4.15), planes de acción y procesos (3.3.6) para lograr los objetivos y las metas energéticas'.",
      ownWords: "El SGEn es la especialización energética del sistema de gestión: el andamiaje institucional que traduce la política energética en objetivos, metas, planes de acción y procesos operativos. Su particularidad es que el 'resultado' que persigue —la mejora del desempeño energético (3.4.6)— es cuantificable y normalizable, a diferencia de otros sistemas de gestión. Es el objeto mismo que ISO 50001 especifica y certifica.",
      caseApplication: "El SGEn que MetalMecánica debe construir partiría de una política energética (hoy inexistente), definiría una LBEn a partir de los 229.950 MJ/mes y establecería IDEn por proceso (p. ej. kWh por pieza soldada o MJ por kg tratado térmicamente). Los planes de acción priorizarían los cuellos de botella identificados: fugas de aire comprimido (25–30%), factor de potencia de soldadura (0,35–0,60) y exceso de aire en los hornos por efecto de altitud. El SGEn es, en suma, el vehículo para convertir el ahorro potencial en rutina gestionada sobre 60 empleados y dos turnos.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente (presupone su posible existencia)",
      isoComparison: "ISO 50002:2014 no define el SGEn ni exige su implantación; la auditoría puede realizarse con independencia de que exista un sistema de gestión. Sin embargo, ISO 50002 sí interactúa con él: la cláusula 5.2.b.4 pide al auditor recabar los sistemas de gestión (ambiental, calidad, energía) existentes, y el Informe Técnico de la propia ISO 50001 (cláusula 6.3) sugiere la auditoría como insumo del SGEn. Son instrumentos autónomos pero sinérgicos.",
      discussionQuestion: "¿Es metodológicamente defendible auditar energéticamente una planta sin SGEn, o la auditoría presupone un mínimo de madurez de gestión para que sus hallazgos sean accionables?",
      discussionKeyPoints: "La auditoría es precisamente más valiosa cuando no hay SGEn, pues produce la evidencia de línea base (balance y flujo energético) que justifica crearlo. La accionabilidad no depende de la madurez de gestión sino de la calidad técnica del diagnóstico y del compromiso de la alta dirección para implementar las oportunidades detectadas.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Sistema de gestión que traduce la política energética en objetivos, metas y planes de acción.",
        citedRef: "NTC-ISO 50001:2019, 3.2.2",
        keywords: ["gobernanza","mejora","metas","plan"],
        visualIcon: "⚡"
      }
    },
    {
      id: "iso50001-3.2.3",
      standard: "ISO 50001:2018",
      code: "3.2.3",
      term: "política",
      englishTerm: "policy",
      category: "sistema_gestion",
      normativeReference: "ISO 50001:2018, 3.2.3: 'Intenciones y dirección de una organización (3.1.1), expresadas formalmente por su alta dirección (3.1.2)'. Es el término genérico HLS del cual la 'política energética' (3.2.4) es una especialización.",
      ownWords: "La política es la declaración genérica de intenciones y rumbo que la alta dirección formaliza como marco orientador de la organización. En el HLS actúa como vértice normativo: toda política sectorial (energética, ambiental, de calidad) hereda su estructura de compromiso y comunicación. Su función no es técnica sino directiva —fijar el 'para qué' y el 'hacia dónde'— antes de que los objetivos lo operacionalicen.",
      caseApplication: "La ausencia de una política energética formal en MetalMecánica no significa ausencia de dirección de facto: la gerencia opera hoy con una intención implícita de 'no exceder costos' energéticos (15% del OPEX). Formalizar una política implica que la alta dirección declare por escrito su compromiso con la mejora del desempeño, el cumplimiento de RETIE/CREG y la asignación de recursos, y que la comunique a los 60 empleados de ambos turnos. Ese acto es el primero del ciclo PDCA del SGEn.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente (cf. 3.1 objetivo de la auditoría)",
      isoComparison: "ISO 50002:2014 no define 'política'; su equivalente funcional más cercano es el 'objetivo de la auditoría' (3.1), que fija el propósito acordado para un ejercicio puntual, no una dirección organizacional permanente. La distinción es reveladora: ISO 50001 gobierna intenciones duraderas, ISO 50002 acuerda propósitos acotados.",
      discussionQuestion: "¿Puede una política energética ser genuinamente 'formal' sin compromisos cuantitativos de mejora, o la declaración cualitativa de intenciones es un simulacro normativo sin contenido operativo?",
      discussionKeyPoints: "ISO 50001 exige que la política incluya el compromiso con la mejora del desempeño y con el cumplimiento de requisitos, pero deja la cuantificación a los objetivos y metas (3.4.13/3.4.15). Una política sin traducirse en objetivos medibles deviene retórica; la formalidad del compromiso se verifica, en última instancia, en la cadena política → objetivos → metas → IDEn.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Intenciones y dirección formalizadas por la alta dirección; marco genérico de compromiso.",
        citedRef: "NTC-ISO 50001:2019, 3.2.3",
        keywords: ["intención","dirección","alta dirección"],
        visualIcon: "📖"
      }
    },
    {
      id: "iso50001-3.2.4",
      standard: "ISO 50001:2018",
      code: "3.2.4",
      term: "política energética",
      englishTerm: "energy policy",
      category: "sistema_gestion",
      normativeReference: "ISO 50001:2018, 3.2.4: 'Declaración de la organización (3.1.1) de sus intenciones, direcciones y compromisos generales relacionados con su desempeño energético (3.4.3), expresada formalmente por la alta dirección (3.1.2)'. Se apoya en el término genérico 'política' (3.2.3).",
      ownWords: "La política energética es la declaración de compromiso específica que ancla el SGEn: expresa las intenciones, el rumbo y los compromisos de la organización respecto de su desempeño energético, y es formulada formalmente por la alta dirección. Es a la vez carta de intenciones y cláusula de rendición de cuentas, pues compromete la mejora continua del desempeño y el cumplimiento de requisitos legales y de otro tipo. Sin ella, el SGEn carece de fundamento normativo interno.",
      caseApplication: "La política energética de MetalMecánica debería comprometer la reducción del costo energético (15% del OPEX) mediante la mejora del desempeño en los cinco procesos, el cumplimiento del RETIE y la normativa CREG, y la capacitación de los 60 empleados en dos turnos. Debería, además, reconocer la doble naturaleza de su matriz: electricidad (59,5% física / 83,5% costo) y gas natural (40,5% física / 16,5% costo), y la criticidad del aire comprimido. Su formalización es el requisito previo para fijar objetivos y metas cuantificables.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente (cf. 3.1 objetivo de la auditoría)",
      isoComparison: "ISO 50002:2014 no define política energética; su horizonte es el 'objetivo de la auditoría' (3.1), acordado para delimitar un diagnóstico, no para gobernar la mejora continua. La política energética es el compromiso institucional que la auditoría no puede sustituir: una auditoría detecta oportunidades, pero sólo una política las convierte en deber organizacional.",
      discussionQuestion: "¿Qué relación lógica debe existir entre la política energética (3.2.4) y el alcance del SGEn (3.1.4) para que el compromiso de mejora no sea inaplicable en la práctica?",
      discussionKeyPoints: "La política compromete el desempeño de los energéticos y procesos dentro del alcance; si éste excluye un energético significativo, el compromiso queda formalmente vacío para esa fracción de la matriz. Por tanto, política y alcance deben ser coextensivos: el compromiso declarado sólo es auditable respecto del universo energético efectivamente gobernado.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Declaración de compromiso con el desempeño energético, firmada por la alta dirección.",
        citedRef: "NTC-ISO 50001:2019, 3.2.4",
        keywords: ["compromiso","desempeño","cumplimiento","mejora"],
        visualIcon: "🎯"
      }
    },
    {
      id: "iso50001-3.2.5",
      standard: "ISO 50001:2018",
      code: "3.2.5",
      term: "equipo de gestión de la energía",
      englishTerm: "energy management team",
      category: "sistema_gestion",
      normativeReference: "ISO 50001:2018, 3.2.5: 'Persona(s) con responsabilidad y autoridad para la implementación eficaz de un sistema de gestión de la energía (3.2.2) y para la entrega de la mejora del desempeño energético (3.4.6)'. La Nota 1 admite que una sola persona pueda desempeñar el rol según el tamaño y los recursos de la organización.",
      ownWords: "El equipo de gestión de la energía es el órgano ejecutor permanente del SGEn: detenta responsabilidad y autoridad tanto para implementar eficazmente el sistema como para entregar resultados de mejora del desempeño. Su tamaño es proporcional a la organización —puede ser una sola persona—, pero su función es indelegable en lo esencial: operar la planificación, el control y la revisión del sistema de forma continua, no puntual.",
      caseApplication: "En una planta de 60 empleados, el equipo de gestión de la energía podría ser reducido (p. ej. un líder energético apoyado por los jefes de producción y mantenimiento), con autoridad para actuar sobre los cinco procesos. Sus tareas inmediatas incluyen levantar la LBEn (229.950 MJ/mes), definir IDEn, priorizar las fugas de aire comprimido (25–30%) y el FP de soldadura (0,35–0,60), y reportar a la alta dirección. La Nota 1 es pertinente: una PYME de 3.000 m² no justifica un equipo numeroso, pero sí un rol con autoridad real.",
      relationType: "Contraste / Falso Amigo",
      pairedTermCode: "ISO 50002: 3.5 (auditor energético)",
      isoComparison: "El 'equipo de gestión de la energía' (ISO 50001, 3.2.5) es un órgano permanente de gobernanza, mientras que el 'auditor energético' (ISO 50002, 3.5) es una figura técnica transitoria que conduce una auditoría. Son roles complementarios pero no intercambiables: el equipo gestiona el sistema día a día; el auditor lo evalúa o diagnostica en un momento dado. Confundirlos degrada tanto la independencia del diagnóstico como la continuidad de la gestión.",
      discussionQuestion: "¿Es compatible que el mismo ingeniero que integra el equipo de gestión de la energía actúe como auditor energético interno de su propia planta, o se viola la exigencia de objetividad e independencia?",
      discussionKeyPoints: "ISO 50002 (cláusula 4.2.3) exige que el auditor actúe de forma independiente e imparcial y, si es interno, pide minimizar el sesgo, lo que en la práctica desaconseja auditar el propio sistema gestionado. La separación de roles protege la credibilidad del diagnóstico; la unidad de persona es admisible en organizaciones pequeñas, pero con salvaguardas de objetividad explícitas y documentadas.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Persona(s) con autoridad para implementar el SGEn y entregar mejora del desempeño.",
        citedRef: "NTC-ISO 50001:2019, 3.2.5",
        keywords: ["roles","autoridad","implementación","mejora"],
        visualIcon: "🛠️"
      }
    },

    /* =====================================================================
       ISO 50001:2018 — 3.3 Términos relacionados con los requisitos (9)
       ===================================================================== */
    {
      id: "iso50001-3.3.1",
      standard: "ISO 50001:2018",
      code: "3.3.1",
      term: "requisito",
      englishTerm: "requirement",
      category: "requisitos",
      normativeReference: "ISO 50001:2018, 3.3.1: 'Necesidad o expectativa establecida, generalmente implícita u obligatoria'. La Nota 2 precisa que un requisito especificado es aquel que está declarado, por ejemplo en la información documentada (3.3.5).",
      ownWords: "El requisito es la unidad normativa elemental del SGEn: toda necesidad o expectativa, explícita, implícita u obligatoria, cuyo cumplimiento la organización debe asegurar. La triple modalidad (establecida/implícita/obligatoria) cubre desde lo contractual y lo legal hasta las buenas prácticas comúnmente aceptadas. Es la materia prima de la evaluación de conformidad y el ancla de la no conformidad (3.3.3).",
      caseApplication: "MetalMecánica enfrenta requisitos obligatorios (RETIE para instalaciones eléctricas, regulación CREG para tarifas y factor de potencia, normas técnicas colombianas NTC), requisitos establecidos (contratos con comercializadores de energía y gas, exigencias de clientes automotrices) y requisitos implícitos (operar sin sobrepresión, mantener FP aceptable). La cláusula 4.2 del SGEn le exige identificarlos, acceder a ellos y determinar cómo se aplican a sus usos de energía en los cinco procesos.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente (cf. 5.2.b requisitos regulatorios)",
      isoComparison: "ISO 50002:2014 no define 'requisito' como término; se limita a pedir al auditor que considere los 'requisitos regulatorios u otras variables que afecten la auditoría' (cláusula 5.2.b.1-2). La noción formal de requisito, con su tipología y su papel en la conformidad, es exclusiva del HLS de ISO 50001.",
      discussionQuestion: "¿En qué sentido el carácter 'generalmente implícito' de un requisito lo vuelve jurídicamente exigible dentro del SGEn, si no está escrito en ninguna parte?",
      discussionKeyPoints: "El requisito implícito se vuelve exigible por vía de la práctica común del sector y de las expectativas legítimas de las partes interesadas, no por documento. En el caso de una planta metalmecánica, operar los hornos de tratamiento térmico con exceso de aire moderado es un requisito implícito de buena práctica que, de incumplirse, se traduce en ineficiencia y en riesgo de no conformidad ante una auditoría de certificación.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Necesidad o expectativa establecida, implícita u obligatoria que la organización debe cumplir.",
        citedRef: "NTC-ISO 50001:2019, 3.3.1",
        keywords: ["necesidad","expectativa","cumplimiento"],
        visualIcon: "📋"
      }
    },
    {
      id: "iso50001-3.3.2",
      standard: "ISO 50001:2018",
      code: "3.3.2",
      term: "conformidad",
      englishTerm: "conformity",
      category: "requisitos",
      normativeReference: "ISO 50001:2018, 3.3.2: 'Cumplimiento de un requisito (3.3.1)'. Definición HLS mínima que remite íntegramente al término 'requisito'.",
      ownWords: "La conformidad es el estado de cumplimiento de un requisito; es una relación binaria entre lo que la organización hace y lo que el requisito exige. Su simplicidad definicional esconde su potencia evaluativa: toda la evaluación del SGEn —interna (auditoría 3.3.8) o externa (certificación)— consiste en verificar conformidades y detectar no conformidades. No admite grados intermedios en la terminología, aunque en la práctica se matice por la evidencia.",
      caseApplication: "MetalMecánica estará en conformidad, por ejemplo, si su instalación eléctrica cumple el RETIE y si sus registros de consumo (38.000 kWh/mes y 2.500 m³/mes) satisfacen los requisitos de información documentada que el SGEn establezca. Hoy, sin sistema formal, no puede demostrar conformidad sistemática: carece de criterios declarados contra los cuales evaluar sus cinco procesos. El primer ciclo de auditoría interna revelará el estado real de cumplimiento frente a RETIE/CREG y a los requisitos propios del SGEn.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente",
      isoComparison: "ISO 50002:2014 no define 'conformidad'; su objeto no es evaluar cumplimiento de requisitos de gestión sino cuantificar el desempeño energético y detectar oportunidades. La pareja conformidad/no conformidad pertenece al aparato conceptual del HLS (ISO 50001, 3.3.2 y 3.3.3), ausente por diseño en una norma de diagnóstico técnico.",
      discussionQuestion: "¿Es la conformidad con la norma ISO 50001 garantía de mejora del desempeño energético, o puede una organización ser plenamente conforme y aun así energéticamente ineficiente?",
      discussionKeyPoints: "ISO 50001 exige demostrar 'mejora del desempeño energético' (no sólo conformidad), pero la conformidad con los requisitos del sistema y la mejora del desempeño son cosas distintas: se puede cumplir todos los 'shall' y lograr mejoras marginales. La certificación evalúa conformidad; el valor de negocio reside en la magnitud de la mejora del desempeño, que exige LBEn e IDEn robustos, no sólo evidencia de cumplimiento.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Cumplimiento de un requisito; estado evaluado en auditorías internas y certificación.",
        citedRef: "NTC-ISO 50001:2019, 3.3.2",
        keywords: ["cumplimiento","evaluación","requisito"],
        visualIcon: "✅"
      }
    },
    {
      id: "iso50001-3.3.3",
      standard: "ISO 50001:2018",
      code: "3.3.3",
      term: "no conformidad",
      englishTerm: "nonconformity",
      category: "requisitos",
      normativeReference: "ISO 50001:2018, 3.3.3: 'Incumplimiento de un requisito (3.3.1)'. Complemento lógico exacto de la definición de conformidad (3.3.2).",
      ownWords: "La no conformidad es la negación lógica de la conformidad: el incumplimiento de un requisito, cualquiera sea su fuente (legal, contractual, interno). Es el disparador del ciclo correctivo del SGEn, pues activa la acción correctiva (3.3.4) orientada a eliminar la causa y prevenir la recurrencia. Su correcta identificación exige distinguir el síntoma (p. ej. consumo anómalo) de la causa raíz que lo produce.",
      caseApplication: "Constituyen no conformidades potenciales en MetalMecánica: un factor de potencia de soldadura de 0,35–0,60 que incumpla el límite tarifario de la CREG (penalización por energía reactiva), fugas de aire comprimido del 25–30% que desvirtúen los IDEn, o registros mensuales generales que no satisfagan los requisitos de monitoreo y medición de la cláusula 9.1. Cada una exige una acción correctiva documentada, hoy inexistente, para eliminar la causa y evitar recurrencia.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente (cf. 5.7 análisis de hallazgos)",
      isoComparison: "ISO 50002:2014 no define no conformidad; su análogo operativo es la identificación de desviaciones y oportunidades en el análisis (cláusula 5.7) y el informe (5.8). La no conformidad pertenece al régimen de gestión (ISO 50001), que la gestiona con acción correctiva; la auditoría la sustituye por el hallazgo técnico de ineficiencia, sin la carga normativa de 'incumplimiento de requisito'.",
      discussionQuestion: "¿Cuál es la relación causal entre la 'no conformidad' (3.3.3) y la 'mejora del desempeño energético' (3.4.6): es la no conformidad la vía principal de mejora, o es un canal residual frente a las oportunidades proactivas?",
      discussionKeyPoints: "La no conformidad es un canal reactivo de mejora (corregir desviaciones del requisito), mientras la mejora del desempeño es en gran medida proactiva (reducción de consumo por debajo de la LBEn sin que medie incumplimiento). Un SGEn maduro persigue ambas: cierra no conformidades y, simultáneamente, explota oportunidades de mejora que ningún requisito exige.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Incumplimiento de un requisito; dispara la acción correctiva para eliminar la causa.",
        citedRef: "NTC-ISO 50001:2019, 3.3.3",
        keywords: ["incumplimiento","desviación","causa"],
        visualIcon: "❌"
      }
    },
    {
      id: "iso50001-3.3.4",
      standard: "ISO 50001:2018",
      code: "3.3.4",
      term: "acción correctiva",
      englishTerm: "corrective action",
      category: "requisitos",
      normativeReference: "ISO 50001:2018, 3.3.4: 'Acción para eliminar la causa de una no conformidad (3.3.3) y prevenir que vuelva a ocurrir'. Se distingue de la mera corrección (reparación del efecto inmediato) y de la acción preventiva (eliminación anticipada de causas potenciales).",
      ownWords: "La acción correctiva ataca la causa raíz de una no conformidad con el fin de impedir su recurrencia, diferenciándose de la corrección, que sólo mitiga el efecto. Es un concepto HLS central: el SGEn no se limita a 'apagar incendios' (corregir) sino a erradicar las condiciones sistémicas que los producen. Su eficacia se valida verificando que la no conformidad no reaparece.",
      caseApplication: "Si MetalMecánica detecta que las fugas de aire comprimido (25–30%) provienen de acoples neumáticos sin mantenimiento preventivo, la corrección sería reparar la fuga puntual, mientras la acción correctiva consistiría en instaurar un programa de detección periódica (ultrasonido), un plan de mantenimiento de la red y control de presión de descarga. Análogamente, ante un FP de 0,35 en soldadura, la acción correctiva sería instalar bancos de capacitores o variadores, y no sólo pagar la penalización de la CREG.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente (cf. 5.7 priorización de oportunidades)",
      isoComparison: "ISO 50002:2014 no define acción correctiva; su producto es el informe con oportunidades de mejora priorizadas (cláusulas 5.7–5.8), cuya implementación queda a cargo de la organización. La acción correctiva es el mecanismo de gestión (ISO 50001, cláusula 10.2) que convierte un hallazgo de auditoría o una desviación en mejora institucionalizada.",
      discussionQuestion: "¿Qué distingue conceptualmente una 'acción correctiva' de una 'oportunidad de mejora del desempeño energético' implementada tras una auditoría, y por qué esa distinción importa para la trazabilidad del SGEn?",
      discussionKeyPoints: "La acción correctiva responde a un incumplimiento de requisito (reactiva y con causa de no conformidad identificada); la oportunidad de mejora responde a un potencial de optimización sin que exista incumplimiento (proactiva). Importa porque exigen registros y verificaciones distintos en la cláusula 10.2, y porque mezclarlas diluye la evidencia de mejora del desempeño exigible por la certificación.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Acción que elimina la causa de una no conformidad y previene que se repita.",
        citedRef: "NTC-ISO 50001:2019, 3.3.4",
        keywords: ["causa raíz","recurrencia","corrección"],
        visualIcon: "🔄"
      }
    },
    {
      id: "iso50001-3.3.5",
      standard: "ISO 50001:2018",
      code: "3.3.5",
      term: "información documentada",
      englishTerm: "documented information",
      category: "requisitos",
      normativeReference: "ISO 50001:2018, 3.3.5: 'Información que una organización (3.1.1) tiene que controlar y mantener, y el medio que la contiene'. La Nota 2 distingue entre información para operar (documentación) y evidencia de resultados (registros), y la Nota 1 admite cualquier formato y medio.",
      ownWords: "La información documentada unifica en un solo concepto HLS los antiguos 'documento' y 'registro' de la edición 2011: es tanto la información que define cómo operar como la evidencia de lo realizado. Su amplitud de formato (papel, digital, fotografía) traslada el énfasis del soporte al control de la información. Es el sustrato probatorio del SGEn: sin ella no hay demostración de conformidad ni de mejora.",
      caseApplication: "MetalMecánica deberá generar información documentada que hoy no existe: la política energética, el alcance del SGEn, la LBEn, los IDEn, los planes de acción y los registros de consumo (38.000 kWh/mes y 2.500 m³/mes, hoy mensuales y generales). Los registros de monitoreo por proceso —corte, soldadura, tratamiento térmico, aire comprimido y ensamble— constituirán la evidencia de mejora del desempeño. El RETIE, además, exige documentación técnica de las instalaciones eléctricas.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente (cf. 5.8 informe y entregables)",
      isoComparison: "ISO 50002:2014 no define información documentada, pero exige entregables específicos —el informe de auditoría (cláusula 5.8) y el plan de medición (5.5)— que, en una organización con SGEn, se integran como información documentada. La noción HLS de ISO 50001 es más amplia y sistemática: regula el ciclo de vida (crear, actualizar, controlar, conservar) de toda la información del sistema.",
      discussionQuestion: "¿En qué medida la calidad de la 'información documentada' condiciona la credibilidad de la LBEn y los IDEn, y por tanto la demostración de mejora del desempeño energético?",
      discussionKeyPoints: "Una LBEn mal documentada (sin periodo, condiciones ni criterio de normalización) invalida cualquier comparación posterior, pues no se puede demostrar mejora contra una referencia difusa. La información documentada es la capa epistémica del SGEn: su integridad, trazabilidad y control determinan si las afirmaciones de mejora son verificables o meramente declarativas.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Información que la organización controla y mantiene; unifica documentos y registros.",
        citedRef: "NTC-ISO 50001:2019, 3.3.5",
        keywords: ["documento","registro","evidencia","control"],
        visualIcon: "📖"
      }
    },
    {
      id: "iso50001-3.3.6",
      standard: "ISO 50001:2018",
      code: "3.3.6",
      term: "proceso",
      englishTerm: "process",
      category: "requisitos",
      normativeReference: "ISO 50001:2018, 3.3.6: 'Conjunto de actividades interrelacionadas o que interactúan, que transforman las entradas en salidas'. La Nota 1 distingue procesos físicos (p. ej. procesos que usan energía, como la combustión) de procesos de negocio o de servicio (p. ej. gestión de pedidos).",
      ownWords: "El proceso es la unidad funcional de transformación que convierte entradas en salidas mediante actividades interrelacionadas. La Nota 1 es clave para el SGEn: reconoce explícitamente los 'procesos que usan energía' (combustión, compresión) como categoría física distinguible de los procesos administrativos. Es sobre la granularidad de los procesos donde se anclan el uso significativo de la energía y los IDEn.",
      caseApplication: "Los cinco procesos de MetalMecánica son la malla sobre la que se construirá el SGEn: corte/prensado (cargas cíclicas, trabajo en vacío), soldadura (FP 0,35–0,60, THD), tratamiento térmico (hornos de gas, exceso de aire por altitud), generación de aire comprimido (fugas 25–30%) y ensamble/embalaje (iluminación de 3.000 m², bandas). Identificar cada proceso como 'proceso que usa energía' permite asignar consumos (electricidad y gas) y definir IDEn específicos por unidad de salida.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente (cf. 3.9 flujo energético)",
      isoComparison: "ISO 50002:2014 no define 'proceso', pero su 'flujo energético' (3.9) describe o mapea justamente los procesos de transferencia y conversión de energía dentro del alcance. La noción HLS de proceso (ISO 50001, 3.3.6) aporta la granularidad de gestión; el flujo energético de ISO 50002 aporta la representación física de esos mismos procesos como rutas de energía.",
      discussionQuestion: "¿Cómo debe fijarse la granularidad del proceso para que el USE (3.5.6) sea identificable y gestionable sin fragmentar el sistema en unidades tan finas que pierdan significancia?",
      discussionKeyPoints: "La granularidad óptima es aquella que permite atribuir consumo y variable relevante a una unidad con control operativo propio y con aporte material a la matriz (aquí, los cinco procesos). Fragmentar más (hasta el equipo) es válido para diagnóstico (auditoría), pero para el SGEn conviene una agregación que equilibre significancia estadística y accionabilidad de las acciones correctivas.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Actividades interrelacionadas que transforman entradas en salidas; incluye procesos que usan energía.",
        citedRef: "NTC-ISO 50001:2019, 3.3.6",
        keywords: ["transformación","entradas","salidas","uso de energía"],
        visualIcon: "🔄"
      }
    },
    {
      id: "iso50001-3.3.7",
      standard: "ISO 50001:2018",
      code: "3.3.7",
      term: "seguimiento",
      englishTerm: "monitoring",
      category: "requisitos",
      normativeReference: "ISO 50001:2018, 3.3.7: 'Determinación del estado de un sistema, un proceso (3.3.6) o una actividad'. La Nota 2 precisa que, en un SGEn (3.2.2), el seguimiento puede ser una revisión de los datos de energía. Se distingue de la 'medición' (3.4.1), que determina un valor.",
      ownWords: "El seguimiento determina el estado (no necesariamente un valor numérico) de un sistema, proceso o actividad, y en el SGEn se materializa típicamente como revisión de datos energéticos. Se complementa con la medición (3.4.1): el seguimiento observa la evolución y detecta anomalías; la medición cuantifica magnitudes. Es el sentido normativo de la 'V' (Verificar) del ciclo PDCA.",
      caseApplication: "Hoy MetalMecánica no realiza seguimiento continuo: sus registros son mensuales y generales, lo que impide detectar en tiempo real desviaciones como una fuga creciente de aire comprimido o un FP degradado en soldadura. Implantar seguimiento exige instrumentación y telemetría por proceso (medidores en hornos, compresores y tableros) y la revisión periódica de los 38.000 kWh/mes y 2.500 m³/mes desagregados por uso. La cláusula 9.1 del SGEn convierte este seguimiento en requisito.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente (cf. 5.5 plan de medición)",
      isoComparison: "ISO 50002:2014 no define 'seguimiento', pero su 'plan de medición' (cláusula 5.5) organiza la captura de datos durante la auditoría, y el balance energético (3.6) exige reconciliar entradas y salidas. El seguimiento es una función continua del SGEn (ISO 50001, 9.1); en ISO 50002 la captura de datos es acotada al periodo de auditoría y orientada a cerrar el balance y cuantificar oportunidades.",
      discussionQuestion: "¿Puede existir 'mejora del desempeño energético' demostrable sin seguimiento continuo, o la ausencia de seguimiento reduce toda mejora a una afirmación no verificable?",
      discussionKeyPoints: "Sin seguimiento no hay serie temporal ni línea de base fiable, por lo que la mejora no puede verificarse contra la LBEn (exigencia de ISO 50015 para el M&V). El seguimiento es, pues, condición epistémica de la mejora: convierte el ahorro declarado en ahorro medido y atribuible a las acciones implementadas.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Determinación del estado de un sistema o proceso; en el SGEn, revisión de datos energéticos.",
        citedRef: "NTC-ISO 50001:2019, 3.3.7",
        keywords: ["estado","datos","verificar","vigilancia"],
        visualIcon: "🔍"
      }
    },
    {
      id: "iso50001-3.3.8",
      standard: "ISO 50001:2018",
      code: "3.3.8",
      term: "auditoría",
      englishTerm: "audit",
      category: "requisitos",
      normativeReference: "ISO 50001:2018, 3.3.8: 'Proceso (3.3.6) sistemático, independiente y documentado para obtener evidencia de auditoría y evaluarla objetivamente con el fin de determinar el grado en que se cumplen los criterios de auditoría'. La Nota 4 es decisiva: en esta norma, 'auditoría' significa la auditoría interna del SGEn y es diferente de una 'auditoría energética'.",
      ownWords: "La auditoría es el proceso de verificación sistemático e independiente que confronta la evidencia recogida con criterios predefinidos para determinar su grado de cumplimiento. En ISO 50001, por la Nota 4, se refiere específicamente a la auditoría interna del sistema de gestión (cláusula 9.2), no al diagnóstico energético técnico. Es el instrumento de la 'V' del PDCA que valida la eficacia del SGEn como sistema de gobernanza.",
      caseApplication: "Una auditoría interna del SGEn en MetalMecánica verificaría si el sistema implantado cumple los requisitos de ISO 50001: si la política energética existe y se comunica, si la LBEn y los IDEn están definidos, si hay seguimiento de los cinco procesos y si las acciones correctivas (fugas, FP, exceso de aire) se cierran. No mediría, en principio, la eficiencia térmica del horno: eso corresponde a una auditoría energética. La distinción evita que la verificación de gobernanza se confunda con el diagnóstico técnico.",
      relationType: "Contraste / Falso Amigo",
      pairedTermCode: "ISO 50002: 3.3 (auditoría energética)",
      isoComparison: "Este es el falso amigo por antonomasia: 'auditoría' (ISO 50001, 3.3.8) evalúa la conformidad del SGEn con criterios de gestión (cláusula 9.2), mientras 'auditoría energética' (ISO 50002, 3.3) analiza el uso y consumo de energía para cuantificar oportunidades de mejora. ISO 50003 regula la acreditación de la primera; ISO 50002 el proceso de la segunda. La Nota 4 de 3.3.8 existe precisamente para desambiguarlas.",
      discussionQuestion: "¿Por qué la Nota 4 de 3.3.8 se sintió obligada a declarar explícitamente que 'auditoría' difiere de 'auditoría energética', y qué revela esa necesidad sobre los riesgos de homonimia en la normalización?",
      discussionKeyPoints: "La Nota 4 revela que la homonimia entre ambos términos ya había generado malentendidos operativos (auditar el sistema vs. diagnosticar la energía) con consecuencias de alcance y competencia. El deslinde protege la integridad de ambos objetos: quien audita gobernanza no necesita ser experto en combustión, y quien diagnostica energía no verifica la conformidad del sistema.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Proceso sistemático, independiente y documentado que evalúa el cumplimiento de criterios.",
        citedRef: "NTC-ISO 50001:2019, 3.3.8",
        keywords: ["verificación","evidencia","criterios","independencia"],
        visualIcon: "⚖️"
      }
    },
    {
      id: "iso50001-3.3.9",
      standard: "ISO 50001:2018",
      code: "3.3.9",
      term: "externalizar (verbo)",
      englishTerm: "outsource (verb)",
      category: "requisitos",
      normativeReference: "ISO 50001:2018, 3.3.9: 'Establecer un acuerdo en el que una organización (3.1.1) externa realiza parte de una función o proceso (3.3.6) de una organización'. La Nota 1 aclara que, aunque la organización externa está fuera del alcance del SGEn, la función o proceso externalizado permanece dentro del alcance.",
      ownWords: "Externalizar es transferir a un tercero la ejecución de una función o proceso, sin transferir la responsabilidad: la Nota 1 subraya que lo externalizado sigue dentro del alcance del SGEn. Es un matiz HLS crucial —la organización conserva el control y la rendición de cuentas sobre el desempeño energético de lo delegado. La externalización exige, por tanto, determinar el grado de control operacional que se ejerce sobre el proveedor.",
      caseApplication: "MetalMecánica podría considerar externalizar el mantenimiento de la red de aire comprimido o el servicio de los hornos de tratamiento térmico a un contratista especializado. Conforme a 3.3.9, esa decisión no excluye dichos procesos del SGEn: las fugas (25–30%) y la eficiencia de los hornos (gas natural, 40,5% de la matriz física) seguirían dentro del alcance, y la empresa debería fijar requisitos energéticos al proveedor y controlar su desempeño. El SGEn regula el 'qué', aunque el 'quién' sea externo.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente (cf. 3.5 auditor interno/externo)",
      isoComparison: "ISO 50002:2014 no define 'externalizar' como término de gestión, aunque sí contempla la externalización del propio rol de auditor (3.5, Nota 1: auditores internos o externos como consultores y ESEs). La externalización de procesos es una categoría del HLS (ISO 50001, 3.3.9 y cláusula 8.1) que obliga a gestionar el control operacional sobre lo delegado; en ISO 50002 el concepto aparece sólo como opción de quién ejecuta la auditoría.",
      discussionQuestion: "¿Qué paradoja plantea la Nota 1 de 3.3.9 —lo externalizado permanece dentro del alcance— para la exigencia de control operacional del SGEn, y cómo se resuelve en la práctica contractual?",
      discussionKeyPoints: "La paradoja es que la organización responde por un desempeño que no ejecuta. Se resuelve trasladando los requisitos energéticos al contrato (SLA con indicadores, umbrales de fuga, rendimiento del horno) y verificando el desempeño del proveedor como parte del control operacional de la cláusula 8.1, de modo que la externalización no degrade la LBEn ni los IDEn.",
      relatedProcesses: ["aire_comprimido", "transversal"],
      quick: {
        concept: "Acuerdo donde un tercero realiza una función o proceso que sigue dentro del alcance del SGEn.",
        citedRef: "NTC-ISO 50001:2019, 3.3.9",
        keywords: ["tercero","control operacional","alcance"],
        visualIcon: "🤝"
      }
    },

    /* =====================================================================
       ISO 50001:2018 — 3.4 Términos relacionados con el desempeño (16)
       ===================================================================== */
    {
      id: "iso50001-3.4.1",
      standard: "ISO 50001:2018",
      code: "3.4.1",
      term: "medición",
      englishTerm: "measurement",
      category: "desempeno",
      normativeReference: "ISO 50001:2018, 3.4.1: 'Proceso (3.3.6) para determinar un valor'. La Nota 1 remite a la Guía ISO/IEC 99 (VIM) para conceptos adicionales de medición, como exactitud, incertidumbre y trazabilidad metrológica.",
      ownWords: "La medición es el proceso de asignar un valor numérico a una magnitud, dotado de exigencias metrológicas (exactitud, incertidumbre, trazabilidad) que la distinguen del mero seguimiento. Es el fundamento cuantitativo del desempeño energético: sin medición fiable no hay IDEn ni LBEn defendibles. La remisión al VIM subraya que el SGEn hereda el rigor de la metrología general.",
      caseApplication: "MetalMecánica debe reemplazar sus registros mensuales generales por medición desagregada: submedidores eléctricos por tablero/proceso, medición del gas natural en los hornos (2.500 m³/mes), medición de caudal y presión en la red de aire comprimido y del factor de potencia en soldadura (0,35–0,60). La exactitud de estos medidores —y su calibración— condiciona la validez de la LBEn de 229.950 MJ/mes y de cualquier IDEn que se derive de ella.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente (cf. 5.5 plan de medición)",
      isoComparison: "ISO 50002:2014 no define 'medición' como término, pero su cláusula 5.5 exige un 'plan de medición' para la auditoría y sus definiciones de balance (3.6) y flujo (3.9) presuponen datos medidos. La medición en ISO 50001 es una categoría permanente del SGEn (cláusula 9.1); en ISO 50002 es una actividad acotada y orientada a cerrar el balance y validar oportunidades.",
      discussionQuestion: "¿Qué nivel de incertidumbre de medición es tolerable para que una mejora del desempeño energético declarada sea estadísticamente distinta de cero, y qué rol juega el VIM en esa decisión?",
      discussionKeyPoints: "La mejora declarada debe exceder la incertidumbre combinada de los instrumentos; de lo contrario, el 'ahorro' es ruido metrológico. El VIM aporta el marco para propagar incertidumbres y establecer trazabilidad, lo que convierte la elección y calibración de medidores en una decisión epistémica, no sólo logística, del SGEn.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Proceso para determinar un valor; fundamento metrológico del desempeño energético.",
        citedRef: "NTC-ISO 50001:2019, 3.4.1",
        keywords: ["valor","metrología","incertidumbre","calibración"],
        visualIcon: "📏"
      }
    },
    {
      id: "iso50001-3.4.2",
      standard: "ISO 50001:2018",
      code: "3.4.2",
      term: "desempeño",
      englishTerm: "performance",
      category: "desempeno",
      normativeReference: "ISO 50001:2018, 3.4.2: 'Resultado medible'. La Nota 1 indica que puede referirse a hallazgos cuantitativos o cualitativos; la Nota 2, que puede relacionarse con la gestión de actividades, procesos (3.3.6), productos o sistemas.",
      ownWords: "El desempeño es el resultado medible de una actividad, proceso, producto o sistema, sea cuantitativo o cualitativo. Es el concepto paraguas HLS del cual el 'desempeño energético' (3.4.3) es un componente específico. Su genericidad permite integrar la dimensión energética con otros desempeños (financiero, operativo) bajo una misma lógica de medición y mejora.",
      caseApplication: "El desempeño global de MetalMecánica incluye su productividad (piezas por turno en dos turnos de 6 días) y su resultado financiero, pero el SGEn se concentra en el componente energético: cuántos MJ se requieren por pieza fabricada en cada uno de los cinco procesos. Vincular el desempeño energético al desempeño operativo (p. ej. kWh por pieza soldada) permite que la mejora energética se exprese en términos que la dirección comprende: costo por unidad (15% del OPEX).",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: 3.10 (desempeño energético)",
      isoComparison: "ISO 50002:2014 no define el 'desempeño' genérico, sino directamente el 'desempeño energético' (3.10). La edición 2018 de ISO 50001 introduce el término genérico (3.4.2) por alineación HLS y lo articula con el desempeño energético (3.4.3) mediante la Nota 2, que lo declara 'componente del desempeño del SGEn'.",
      discussionQuestion: "¿Aporta algo analítico la introducción del 'desempeño' genérico (3.4.2) junto al 'desempeño energético' (3.4.3), o es una redundancia estructural impuesta por el HLS sin valor operativo?",
      discussionKeyPoints: "Sí aporta: permite distinguir la eficacia del SGEn como sistema (desempeño de gestión) de la mejora física del desempeño energético (resultado), dos cosas que la certificación evalúa por separado. Un SGEn puede ser 'eficaz' (conforme) sin mejorar el desempeño energético, y viceversa; la distinción 3.4.2/3.4.3 hace explícita esa bifurcación.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Resultado medible de una actividad, proceso, producto o sistema.",
        citedRef: "NTC-ISO 50001:2019, 3.4.2",
        keywords: ["resultado","medible","cuantitativo"],
        visualIcon: "📊"
      }
    },
    {
      id: "iso50001-3.4.3",
      standard: "ISO 50001:2018",
      code: "3.4.3",
      term: "desempeño energético",
      englishTerm: "energy performance",
      category: "desempeno",
      normativeReference: "ISO 50001:2018, 3.4.3: 'Resultado(s) medible(s) relacionados con la eficiencia energética (3.5.3), el uso de la energía (3.5.4) y el consumo de energía (3.5.2)'. La Nota 2 lo declara componente del desempeño (3.4.2) del SGEn (3.2.2).",
      ownWords: "El desempeño energético es el resultado medible que emerge de la tríada eficiencia–uso–consumo de energía; no es un número aislado sino una constelación de resultados cuantificables. Es el objeto de mejora del SGEn: todo el aparato normativo (IDEn, LBEn, metas) existe para mover favorablemente este resultado. Su carácter 'medible' lo somete a las exigencias metrológicas de la medición (3.4.1).",
      caseApplication: "El desempeño energético de MetalMecánica se expresa, entre otros, en el consumo específico por pieza (kWh/pieza), en la eficiencia de los hornos de tratamiento térmico (MJ/kg tratado) y en la intensidad del aire comprimido (kWh por m³ generado con fugas del 25–30%). Mejorarlo implica reducir esos ratios frente a la LBEn, por ejemplo corrigiendo el FP de soldadura (0,35–0,60) o el exceso de aire de combustión. Es el resultado que la alta dirección compromete en la política energética.",
      relationType: "Evolución 2011→2018",
      pairedTermCode: "ISO 50002: 3.10",
      isoComparison: "ISO 50002:2014 (3.10) define 'desempeño energético' con la redacción de ISO 50001:2011, suprimiendo las Notas 1 y 2 'por ser específicas de la gestión'. La edición 2018 añade la nota que lo subsume en el desempeño del SGEn. Es un ejemplo de término 'idéntico en sustancia, distinto en contexto': ISO 50002 lo usa para cuantificar oportunidades de auditoría, ISO 50001 para gobernar su mejora continua.",
      discussionQuestion: "¿Es el desempeño energético un atributo objetivo de la planta o una construcción dependiente de los límites, la LBEn y las variables de normalización que la organización elige?",
      discussionKeyPoints: "Es una construcción: el mismo consumo físico (38.000 kWh/mes) arroja desempeños distintos según el denominador (piezas, kg, m²), la LBEn elegida y las variables normalizadas. Reconocerlo impide fetichizar el indicador y obliga a transparentar las decisiones metodológicas (ISO 50006) que subyacen a toda afirmación de mejora.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Resultados medibles de eficiencia, uso y consumo de energía; objeto de mejora del SGEn.",
        citedRef: "NTC-ISO 50001:2019, 3.4.3",
        keywords: ["eficiencia","uso","consumo","mejora"],
        visualIcon: "📈"
      }
    },
    {
      id: "iso50001-3.4.4",
      standard: "ISO 50001:2018",
      code: "3.4.4",
      term: "indicador de desempeño energético (IDEn)",
      englishTerm: "energy performance indicator (EnPI)",
      category: "desempeno",
      normativeReference: "ISO 50001:2018, 3.4.4: 'Medida o unidad del desempeño energético (3.4.3), según la defina la organización (3.1.1)'. La Nota 1 admite métrica simple, ratio o modelo; la Nota 2 remite a ISO 50006 para información adicional sobre IDEn.",
      ownWords: "El IDEn es la regla de medición —métrica simple, ratio o modelo— que la organización define para cuantificar su desempeño energético. La distinción frente al 'valor del IDEn' (3.4.5) es esencial: el IDEn es el instrumento conceptual, no el dato. Su elección es una decisión metodológica de primer orden, pues determina qué se mide y qué queda invisible, y debe ser coherente con los USEs y las variables relevantes.",
      caseApplication: "MetalMecánica definiría IDEn diferenciados: kWh eléctrico por pieza cortada/prensada, kWh por pieza soldada (corrigiendo FP), MJ de gas natural por kg tratado térmicamente, kWh por m³ de aire comprimido útil y kWh por m² iluminado en ensamble. La elección de estos IDEn debe seguir ISO 50006 y capturar los USEs: por ejemplo, un IDEn de aire comprimido normalizado por producción expondría el costo de las fugas (25–30%).",
      relationType: "Evolución 2011→2018",
      pairedTermCode: "ISO 50002: 3.11",
      isoComparison: "ISO 50002:2014 (3.11) define el IDEn como 'valor cuantitativo o medida del desempeño energético', sin separar la regla del dato, heredando ISO 50001:2011. La edición 2018 desdobla el concepto (3.4.4 regla / 3.4.5 valor) y remite a ISO 50006, que formaliza los modelos de IDEn (métrica, ratio, modelo estadístico). El IDEn es el puente entre la gestión (ISO 50001) y el diagnóstico (ISO 50002): la auditoría calcula IDEn puntuales, el SGEn los institucionaliza como serie.",
      discussionQuestion: "¿Bajo qué condiciones un IDEn de tipo 'modelo estadístico' (ISO 50006) es superior a un ratio simple, y qué riesgos introduce la complejidad del modelo en la gobernanza del SGEn?",
      discussionKeyPoints: "El modelo estadístico es superior cuando múltiples variables relevantes (producción, clima, altitud) explican el consumo y un ratio simple confundiría sus efectos; permite aislar la mejora 'real' de la variación ambiental. Su riesgo es la opacidad: un modelo sobreajustado puede atribuir a mejora lo que es ruido, por lo que exige validación, documentación y competencia estadística en el equipo de gestión de la energía.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Medida o regla que cuantifica el desempeño energético: métrica, ratio o modelo.",
        citedRef: "NTC-ISO 50001:2019, 3.4.4",
        keywords: ["indicador","métrica","ratio","modelo"],
        visualIcon: "🧮"
      }
    },
    {
      id: "iso50001-3.4.5",
      standard: "ISO 50001:2018",
      code: "3.4.5",
      term: "valor del indicador de desempeño energético (valor del IDEn)",
      englishTerm: "energy performance indicator value (EnPI value)",
      category: "desempeno",
      normativeReference: "ISO 50001:2018, 3.4.5: 'Cuantificación del IDEn (3.4.4) en un punto o durante un periodo de tiempo especificado'. Es el resultado numérico de aplicar la regla (IDEn) a un contexto temporal concreto.",
      ownWords: "El valor del IDEn es la instanciación numérica de la regla IDEn en un instante o periodo: si el IDEn es 'kWh por pieza', su valor es '2,4 kWh/pieza en octubre'. Este desdoblamiento permite separar el diseño del indicador (estable, gobernado) de su comportamiento (variable, monitoreado). Es el dato que se compara contra la LBEn y las metas para demostrar la mejora del desempeño energético.",
      caseApplication: "Para MetalMecánica, el 'valor del IDEn' sería, por ejemplo, el MJ de gas natural por kg tratado en cada mes: si en el periodo base el horno consumió 93.150 MJ/mes (2.500 m³) para una producción dada, el valor del IDEn de la LBEn se convierte en la referencia contra la que se evaluará el efecto de reducir el exceso de aire de combustión. La serie temporal de valores del IDEn es la que alimenta los modelos CUSUM e IB100 de la Guía RECIEE.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: 3.11 (IDEn, sin desdoblar)",
      isoComparison: "El 'valor del IDEn' (3.4.5) es una novedad de ISO 50001:2018, sin contraparte en ISO 50002:2014, cuyo IDEn (3.11) fusiona regla y valor. Este desdoblamiento es condición para el M&V de ISO 50015 y para los modelos de la Guía RECIEE, que requieren series de valores de IDEn (no meras reglas) para calcular IB100 y CUSUM. La auditoría calcula valores puntuales; el SGEn los convierte en serie gobernada.",
      discussionQuestion: "¿Por qué la distinción IDEn/valor del IDEn es imprescindible para el M&V (ISO 50015) y qué fracasa metodológicamente si se colapsa la regla con el dato, como hace ISO 50002:2014?",
      discussionKeyPoints: "El M&V exige una regla fija (IDEn) cuyos valores se comparan antes/después de una acción; colapsar regla y dato impide saber si cambió el desempeño o cambió la forma de medirlo. El desdoblamiento garantiza la comparabilidad diacrónica: la regla permanece constante mientras el valor registra la evolución, que es exactamente lo que CUSUM necesita para detectar cambios de tendencia.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Cuantificación del IDEn en un punto o periodo; el dato frente a LBEn y metas.",
        citedRef: "NTC-ISO 50001:2019, 3.4.5",
        keywords: ["cuantificación","dato","periodo","comparación"],
        visualIcon: "📉"
      }
    },
    {
      id: "iso50001-3.4.6",
      standard: "ISO 50001:2018",
      code: "3.4.6",
      term: "mejora del desempeño energético",
      englishTerm: "energy performance improvement",
      category: "desempeno",
      normativeReference: "ISO 50001:2018, 3.4.6: 'Mejora en los resultados medibles de la eficiencia energética (3.5.3) o del consumo de energía (3.5.2) relacionado con el uso de la energía (3.5.4), en comparación con la línea de base energética (3.4.7)'. La LBEn es, por tanto, el término de comparación constitutivo.",
      ownWords: "La mejora del desempeño energético es la mejora medible de la eficiencia o del consumo, siempre 'en comparación con la línea de base energética'. La referencia a la LBEn es definicional, no accesoria: no hay mejora sin base contra la cual demostrarla. Es el resultado último que ISO 50001 exige acreditar, y su demostración constituye el núcleo de valor del SGEn.",
      caseApplication: "MetalMecánica sólo podrá acreditar mejora del desempeño una vez fije la LBEn (229.950 MJ/mes) y compare los valores del IDEn posteriores a sus acciones: reducción de fugas de aire comprimido (25–30%), corrección del FP de soldadura (0,35–0,60) y optimización del exceso de aire en los hornos. El ahorro del 15% del OPEX energético será la traducción financiera de esa mejora, pero la demostración normativa exige el contraste contra la LBEn, no contra el presupuesto.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: 3.3 (oportunidades de mejora) y 3.6 (balance)",
      isoComparison: "ISO 50002:2014 no define 'mejora del desempeño energético', pero su razón de ser (3.3) es 'identificar, cuantificar e informar las oportunidades de mejora del desempeño energético'. La auditoría provee el inventario de oportunidades; el SGEn (ISO 50001) institucionaliza su captura mediante LBEn, IDEn y metas. El balance energético (3.6) de ISO 50002, además, cuantifica el desperdicio cuya eliminación constituye la mejora.",
      discussionQuestion: "Si la mejora del desempeño energético se define por comparación con la LBEn, ¿qué ocurre cuando la propia LBEn debe recalcularse por cambios en factores estáticos, y cómo se evita que el recálculo 'borre' la mejora ya lograda?",
      discussionKeyPoints: "Cuando cambia un factor estático (p. ej. ampliación de planta o nuevo turno), la LBEn deja de ser representativa y debe redefinirse, pero la norma exige documentar y justificar el ajuste para no perder la trazabilidad de la mejora. El recálculo debe preservar la comparabilidad (normalización 3.4.10) y registrar la mejora acumulada antes del cambio, de modo que el nuevo periodo base no encubra el desempeño previo.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Mejora medible de eficiencia o consumo, siempre comparada con la línea de base energética.",
        citedRef: "NTC-ISO 50001:2019, 3.4.6",
        keywords: ["mejora","LBEn","eficiencia","consumo"],
        visualIcon: "📈"
      }
    },
    {
      id: "iso50001-3.4.7",
      standard: "ISO 50001:2018",
      code: "3.4.7",
      term: "línea de base energética (LBEn)",
      englishTerm: "energy baseline (EnB)",
      category: "desempeno",
      normativeReference: "ISO 50001:2018, 3.4.7: 'Referencia(s) cuantitativa(s) que proporciona(n) una base para comparar el desempeño energético (3.4.3)'. La Nota 2 indica que se usa para determinar la mejora (3.4.6) 'antes y después' o 'con y sin' acciones; las Notas 3 y 4 remiten a ISO 50015 (M&V) e ISO 50006.",
      ownWords: "La LBEn es la referencia cuantitativa que hace posible la comparación del desempeño energético; es el 'cero' contra el cual se mide toda mejora. Se construye a partir de datos de un periodo y condiciones definidas por la organización, y puede ser una o varias (por proceso o energético). Su calidad metodológica —periodo representativo, normalización por variables relevantes— determina la validez de cualquier afirmación de mejora posterior.",
      caseApplication: "MetalMecánica levantaría su LBEn con los datos disponibles (38.000 kWh/mes y 2.500 m³/mes, hoy mensuales y generales) y, preferiblemente, con mediciones desagregadas por los cinco procesos. Una LBEn robusta distinguiría, por ejemplo, el consumo de soldadura normalizado por producción del de tratamiento térmico normalizado por kg, incorporando la altitud (ASNM) como variable relevante del exceso de aire. Sin esta base, las futuras acciones correctivas no podrán demostrar ahorro.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: 3.6 (balance energético)",
      isoComparison: "ISO 50002:2014 no define LBEn; su instrumento de referencia es el 'balance energético' (3.6), una instantánea de entradas/salidas que sirve para cuantificar oportunidades, no una serie temporal de referencia. La LBEn es exclusiva del enfoque de gestión (ISO 50001, ISO 50006, ISO 50015): provee la comparación diacrónica que el balance puntual no ofrece. La auditoría puede aportar los datos para construir la LBEn, pero no la define ni la gobierna.",
      discussionQuestion: "¿Qué criterios deben gobernar la selección del periodo de la LBEn para que sea 'representativa', y qué sesgos introduce construirla con los datos mensuales y agregados actuales de la planta?",
      discussionKeyPoints: "El periodo debe cubrir la variabilidad de las variables relevantes (ciclos de producción, estacionalidad, altitud) sin incluir anomalías atípicas; los datos mensuales agregados ocultan la variabilidad intra-mes y mezclan procesos, produciendo una base sesgada. Por eso la LBEn exige, idealmente, desagregación por USE y normalización (3.4.10) antes de fijarse, so pena de subestimar o sobreestimar la mejora futura.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Referencia cuantitativa que sirve de base para comparar y demostrar la mejora del desempeño.",
        citedRef: "NTC-ISO 50001:2019, 3.4.7",
        keywords: ["referencia","línea base","comparación","M&V"],
        visualIcon: "📐"
      }
    },
    {
      id: "iso50001-3.4.8",
      standard: "ISO 50001:2018",
      code: "3.4.8",
      term: "factor estático",
      englishTerm: "static factor",
      category: "desempeno",
      normativeReference: "ISO 50001:2018, 3.4.8: 'Factor identificado que impacta significativamente el desempeño energético (3.4.3) y no cambia rutinariamente'. Ejemplos: tamaño de la instalación, diseño de los equipos instalados, número de turnos semanales, gama de productos. Fuente: ISO 50015:2014, 3.22, modificada.",
      ownWords: "El factor estático es un determinante estructural del desempeño energético que permanece estable en el tiempo (tamaño de planta, diseño de equipos, número de turnos, portafolio de productos). Su relevancia es doble: explica diferencias de consumo 'estructurales' y, cuando cambia, obliga a recalcular la LBEn. Distinguirlo de la variable relevante (3.4.9) es condición para aislar la mejora real de la variación ambiental.",
      caseApplication: "En MetalMecánica, son factores estáticos el área de 3.000 m², el diseño sobredimensionado de motores (>25%), los dos turnos de 6 días (~416 h/mes) y la gama de componentes automotrices. Estos determinan un 'piso' de consumo que no varía con la producción: la iluminación de la nave o la operación en vacío de las prensas dependen de estos factores, no del volumen. Si la empresa añadiera un tercer turno, ese cambio de factor estático exigiría redefinir la LBEn.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: 3.14 (variable pertinente)",
      isoComparison: "El 'factor estático' (3.4.8) es exclusivo de ISO 50001:2018 (tomado de ISO 50015:2014); ISO 50002:2014 sólo contempla la 'variable pertinente' (3.14), sin distinguir lo que cambia de lo que no. Esta asimetría refleja la vocación de cada norma: el SGEn necesita separar estructura (estático) de contexto (relevante) para normalizar la LBEn; la auditoría sólo necesita correlacionar consumo con contexto para explicar el presente.",
      discussionQuestion: "¿Es la frontera entre 'factor estático' y 'variable relevante' una distinción ontológica del sistema energético o una decisión pragmática de la organización, y qué consecuencias tiene elegir mal la clasificación?",
      discussionKeyPoints: "Es en parte ontológica (hay factores que genuinamente no varían) y en parte decisional (el umbral de 'cambio rutinario' lo fija la organización según su horizonte de análisis). Clasificar mal —tratar un factor estático como variable o viceversa— distorsiona la normalización: se sobre-ajustaría la LBEn por un factor constante, o se ignoraría una variable que debería corregir el desempeño reportado.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "transversal"],
      quick: {
        concept: "Factor que impacta el desempeño y no cambia rutinariamente: tamaño, diseño, turnos.",
        citedRef: "NTC-ISO 50001:2019, 3.4.8",
        keywords: ["estructural","constante","diseño","LBEn"],
        visualIcon: "🏭"
      }
    },
    {
      id: "iso50001-3.4.9",
      standard: "ISO 50001:2018",
      code: "3.4.9",
      term: "variable relevante",
      englishTerm: "relevant variable",
      category: "desempeno",
      normativeReference: "ISO 50001:2018, 3.4.9: 'Factor cuantificable que impacta significativamente el desempeño energético (3.4.3) y cambia rutinariamente'. Ejemplos: condiciones climáticas, condiciones de operación (temperatura interior, nivel de iluminación), horas de trabajo, producción. Fuente: ISO 50015:2014, 3.18, modificada.",
      ownWords: "La variable relevante es el determinante cuantificable y cambiante del desempeño energético —clima, producción, horas de operación— que debe medirse para poder normalizar el consumo. Es el insumo de la normalización (3.4.10): sólo aislando su efecto se puede atribuir la variación del IDEn a mejora real y no a cambios de contexto. Su correcta identificación es el corazón metodológico del análisis del desempeño.",
      caseApplication: "Las variables relevantes de MetalMecánica incluyen la producción (piezas/kg por turno), las horas de operación efectivas y, para el tratamiento térmico, las condiciones ambientales ligadas a la altitud (ASNM) que afectan el exceso de aire de combustión. Sin medir la producción, el consumo de soldadura o de los hornos no puede normalizarse, y una caída del IDEn podría deberse a menor producción y no a eficiencia. La Guía RECIEE (CUSUM) exige precisamente estas variables para el análisis.",
      relationType: "Contraste / Falso Amigo",
      pairedTermCode: "ISO 50002: 3.14 (variable pertinente)",
      isoComparison: "La 'variable relevante' (ISO 50001, 3.4.9) y la 'variable pertinente' (ISO 50002, 3.14) son casi homónimas pero funcionalmente distintas: la primera es un insumo de la normalización estadística de la LBEn (junto al factor estático 3.4.8); la segunda es un parámetro de contexto para el análisis causal de la auditoría. El falso amigo invita a tratar la 'variable pertinente' de la auditoría como si bastara para normalizar, cuando ISO 50001 exige, además, la distinción estático/relevante y la regla de normalización 3.4.10.",
      discussionQuestion: "¿Qué riesgo metodológico introduce usar la 'variable pertinente' (ISO 50002, 3.14) como sustituto de la pareja 'factor estático + variable relevante' (ISO 50001, 3.4.8–3.4.9) al construir la LBEn?",
      discussionKeyPoints: "El riesgo es el de normalizar por una variable que no descompone lo estructural de lo coyuntural, produciendo una LBEn que no aísla la mejora real. La auditoría puede identificar variables pertinentes, pero la construcción de la LBEn exige el rigor de ISO 50006/50015: clasificar estáticos vs. relevantes, cuantificar su impacto y documentar la regla de normalización.",
      relatedProcesses: ["tratamiento_termico", "soldadura", "aire_comprimido", "corte_prensado"],
      quick: {
        concept: "Factor cuantificable que cambia rutinariamente e impacta el desempeño; insumo de normalización.",
        citedRef: "NTC-ISO 50001:2019, 3.4.9",
        keywords: ["cuantificable","producción","clima","normalización"],
        visualIcon: "🌡️"
      }
    },
    {
      id: "iso50001-3.4.10",
      standard: "ISO 50001:2018",
      code: "3.4.10",
      term: "normalización",
      englishTerm: "normalization",
      category: "desempeno",
      normativeReference: "ISO 50001:2018, 3.4.10: 'Modificación de los datos para tener en cuenta los cambios, con el fin de permitir la comparación del desempeño energético (3.4.3) en condiciones equivalentes'. Es el procedimiento que hace comparables periodos con distintas variables relevantes.",
      ownWords: "La normalización es el ajuste de los datos energéticos por el efecto de las variables relevantes para comparar el desempeño en condiciones equivalentes. Es la operación que vuelve conmensurables periodos que de otro modo no lo serían (distinta producción, clima, ocupación). Sin normalización, la comparación contra la LBEn es espuria: se confundiría la variación del contexto con la variación de la eficiencia.",
      caseApplication: "Para comparar el consumo de los hornos de tratamiento térmico entre meses, MetalMecánica debe normalizar los MJ de gas natural por kg tratado y, además, por la variable de altitud/combustión; para soldadura, normalizar los kWh por pieza soldada. Sólo así un mes con baja producción no 'parecerá' más eficiente de lo que es. La normalización es también la base de los modelos CUSUM de la Guía RECIEE, que detectan desviaciones del consumo esperado dadas las variables.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: 3.14 (variable pertinente) y 3.6 (balance)",
      isoComparison: "La 'normalización' (3.4.10) es exclusiva de ISO 50001:2018 (alineada con ISO 50006); ISO 50002:2014 no la define, pues su balance energético (3.6) es una reconciliación estática de entradas/salidas, no una serie normalizada. La normalización pertenece al aparato estadístico del SGEn; la auditoría la necesita indirectamente para interpretar sus datos, pero no la institucionaliza como requisito.",
      discussionQuestion: "¿Es la normalización una transformación neutral de los datos o una decisión metodológica cargada de teoría, y qué implicaciones tiene ello para la objetividad de la mejora reportada?",
      discussionKeyPoints: "Es una decisión cargada de teoría: elegir qué variables corrigen el dato y con qué modelo (lineal, ratio, regresión) altera el desempeño reportado. Por eso ISO 50006 exige documentar y validar la regla de normalización; la 'objetividad' no reside en los datos brutos sino en la transparencia y reproducibilidad de la transformación aplicada.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Ajuste de datos por variables relevantes para comparar el desempeño en condiciones equivalentes.",
        citedRef: "NTC-ISO 50001:2019, 3.4.10",
        keywords: ["ajuste","comparación","variables","condiciones"],
        visualIcon: "🧮"
      }
    },
    {
      id: "iso50001-3.4.11",
      standard: "ISO 50001:2018",
      code: "3.4.11",
      term: "riesgo",
      englishTerm: "risk",
      category: "desempeno",
      normativeReference: "ISO 50001:2018, 3.4.11: 'Efecto de la incertidumbre'. La Nota 1 precisa que el efecto es una desviación de lo esperado (positiva o negativa); la Nota 4, que se expresa como combinación de consecuencias y probabilidad (referencias a la Guía ISO 73).",
      ownWords: "El riesgo es el efecto —positivo o negativo— de la incertidumbre sobre el logro de los resultados del SGEn. En el HLS de 2018 el riesgo adquiere estatuto central: la planificación (cláusula 6.1) exige abordar riesgos y oportunidades que afecten el desempeño energético. Su amplitud semántica (incluye oportunidades) evita el sesgo exclusivamente defensivo de la gestión tradicional.",
      caseApplication: "Los riesgos de MetalMecánica incluyen la volatilidad tarifaria de la CREG (afecta el 83,5% del costo energético vía electricidad), la indisponibilidad de gas natural para los hornos (40,5% de la matriz), fallas en la red de aire comprimido que disparen fugas (25–30%) y la pérdida de competitividad ante clientes automotrices exigentes en sostenibilidad. La cláusula 6.1 exige tratarlos; las oportunidades incluyen acceder a programas de eficiencia y modernizar equipos sobredimensionados (>25%).",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente (cf. 5.2.b contexto)",
      isoComparison: "ISO 50002:2014 no define 'riesgo'; su cláusula 5.2.b pide al auditor recabar factores que 'puedan cambiar el alcance, proceso y conclusiones', una consideración contextual sin el aparato formal riesgo/oportunidad del HLS. El riesgo es una categoría de gestión estratégica (ISO 50001, 6.1), ajena al objeto técnico de la auditoría, que no gestiona incertidumbre sino que la documenta como contexto.",
      discussionQuestion: "¿Cómo debe articularse el tratamiento del riesgo energético (6.1) con la mejora del desempeño (3.4.6) para que la gestión de riesgos no se convierta en un fin burocrático desvinculado del resultado físico?",
      discussionKeyPoints: "El riesgo debe subordinarse al desempeño: se gestionan los riesgos y oportunidades que puedan afectar la mejora del desempeño energético y la eficacia del SGEn, no riesgos genéricos. Un riesgo que no se traduce en IDEn, LBEn o metas es administración sin objeto; la cláusula 6.1 vincula ambos registros al exigir que la planificación considere su impacto sobre el desempeño.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Efecto de la incertidumbre; positivo o negativo, exige planificación de riesgos y oportunidades.",
        citedRef: "NTC-ISO 50001:2019, 3.4.11",
        keywords: ["incertidumbre","oportunidad","probabilidad","planificación"],
        visualIcon: "⚠️"
      }
    },
    {
      id: "iso50001-3.4.12",
      standard: "ISO 50001:2018",
      code: "3.4.12",
      term: "competencia",
      englishTerm: "competence",
      category: "desempeno",
      normativeReference: "ISO 50001:2018, 3.4.12: 'Capacidad para aplicar conocimientos y habilidades con el fin de lograr los resultados previstos'. En el SGEn (cláusula 7.2), se refiere a la competencia del personal que afecta el desempeño energético y la eficacia del sistema.",
      ownWords: "La competencia es la capacidad efectiva —no la mera titulación— de aplicar conocimientos y habilidades para producir los resultados previstos. En el SGEn, es un requisito de aseguramiento de la calidad humana del sistema: quienes operan los USEs o el propio SGEn deben ser competentes. Su verificación exige evidencia (formación, experiencia, evaluación), no sólo la posesión formal de credenciales.",
      caseApplication: "En MetalMecánica, la competencia es crítica en los operadores de los hornos de tratamiento térmico (regulación de la combustión y el exceso de aire), en el personal de mantenimiento de la red de aire comprimido (detección de fugas) y en quien gestiona los IDEn y la LBEn. Hoy los 60 empleados no han sido capacitados en eficiencia energética, lo que configura una brecha de competencia que la cláusula 7.2 obliga a cerrar antes de pretender mejora sostenida del desempeño.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente (cf. 4.2.1 competencia del auditor)",
      isoComparison: "ISO 50002:2014 no define 'competencia' como término, pero su cláusula 4.2.1 detalla la competencia exigida al auditor energético (educación, habilidades, experiencia, conocimiento legal). La competencia en ISO 50001 es transversal a la organización (7.2); en ISO 50002 se concentra en el perfil del auditor, reflejando de nuevo la división gestión/diagnóstico.",
      discussionQuestion: "¿Es la competencia (3.4.12) un activo verificable del SGEn o una promesa retórica, y qué evidencia objetiva puede distinguir una organización 'competente' de una que sólo documenta formación?",
      discussionKeyPoints: "Es verificable en la medida en que se demuestre que los conocimientos y habilidades producen los resultados previstos (p. ej. reducción sostenida del exceso de aire tras la capacitación). La evidencia objetiva no es el certificado de formación sino el desempeño observado en los IDEn; por eso la cláusula 7.2 exige determinar la competencia necesaria y evaluar la eficacia de las acciones de formación.",
      relatedProcesses: ["tratamiento_termico", "aire_comprimido", "transversal"],
      quick: {
        concept: "Capacidad de aplicar conocimientos y habilidades para lograr los resultados previstos.",
        citedRef: "NTC-ISO 50001:2019, 3.4.12",
        keywords: ["conocimiento","habilidades","formación","resultados"],
        visualIcon: "🧠"
      }
    },
    {
      id: "iso50001-3.4.13",
      standard: "ISO 50001:2018",
      code: "3.4.13",
      term: "objetivo",
      englishTerm: "objective",
      category: "desempeno",
      normativeReference: "ISO 50001:2018, 3.4.13: 'Resultado a lograr'. La Nota 1 lo admite como estratégico, táctico u operacional; la Nota 4, en el contexto del SGEn, indica que los objetivos los fija la organización de forma coherente con la política energética (3.2.4). Se articula con la meta energética (3.4.15), que es un objetivo cuantificable de mejora.",
      ownWords: "El objetivo es el resultado que la organización se propone lograr, en cualquier nivel (estratégico, táctico, operacional) y disciplina. En el SGEn, los objetivos descienden de la política energética y se operacionalizan en metas energéticas cuantificables. Constituyen el nexo entre el compromiso declarado y la acción medible, y su definición es el acto fundacional de la planificación energética.",
      caseApplication: "Un objetivo de MetalMecánica podría ser 'reducir la intensidad energética de la planta manteniendo la calidad de los componentes automotrices' o 'minimizar las pérdidas del sistema de aire comprimido'. Estos objetivos, coherentes con la futura política energética y con la meta financiera de bajar el 15% del OPEX, se descompondrían en metas energéticas por proceso: p. ej. reducir las fugas de aire comprimido del 25–30% a menos del 10% en un año.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: 3.1 (objetivo de la auditoría)",
      isoComparison: "El 'objetivo' (ISO 50001, 3.4.13) es un resultado organizacional permanente; el 'objetivo de la auditoría' (ISO 50002, 3.1) es el propósito acordado de un ejercicio puntual. La homonimia parcial es engañosa: un objetivo del SGEn persiste en el tiempo, el de la auditoría se agota al entregarse el informe. ISO 50002 usa 'objetivo' con alcance técnico y temporal; ISO 50001, con alcance estratégico y continuo.",
      discussionQuestion: "¿Qué relación de coherencia debe guardar un objetivo energético con la meta financiera de la organización (15% del OPEX) para que el SGEn no sea un subsistema desconectado de la estrategia de negocio?",
      discussionKeyPoints: "El objetivo energético debe traducir la meta financiera en términos de desempeño físico (IDEn/LBEn), no al revés: perseguir el costo puede sacrificar calidad o capacidad. La coherencia se logra cuando cada objetivo energético tiene una expresión financiera derivada (ahorro en $ o COP) y cada meta de costo se sustenta en un cambio medible de desempeño energético.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Resultado que la organización se propone lograr; desciende de la política energética.",
        citedRef: "NTC-ISO 50001:2019, 3.4.13",
        keywords: ["resultado","meta","política","planificación"],
        visualIcon: "🎯"
      }
    },
    {
      id: "iso50001-3.4.14",
      standard: "ISO 50001:2018",
      code: "3.4.14",
      term: "eficacia",
      englishTerm: "effectiveness",
      category: "desempeno",
      normativeReference: "ISO 50001:2018, 3.4.14: 'Grado en el que se realizan las actividades planificadas y se logran los resultados planificados'. Se distingue de la eficiencia (relación recursos/resultados) y, en el SGEn, califica la consecución de objetivos y metas.",
      ownWords: "La eficacia mide si las actividades planificadas se ejecutaron y los resultados planificados se alcanzaron, con independencia del costo de hacerlo. Es el criterio de evaluación del SGEn como sistema (cláusula 9.3, revisión por la dirección): un SGEn es eficaz si cumple su plan y sus objetivos. Se distingue de la eficiencia energética (3.5.3), que es una relación física entrada/salida.",
      caseApplication: "El SGEn de MetalMecánica será eficaz si ejecuta sus planes (p. ej. implantar el programa de detección de fugas) y alcanza sus metas (reducir fugas del 25–30% al 10%, corregir el FP de 0,35–0,60 hacia >0,9). La eficacia se evalúa en la revisión por la dirección y en la auditoría interna (3.3.8); una planta puede ser eficaz en gestión y aun así tener margen de eficiencia energética, o viceversa.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente",
      isoComparison: "ISO 50002:2014 no define 'eficacia'; su criterio de éxito es la calidad técnica del informe y la validez de las oportunidades identificadas, no la consecución de objetivos de gestión. La eficacia es una categoría del HLS que evalúa al SGEn (ISO 50001, 9.3 y 9.2); la auditoría energética se evalúa por la utilidad y rigor de su diagnóstico, no por 'eficacia' en sentido normativo.",
      discussionQuestion: "¿Puede un SGEn ser 'eficaz' (3.4.14) sin lograr mejora del desempeño energético (3.4.6), y qué implicaría esa disociación para la certificación?",
      discussionKeyPoints: "Sí, en el límite: la eficacia evalúa el cumplimiento del plan y de los objetivos, que podrían fijarse sin exigir mejora física del desempeño. Sin embargo, ISO 50001 exige demostrar mejora del desempeño energético como requisito sustantivo, por lo que una disociación persistente entre eficacia (sistema conforme) y mejora (resultado) revelaría un SGEn formalmente correcto pero vacío de valor.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Grado en que se ejecutan las actividades y se logran los resultados planificados.",
        citedRef: "NTC-ISO 50001:2019, 3.4.14",
        keywords: ["cumplimiento","plan","resultados","revisión"],
        visualIcon: "✅"
      }
    },
    {
      id: "iso50001-3.4.15",
      standard: "ISO 50001:2018",
      code: "3.4.15",
      term: "meta energética",
      englishTerm: "energy target",
      category: "desempeno",
      normativeReference: "ISO 50001:2018, 3.4.15: 'Objetivo (3.4.13) cuantificable de mejora del desempeño energético (3.4.6)'. La Nota 1 indica que una meta energética puede incluirse dentro de un objetivo. Es, por tanto, un objetivo con magnitud, plazo y referencia medible.",
      ownWords: "La meta energética es la concreción cuantificable del objetivo: un objetivo de mejora del desempeño dotado de magnitud y horizonte medibles contra la LBEn y los IDEn. Es el eslabón donde la intención se vuelve verificable —porcentaje de reducción, umbral de consumo específico, fecha—. Sin metas, los objetivos carecen de prueba de cumplimiento; sin objetivos, las metas carecen de sentido.",
      caseApplication: "MetalMecánica fijaría metas energéticas cuantificables como: reducir el consumo específico de aire comprimido un 20% en 12 meses (eliminando fugas del 25–30%), elevar el factor de potencia de soldadura de 0,35–0,60 a ≥0,92 en un semestre y reducir el exceso de aire de combustión de los hornos hasta un 10% de O₂ en chimenea. Cada meta se monitorea con su IDEn y se contrasta contra la LBEn para acreditar la mejora.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: 3.1 (objetivo de la auditoría)",
      isoComparison: "La 'meta energética' (ISO 50001, 3.4.15) es un compromiso cuantificado de mejora continua, sin contraparte en ISO 50002:2014, cuyo 'objetivo de la auditoría' (3.1) fija el propósito del diagnóstico, no una meta de mejora del desempeño. La auditoría puede cuantificar el potencial de ahorro, pero la decisión de convertirlo en meta es prerrogativa del SGEn.",
      discussionQuestion: "¿Qué criterios deben gobernar la fijación de una meta energética para que sea 'realista pero ambiciosa' y no un simple reflejo de lo que ya ocurriría sin el SGEn?",
      discussionKeyPoints: "La meta debe anclarse en la LBEn, en el potencial técnico identificado (p. ej. la auditoría energética de los hornos) y en un análisis de viabilidad técnico-económica, superando el 'efecto deriva' del consumo tendencial. Una meta que iguala el consumo esperado sin acción no demuestra mejora; debe exigir un delta atribuible a las acciones del SGEn, verificable con M&V (ISO 50015).",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Objetivo cuantificable de mejora del desempeño, con magnitud, plazo y referencia medible.",
        citedRef: "NTC-ISO 50001:2019, 3.4.15",
        keywords: ["cuantificable","mejora","plazo","LBEn"],
        visualIcon: "🎯"
      }
    },
    {
      id: "iso50001-3.4.16",
      standard: "ISO 50001:2018",
      code: "3.4.16",
      term: "mejora continua",
      englishTerm: "continual improvement",
      category: "desempeno",
      normativeReference: "ISO 50001:2018, 3.4.16: 'Actividad recurrente para mejorar el desempeño (3.4.2)'. La Nota 1 vincula el concepto a la mejora del desempeño energético (3.4.3) y del sistema de gestión de la energía (3.2.2). Es el motor del ciclo PDCA.",
      ownWords: "La mejora continua es la actividad recurrente e incesante de mejora del desempeño —tanto del desempeño energético como del propio SGEn—. Es la traducción normativa del ciclo PDCA: no se mejora una vez sino de manera iterativa y acumulativa. La Nota 1 la ancla a la mejora del desempeño energético (3.4.6), subrayando que la mejora del sistema y la mejora física deben avanzar juntas.",
      caseApplication: "Para MetalMecánica, la mejora continua significa que corregir las fugas de aire comprimido, el FP de soldadura y el exceso de aire no es un hito terminal sino el inicio de un ciclo: tras cada acción se revisa la LBEn, se recalibran los IDEn y se buscan nuevas oportunidades (p. ej. variadores VFD en compresores, recuperación de calor de chimenea). La revisión por la dirección (9.3) cierra cada ciclo y abre el siguiente, institucionalizando la mejora como rutina de los 60 empleados.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin equivalente (cf. 5.7 análisis y 5.8 informe)",
      isoComparison: "ISO 50002:2014 no define 'mejora continua'; su horizonte es la entrega de un informe con oportunidades priorizadas (5.7–5.8), sin compromiso de iteración. La mejora continua es el principio de gobernanza del SGEn (ISO 50001, cláusula 10.1 y PDCA); la auditoría es un evento discreto que, integrado al SGEn, se convierte en insumo de esa mejora recurrente.",
      discussionQuestion: "¿Cómo se distingue operativamente la 'mejora continua' (3.4.16) de la mera repetición de acciones correctivas, y qué evidencia demuestra que una organización ha institucionalizado la mejora y no sólo reacciona?",
      discussionKeyPoints: "La mejora continua se evidencia en la evolución ascendente de la LBEn/IDEn tras ciclos sucesivos y en la incorporación de mejoras al sistema (procedimientos, competencias, tecnología), no en la mera recurrencia de correctivos. La distinción clave es proactividad + acumulación: cada ciclo deja al sistema en un estado de desempeño superior y con capacidades nuevas, verificable en la tendencia de los valores del IDEn.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Actividad recurrente que mejora el desempeño energético y el propio SGEn (ciclo PDCA).",
        citedRef: "NTC-ISO 50001:2019, 3.4.16",
        keywords: ["recurrente","PDCA","iteración","sostenibilidad"],
        visualIcon: "🔄"
      }
    },

    /* =====================================================================
       ISO 50001:2018 — 3.5 Términos relacionados con la energía (6)
       ===================================================================== */
    {
      id: "iso50001-3.5.1",
      standard: "ISO 50001:2018",
      code: "3.5.1",
      term: "energía",
      englishTerm: "energy",
      category: "energia",
      normativeReference: "ISO 50001:2018, 3.5.1: 'Electricidad, combustibles, vapor, calor, aire comprimido y otros medios similares'. La Nota 1 amplía a los diversos tipos de energía, incluidas las renovables, que pueden comprarse, almacenarse, tratarse, usarse en equipos o procesos, o recuperarse.",
      ownWords: "La energía se define por extensión, no por intensión: una lista abierta de 'medios' (electricidad, combustibles, vapor, calor, aire comprimido) que comparten la capacidad de ser comprados, almacenados, transformados, usados o recuperados. La inclusión explícita del aire comprimido como 'medio similar' es decisiva para la industria, pues lo eleva a energético contabilizable. La nota sobre recuperación anticipa la valorización de calores residuales.",
      caseApplication: "En MetalMecánica, la energía comprende la electricidad (38.000 kWh/mes), el gas natural (2.500 m³/mes) y el aire comprimido generado internamente, que la norma reconoce como energético. La matriz física de 229.950 MJ/mes se reparte en 59,5% eléctrico y 40,5% gas natural; el aire comprimido, aunque no se compra, consume electricidad y es un 'medio' cuyo despilfarro (fugas 25–30%) debe contabilizarse en el SGEn. La recuperación de calor de los hornos es una oportunidad derivada de la Nota 1.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: sin definición propia (cf. 3.7 consumo y 3.12 uso)",
      isoComparison: "ISO 50002:2014 no define 'energía'; la presupone a través de 'consumo de energía' (3.7) y 'uso de la energía' (3.12). La definición extensional de ISO 50001 (3.5.1) es exclusiva y tiene un efecto práctico: fija qué medios (incluido el aire comprimido) quedan dentro del alcance del SGEn y de su contabilidad, un problema que la auditoría resuelve por el alcance (3.4) en lugar de por la definición del energético.",
      discussionQuestion: "¿Qué consecuencias tiene definir 'energía' por extensión (lista de medios) en lugar de por una propiedad física (capacidad de realizar trabajo), y cómo afecta ello a la contabilidad del aire comprimido como energético secundario?",
      discussionKeyPoints: "La definición extensional es normativamente útil porque resuelve de antemano qué cuenta como energético (evita discusiones sobre si el aire comprimido 'es' energía), pero es físicamente imprecisa y puede dejar fuera medios emergentes. Su virtud operativa es forzar la contabilización de medios secundarios generados internamente, cuyo costo (electricidad de compresores) es real aunque no figuren en la factura de energéticos.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Electricidad, combustibles, vapor, calor, aire comprimido y medios similares; incluye recuperación.",
        citedRef: "NTC-ISO 50001:2019, 3.5.1",
        keywords: ["electricidad","combustible","aire comprimido","recuperación"],
        visualIcon: "⚡"
      }
    },
    {
      id: "iso50001-3.5.2",
      standard: "ISO 50001:2018",
      code: "3.5.2",
      term: "consumo de energía",
      englishTerm: "energy consumption",
      category: "energia",
      normativeReference: "ISO 50001:2018, 3.5.2: 'Cantidad de energía (3.5.1) aplicada'. Definición mínima y estrictamente cuantitativa, heredada de la edición 2011, que remite a la magnitud (cantidad) del energético efectivamente utilizado.",
      ownWords: "El consumo de energía es la cantidad —la magnitud física— de energía aplicada a un uso, expresable en unidades energéticas (kWh, MJ, m³). Es el dato primario de todo el andamiaje del SGEn: sin consumo medido no hay IDEn, LBEn ni mejora demostrable. La definición no incorpora juicio de eficiencia; sólo cuantifica lo que se aplicó.",
      caseApplication: "El consumo de MetalMecánica es de 38.000 kWh/mes de electricidad (136.800 MJ) y 2.500 m³/mes de gas natural (93.150 MJ), totalizando 229.950 MJ/mes (63.875 kWh-eq). Hoy este consumo se registra de forma mensual y general, sin desagregación por proceso, lo que impide atribuirlo a cada USE. La primera tarea del SGEn será convertir el consumo en una magnitud desagregada y fiable por cada uno de los cinco procesos.",
      relationType: "Idéntico",
      pairedTermCode: "ISO 50002: 3.7",
      isoComparison: "La definición de 'consumo de energía' es idéntica en ambas normas: 'cantidad de energía aplicada' (ISO 50001, 3.5.2; ISO 50002, 3.7, con fuente ISO 50001:2011). Es el término de máxima convergencia terminológica de la familia ISO 50000, lo que garantiza la interoperabilidad de los datos entre la gestión (SGEn) y el diagnóstico (auditoría).",
      discussionQuestion: "¿Es el 'consumo de energía' una magnitud objetiva e independiente del observador, o depende de las decisiones de frontera y metrología (qué medir, dónde, con qué exactitud) de la organización?",
      discussionKeyPoints: "Aunque parece la magnitud más 'objetiva' de la norma, el consumo es dependiente de la frontera (límite 3.1.3), de la cobertura de los medidores y de su incertidumbre: dos organizaciones pueden reportar consumos distintos para la misma planta física. Por eso la LBEn y los IDEn exigen documentar esas decisiones metrológicas para que las cifras sean comparables y verificables.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Cantidad de energía aplicada; dato primario para IDEn, LBEn y mejora demostrable.",
        citedRef: "NTC-ISO 50001:2019, 3.5.2",
        keywords: ["cantidad","energía","dato","medición"],
        visualIcon: "⚡"
      }
    },
    {
      id: "iso50001-3.5.3",
      standard: "ISO 50001:2018",
      code: "3.5.3",
      term: "eficiencia energética",
      englishTerm: "energy efficiency",
      category: "energia",
      normativeReference: "ISO 50001:2018, 3.5.3: 'Relación u otra relación cuantitativa entre una salida de desempeño (3.4.2), servicio, bien, materia prima o energía (3.5.1), y una entrada de energía'. La Nota 1 exige especificar cantidad y calidad de entrada y salida, y que ambas sean medibles. Ejemplo: eficiencia de conversión; energía requerida/energía consumida.",
      ownWords: "La eficiencia energética es la razón cuantitativa entre lo que se obtiene (salida de desempeño, servicio, bien o energía) y la energía invertida para obtenerlo. Es un concepto relacional y dimensional: exige especificar numerador y denominador en cantidad y calidad medibles. Es uno de los dos polos del desempeño energético (junto al consumo y el uso) y el corazón de toda mejora técnica.",
      caseApplication: "La eficiencia energética de MetalMecánica se juega en puntos concretos: la eficiencia de conversión de los hornos de tratamiento térmico (MJ de gas por kg tratado, degradada por el exceso de aire ligado a la altitud ASNM), el rendimiento de los compresores (kWh por m³ útil, lastrado por fugas del 25–30%) y la eficiencia eléctrica de la soldadura (afectada por FP 0,35–0,60 y THD). Mejorar estas eficiencias es el mecanismo directo de mejora del desempeño energético.",
      relationType: "Idéntico",
      pairedTermCode: "ISO 50002: 3.8",
      isoComparison: "La 'eficiencia energética' es idéntica en sustancia en ambas normas (ISO 50001, 3.5.3; ISO 50002, 3.8, con fuente ISO 50001:2011 y ejemplos adicionales como output/input y energía teórica/energía usada). La auditoría la emplea para cuantificar el rendimiento actual de los equipos y el potencial de mejora; el SGEn, para fijar IDEn de eficiencia y metas de mejora contra la LBEn.",
      discussionQuestion: "¿Qué dificultades plantea la exigencia de que 'entrada y salida' se especifiquen en cantidad y calidad medibles cuando la salida es heterogénea (piezas de distinta complejidad), y cómo afecta ello a la comparabilidad de la eficiencia?",
      discussionKeyPoints: "La heterogeneidad de la salida obliga a normalizarla (p. ej. kg equivalentes, piezas estándar) o a recurrir a modelos estadísticos que incorporen la complejidad como variable, so pena de comparar eficiencias espurias. La Nota 1 anticipa este problema: sin especificación de cantidad y calidad, la 'eficiencia' deja de ser una magnitud comparable y se vuelve un número sin referencia.",
      relatedProcesses: ["soldadura", "tratamiento_termico", "aire_comprimido", "corte_prensado"],
      quick: {
        concept: "Relación cuantitativa entre salida útil y energía de entrada; corazón de la mejora técnica.",
        citedRef: "NTC-ISO 50001:2019, 3.5.3",
        keywords: ["salida","entrada","ratio","rendimiento"],
        visualIcon: "📊"
      }
    },
    {
      id: "iso50001-3.5.4",
      standard: "ISO 50001:2018",
      code: "3.5.4",
      term: "uso de la energía",
      englishTerm: "energy use",
      category: "energia",
      normativeReference: "ISO 50001:2018, 3.5.4: 'Aplicación de la energía (3.5.1)'. Ejemplos: ventilación, iluminación, calefacción, refrigeración, transporte, almacenamiento de datos, proceso de producción. La Nota 1 lo denomina a veces 'uso final de la energía'.",
      ownWords: "El uso de la energía es la aplicación —la finalidad funcional— que se da a la energía: iluminar, calentar, comprimir, soldar. Se distingue del consumo (la cantidad) y de la eficiencia (la relación): el uso responde a 'para qué', el consumo a 'cuánto', la eficiencia a 'a qué costo'. La distinción entre uso y uso significativo (3.5.6) es el primer filtro del análisis energético.",
      caseApplication: "Los usos de energía de MetalMecánica se despliegan en sus cinco procesos: corte y prensado de láminas, soldadura automatizada, calentamiento en hornos de tratamiento térmico, compresión de aire y operación de ensamble/embalaje (incluida la iluminación de 3.000 m²). Cada uso tiene su energético asociado (electricidad, gas natural, aire comprimido) y su problemática específica (vacío en prensas, FP bajo, exceso de aire, fugas), que el SGEn deberá jerarquizar para identificar los USE.",
      relationType: "Idéntico",
      pairedTermCode: "ISO 50002: 3.12",
      isoComparison: "El 'uso de la energía' es idéntico en ambas normas, con un matiz de redacción: ISO 50001 (3.5.4) lo define como 'aplicación de la energía', mientras ISO 50002 (3.12) como 'manera o tipo de aplicación de la energía' (fuente ISO 50001:2011). Es el ancla del análisis en ambas: en ISO 50001 conduce al USE (3.5.6); en ISO 50002, al balance (3.6) y al flujo energético (3.9).",
      discussionQuestion: "¿Es el inventario de 'usos de la energía' una descripción neutral de la planta o una construcción que ya presupone decisiones sobre granularidad y agregación, y cómo condiciona ello la identificación de los USE?",
      discussionKeyPoints: "Es una construcción: decidir si 'iluminación' es un uso único o se desagrega por nave/área cambia el mapa de usos y, por tanto, qué emerge como significativo. La granularidad del uso determina la sensibilidad del análisis; por eso la revisión energética (3.5.5) exige criterios explícitos de identificación y agrupación de usos antes de jerarquizarlos.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Aplicación o finalidad de la energía: iluminar, calentar, comprimir, soldar.",
        citedRef: "NTC-ISO 50001:2019, 3.5.4",
        keywords: ["aplicación","finalidad","uso final"],
        visualIcon: "🛠️"
      }
    },
    {
      id: "iso50001-3.5.5",
      standard: "ISO 50001:2018",
      code: "3.5.5",
      term: "revisión energética",
      englishTerm: "energy review",
      category: "energia",
      normativeReference: "ISO 50001:2018, 3.5.5: 'Análisis de la eficiencia energética (3.5.3), el uso de la energía (3.5.4) y el consumo de energía (3.5.2), basado en datos y otra información, que conduce a la identificación de los USE (3.5.6) y de las oportunidades para la mejora del desempeño energético (3.4.6)'.",
      ownWords: "La revisión energética es el análisis fundacional del SGEn: a partir de datos de consumo, uso y eficiencia, produce el mapa de los usos significativos de la energía y las oportunidades de mejora. Es un acto de diagnóstico integrado al sistema de gestión, no un ejercicio aislado. Su exigencia (cláusula 6.3) la convierte en el puente entre el estado actual de la planta y la planificación de la mejora.",
      caseApplication: "La revisión energética de MetalMecánica analizaría los 38.000 kWh/mes y 2.500 m³/mes desagregados por los cinco procesos, evaluaría la eficiencia de hornos, compresores y soldadura, e identificaría los USE: probablemente el tratamiento térmico (40,5% de la matriz física en gas), la soldadura (bajo FP) y el aire comprimido (fugas 25–30%) emergerían como significativos. De ella saldrían las oportunidades priorizadas (VFD, capacitores, control de combustión) que alimentan objetivos y metas.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: 3.3 (auditoría energética) y 3.6 (balance energético)",
      isoComparison: "La 'revisión energética' (ISO 50001, 3.5.5) es un proceso permanente y gobernado del SGEn (cláusula 6.3), mientras la 'auditoría energética' (ISO 50002, 3.3) es un evento diagnóstico puntual con entregables formales. Son complementarios: la auditoría (con su balance 3.6 y flujo 3.9) puede proveer los datos y el rigor técnico de la revisión, que a su vez los institucionaliza en USE, LBEn e IDEn. La revisión mira hacia adentro del sistema; la auditoría aporta el aparato físico del análisis.",
      discussionQuestion: "¿Cuál es la relación lógica entre la revisión energética (3.5.5) y la auditoría energética (ISO 50002, 3.3): es la auditoría una 'revisión energética externalizada', o son funciones cualitativamente distintas que no deben confundirse?",
      discussionKeyPoints: "Son cualitativamente distintas: la revisión energética es una responsabilidad permanente del SGEn orientada a la planificación y los USE, mientras la auditoría es un evento con principios propios (independencia, informe, alcance acotado). La auditoría puede ser un insumo privilegiado de la revisión, pero la revisión no puede delegarse íntegramente en la auditoría sin vaciar de contenido el deber continuo del SGEn.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Análisis de consumo, uso y eficiencia que identifica USE y oportunidades de mejora.",
        citedRef: "NTC-ISO 50001:2019, 3.5.5",
        keywords: ["análisis","USE","oportunidades","planificación"],
        visualIcon: "🔍"
      }
    },
    {
      id: "iso50001-3.5.6",
      standard: "ISO 50001:2018",
      code: "3.5.6",
      term: "uso significativo de la energía (USE)",
      englishTerm: "significant energy use (SEU)",
      category: "energia",
      normativeReference: "ISO 50001:2018, 3.5.6: 'Uso de la energía (3.5.4) que representa un consumo de energía (3.5.2) sustancial y/o que ofrece un potencial considerable de mejora del desempeño energético (3.4.6)'. La Nota 1 deja los criterios de significancia a la organización; la Nota 2 admite que un USE sea una instalación, sistema, proceso o equipo.",
      ownWords: "El USE es el uso de energía que, por su magnitud de consumo o por su potencial de mejora, merece tratamiento prioritario en el SGEn. El criterio de significancia es doble y disyuntivo —'consumo sustancial y/o potencial considerable'— y lo define la organización. Es el concepto pivote de la planificación: sobre los USE se concentran la medición, los IDEn, las metas y el control operacional.",
      caseApplication: "MetalMecánica no ha identificado formalmente sus USE, pese a que su matriz sugiere candidatos evidentes: el tratamiento térmico (2.500 m³/mes de gas, 40,5% de la matriz física), la soldadura (alto consumo eléctrico con FP 0,35–0,60) y la generación de aire comprimido (pérdidas por fugas del 25–30%). Identificarlos con criterios explícitos (umbral de consumo y/o de potencial de ahorro) es el primer entregable de la revisión energética y condiciona dónde se medirá y se actuará.",
      relationType: "Exclusivo ISO 50001 (HLS)",
      pairedTermCode: "ISO 50002: 3.3 (auditoría energética) y 3.6 (balance energético)",
      isoComparison: "El USE (ISO 50001, 3.5.6) es un concepto exclusivo del SGEn: jerarquiza los usos para la gestión. ISO 50002:2014 no define USE, pero su auditoría (3.3) y su balance energético (3.6) producen exactamente la evidencia cuantitativa que permite a la organización decidir qué usos son significativos. La auditoría no etiqueta USE, pero los habilita con datos; la etiqueta y su gobierno son acto del SGEn.",
      discussionQuestion: "¿Qué justificación metodológica sostiene el criterio disyuntivo 'consumo sustancial y/o potencial considerable' del USE, y qué sesgo introduce ignorar usos de bajo consumo pero alto potencial de mejora?",
      discussionKeyPoints: "La disyunción reconoce dos rutas de significancia: magnitud actual (dominar la matriz) y potencial futuro (dominar la oportunidad), evitando que un uso pequeño pero ineficiente quede fuera del foco. Ignorar la segunda ruta sesgaría el SGEn hacia los grandes consumos y dejaría sin explotar 'frutos al alcance' de alto retorno, como las fugas de aire comprimido que, sin ser el mayor consumo, ofrecen un ahorro rápido y verificable.",
      relatedProcesses: ["soldadura", "tratamiento_termico", "aire_comprimido", "corte_prensado", "ensamble_embalaje"],
      quick: {
        concept: "Uso de energía con consumo sustancial o potencial considerable de mejora; foco de gestión.",
        citedRef: "NTC-ISO 50001:2019, 3.5.6",
        keywords: ["significativo","prioridad","consumo","potencial"],
        visualIcon: "🎯"
      }
    },

    /* =====================================================================
       ISO 50002:2014 — 3.1 a 3.14 (14 términos)
       ===================================================================== */
    {
      id: "iso50002-3.1",
      standard: "ISO 50002:2014",
      code: "3.1",
      term: "objetivo de la auditoría",
      englishTerm: "audit objective",
      category: "requisitos",
      normativeReference: "ISO 50002:2014, 3.1: 'Propósito de una auditoría energética (3.3) acordado entre la organización (3.13) y el auditor energético (3.5)'. El objetivo delimita el para qué del ejercicio y condiciona el alcance, los límites y los criterios de evaluación.",
      ownWords: "El objetivo de la auditoría es el propósito pactado que orienta todo el ejercicio de diagnóstico: qué se busca (conocer la línea base, detectar oportunidades, evaluar un proyecto) y con qué fin. Su carácter 'acordado' entre organización y auditor lo distingue del objetivo unilateral del SGEn (3.4.13). Es el acto constitutivo de la auditoría, previo al alcance y al plan de medición.",
      caseApplication: "MetalMecánica podría acordar un objetivo de auditoría como 'cuantificar el desempeño energético de la planta y priorizar oportunidades de mejora con énfasis en el sistema de aire comprimido', o 'evaluar el potencial de ahorro de los hornos de tratamiento térmico'. Un objetivo bien definido evita auditar los 3.000 m² indiscriminadamente y dirige el esfuerzo hacia donde el ahorro del 15% del OPEX es más probable (fugas, FP, exceso de aire).",
      relationType: "Exclusivo ISO 50002 (Ingeniería)",
      pairedTermCode: "ISO 50001: 3.4.13 (objetivo) y 3.4.15 (meta energética)",
      isoComparison: "El 'objetivo de la auditoría' (ISO 50002, 3.1) es un propósito puntual y acordado, mientras el 'objetivo' (ISO 50001, 3.4.13) es un resultado organizacional permanente y la 'meta energética' (3.4.15) un objetivo cuantificado de mejora. La auditoría define un objetivo por evento; el SGEn, objetivos por ciclo de gestión. La convergencia ocurre cuando el objetivo de la auditoría se subordina a los objetivos del SGEn.",
      discussionQuestion: "¿Cómo debe alinearse el 'objetivo de la auditoría' (3.1) con los objetivos y metas del SGEn (3.4.13/3.4.15) para que el diagnóstico no produzca información técnicamente correcta pero estratégicamente irrelevante?",
      discussionKeyPoints: "El objetivo de la auditoría debe derivarse de las prioridades del SGEn (USEs, metas, brechas de la LBEn), no fijarse de forma autónoma; de lo contrario, la auditoría mide lo que es fácil medir, no lo que la organización necesita decidir. La alineación se garantiza acordando el objetivo en función del alcance y de las oportunidades que la revisión energética ya ha señalado.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Propósito del diagnóstico acordado entre organización y auditor; delimita el para qué.",
        citedRef: "ISO 50002:2014, 3.1",
        keywords: ["propósito","acuerdo","diagnóstico","alcance"],
        visualIcon: "🎯"
      }
    },
    {
      id: "iso50002-3.2",
      standard: "ISO 50002:2014",
      code: "3.2",
      term: "límite",
      englishTerm: "boundary",
      category: "organizacion",
      normativeReference: "ISO 50002:2014, 3.2: 'Límites físicos o del sitio y/o límites organizacionales, según los defina la organización (3.13)'. La Nota 1 advierte que el límite de un SGEn puede diferir del límite de una auditoría energética (3.3); la Nota 2, que la auditoría puede incluir uno o varios límites.",
      ownWords: "El límite, en ISO 50002, es la frontera física y/o organizacional que acota el territorio de la auditoría, definida por la organización. Su Nota 1 es un deslinde crítico: el límite de la auditoría no tiene por qué coincidir con el del SGEn. Admite, además, pluralidad —la auditoría puede abarcar varios límites— lo que permite recortar o expandir el objeto según el objetivo acordado.",
      caseApplication: "MetalMecánica podría auditar con un límite único (la nave completa de 3.000 m² con sus cinco procesos) o con límites múltiples (sólo la sala de compresores y la red de aire comprimido, o sólo los hornos de tratamiento térmico). La elección depende del objetivo: si se quiere atacar las fugas (25–30%), un límite acotado al sistema de aire comprimido es suficiente; si se quiere la línea base global, el límite abarca toda la planta y sus 229.950 MJ/mes.",
      relationType: "Contraste / Falso Amigo",
      pairedTermCode: "ISO 50001: 3.1.3 (límite)",
      isoComparison: "Ambas normas definen 'límite' como frontera física/organizacional (ISO 50001, 3.1.3; ISO 50002, 3.2), pero ISO 50002 añade la Nota 1 que explícitamente desacopla el límite de la auditoría del límite del SGEn. El falso amigo es asumir que el perímetro auditado es el perímetro gestionado: una auditoría acotada a un equipo no redefine el límite del SGEn, que sigue abarcando todos los energéticos.",
      discussionQuestion: "¿Qué criterios deberían regir la decisión de auditar con un límite único frente a límites múltiples, y qué se pierde en términos de coherencia sistémica al recortar el límite de la auditoría?",
      discussionKeyPoints: "El límite único favorece la coherencia del balance global; los límites múltiples favorecen la profundidad y el menor costo del diagnóstico focalizado. Recortar el límite no 'pierde' información si el resultado se reintegra al SGEn, pero exige explicitar qué queda fuera para no atribuir a la auditoría parcial conclusiones sobre la totalidad de la planta.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Frontera física u organizacional de la auditoría; puede diferir del límite del SGEn.",
        citedRef: "ISO 50002:2014, 3.2",
        keywords: ["frontera","sitio","auditoría","perímetro"],
        visualIcon: "🗺️"
      }
    },
    {
      id: "iso50002-3.3",
      standard: "ISO 50002:2014",
      code: "3.3",
      term: "auditoría energética",
      englishTerm: "energy audit",
      category: "requisitos",
      normativeReference: "ISO 50002:2014, 3.3: 'Análisis sistemático del uso de la energía (3.12) y del consumo de energía (3.7) dentro de un alcance de auditoría energética (3.4) definido, con el fin de identificar, cuantificar e informar sobre las oportunidades de mejora del desempeño energético (3.10)'. La Nota 1 reconoce sinónimos como 'diagnóstico' o 'diagnosi'.",
      ownWords: "La auditoría energética es el análisis técnico sistemático de los usos y consumos de energía dentro de un alcance definido, cuyo producto es la identificación, cuantificación y reporte de oportunidades de mejora del desempeño. Es un ejercicio de diagnóstico ingenieril, no de evaluación de conformidad de un sistema de gestión. Su rigor descansa en los principios de la cláusula 4 (objetividad, competencia, confidencialidad).",
      caseApplication: "Una auditoría energética de MetalMecánica analizaría sistemáticamente el uso y consumo en corte/prensado, soldadura, tratamiento térmico, aire comprimido y ensamble, cuantificando las oportunidades: reparar fugas de aire comprimido (25–30%), corregir el FP de soldadura (0,35–0,60) con capacitores, y reducir el exceso de aire de los hornos. El informe priorizaría estas oportunidades por retorno económico, alimentando la decisión de invertir para bajar el 15% del OPEX energético.",
      relationType: "Contraste / Falso Amigo",
      pairedTermCode: "ISO 50001: 3.3.8 (auditoría) y 3.5.5 (revisión energética)",
      isoComparison: "La 'auditoría energética' (ISO 50002, 3.3) es el diagnóstico técnico del desempeño, radicalmente distinta de la 'auditoría' interna del SGEn (ISO 50001, 3.3.8) que evalúa conformidad del sistema (cláusula 9.2). Es, además, el instrumento que alimenta la 'revisión energética' (3.5.5). La tríada auditoría interna / auditoría energética / revisión energética constituye el mapa completo de las funciones de verificación y diagnóstico de la familia ISO 50000.",
      discussionQuestion: "¿Qué valida la calidad de una auditoría energética: la conformidad del informe con la norma, o la utilidad técnica y económica de las oportunidades identificadas, y quién juzga cada criterio?",
      discussionKeyPoints: "La calidad se valida por ambos, en planos distintos: la conformidad con ISO 50002 (proceso, principios, entregables) la juzga la organización o un revisor competente, mientras la utilidad de las oportunidades la juzga la dirección al decidir la inversión. Una auditoría conforme pero con oportunidades mal cuantificadas es inútil; una con oportunidades brillantes pero sin rigor de proceso es irreproducible y no auditable.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Análisis sistemático de uso y consumo para identificar, cuantificar e informar oportunidades de mejora.",
        citedRef: "ISO 50002:2014, 3.3",
        keywords: ["diagnóstico","oportunidades","cuantificación","técnico"],
        visualIcon: "🔍"
      }
    },
    {
      id: "iso50002-3.4",
      standard: "ISO 50002:2014",
      code: "3.4",
      term: "alcance de la auditoría energética",
      englishTerm: "energy audit scope",
      category: "organizacion",
      normativeReference: "ISO 50002:2014, 3.4: 'Extensión de los usos de la energía (3.12) y actividades relacionadas a incluir en la auditoría energética (3.3), según la defina la organización (3.13) en consulta con el auditor energético (3.5), y que puede incluir varios límites (3.2)'. La Nota 1 admite incluir energía de transporte.",
      ownWords: "El alcance de la auditoría energética es el conjunto de usos y actividades que la auditoría abarcará, definido por la organización en consulta con el auditor, y puede comprender varios límites. Es una delimitación negociada y acotada —organización, instalaciones, equipos, sistemas o procesos— que determina el universo de datos a recolectar. A diferencia del alcance del SGEn, admite recortes por razones de foco, costo o profundidad.",
      caseApplication: "El alcance de una auditoría en MetalMecánica podría ser la totalidad de los cinco procesos o, alternativamente, sólo el sistema de aire comprimido y la soldadura (donde se concentran fugas del 25–30% y un FP de 0,35–0,60). Si la prioridad es el gas natural, el alcance se acotaría a los hornos de tratamiento térmico. Definir el alcance en consulta con el auditor evita auditar los 3.000 m² sin foco y asegura que las mediciones respondan al objetivo acordado.",
      relationType: "Contraste / Falso Amigo",
      pairedTermCode: "ISO 50001: 3.1.4 (alcance del SGEn)",
      isoComparison: "El 'alcance de la auditoría energética' (ISO 50002, 3.4) es acotable a usos y actividades específicas, mientras el 'alcance del SGEn' (ISO 50001, 3.1.4) abarca todas las actividades y todos los energéticos dentro de sus límites, sin exclusión. El falso amigo consiste en suponer que ambos alcances son coextensivos: una auditoría recortada a un equipo no reduce el alcance de gestión del SGEn.",
      discussionQuestion: "¿Cómo se concilia la libertad de acotar el alcance de la auditoría (3.4) con la exigencia de integralidad del alcance del SGEn (ISO 50001, 3.1.4) sin que el recorte diagnóstico genere 'zonas ciegas' permanentes de gestión?",
      discussionKeyPoints: "La conciliación exige planificar las auditorías de modo que, en el agregado de varios ejercicios, se cubra la totalidad del alcance del SGEn, y que los hallazgos parciales se integren en la revisión energética global. Sin esa planificación de cobertura, los usos nunca auditados devienen 'zonas ciegas' donde el desempeño no se verifica ni se mejora.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Extensión de usos y actividades incluidas en la auditoría; puede acotarse a equipos o procesos.",
        citedRef: "ISO 50002:2014, 3.4",
        keywords: ["extensión","usos","acotar","límites"],
        visualIcon: "📏"
      }
    },
    {
      id: "iso50002-3.5",
      standard: "ISO 50002:2014",
      code: "3.5",
      term: "auditor energético",
      englishTerm: "energy auditor",
      category: "sistema_gestion",
      normativeReference: "ISO 50002:2014, 3.5: 'Individuo, o equipo de personas, que realiza una auditoría energética (3.3)'. La Nota 1 admite recursos internos o externos (consultores, empresas de servicios energéticos); la Nota 2 exige que trabaje con el personal interno relevante al alcance (3.4).",
      ownWords: "El auditor energético es el sujeto técnico que conduce la auditoría, individual o en equipo, con la competencia exigida por la cláusula 4.2.1. Puede ser interno o externo, pero en todo caso debe articularse con el personal de la organización que conoce el alcance auditado. Es una figura transitoria y especializada —no un rol permanente de gestión— que aporta independencia y rigor metrológico al diagnóstico.",
      caseApplication: "MetalMecánica podría contratar un auditor energético externo (o un equipo) con competencia en hornos de combustión y sistemas de aire comprimido para auditar sus cinco procesos. El auditor debería trabajar con los operadores de los hornos y del mantenimiento de compresores para entender el exceso de aire por altitud y las fugas del 25–30%. Su independencia respecto del equipo de gestión de la energía es clave para que el diagnóstico de los 229.950 MJ/mes sea creíble.",
      relationType: "Contraste / Falso Amigo",
      pairedTermCode: "ISO 50001: 3.2.5 (equipo de gestión de la energía)",
      isoComparison: "El 'auditor energético' (ISO 50002, 3.5) es una figura técnica transitoria e independiente, mientras el 'equipo de gestión de la energía' (ISO 50001, 3.2.5) es un órgano permanente de gobernanza del SGEn. No deben confundirse ni superponerse acríticamente: el equipo gestiona la mejora día a día; el auditor la diagnostica en un momento dado, aportando la objetividad que el rol de gestión no puede garantizar sobre sí mismo.",
      discussionQuestion: "¿Qué garantías de independencia y objetividad debe ofrecer un auditor energético interno para que sus conclusiones tengan la misma validez que las de un auditor externo, y es esa equivalencia alcanzable?",
      discussionKeyPoints: "La cláusula 4.2.3 exige independencia e imparcialidad y, para auditores internos, 'hacer todo lo posible por eliminar el sesgo', lo que implica separación de funciones y transparencia de conflictos de interés. La equivalencia es difícil pero no imposible: depende de salvaguardas estructurales (no auditar el propio sistema gestionado, revisión cruzada, documentación de criterios) más que de la condición interna/externa en sí.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Individuo o equipo competente e independiente que conduce la auditoría energética.",
        citedRef: "ISO 50002:2014, 3.5",
        keywords: ["competencia","independencia","diagnóstico","equipo"],
        visualIcon: "🧪"
      }
    },
    {
      id: "iso50002-3.6",
      standard: "ISO 50002:2014",
      code: "3.6",
      term: "balance energético",
      englishTerm: "energy balance",
      category: "energia",
      normativeReference: "ISO 50002:2014, 3.6: 'Contabilidad de las entradas y/o la generación de suministro de energía frente a las salidas de energía, basada en el consumo de energía (3.7) por uso de la energía (3.12)'. La Nota 2 exige reconciliar toda la energía, bienes y productos que entran y salen del límite del sistema (3.2).",
      ownWords: "El balance energético es la contabilidad termodinámica que confronta las entradas (y la generación interna) de energía con sus salidas, reconciliando todo lo que atraviesa el límite del sistema. Es el instrumento que revela cuánta energía se pierde o se transforma en cada uso. Su valor no es describir, sino cerrar: detectar el 'desbalance' —la energía no contabilizada— que suele ocultar pérdidas (fugas, chimenea, residuos).",
      caseApplication: "El balance energético de MetalMecánica confrontaría la energía entrante (38.000 kWh/mes de electricidad y 2.500 m³/mes de gas natural, 229.950 MJ totales) contra la energía útil en cada proceso, exponiendo el destino de la diferencia: fugas de aire comprimido (25–30%), pérdidas por chimenea en los hornos y energía reactiva por el bajo FP de soldadura. Cerrar el balance es el primer paso para cuantificar el potencial de ahorro del 15% del OPEX.",
      relationType: "Complementario",
      pairedTermCode: "ISO 50001: 3.5.5 (revisión energética) y 3.5.6 (USE)",
      isoComparison: "El 'balance energético' (ISO 50002, 3.6) es el instrumento físico que operacionaliza la 'revisión energética' (ISO 50001, 3.5.5) y permite jerarquizar los USE (3.5.6). ISO 50001 exige el análisis; ISO 50002 provee el método contable para realizarlo con rigor termodinámico. Sin balance, la revisión degenera en inventario nominal; con balance, los USE se demuestran cuantitativamente.",
      discussionQuestion: "¿Qué rol cumple el 'desbalance' (la energía no contabilizada al cerrar el balance) como evidencia de oportunidad de mejora, y qué precauciones metrológicas exige su interpretación?",
      discussionKeyPoints: "El desbalance concentra las pérdidas no asignadas (fugas, residuos, errores de medición) y por ello es un indicador directo de oportunidad, pero su interpretación exige separar la pérdida real del error de medición (incertidumbre de los medidores). Atribuir a ahorro lo que es imprecisión metrológica infla el potencial; por eso el balance debe acompañarse de un plan de medición robusto (cláusula 5.5).",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Contabilidad de entradas y salidas de energía que cierra el sistema y revela pérdidas.",
        citedRef: "ISO 50002:2014, 3.6",
        keywords: ["contabilidad","entradas","salidas","pérdidas"],
        visualIcon: "⚖️"
      }
    },
    {
      id: "iso50002-3.7",
      standard: "ISO 50002:2014",
      code: "3.7",
      term: "consumo de energía",
      englishTerm: "energy consumption",
      category: "energia",
      normativeReference: "ISO 50002:2014, 3.7: 'Cantidad de energía aplicada'. Fuente: ISO 50001:2011, 3.7. Definición idéntica a la de ISO 50001:2018 (3.5.2).",
      ownWords: "El consumo de energía, en ISO 50002, es la cantidad de energía aplicada, definición idéntica a la del SGEn. En el contexto de la auditoría, el consumo es el dato a desagregar por uso para construir el balance energético y cuantificar oportunidades. Su papel en la auditoría es descriptivo y diagnóstico: medir cuánto se consume, dónde y con qué patrón temporal.",
      caseApplication: "Para la auditoría, el consumo de MetalMecánica (38.000 kWh/mes y 2.500 m³/mes) es el punto de partida que debe desagregarse por proceso y por periodo para construir el balance. El auditor contrastará el consumo facturado con el medido internamente, detectando discrepancias atribuibles a fugas (25–30% en aire comprimido) o a sobreconsumo por vacío en prensas. La serie temporal del consumo alimenta la identificación de variables pertinentes (3.14).",
      relationType: "Idéntico",
      pairedTermCode: "ISO 50001: 3.5.2",
      isoComparison: "El 'consumo de energía' es el término de convergencia perfecta: 'cantidad de energía aplicada' en ISO 50002 (3.7, fuente ISO 50001:2011) e ISO 50001 (3.5.2). Esta identidad garantiza que los datos de la auditoría sean directamente transferibles al SGEn: el consumo medido por el auditor es el mismo que alimenta la LBEn y los IDEn de la gestión.",
      discussionQuestion: "Si el consumo de energía se define idénticamente en ambas normas, ¿por qué su tratamiento difiere: dato para el balance puntual (ISO 50002) frente a serie para la LBEn (ISO 50001), y qué implica esa diferencia de temporalidad?",
      discussionKeyPoints: "La diferencia no está en la definición sino en la temporalidad del uso: la auditoría captura una instantánea o un periodo acotado para cerrar el balance, mientras el SGEn construye una serie diacrónica para la LBEn y la mejora. La auditoría aporta una 'foto'; el SGEn, una 'película'. Por eso el consumo de la auditoría es insumo necesario pero no suficiente de la LBEn, que exige continuidad.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Cantidad de energía aplicada; definición idéntica en ISO 50001 y ISO 50002.",
        citedRef: "ISO 50002:2014, 3.7",
        keywords: ["cantidad","energía","convergencia"],
        visualIcon: "⚡"
      }
    },
    {
      id: "iso50002-3.8",
      standard: "ISO 50002:2014",
      code: "3.8",
      term: "eficiencia energética",
      englishTerm: "energy efficiency",
      category: "energia",
      normativeReference: "ISO 50002:2014, 3.8: 'Relación u otra relación cuantitativa entre una salida de desempeño, servicio, bienes o energía, y una entrada de energía'. Ejemplos adicionales a ISO 50001: eficiencia de conversión, energía requerida/energía usada, salida/entrada, energía teórica usada/energía usada para operar. Fuente: ISO 50001:2011, 3.8.",
      ownWords: "La eficiencia energética, en ISO 50002, es la misma relación cuantitativa salida/entrada que en ISO 50001, pero enriquecida con ejemplos orientados al diagnóstico (energía teórica vs. energía real). En la auditoría, la eficiencia es la magnitud que se calcula para cada equipo o proceso con el fin de compararlo contra un valor de referencia o de diseño y así cuantificar el potencial de mejora.",
      caseApplication: "El auditor calcularía la eficiencia real de los hornos de tratamiento térmico (energía teórica necesaria para el tratamiento vs. gas natural efectivamente consumido, afectado por el exceso de aire ligado a la altitud), y la de los compresores (kWh teórico por m³ vs. kWh real, lastrado por fugas del 25–30%). La brecha entre eficiencia de diseño y eficiencia real es la cuantificación directa de la oportunidad de ahorro para MetalMecánica.",
      relationType: "Idéntico",
      pairedTermCode: "ISO 50001: 3.5.3",
      isoComparison: "La 'eficiencia energética' es idéntica en ambas normas (ISO 50002, 3.8; ISO 50001, 3.5.3), con ISO 50002 añadiendo ejemplos de cálculo típicos de auditoría (energía teórica/energía usada). La diferencia de uso persiste: la auditoría la emplea como métrica de diagnóstico por equipo; el SGEn la institucionaliza en IDEn de eficiencia y metas de mejora contra la LBEn.",
      discussionQuestion: "¿Qué distingue la 'eficiencia energética' de un equipo (métrica técnica) de la 'mejora del desempeño energético' (resultado de gestión), y por qué una mejora de eficiencia puntual no siempre equivale a mejora del desempeño del sistema?",
      discussionKeyPoints: "La eficiencia es una relación física local (un equipo), mientras la mejora del desempeño es un resultado sistémico referido a la LBEn global; un equipo más eficiente puede coexistir con un consumo total mayor si crece la producción o se usan más horas. Por eso ISO 50001 exige demostrar la mejora a nivel de desempeño (normalizado), no la mera sustitución de equipos por otros más eficientes.",
      relatedProcesses: ["soldadura", "tratamiento_termico", "aire_comprimido", "corte_prensado"],
      quick: {
        concept: "Relación salida/entrada; en auditoría, métrica por equipo para cuantificar potencial de mejora.",
        citedRef: "ISO 50002:2014, 3.8",
        keywords: ["salida","entrada","rendimiento","potencial"],
        visualIcon: "📊"
      }
    },
    {
      id: "iso50002-3.9",
      standard: "ISO 50002:2014",
      code: "3.9",
      term: "flujo energético",
      englishTerm: "energy flow",
      category: "energia",
      normativeReference: "ISO 50002:2014, 3.9: 'Descripción o mapeo de los procesos de transferencia de energía o de conversión de energía dentro del alcance definido de la auditoría energética (3.4)'. Es la representación espacial-funcional de las rutas de la energía.",
      ownWords: "El flujo energético es el mapa de cómo la energía se transfiere y convierte a lo largo de los procesos dentro del alcance auditado: de la entrada (electricidad, gas) a su transformación y uso final. Es la dimensión espacial y causal del análisis, complementaria del balance (que es contable). El flujo localiza físicamente dónde se genera, transforma, transporta y disipa la energía, haciendo visibles los puntos de pérdida.",
      caseApplication: "El flujo energético de MetalMecánica mapearía cómo la electricidad alimenta motores de corte/prensado, soldadura y compresores, cómo los compresores generan aire comprimido que se distribuye (y se fuga 25–30%) hacia las herramientas neumáticas, y cómo el gas natural se convierte en calor en los hornos perdiéndose por chimenea. El diagrama de flujo revelaría que el aire comprimido es un 'cuello' donde la electricidad se transforma y luego se despilfarra, orientando la priorización de acciones.",
      relationType: "Complementario",
      pairedTermCode: "ISO 50001: 3.5.4 (uso de la energía) y 3.5.5 (revisión energética)",
      isoComparison: "El 'flujo energético' (ISO 50002, 3.9) es el mapa físico de los 'usos de la energía' (ISO 50001, 3.5.4) y el insumo visual de la 'revisión energética' (3.5.5). ISO 50001 describe los usos; ISO 50002 los representa como rutas de transferencia/conversión. El flujo aporta al SGEn la localización espacial de las pérdidas que el balance sólo puede cuantificar en agregado.",
      discussionQuestion: "¿Qué información sobre las oportunidades de mejora aporta el 'flujo energético' que el 'balance energético' no puede proveer, y por qué ambos son necesarios y no redundantes?",
      discussionKeyPoints: "El balance cuantifica el desbalance total pero no localiza dónde se pierde la energía; el flujo mapea las rutas y sitúa espacialmente las pérdidas (una fuga, un tramo de red, un equipo). Son complementarios: balance = cuánto se pierde; flujo = dónde y en qué conversión. Juntos permiten pasar de 'hay un 15% de desbalance' a 'la pérdida se concentra en la descarga del compresor y la red de acoples'.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Mapa de transferencia y conversión de energía; localiza dónde se pierde.",
        citedRef: "ISO 50002:2014, 3.9",
        keywords: ["mapa","transferencia","conversión","pérdidas"],
        visualIcon: "🗺️"
      }
    },
    {
      id: "iso50002-3.10",
      standard: "ISO 50002:2014",
      code: "3.10",
      term: "desempeño energético",
      englishTerm: "energy performance",
      category: "desempeno",
      normativeReference: "ISO 50002:2014, 3.10: 'Resultados medibles relacionados con la eficiencia energética (3.8), el uso de la energía (3.12) y el consumo de energía (3.7)'. Fuente: ISO 50001:2011, 3.12, modificada — se suprimen las Notas 1 y 2 por ser específicas de la gestión.",
      ownWords: "El desempeño energético, en ISO 50002, es el resultado medible de la tríada eficiencia–uso–consumo, despojado de las notas de gestión que ISO 50001:2018 sí conserva. En la auditoría, el desempeño es el objeto a cuantificar: medir el estado actual del desempeño para compararlo con el potencial y cuantificar oportunidades. Es el 'sujeto' del diagnóstico, no el resultado de un sistema de gestión.",
      caseApplication: "El desempeño energético actual de MetalMecánica, según la auditoría, se expresa en ratios como kWh/pieza y MJ/kg tratado, y en el rendimiento real de compresores y hornos. Cuantificarlo establece el punto de partida contra el cual se estima el potencial de mejora (p. ej. ahorro por eliminar fugas del 25–30% o por elevar el FP de 0,35–0,60). La auditoría entrega el desempeño 'fotografiado'; el SGEn lo convertirá en serie gobernada contra la LBEn.",
      relationType: "Evolución 2011→2018",
      pairedTermCode: "ISO 50001: 3.4.3",
      isoComparison: "El 'desempeño energético' (ISO 50002, 3.10) conserva la redacción de ISO 50001:2011 sin las notas de gestión, mientras ISO 50001:2018 (3.4.3) lo subsume explícitamente en el desempeño del SGEn. Es el mismo concepto medido en dos regímenes: la auditoría lo cuantifica como estado; el SGEn lo gobierna como objeto de mejora continua.",
      discussionQuestion: "¿Qué se pierde metodológicamente al suprimir las Notas 1 y 2 (gestión) de la definición de desempeño energético en ISO 50002, y qué se gana en pureza técnica del concepto?",
      discussionKeyPoints: "Se pierde la referencia explícita a objetivos, metas y al desempeño del SGEn (contexto de gestión); se gana una definición mínima y puramente técnica, apta para un instrumento de diagnóstico que no presupone un sistema de gestión. La supresión evidencia que la auditoría puede medir el desempeño energético en organizaciones sin SGEn, sin arrastrar implicaciones de gobernanza.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Resultados medibles de eficiencia, uso y consumo; objeto a cuantificar en la auditoría.",
        citedRef: "ISO 50002:2014, 3.10",
        keywords: ["resultado","medible","diagnóstico"],
        visualIcon: "📈"
      }
    },
    {
      id: "iso50002-3.11",
      standard: "ISO 50002:2014",
      code: "3.11",
      term: "indicador de desempeño energético (IDEn)",
      englishTerm: "energy performance indicator (EnPI)",
      category: "desempeno",
      normativeReference: "ISO 50002:2014, 3.11: 'Valor cuantitativo o medida del desempeño energético (3.10), según lo defina la organización (3.13)'. La Nota 1 admite métrica simple, ratio o modelo más complejo. Fuente: ISO 50001:2011, 3.13.",
      ownWords: "El IDEn, en ISO 50002, es un valor cuantitativo o medida del desempeño energético definido por la organización, sin desdoblar la regla del dato (a diferencia de ISO 50001:2018). En la auditoría, el IDEn sirve para expresar el desempeño en unidades comparables y para evaluar oportunidades; su cálculo es puntual y orientado al diagnóstico, no a la serie gobernada de la gestión.",
      caseApplication: "El auditor definiría IDEn para MetalMecánica como kWh por pieza soldada, MJ de gas por kg tratado térmicamente o kWh por m³ de aire comprimido útil, y calcularía sus valores actuales para compararlos con referencias de buen desempeño. Estos IDEn puntuales permitirían cuantificar el ahorro alcanzable (p. ej. reducir el IDEn de aire comprimido eliminando el 25–30% de fugas) y sustentar las oportunidades del informe.",
      relationType: "Evolución 2011→2018",
      pairedTermCode: "ISO 50001: 3.4.4 (IDEn) y 3.4.5 (valor del IDEn)",
      isoComparison: "El IDEn de ISO 50002 (3.11) fusiona regla y valor, heredando ISO 50001:2011, mientras ISO 50001:2018 los desdobla en 3.4.4 (regla) y 3.4.5 (valor). Esta diferencia es la clave del vínculo con ISO 50006 y la Guía RECIEE: los modelos IB100 y CUSUM requieren la arquitectura desdoblada (regla fija + serie de valores) que sólo el SGEn institucionaliza; la auditoría aporta valores puntuales que pueden ser la semilla de esa serie.",
      discussionQuestion: "¿Es el IDEn 'unitario' de ISO 50002 (3.11) suficiente para fundamentar modelos de desempeño como IB100 y CUSUM de la Guía RECIEE, o estos exigen necesariamente el desdoblamiento regla/valor de ISO 50001:2018?",
      discussionKeyPoints: "Los modelos IB100 (evolución temporal) y CUSUM (cambio de tendencia) requieren una serie temporal de valores de un mismo IDEn, lo que exige una regla fija y valores instanciados: la arquitectura 3.4.4/3.4.5. El IDEn unitario de ISO 50002 basta para un cálculo puntual, pero no para la econometría diacrónica; por eso el SGEn, no la auditoría, es el hábitat natural de estos modelos.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Valor cuantitativo o medida del desempeño, sin desdoblar regla y dato.",
        citedRef: "ISO 50002:2014, 3.11",
        keywords: ["indicador","valor","métrica"],
        visualIcon: "🧮"
      }
    },
    {
      id: "iso50002-3.12",
      standard: "ISO 50002:2014",
      code: "3.12",
      term: "uso de la energía",
      englishTerm: "energy use",
      category: "energia",
      normativeReference: "ISO 50002:2014, 3.12: 'Manera o tipo de aplicación de la energía'. Ejemplos: ventilación, iluminación, calefacción, refrigeración, transporte, procesos, líneas de producción. Fuente: ISO 50001:2011, 3.18.",
      ownWords: "El uso de la energía, en ISO 50002, es la manera o tipo de aplicación de la energía, con ejemplos orientados a procesos y líneas de producción. En la auditoría, los usos son la unidad de análisis sobre la que se construye el balance y el flujo energético. El matiz 'manera o tipo' (frente a la mera 'aplicación' de ISO 50001) enfatiza la clasificación tipológica de los usos para su análisis.",
      caseApplication: "El auditor clasificaría los usos de MetalMecánica por tipo: procesos de producción (corte, soldadura, tratamiento térmico), generación de aire comprimido, iluminación de la nave de 3.000 m² y transporte interno. Cada uso se asocia a su energético y a su variable pertinente (producción, horas, altitud), permitiendo desagregar el consumo de 38.000 kWh/mes y 2.500 m³/mes por uso y detectar dónde se concentra la ineficiencia.",
      relationType: "Idéntico",
      pairedTermCode: "ISO 50001: 3.5.4",
      isoComparison: "El 'uso de la energía' es idéntico en sustancia en ambas normas, con redacción ligeramente distinta: 'aplicación' (ISO 50001, 3.5.4) vs. 'manera o tipo de aplicación' (ISO 50002, 3.12). La convergencia es total en lo operativo: el inventario de usos es el punto de partida común del SGEn (que jerarquiza USE) y de la auditoría (que mapea balance y flujo).",
      discussionQuestion: "¿Implica el matiz 'manera o tipo de aplicación' (ISO 50002) una taxonomía de usos distinta de la 'aplicación' genérica (ISO 50001), o es una variación editorial sin consecuencias analíticas?",
      discussionKeyPoints: "Implica una orientación clasificatoria: 'manera o tipo' invita a categorizar los usos por función (procesos, iluminación, transporte) como precondición del balance y el flujo, mientras 'aplicación' es neutra. La consecuencia es práctica: la auditoría necesita la tipología para mapear; el SGEn necesita la jerarquización para gestionar. Ambas parten del mismo inventario, divergiendo en el tratamiento posterior.",
      relatedProcesses: ["corte_prensado", "soldadura", "tratamiento_termico", "aire_comprimido", "ensamble_embalaje"],
      quick: {
        concept: "Manera o tipo de aplicación de la energía; unidad de análisis del balance y flujo.",
        citedRef: "ISO 50002:2014, 3.12",
        keywords: ["aplicación","tipo","balance","flujo"],
        visualIcon: "🛠️"
      }
    },
    {
      id: "iso50002-3.13",
      standard: "ISO 50002:2014",
      code: "3.13",
      term: "organización",
      englishTerm: "organization",
      category: "organizacion",
      normativeReference: "ISO 50002:2014, 3.13: 'Compañía, corporación, firma, empresa, autoridad o institución, o parte o combinación de ellas, constituida o no, pública o privada, que tiene sus propias funciones y administración y que tiene la autoridad para controlar su uso (3.12) y consumo de energía'. La Nota 1 admite que sea una persona o grupo de personas. Fuente: ISO 50001:2011, 3.22.",
      ownWords: "La organización, en ISO 50002, añade al concepto genérico el atributo distintivo de 'tener la autoridad para controlar su uso y consumo de energía'. Este requisito de control causal es lo que la hace sujeto idóneo de una auditoría: sólo quien puede decidir sobre el consumo puede implementar las oportunidades detectadas. Es una definición orientada a la accionabilidad, no a la gobernanza del sistema.",
      caseApplication: "MetalMecánica Automotriz de Colombia S.A.S. califica como organización en sentido de ISO 50002 porque tiene autoridad real sobre sus consumos: decide la operación de los cinco procesos, el régimen de los dos turnos y la inversión en mantenimiento de compresores y hornos. Esa autoridad es la que le permite implementar las oportunidades que la auditoría identifique (reparar fugas, corregir FP, optimizar combustión) y asumir la responsabilidad del desempeño sobre los 229.950 MJ/mes.",
      relationType: "Evolución 2011→2018",
      pairedTermCode: "ISO 50001: 3.1.1",
      isoComparison: "La 'organización' de ISO 50002 (3.13) conserva la redacción de ISO 50001:2011 con el atributo explícito de 'autoridad para controlar su uso y consumo', mientras ISO 50001:2018 (3.1.1) alinea la definición al HLS (funciones, responsabilidades, autoridades para lograr objetivos) y remite el control energético a límites y alcance. La evolución 2011→2018 redistribuye el criterio de control: de la definición (ISO 50002) a los requisitos del sistema (ISO 50001).",
      discussionQuestion: "¿Representa la evolución del término 'organización' (del atributo explícito de control en 2011/ISO 50002 a la definición HLS en 2018) una pérdida de precisión conceptual o una ganancia de coherencia sistémica?",
      discussionKeyPoints: "Es una ganancia de coherencia sistémica: al generalizar la definición HLS, ISO 50001 evita redundancias y ubica el control donde corresponde (límites 3.1.3, alcance 3.1.4, control operacional 8.1). La 'pérdida' aparente se compensa con requisitos explícitos; la precisión no desaparece, se reubica en la arquitectura normativa en lugar de concentrarse en una definición.",
      relatedProcesses: ["transversal"],
      quick: {
        concept: "Entidad con autoridad para controlar su uso y consumo de energía; sujeto de la auditoría.",
        citedRef: "ISO 50002:2014, 3.13",
        keywords: ["control","autoridad","consumo","accionabilidad"],
        visualIcon: "🏭"
      }
    },
    {
      id: "iso50002-3.14",
      standard: "ISO 50002:2014",
      code: "3.14",
      term: "variable pertinente",
      englishTerm: "relevant variable",
      category: "desempeno",
      normativeReference: "ISO 50002:2014, 3.14: 'Parámetro cuantificable que impacta el consumo de energía (3.7)'. Ejemplos: indicadores climáticos ambientales; parámetros operativos (temperatura interior, nivel de iluminación); horas de trabajo; producción. Es la variable de contexto para el análisis causal de la auditoría.",
      ownWords: "La variable pertinente es el parámetro cuantificable que explica la variación del consumo —clima, producción, horas de operación— y que la auditoría usa para interpretar causalmente los datos. A diferencia de la 'variable relevante' de ISO 50001, su función no es normalizar la LBEn sino correlacionar consumo con contexto dentro del diagnóstico. Es el insumo del análisis de correlación que sustenta las conclusiones de la auditoría.",
      caseApplication: "El auditor identificaría como variables pertinentes de MetalMecánica la producción por turno (piezas/kg), las horas de operación efectivas y, para el tratamiento térmico, las condiciones ambientales ligadas a la altitud (ASNM) que afectan la combustión. Correlacionar el consumo de gas y electricidad con estas variables permite distinguir si una variación del IDEn responde a cambio de producción o a ineficiencia, validando así las oportunidades reportadas.",
      relationType: "Contraste / Falso Amigo",
      pairedTermCode: "ISO 50001: 3.4.9 (variable relevante) y 3.4.8 (factor estático)",
      isoComparison: "La 'variable pertinente' (ISO 50002, 3.14) y la 'variable relevante' (ISO 50001, 3.4.9) son casi homónimas pero funcionalmente distintas: la primera es un parámetro de contexto para el análisis causal de la auditoría; la segunda es un insumo de la normalización estadística de la LBEn, que además exige separar los factores estáticos (3.4.8) de los que varían. El falso amigo invita a creer que identificar variables pertinentes en la auditoría equivale a la normalización del SGEn, cuando ésta exige un aparato estadístico adicional (ISO 50006, 3.4.10).",
      discussionQuestion: "¿Qué salto metodológico separa identificar 'variables pertinentes' en una auditoría (ISO 50002, 3.14) de construir una LBEn normalizada con 'variables relevantes' (ISO 50001, 3.4.9–3.4.10), y por qué no pueden confundirse?",
      discussionKeyPoints: "La identificación de variables pertinentes es un paso cualitativo de correlación; la normalización exige cuantificar el efecto de cada variable y definir una regla matemática para ajustar la LBEn. Confundirlos produce una 'pseudo-normalización' que no aísla la mejora real; el salto es, pues, de la correlación descriptiva al modelamiento estadístico gobernado (ISO 50006).",
      relatedProcesses: ["tratamiento_termico", "soldadura", "aire_comprimido", "corte_prensado"],
      quick: {
        concept: "Parámetro cuantificable que impacta el consumo; contexto para el análisis causal de la auditoría.",
        citedRef: "ISO 50002:2014, 3.14",
        keywords: ["parámetro","consumo","correlación","contexto"],
        visualIcon: "🌡️"
      }
    }
  ],

  conceptMap: {
    nodes: [
      // Nodos PDCA
      { id: "pdca_planificar", label: "Planificar (P)", group: "pdca", detail: "Contexto, revisión energética, LBEn, IDEn, objetivos y metas (ISO 50001 cláusulas 4–6)." },
      { id: "pdca_hacer", label: "Hacer (D)", group: "pdca", detail: "Competencia, operación, control operacional, diseño y adquisiciones (cláusulas 7–8)." },
      { id: "pdca_verificar", label: "Verificar (C)", group: "pdca", detail: "Seguimiento, medición, auditoría interna y revisión por la dirección (cláusula 9)." },
      { id: "pdca_actuar", label: "Actuar (A)", group: "pdca", detail: "No conformidad, acción correctiva y mejora continua (cláusula 10)." },
      // Nodos ISO 50001
      { id: "i01_politica", label: "Política energética (3.2.4)", group: "iso50001", detail: "Compromiso formal de la alta dirección con el desempeño energético." },
      { id: "i01_revision", label: "Revisión energética (3.5.5)", group: "iso50001", detail: "Análisis de consumo/uso/eficiencia → USE y oportunidades." },
      { id: "i01_use", label: "Uso significativo de la energía, USE (3.5.6)", group: "iso50001", detail: "Uso de consumo sustancial y/o potencial considerable de mejora." },
      { id: "i01_lben", label: "Línea de base energética, LBEn (3.4.7)", group: "iso50001", detail: "Referencia cuantitativa para comparar el desempeño." },
      { id: "i01_iden", label: "IDEn y valor del IDEn (3.4.4/3.4.5)", group: "iso50001", detail: "Regla de medición del desempeño y su cuantificación." },
      { id: "i01_meta", label: "Objetivos y metas energéticas (3.4.13/3.4.15)", group: "iso50001", detail: "Resultados a lograr y su cuantificación de mejora." },
      { id: "i01_auditoria", label: "Auditoría interna del SGEn (3.3.8)", group: "iso50001", detail: "Verificación de conformidad del sistema (cláusula 9.2)." },
      { id: "i01_normalizacion", label: "Normalización (3.4.10)", group: "iso50001", detail: "Ajuste de datos para comparar en condiciones equivalentes." },
      { id: "i01_factor", label: "Factor estático y variable relevante (3.4.8/3.4.9)", group: "iso50001", detail: "Determinantes estructurales y cambiantes del desempeño." },
      // Nodos ISO 50002
      { id: "i02_auditoria", label: "Auditoría energética (3.3)", group: "iso50002", detail: "Análisis sistemático para identificar y cuantificar oportunidades." },
      { id: "i02_balance", label: "Balance energético (3.6)", group: "iso50002", detail: "Contabilidad entradas/salidas que cierra el sistema." },
      { id: "i02_flujo", label: "Flujo energético (3.9)", group: "iso50002", detail: "Mapa de transferencia y conversión de energía." },
      { id: "i02_alcance", label: "Alcance y límite de la auditoría (3.4/3.2)", group: "iso50002", detail: "Frontera acotable del diagnóstico técnico." },
      { id: "i02_auditor", label: "Auditor energético (3.5)", group: "iso50002", detail: "Sujeto técnico independiente que conduce la auditoría." },
      { id: "i02_variable", label: "Variable pertinente (3.14)", group: "iso50002", detail: "Parámetro de contexto para el análisis causal." },
      // Nodos familia / normas de apoyo
      { id: "f_50006", label: "ISO 50006", group: "familia", detail: "LBEn e IDEn: principios y directrices de medición." },
      { id: "f_50015", label: "ISO 50015", group: "familia", detail: "Medición y verificación (M&V) del desempeño energético." },
      { id: "f_50003", label: "ISO 50003 / ISO 19011", group: "familia", detail: "Requisitos de auditoría y acreditación de organismos." },
      { id: "f_reciee", label: "Guía RECIEE (IB100, CUSUM)", group: "familia", detail: "Modelos econométricos de línea base y detección de tendencias." }
    ],
    links: [
      { source: "pdca_planificar", target: "pdca_hacer", label: "ejecuta el plan", type: "pdca" },
      { source: "pdca_hacer", target: "pdca_verificar", label: "verifica resultados", type: "pdca" },
      { source: "pdca_verificar", target: "pdca_actuar", label: "detecta desviaciones", type: "pdca" },
      { source: "pdca_actuar", target: "pdca_planificar", label: "retroalimenta el ciclo", type: "pdca" },

      { source: "i01_politica", target: "i01_meta", label: "desciende en", type: "iso50001" },
      { source: "i01_revision", target: "i01_use", label: "identifica", type: "iso50001" },
      { source: "i01_revision", target: "i01_lben", label: "alimenta", type: "iso50001" },
      { source: "i01_use", target: "i01_iden", label: "define indicadores sobre", type: "iso50001" },
      { source: "i01_lben", target: "i01_iden", label: "referencia de comparación", type: "iso50001" },
      { source: "i01_iden", target: "i01_meta", label: "cuantifica el avance hacia", type: "iso50001" },
      { source: "i01_factor", target: "i01_normalizacion", label: "insumo de", type: "iso50001" },
      { source: "i01_normalizacion", target: "i01_lben", label: "hace comparable", type: "iso50001" },
      { source: "i01_meta", target: "pdca_planificar", label: "se planifica en", type: "cross" },
      { source: "i01_auditoria", target: "pdca_verificar", label: "instrumento de", type: "cross" },

      { source: "i02_alcance", target: "i02_auditoria", label: "delimita", type: "iso50002" },
      { source: "i02_auditor", target: "i02_auditoria", label: "conduce", type: "iso50002" },
      { source: "i02_auditoria", target: "i02_balance", label: "requiere cerrar", type: "iso50002" },
      { source: "i02_auditoria", target: "i02_flujo", label: "requiere mapear", type: "iso50002" },
      { source: "i02_variable", target: "i02_balance", label: "explica variaciones de", type: "iso50002" },
      { source: "i02_balance", target: "i01_revision", label: "operacionaliza", type: "cross" },
      { source: "i02_flujo", target: "i01_revision", label: "localiza pérdidas para", type: "cross" },
      { source: "i02_auditoria", target: "i01_revision", label: "insumo técnico de", type: "cross" },
      { source: "i02_auditoria", target: "i01_auditoria", label: "falso amigo ≠", type: "contraste" },
      { source: "i02_alcance", target: "i01_lben", label: "aporta datos para", type: "cross" },

      { source: "f_50006", target: "i01_lben", label: "metodología de", type: "familia" },
      { source: "f_50006", target: "i01_iden", label: "metodología de", type: "familia" },
      { source: "f_50015", target: "i01_lben", label: "M&V contra", type: "familia" },
      { source: "f_reciee", target: "i01_iden", label: "modelos IB100/CUSUM sobre", type: "familia" },
      { source: "f_50003", target: "i01_auditoria", label: "acredita la", type: "familia" },
      { source: "f_50003", target: "i02_auditoria", label: "distingue de la", type: "familia" }
    ]
  }
};
