window.SGEN_TERMS_DATA = {
  "caseStudy": {
    "name": "Planta Manufacturera de Componentes Automotrices",
    "location": "Zona industrial, región urbana de Colombia",
    "sector": "Manufactura de componentes metálicos para el sector automotriz",
    "employees": 60,
    "areaM2": 3000,
    "shifts": "2 turnos (día y noche), 6 días a la semana",
    "primaryEnergy": "Energía eléctrica (38.000 kWh/mes)",
    "secondaryEnergies": [
      "Gas natural para hornos (2.500 m³/mes)",
      "Aire comprimido (generado internamente)"
    ],
    "processes": [
      {
        "id": "corte_prensado",
        "name": "Corte y prensado de láminas",
        "mainEnergy": "Energía eléctrica y aire comprimido",
        "keyIssues": "Revisar tiempos en vacío, motores y presión de trabajo."
      },
      {
        "id": "soldadura",
        "name": "Soldadura automatizada",
        "mainEnergy": "Energía eléctrica y aire comprimido",
        "keyIssues": "Revisar la demanda eléctrica, los equipos y los picos de operación."
      },
      {
        "id": "tratamiento_termico",
        "name": "Tratamiento térmico de piezas",
        "mainEnergy": "Gas natural y electricidad",
        "keyIssues": "Revisar combustión, aislamiento, ventiladores y operación a carga parcial."
      },
      {
        "id": "aire_comprimido",
        "name": "Generación y red de aire comprimido",
        "mainEnergy": "Energía eléctrica",
        "keyIssues": "Buscar fugas, presiones innecesarias y tiempos de operación sin carga."
      },
      {
        "id": "ensamble_embalaje",
        "name": "Ensamble y embalaje",
        "mainEnergy": "Energía eléctrica y aire comprimido",
        "keyIssues": "Revisar herramientas, iluminación y bandas transportadoras."
      }
    ],
    "currentSituation": [
      "No existe una política energética formal.",
      "Los principales usos de energía todavía no están identificados y priorizados.",
      "Los consumos se registran de forma mensual y general: 38.000 kWh de electricidad y 2.500 m³ de gas natural.",
      "No hay indicadores, metas ni una referencia clara para comparar el desempeño.",
      "Las 60 personas que trabajan en los dos turnos no han recibido capacitación específica en eficiencia energética.",
      "No existe un seguimiento continuo ni un registro ordenado de acciones correctivas.",
      "La meta es reducir los costos de energía, que hoy representan el 15% de los costos de operación."
    ]
  },
  "categories": [
    {
      "id": "organizacion",
      "code": "3.1",
      "name": "Organización",
      "count50001": 5,
      "count50002": 3,
      "color": "#3b82f6",
      "summary": "Personas, límites y actividades que definen quién gestiona la energía y qué queda incluido."
    },
    {
      "id": "sistema_gestion",
      "code": "3.2",
      "name": "Sistema de gestión",
      "count50001": 5,
      "count50002": 1,
      "color": "#8b5cf6",
      "summary": "Políticas, equipos y formas de trabajo para organizar la gestión de la energía."
    },
    {
      "id": "requisitos",
      "code": "3.3",
      "name": "Requisitos",
      "count50001": 9,
      "count50002": 2,
      "color": "#f59e0b",
      "summary": "Condiciones, registros, revisiones y acciones necesarias para trabajar y mejorar."
    },
    {
      "id": "desempeno",
      "code": "3.4",
      "name": "Desempeño",
      "count50001": 16,
      "count50002": 3,
      "color": "#10b981",
      "summary": "Medidas y decisiones que permiten comparar resultados y comprobar avances."
    },
    {
      "id": "energia",
      "code": "3.5",
      "name": "Energía",
      "count50001": 6,
      "count50002": 5,
      "color": "#ef4444",
      "summary": "Formas de uso, consumo y análisis de la energía en los procesos de la planta."
    }
  ],
  "epistemologicalPillars": [],
  "terms": [
    {
      "id": "iso50001-3.1.1",
      "standard": "ISO 50001:2018",
      "code": "3.1.1",
      "term": "organización",
      "englishTerm": "organization",
      "category": "organizacion",
      "normativeReference": "Grupo que define responsabilidades y trabaja para alcanzar objetivos.",
      "ownWords": "La organización es el grupo de personas que trabaja con funciones y responsabilidades definidas para alcanzar unos objetivos. En la práctica, es la empresa o la parte de la empresa que decide y actúa sobre la energía.",
      "caseApplication": "La planta será la organización del caso: tiene 60 empleados, una nave de 3.000 m² y cinco procesos productivos. La gerencia debe definir quién toma decisiones sobre los consumos y cómo se coordina el trabajo para reducir el peso de la energía en los costos.",
      "relationType": "Equivalente en ambas",
      "pairedTermCode": "ISO 50002 · 3.13",
      "isoComparison": "ISO 50002 también habla de la organización como responsable del lugar que se revisa. ISO 50001 la usa como el sujeto que mantiene y mejora un sistema de gestión, mientras ISO 50002 la presenta como el cliente o dueño del diagnóstico.",
      "discussionQuestion": "¿Qué parte de la planta debería asumir formalmente la responsabilidad por la gestión de la energía?",
      "discussionKeyPoints": [
        "Debe incluir a quienes pueden decidir sobre equipos y operación.",
        "La responsabilidad debe cubrir los cinco procesos y los dos turnos."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Grupo que define responsabilidades y trabaja para alcanzar objetivos.",
        "citedRef": "ISO 50001",
        "keywords": [
          "empresa",
          "responsabilidad",
          "objetivos"
        ],
        "visualIcon": "🏭"
      }
    },
    {
      "id": "iso50001-3.1.2",
      "standard": "ISO 50001:2018",
      "code": "3.1.2",
      "term": "alta dirección",
      "englishTerm": "top management",
      "category": "organizacion",
      "normativeReference": "Nivel más alto que dirige, controla y respalda las decisiones de la organización.",
      "ownWords": "La alta dirección es quien dirige y controla la organización en el nivel más alto. Es la instancia que aprueba prioridades, asigna recursos y responde por las decisiones principales.",
      "caseApplication": "La gerencia debe respaldar la política energética, aprobar mediciones y autorizar mejoras en hornos, motores y aire comprimido. Sin ese apoyo, los operadores pueden detectar problemas, pero difícilmente tendrán recursos para corregirlos.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50002 no necesita definir este cargo porque se concentra en un diagnóstico puntual. En ISO 50001, la dirección mantiene el rumbo del sistema y revisa si las acciones realmente producen resultados.",
      "discussionQuestion": "¿Qué decisión concreta debería tomar primero la alta dirección para que el proyecto energético avance?",
      "discussionKeyPoints": [
        "Aprobar responsabilidades, presupuesto y metas.",
        "Hacer seguimiento a resultados, no solo a documentos."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Nivel más alto que dirige, controla y respalda las decisiones de la organización.",
        "citedRef": "ISO 50001",
        "keywords": [
          "dirección",
          "recursos",
          "decisiones"
        ],
        "visualIcon": "🧠"
      }
    },
    {
      "id": "iso50001-3.1.3",
      "standard": "ISO 50001:2018",
      "code": "3.1.3",
      "term": "límite",
      "englishTerm": "boundary",
      "category": "organizacion",
      "normativeReference": "Frontera que define qué espacios y procesos forman parte de la gestión energética.",
      "ownWords": "El límite es la frontera física u organizacional que indica qué lugar, proceso o equipo se va a gestionar. Ayuda a saber qué consumos están incluidos y quién puede actuar sobre ellos.",
      "caseApplication": "Para este caso conviene considerar la nave completa, incluidos corte, soldadura, hornos, aire comprimido y ensamble. Así se evita contar dos veces la electricidad de los compresores que alimentan varios procesos.",
      "relationType": "Diferencia clave",
      "pairedTermCode": "ISO 50002 · 3.2",
      "isoComparison": "En ISO 50001 el límite fija la frontera estable del sistema de gestión. En ISO 50002 puede definirse un límite más pequeño para revisar, por ejemplo, solo los hornos o la red de aire comprimido.",
      "discussionQuestion": "¿Qué riesgo tendría dejar fuera del límite un proceso con consumo importante?",
      "discussionKeyPoints": [
        "Se perdería una parte real del consumo y del ahorro posible.",
        "El límite debe considerar control, consumo y oportunidades de mejora."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Frontera que define qué espacios y procesos forman parte de la gestión energética.",
        "citedRef": "ISO 50001",
        "keywords": [
          "frontera",
          "procesos",
          "consumo"
        ],
        "visualIcon": "🗺️"
      }
    },
    {
      "id": "iso50001-3.1.4",
      "standard": "ISO 50001:2018",
      "code": "3.1.4",
      "term": "alcance del sistema de gestión de la energía (alcance del SGEn)",
      "englishTerm": "energy management system scope (EnMS scope)",
      "category": "organizacion",
      "normativeReference": "Actividades y energéticos que la organización decide gestionar.",
      "ownWords": "El alcance del sistema de gestión indica qué actividades y energéticos serán gestionados por la organización. Es la descripción práctica de hasta dónde llega el trabajo energético.",
      "caseApplication": "El alcance de la planta debería incluir los cinco procesos, la electricidad, el gas natural y el aire comprimido generado internamente. También debe aclarar las áreas y personas que participarán en los dos turnos.",
      "relationType": "Diferencia clave",
      "pairedTermCode": "ISO 50002 · 3.4",
      "isoComparison": "ISO 50001 busca gestionar de forma permanente todo lo que queda dentro de sus límites. ISO 50002 permite acordar un alcance más puntual para concentrar una auditoría en un equipo, sistema o proceso.",
      "discussionQuestion": "¿Cómo se debería definir el alcance para que sea útil y no se convierta en una lista difícil de aplicar?",
      "discussionKeyPoints": [
        "Debe cubrir los consumos importantes bajo control de la planta.",
        "Debe ser claro para que cada área sepa qué debe hacer."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Actividades y energéticos que la organización decide gestionar.",
        "citedRef": "ISO 50001",
        "keywords": [
          "actividades",
          "energía",
          "cobertura"
        ],
        "visualIcon": "📏"
      }
    },
    {
      "id": "iso50001-3.1.5",
      "standard": "ISO 50001:2018",
      "code": "3.1.5",
      "term": "parte interesada (término preferido) / interesado (término admitido)",
      "englishTerm": "interested party (preferred term) / stakeholder (admitted term)",
      "category": "organizacion",
      "normativeReference": "Persona o grupo que puede influir en la organización o verse afectado por ella.",
      "ownWords": "Una parte interesada es una persona o grupo que puede influir en la organización o verse afectado por sus decisiones. Puede estar dentro de la planta, como los trabajadores, o fuera, como clientes y proveedores.",
      "caseApplication": "La planta debe escuchar a sus empleados, comercializadores de electricidad y gas, proveedores de equipos y clientes automotrices. Sus necesidades pueden orientar la capacitación, las compras y las metas de ahorro.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 pide identificar y atender a estos actores dentro de la gestión. ISO 50002 se enfoca más en la relación entre la planta y el auditor durante el diagnóstico.",
      "discussionQuestion": "¿Qué parte interesada podría influir más en las decisiones energéticas de esta planta?",
      "discussionKeyPoints": [
        "Los trabajadores conocen problemas que no aparecen en las facturas.",
        "Los clientes y proveedores pueden impulsar mejoras o exigir resultados."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Persona o grupo que puede influir en la organización o verse afectado por ella.",
        "citedRef": "ISO 50001",
        "keywords": [
          "actores",
          "necesidades",
          "decisiones"
        ],
        "visualIcon": "🤝"
      }
    },
    {
      "id": "iso50001-3.2.1",
      "standard": "ISO 50001:2018",
      "code": "3.2.1",
      "term": "sistema de gestión",
      "englishTerm": "management system",
      "category": "sistema_gestion",
      "normativeReference": "Conjunto coordinado de personas, recursos, reglas y actividades.",
      "ownWords": "Un sistema de gestión reúne personas, reglas, recursos y actividades que trabajan de manera coordinada. Sirve para convertir una intención en tareas, responsables y resultados revisables.",
      "caseApplication": "La planta necesita ordenar sus decisiones de energía mediante una política, responsabilidades, registros y revisiones periódicas. Así los datos de electricidad, gas y aire comprimido dejan de estar aislados.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 construye un sistema que funciona de forma continua. ISO 50002 no exige ese sistema, porque su propósito es realizar un diagnóstico energético concreto.",
      "discussionQuestion": "¿Qué elementos mínimos debería tener el sistema de gestión de la planta para empezar a funcionar?",
      "discussionKeyPoints": [
        "Debe incluir responsables, datos, objetivos y seguimiento.",
        "Debe integrarse a la operación diaria, no quedarse en documentos."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Conjunto coordinado de personas, recursos, reglas y actividades.",
        "citedRef": "ISO 50001",
        "keywords": [
          "estructura",
          "recursos",
          "coordinación"
        ],
        "visualIcon": "🧩"
      }
    },
    {
      "id": "iso50001-3.2.2",
      "standard": "ISO 50001:2018",
      "code": "3.2.2",
      "term": "sistema de gestión de la energía (SGEn)",
      "englishTerm": "energy management system (EnMS)",
      "category": "sistema_gestion",
      "normativeReference": "Sistema que organiza la planificación y mejora continua del desempeño energético.",
      "ownWords": "El sistema de gestión de la energía organiza la forma en que la empresa planifica, controla y mejora su desempeño energético. Incluye la política, los objetivos, los planes de acción y la revisión de resultados.",
      "caseApplication": "En la planta puede comenzar con un equipo pequeño que revise los cinco procesos y convierta los consumos mensuales en decisiones concretas. Su trabajo debe priorizar las fugas de aire, los hornos y los equipos que funcionan sin necesidad.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 establece este sistema como una práctica permanente de mejora. ISO 50002 puede aportar datos para iniciarlo, pero no reemplaza su seguimiento ni su organización interna.",
      "discussionQuestion": "¿Qué acción del diagnóstico debería convertirse primero en una tarea permanente del sistema?",
      "discussionKeyPoints": [
        "Conviene empezar por los mayores consumos y pérdidas visibles.",
        "Cada acción necesita responsable, plazo y forma de comprobar el resultado."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Sistema que organiza la planificación y mejora continua del desempeño energético.",
        "citedRef": "ISO 50001",
        "keywords": [
          "gestión",
          "mejora",
          "acciones"
        ],
        "visualIcon": "⚡"
      }
    },
    {
      "id": "iso50001-3.2.3",
      "standard": "ISO 50001:2018",
      "code": "3.2.3",
      "term": "política",
      "englishTerm": "policy",
      "category": "sistema_gestion",
      "normativeReference": "Declaración que marca la dirección y las intenciones de la organización.",
      "ownWords": "Una política es una declaración sencilla sobre la dirección que quiere seguir la organización. Explica qué se busca y sirve de guía para tomar decisiones coherentes.",
      "caseApplication": "La gerencia puede declarar que la planta usará la energía de forma responsable, buscará reducir costos y apoyará a su personal para lograrlo. La declaración debe comunicarse a quienes trabajan en los dos turnos.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 utiliza la política como marco permanente para la gestión. ISO 50002 trabaja con el objetivo acordado para una auditoría, que tiene una duración y un propósito más concretos.",
      "discussionQuestion": "¿Cómo evitar que la política energética se quede en una frase bonita sin cambiar el trabajo diario?",
      "discussionKeyPoints": [
        "Debe conectarse con metas, responsables y presupuesto.",
        "Su cumplimiento debe revisarse con datos y resultados."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Declaración que marca la dirección y las intenciones de la organización.",
        "citedRef": "ISO 50001",
        "keywords": [
          "dirección",
          "compromiso",
          "guía"
        ],
        "visualIcon": "📖"
      }
    },
    {
      "id": "iso50001-3.2.4",
      "standard": "ISO 50001:2018",
      "code": "3.2.4",
      "term": "política energética",
      "englishTerm": "energy policy",
      "category": "sistema_gestion",
      "normativeReference": "Compromiso formal de la organización para mejorar su desempeño energético.",
      "ownWords": "La política energética expresa el compromiso de la organización con el uso y el desempeño de la energía. Es el punto de partida para decidir prioridades, recursos y metas.",
      "caseApplication": "La política de la planta debería comprometer la reducción de costos energéticos sin afectar la calidad ni la producción. También debe apoyar la medición, la capacitación y las mejoras en los cinco procesos.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 convierte la política en una guía para el trabajo continuo. ISO 50002 puede mostrar oportunidades de ahorro, pero una auditoría por sí sola no crea el compromiso de la organización.",
      "discussionQuestion": "¿Qué compromisos debería incluir la política energética de la planta para que sea creíble?",
      "discussionKeyPoints": [
        "Debe hablar de mejora, medición y recursos.",
        "Debe reflejar los consumos reales de electricidad, gas y aire comprimido."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Compromiso formal de la organización para mejorar su desempeño energético.",
        "citedRef": "ISO 50001",
        "keywords": [
          "compromiso",
          "mejora",
          "prioridades"
        ],
        "visualIcon": "🎯"
      }
    },
    {
      "id": "iso50001-3.2.5",
      "standard": "ISO 50001:2018",
      "code": "3.2.5",
      "term": "equipo de gestión de la energía",
      "englishTerm": "energy management team",
      "category": "sistema_gestion",
      "normativeReference": "Grupo que coordina la implementación y mejora del sistema de energía.",
      "ownWords": "El equipo de gestión de la energía es el grupo que coordina las tareas del sistema y ayuda a obtener mejoras. Puede ser pequeño, pero debe tener tiempo, autoridad y contacto con producción y mantenimiento.",
      "caseApplication": "En esta planta podría estar formado por una persona líder, un representante de producción y otro de mantenimiento. Juntos revisarían consumos, coordinarían acciones y comunicarían avances a la gerencia.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 necesita un equipo que mantenga la gestión en el tiempo. ISO 50002 define el trabajo del auditor, que es distinto y se concentra en obtener y analizar información para un diagnóstico.",
      "discussionQuestion": "¿Qué perfiles deberían formar el equipo de energía en una planta de 60 empleados?",
      "discussionKeyPoints": [
        "Producción y mantenimiento aportan conocimiento directo de los equipos.",
        "La gerencia debe darles autoridad para aplicar cambios."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Grupo que coordina la implementación y mejora del sistema de energía.",
        "citedRef": "ISO 50001",
        "keywords": [
          "equipo",
          "coordinación",
          "autoridad"
        ],
        "visualIcon": "🛠️"
      }
    },
    {
      "id": "iso50001-3.3.1",
      "standard": "ISO 50001:2018",
      "code": "3.3.1",
      "term": "requisito",
      "englishTerm": "requirement",
      "category": "requisitos",
      "normativeReference": "Necesidad o expectativa que la organización debe atender.",
      "ownWords": "Un requisito es una necesidad o expectativa que la organización debe atender. Puede venir de una obligación, un acuerdo, una decisión interna o una buena práctica de operación.",
      "caseApplication": "La planta debe identificar requisitos relacionados con sus equipos, contratos, seguridad, clientes y uso de la energía. Luego debe asignar responsables para revisarlos y demostrar que se cumplen.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 trata los requisitos como parte de la gestión y de la evaluación del sistema. ISO 50002 pide considerar las condiciones que afectan la auditoría, pero no organiza una gestión general de requisitos.",
      "discussionQuestion": "¿Qué requisito debería priorizar la planta antes de instalar nuevos equipos de medición?",
      "discussionKeyPoints": [
        "Debe conocer las condiciones técnicas y de seguridad aplicables.",
        "También debe acordar quién revisará el cumplimiento y con qué frecuencia."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Necesidad o expectativa que la organización debe atender.",
        "citedRef": "ISO 50001",
        "keywords": [
          "necesidad",
          "cumplimiento",
          "responsabilidad"
        ],
        "visualIcon": "📋"
      }
    },
    {
      "id": "iso50001-3.3.2",
      "standard": "ISO 50001:2018",
      "code": "3.3.2",
      "term": "conformidad",
      "englishTerm": "conformity",
      "category": "requisitos",
      "normativeReference": "Cumplimiento de una condición, tarea o resultado establecido.",
      "ownWords": "La conformidad significa que una actividad, documento o resultado cumple con lo que se había establecido. No basta con afirmar que se cumple: conviene tener evidencias.",
      "caseApplication": "La planta puede demostrar conformidad mostrando que mide sus consumos, capacita al personal y ejecuta los planes aprobados. Las revisiones deben comparar lo que se prometió con lo que realmente se hizo.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 usa la conformidad para revisar el funcionamiento del sistema. ISO 50002 se concentra en la calidad del diagnóstico y en que el trabajo acordado se complete.",
      "discussionQuestion": "¿Qué evidencia sería suficiente para demostrar que una meta energética se está cumpliendo?",
      "discussionKeyPoints": [
        "Se necesitan datos comparables y registros de las acciones.",
        "La evidencia debe relacionar el resultado con la meta aprobada."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Cumplimiento de una condición, tarea o resultado establecido.",
        "citedRef": "ISO 50001",
        "keywords": [
          "cumplimiento",
          "evidencia",
          "revisión"
        ],
        "visualIcon": "✅"
      }
    },
    {
      "id": "iso50001-3.3.3",
      "standard": "ISO 50001:2018",
      "code": "3.3.3",
      "term": "no conformidad",
      "englishTerm": "nonconformity",
      "category": "requisitos",
      "normativeReference": "Incumplimiento de una condición o tarea que se había establecido.",
      "ownWords": "Una no conformidad aparece cuando algo no cumple un requisito acordado. Puede ser una falla de un proceso, un dato incompleto o una actividad que no se realizó.",
      "caseApplication": "Si la planta deja de registrar el gas de los hornos o no ejecuta una acción aprobada, debe reconocer la no conformidad y analizarla. Ocultarla impediría corregir la causa y aprender del problema.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 usa este concepto para controlar fallas del sistema y evitar que se repitan. ISO 50002 informa hallazgos del diagnóstico, pero no administra un sistema continuo de no conformidades.",
      "discussionQuestion": "¿Qué debería hacer la planta al descubrir que sus registros mensuales no son confiables?",
      "discussionKeyPoints": [
        "Debe registrar el problema y buscar su causa.",
        "Después debe corregir los datos y prevenir que vuelva a ocurrir."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Incumplimiento de una condición o tarea que se había establecido.",
        "citedRef": "ISO 50001",
        "keywords": [
          "falla",
          "causa",
          "corrección"
        ],
        "visualIcon": "❌"
      }
    },
    {
      "id": "iso50001-3.3.4",
      "standard": "ISO 50001:2018",
      "code": "3.3.4",
      "term": "acción correctiva",
      "englishTerm": "corrective action",
      "category": "requisitos",
      "normativeReference": "Medida que elimina la causa de un problema y evita que vuelva a ocurrir.",
      "ownWords": "Una acción correctiva busca eliminar la causa de un problema para que no vuelva a presentarse. Es diferente de una solución rápida que solo atiende el síntoma.",
      "caseApplication": "Si se encuentran fugas repetidas en la red de aire, la planta debe revisar por qué no se detectaron, reparar los puntos y cambiar la rutina de inspección. También debe comprobar después si la situación mejoró.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 incorpora las acciones correctivas al ciclo de mejora del sistema. ISO 50002 puede señalar oportunidades y causas técnicas, pero la planta debe decidir y sostener las correcciones.",
      "discussionQuestion": "¿Cómo distinguir una reparación puntual de una acción correctiva completa?",
      "discussionKeyPoints": [
        "La acción completa ataca la causa y define un seguimiento.",
        "Debe comprobarse que el problema no se repita."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Medida que elimina la causa de un problema y evita que vuelva a ocurrir.",
        "citedRef": "ISO 50001",
        "keywords": [
          "causa",
          "prevención",
          "seguimiento"
        ],
        "visualIcon": "🔄"
      }
    },
    {
      "id": "iso50001-3.3.5",
      "standard": "ISO 50001:2018",
      "code": "3.3.5",
      "term": "información documentada",
      "englishTerm": "documented information",
      "category": "requisitos",
      "normativeReference": "Información que se conserva y controla para trabajar o demostrar resultados.",
      "ownWords": "La información documentada es la información que la organización conserva y controla porque necesita usarla o demostrar algo. Incluye instrucciones, registros, mediciones y decisiones.",
      "caseApplication": "La planta debe guardar los consumos, los resultados de inspecciones, las capacitaciones y los planes de acción. Los registros deben ser fáciles de encontrar y suficientemente claros para que otro trabajador pueda entenderlos.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 necesita información documentada para mantener el sistema y demostrar su funcionamiento. ISO 50002 genera documentos propios de una auditoría, como el plan, los datos y el informe.",
      "discussionQuestion": "¿Qué información energética debería estar disponible para cualquier responsable de turno?",
      "discussionKeyPoints": [
        "Los registros deben ser simples, completos y oportunos.",
        "Conviene controlar versiones y responsables para evitar confusiones."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Información que se conserva y controla para trabajar o demostrar resultados.",
        "citedRef": "ISO 50001",
        "keywords": [
          "registros",
          "control",
          "evidencia"
        ],
        "visualIcon": "📖"
      }
    },
    {
      "id": "iso50001-3.3.6",
      "standard": "ISO 50001:2018",
      "code": "3.3.6",
      "term": "proceso",
      "englishTerm": "process",
      "category": "requisitos",
      "normativeReference": "Conjunto de actividades relacionadas que transforma entradas en resultados.",
      "ownWords": "Un proceso es una serie de actividades relacionadas que transforma entradas en resultados. Pensar así ayuda a entender qué se necesita, quién participa y qué puede mejorar.",
      "caseApplication": "Cada área de la planta puede describirse como un proceso con equipos, personas, energía y productos de salida. Esa mirada permite ubicar dónde se consume más y qué cambios podrían reducir pérdidas.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 gestiona los procesos de forma permanente dentro del sistema. ISO 50002 los observa para entender el consumo y encontrar oportunidades durante una auditoría.",
      "discussionQuestion": "¿Qué proceso debería analizarse primero si la planta solo dispone de tiempo para una revisión inicial?",
      "discussionKeyPoints": [
        "Debe priorizarse el proceso con mayor consumo o pérdida.",
        "También conviene considerar su impacto en la producción y la calidad."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Conjunto de actividades relacionadas que transforma entradas en resultados.",
        "citedRef": "ISO 50001",
        "keywords": [
          "actividades",
          "entradas",
          "resultados"
        ],
        "visualIcon": "🔄"
      }
    },
    {
      "id": "iso50001-3.3.7",
      "standard": "ISO 50001:2018",
      "code": "3.3.7",
      "term": "seguimiento",
      "englishTerm": "monitoring",
      "category": "requisitos",
      "normativeReference": "Observación periódica de un proceso o resultado para conocer su estado.",
      "ownWords": "El seguimiento consiste en observar periódicamente un proceso o resultado para saber cómo está funcionando. Permite detectar cambios antes de que se conviertan en problemas mayores.",
      "caseApplication": "La planta debe seguir sus consumos de electricidad, gas y aire comprimido, además de las metas por proceso. Revisar estos datos cada mes ayudará a saber si las acciones están dando resultado.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 plantea un seguimiento continuo del sistema y de su desempeño. ISO 50002 recopila datos durante el periodo de auditoría para explicar el consumo y sustentar sus conclusiones.",
      "discussionQuestion": "¿Qué datos debería revisar la planta cada mes para no esperar hasta el final del año?",
      "discussionKeyPoints": [
        "Debe observar consumos, producción y acciones pendientes.",
        "Los datos deben compararse con metas y periodos anteriores."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Observación periódica de un proceso o resultado para conocer su estado.",
        "citedRef": "ISO 50001",
        "keywords": [
          "datos",
          "revisión",
          "control"
        ],
        "visualIcon": "🔍"
      }
    },
    {
      "id": "iso50001-3.3.8",
      "standard": "ISO 50001:2018",
      "code": "3.3.8",
      "term": "auditoría",
      "englishTerm": "audit",
      "category": "requisitos",
      "normativeReference": "Revisión ordenada e independiente que compara evidencias con criterios.",
      "ownWords": "La auditoría es una revisión ordenada e independiente que compara evidencias con criterios definidos. Su propósito es saber si el sistema funciona como se espera.",
      "caseApplication": "Una auditoría interna revisaría si la planta tiene política, registros, responsables, metas y acciones en marcha. No reemplaza el diagnóstico técnico de un horno o un compresor.",
      "relationType": "Diferencia clave",
      "pairedTermCode": "ISO 50002 · 3.3",
      "isoComparison": "En ISO 50001 la auditoría revisa el sistema de gestión. En ISO 50002 la auditoría energética estudia consumos, equipos y oportunidades de ahorro, por lo que sus objetivos son diferentes.",
      "discussionQuestion": "¿Qué preguntas no debería confundir una auditoría del sistema con una auditoría energética?",
      "discussionKeyPoints": [
        "Una revisa la gestión y la otra estudia el desempeño técnico.",
        "Ambas pueden complementarse, pero no producen el mismo informe."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Revisión ordenada e independiente que compara evidencias con criterios.",
        "citedRef": "ISO 50001",
        "keywords": [
          "auditoría",
          "evidencia",
          "criterios"
        ],
        "visualIcon": "⚖️"
      }
    },
    {
      "id": "iso50001-3.3.9",
      "standard": "ISO 50001:2018",
      "code": "3.3.9",
      "term": "externalizar (verbo)",
      "englishTerm": "outsource (verb)",
      "category": "requisitos",
      "normativeReference": "Contratar a un tercero para realizar una función que la organización debe controlar.",
      "ownWords": "Externalizar significa contratar a otra empresa o persona para realizar una función o proceso. Aunque el trabajo lo haga un tercero, la organización debe seguir controlando el resultado que le afecta.",
      "caseApplication": "Si la planta contrata el mantenimiento de compresores u hornos, debe definir qué espera del proveedor y cómo revisará su trabajo. Las fugas y el consumo de los equipos siguen siendo responsabilidad de la planta.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 pide controlar los procesos que se entregan a terceros. ISO 50002 permite que el auditor sea externo, pero eso se refiere a quién realiza la auditoría y no a delegar la gestión completa.",
      "discussionQuestion": "¿Qué debería exigir la planta a un proveedor que mantiene la red de aire comprimido?",
      "discussionKeyPoints": [
        "Debe definir niveles de servicio y criterios de consumo.",
        "Debe revisar el trabajo y sus resultados con datos."
      ],
      "relatedProcesses": [
        "aire_comprimido",
        "transversal"
      ],
      "quick": {
        "concept": "Contratar a un tercero para realizar una función que la organización debe controlar.",
        "citedRef": "ISO 50001",
        "keywords": [
          "tercero",
          "contrato",
          "control"
        ],
        "visualIcon": "🤝"
      }
    },
    {
      "id": "iso50001-3.4.1",
      "standard": "ISO 50001:2018",
      "code": "3.4.1",
      "term": "medición",
      "englishTerm": "measurement",
      "category": "desempeno",
      "normativeReference": "Proceso de obtener un valor sobre una cantidad o condición.",
      "ownWords": "La medición es el proceso de obtener un valor sobre algo que se quiere conocer. Una buena medición necesita un equipo adecuado, una forma clara de usarlo y revisiones de su estado.",
      "caseApplication": "La planta debe medir por separado la electricidad, el gas de los hornos y el aire comprimido cuando sea posible. Así podrá saber qué proceso consume y no depender solo de una factura general.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 convierte la medición en una actividad permanente para tomar decisiones. ISO 50002 define mediciones necesarias para el diagnóstico y el periodo de la auditoría.",
      "discussionQuestion": "¿Qué medición adicional aportaría más valor a la primera etapa del proyecto?",
      "discussionKeyPoints": [
        "Conviene empezar por los consumos mayores y los puntos con pérdidas.",
        "La medición debe apoyar una decisión concreta, no llenar formatos."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Proceso de obtener un valor sobre una cantidad o condición.",
        "citedRef": "ISO 50001",
        "keywords": [
          "medidores",
          "datos",
          "exactitud"
        ],
        "visualIcon": "📏"
      }
    },
    {
      "id": "iso50001-3.4.2",
      "standard": "ISO 50001:2018",
      "code": "3.4.2",
      "term": "desempeño",
      "englishTerm": "performance",
      "category": "desempeno",
      "normativeReference": "Resultado observable o medible de una actividad, proceso o sistema.",
      "ownWords": "El desempeño es el resultado que se puede observar o medir en una actividad, proceso o sistema. Puede mostrar tanto lo que se logró como la forma en que se trabajó.",
      "caseApplication": "En la planta se puede revisar el desempeño de cada proceso junto con su consumo de energía y su producción. Esto ayuda a hablar de ahorro sin perder de vista la calidad y el ritmo de fabricación.",
      "relationType": "Complementario",
      "pairedTermCode": "ISO 50002 · 3.10",
      "isoComparison": "ISO 50001 usa el desempeño como idea general y luego la aplica a la energía. ISO 50002 se concentra directamente en el desempeño energético que puede explicar y mejorar mediante una auditoría.",
      "discussionQuestion": "¿Qué resultado debería combinarse con el consumo para evaluar mejor el desempeño de la planta?",
      "discussionKeyPoints": [
        "La producción permite relacionar energía y cantidad fabricada.",
        "También deben cuidarse calidad, seguridad y continuidad del proceso."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Resultado observable o medible de una actividad, proceso o sistema.",
        "citedRef": "ISO 50001",
        "keywords": [
          "resultado",
          "medición",
          "proceso"
        ],
        "visualIcon": "📊"
      }
    },
    {
      "id": "iso50001-3.4.3",
      "standard": "ISO 50001:2018",
      "code": "3.4.3",
      "term": "desempeño energético",
      "englishTerm": "energy performance",
      "category": "desempeno",
      "normativeReference": "Resultado medible relacionado con el uso, consumo y eficiencia de la energía.",
      "ownWords": "El desempeño energético muestra cómo se comporta la organización respecto a su consumo, uso y eficiencia de la energía. No es solo la cantidad consumida: también importa qué se produjo y en qué condiciones.",
      "caseApplication": "La planta puede revisar los kWh por pieza, el gas por cantidad tratada y la electricidad usada para producir aire comprimido. Estos datos ayudan a reducir costos sin confundir una menor producción con un ahorro real.",
      "relationType": "Equivalente en ambas",
      "pairedTermCode": "ISO 50002 · 3.10",
      "isoComparison": "Ambas normas usan el desempeño energético para hablar del resultado del uso de la energía. ISO 50001 lo mejora de manera continua, mientras ISO 50002 lo analiza para encontrar oportunidades concretas.",
      "discussionQuestion": "¿Cómo demostrar que una reducción del consumo se debe a una mejora y no a producir menos?",
      "discussionKeyPoints": [
        "Hay que relacionar el consumo con la producción y las condiciones de operación.",
        "La comparación debe usar datos del mismo tipo y periodo."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Resultado medible relacionado con el uso, consumo y eficiencia de la energía.",
        "citedRef": "ISO 50001",
        "keywords": [
          "consumo",
          "eficiencia",
          "resultado"
        ],
        "visualIcon": "📈"
      }
    },
    {
      "id": "iso50001-3.4.4",
      "standard": "ISO 50001:2018",
      "code": "3.4.4",
      "term": "indicador de desempeño energético (IDEn)",
      "englishTerm": "energy performance indicator (EnPI)",
      "category": "desempeno",
      "normativeReference": "Medida elegida para seguir y comparar el desempeño energético.",
      "ownWords": "Un indicador de desempeño energético es una medida que permite seguir el comportamiento de la energía. Puede ser un consumo total, una relación como kWh por pieza o una medida definida para un proceso.",
      "caseApplication": "La planta puede usar un indicador para cada uso importante: kWh por pieza soldada, gas por kilogramo tratado y kWh por volumen de aire comprimido. Los indicadores deben ser fáciles de calcular y útiles para decidir.",
      "relationType": "Equivalente en ambas",
      "pairedTermCode": "ISO 50002 · 3.11",
      "isoComparison": "ISO 50001 usa los indicadores para seguir la mejora a lo largo del tiempo. ISO 50002 puede calcular medidas similares durante el diagnóstico, pero no se encarga de mantenerlas como parte de una gestión continua.",
      "discussionQuestion": "¿Qué indicador sería más útil para comparar el tratamiento térmico entre dos meses?",
      "discussionKeyPoints": [
        "El consumo de gas por kilogramo tratado es más útil que el total mensual.",
        "Debe verificarse que la producción y las condiciones sean comparables."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Medida elegida para seguir y comparar el desempeño energético.",
        "citedRef": "ISO 50001",
        "keywords": [
          "indicador",
          "comparación",
          "producción"
        ],
        "visualIcon": "🧮"
      }
    },
    {
      "id": "iso50001-3.4.5",
      "standard": "ISO 50001:2018",
      "code": "3.4.5",
      "term": "valor del indicador de desempeño energético (valor del IDEn)",
      "englishTerm": "energy performance indicator value (EnPI value)",
      "category": "desempeno",
      "normativeReference": "Resultado numérico de un indicador en un periodo o momento concreto.",
      "ownWords": "El valor del indicador es el resultado numérico que se obtiene en una fecha o periodo. El indicador es la forma de medir y el valor es el dato que se observa.",
      "caseApplication": "Si el indicador es kWh por pieza soldada, su valor puede calcularse para cada turno o cada mes. La planta puede comparar esos valores con su referencia y revisar si las acciones están funcionando.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 separa la medida del dato para facilitar el seguimiento en el tiempo. ISO 50002 suele presentar valores dentro del diagnóstico, sin convertirlos en una serie permanente de gestión.",
      "discussionQuestion": "¿Por qué conviene guardar los valores del indicador y no solo el indicador escrito?",
      "discussionKeyPoints": [
        "Los valores muestran cómo cambia el desempeño.",
        "La serie permite comprobar avances y detectar retrocesos."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Resultado numérico de un indicador en un periodo o momento concreto.",
        "citedRef": "ISO 50001",
        "keywords": [
          "dato",
          "periodo",
          "seguimiento"
        ],
        "visualIcon": "📉"
      }
    },
    {
      "id": "iso50001-3.4.6",
      "standard": "ISO 50001:2018",
      "code": "3.4.6",
      "term": "mejora del desempeño energético",
      "englishTerm": "energy performance improvement",
      "category": "desempeno",
      "normativeReference": "Cambio comprobable que mejora la forma de usar o consumir energía.",
      "ownWords": "La mejora del desempeño energético es un cambio comprobable en la forma en que se usa o consume la energía. Debe demostrarse comparando resultados equivalentes antes y después de una acción.",
      "caseApplication": "La planta podría demostrar mejora al reducir el consumo por pieza, las fugas de aire y el gas usado por cantidad tratada. El ahorro debe revisarse sin confundirlo con una caída de producción o menos horas de operación.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 exige mantener y demostrar la mejora del sistema. ISO 50002 identifica y cuantifica oportunidades que pueden producirla, pero no administra por sí sola el cambio posterior.",
      "discussionQuestion": "¿Qué información necesitaría la planta para afirmar que una acción produjo una mejora real?",
      "discussionKeyPoints": [
        "Debe existir una comparación clara antes y después.",
        "También deben considerarse producción, turnos y condiciones de operación."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Cambio comprobable que mejora la forma de usar o consumir energía.",
        "citedRef": "ISO 50001",
        "keywords": [
          "mejora",
          "comparación",
          "ahorro"
        ],
        "visualIcon": "📈"
      }
    },
    {
      "id": "iso50001-3.4.7",
      "standard": "ISO 50001:2018",
      "code": "3.4.7",
      "term": "línea de base energética (LBEn)",
      "englishTerm": "energy baseline (EnB)",
      "category": "desempeno",
      "normativeReference": "Referencia de consumo y desempeño usada para comparar cambios en el tiempo.",
      "ownWords": "La línea de base energética es el punto de referencia con el que se compara el desempeño. Se construye con datos de un periodo representativo y permite saber si una acción produjo un cambio.",
      "caseApplication": "La planta debe organizar sus consumos de electricidad y gas, junto con producción y horas de trabajo, antes de fijar esa referencia. Una base separada por procesos será más útil que un único total mensual.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 usa la línea de base para seguir la mejora durante la gestión. ISO 50002 entrega datos y balances que pueden ayudar a construirla, pero su auditoría puntual no la mantiene en el tiempo.",
      "discussionQuestion": "¿Qué periodo sería más representativo para construir la primera línea de base de la planta?",
      "discussionKeyPoints": [
        "Debe incluir condiciones normales de producción y ambos turnos.",
        "Conviene separar los procesos para que un consumo no esconda a otro."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Referencia de consumo y desempeño usada para comparar cambios en el tiempo.",
        "citedRef": "ISO 50001",
        "keywords": [
          "referencia",
          "consumo",
          "comparación"
        ],
        "visualIcon": "📐"
      }
    },
    {
      "id": "iso50001-3.4.8",
      "standard": "ISO 50001:2018",
      "code": "3.4.8",
      "term": "factor estático",
      "englishTerm": "static factor",
      "category": "desempeno",
      "normativeReference": "Condición que influye en el consumo y normalmente permanece estable.",
      "ownWords": "Un factor estático es una condición que influye en el consumo y normalmente no cambia. Puede ser el tamaño de la nave, el diseño de un equipo, el número de turnos o el tipo de producto.",
      "caseApplication": "En la planta, el área de 3.000 m² y la configuración de sus equipos son ejemplos de factores estáticos. Si se amplía la nave o se agrega un turno, la referencia energética debería revisarse.",
      "relationType": "Diferencia clave",
      "pairedTermCode": "ISO 50002 · 3.14",
      "isoComparison": "ISO 50001 separa estos factores de las variables que cambian con frecuencia para comparar mejor el desempeño. ISO 50002 habla de variables que afectan el consumo, pero no desarrolla esta separación de la misma forma.",
      "discussionQuestion": "¿Qué cambio en la planta obligaría a revisar la referencia de consumo?",
      "discussionKeyPoints": [
        "Una ampliación o un nuevo turno pueden cambiar el consumo estructural.",
        "La decisión debe quedar registrada para mantener comparaciones honestas."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "transversal"
      ],
      "quick": {
        "concept": "Condición que influye en el consumo y normalmente permanece estable.",
        "citedRef": "ISO 50001",
        "keywords": [
          "estructura",
          "equipos",
          "turnos"
        ],
        "visualIcon": "🏭"
      }
    },
    {
      "id": "iso50001-3.4.9",
      "standard": "ISO 50001:2018",
      "code": "3.4.9",
      "term": "variable relevante",
      "englishTerm": "relevant variable",
      "category": "desempeno",
      "normativeReference": "Dato que cambia habitualmente y afecta el consumo de energía.",
      "ownWords": "Una variable relevante es un dato que cambia con frecuencia y afecta el consumo. Puede ser la producción, las horas trabajadas, la temperatura o la cantidad de piezas procesadas.",
      "caseApplication": "La planta debe registrar producción y horas por turno para entender sus consumos. En los hornos también conviene anotar la carga tratada y las condiciones de operación.",
      "relationType": "Diferencia clave",
      "pairedTermCode": "ISO 50002 · 3.14",
      "isoComparison": "ISO 50001 usa estas variables para comparar consumos en condiciones parecidas. ISO 50002 las considera dentro del análisis de la auditoría, con un enfoque más puntual.",
      "discussionQuestion": "¿Qué variable debería registrar la planta primero para interpretar sus consumos mensuales?",
      "discussionKeyPoints": [
        "La producción por proceso suele ser un punto de partida útil.",
        "Las horas de operación ayudan a explicar consumos que no dependen de las piezas."
      ],
      "relatedProcesses": [
        "tratamiento_termico",
        "soldadura",
        "aire_comprimido",
        "corte_prensado"
      ],
      "quick": {
        "concept": "Dato que cambia habitualmente y afecta el consumo de energía.",
        "citedRef": "ISO 50001",
        "keywords": [
          "producción",
          "horas",
          "operación"
        ],
        "visualIcon": "🌡️"
      }
    },
    {
      "id": "iso50001-3.4.10",
      "standard": "ISO 50001:2018",
      "code": "3.4.10",
      "term": "normalización",
      "englishTerm": "normalization",
      "category": "desempeno",
      "normativeReference": "Ajuste de los datos para comparar el desempeño en condiciones similares.",
      "ownWords": "La normalización ajusta los datos para comparar periodos con condiciones parecidas. Evita llamar ahorro a una diferencia que en realidad se debe a producir más, trabajar menos horas o cambiar la carga.",
      "caseApplication": "La planta puede comparar el gas de los hornos por cantidad tratada y la electricidad por piezas producidas. Con ese ajuste podrá evaluar mejor si una reparación o cambio de operación redujo realmente el consumo.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 usa la normalización para seguir mejoras con datos comparables. ISO 50002 analiza las variables durante la auditoría, pero su objetivo principal es explicar el estado actual y las oportunidades.",
      "discussionQuestion": "¿Qué comparación sería engañosa si no se ajusta por la cantidad producida?",
      "discussionKeyPoints": [
        "Comparar consumos totales de meses con producciones distintas.",
        "Usar una relación sencilla por pieza puede mejorar la lectura inicial."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Ajuste de los datos para comparar el desempeño en condiciones similares.",
        "citedRef": "ISO 50001",
        "keywords": [
          "ajuste",
          "comparación",
          "producción"
        ],
        "visualIcon": "🧮"
      }
    },
    {
      "id": "iso50001-3.4.11",
      "standard": "ISO 50001:2018",
      "code": "3.4.11",
      "term": "riesgo",
      "englishTerm": "risk",
      "category": "desempeno",
      "normativeReference": "Posible efecto de una situación incierta sobre los resultados de la organización.",
      "ownWords": "El riesgo es la posibilidad de que algo incierto afecte los resultados, para bien o para mal. Pensar en riesgos ayuda a prepararse antes de que una falla afecte el consumo o la producción.",
      "caseApplication": "La planta debe considerar fallas de compresores, cambios en la demanda, errores de medición y falta de capacitación. También puede identificar oportunidades, como corregir fugas y modernizar equipos que consumen de más.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 incorpora los riesgos y oportunidades a la planificación del sistema. ISO 50002 considera condiciones que pueden cambiar el diagnóstico, pero no administra esos riesgos de forma continua.",
      "discussionQuestion": "¿Qué riesgo energético debería atender primero la planta y por qué?",
      "discussionKeyPoints": [
        "Debe priorizarse lo que pueda afectar mucho el consumo o la producción.",
        "La prioridad debe llevar a una acción concreta y revisable."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Posible efecto de una situación incierta sobre los resultados de la organización.",
        "citedRef": "ISO 50001",
        "keywords": [
          "incertidumbre",
          "prioridad",
          "prevención"
        ],
        "visualIcon": "⚠️"
      }
    },
    {
      "id": "iso50001-3.4.12",
      "standard": "ISO 50001:2018",
      "code": "3.4.12",
      "term": "competencia",
      "englishTerm": "competence",
      "category": "desempeno",
      "normativeReference": "Capacidad de aplicar conocimientos y habilidades para lograr un resultado.",
      "ownWords": "La competencia es la capacidad de aplicar conocimientos y habilidades para hacer bien un trabajo. No se demuestra solo con un certificado, sino también con resultados y comportamientos adecuados.",
      "caseApplication": "Los operadores de hornos, el personal de mantenimiento y quienes registran datos necesitan formación práctica. La planta debe comprobar que saben ajustar equipos, detectar pérdidas y usar la información para decidir.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 busca competencia en las personas que afectan el desempeño y la gestión. ISO 50002 se concentra en que el auditor tenga la capacidad necesaria para realizar un diagnóstico confiable.",
      "discussionQuestion": "¿Cómo podría comprobar la planta que una capacitación en energía fue efectiva?",
      "discussionKeyPoints": [
        "Debe observarse el trabajo y medir si mejoran los resultados.",
        "Una prueba práctica puede complementar el registro de asistencia."
      ],
      "relatedProcesses": [
        "tratamiento_termico",
        "aire_comprimido",
        "transversal"
      ],
      "quick": {
        "concept": "Capacidad de aplicar conocimientos y habilidades para lograr un resultado.",
        "citedRef": "ISO 50001",
        "keywords": [
          "habilidades",
          "formación",
          "resultados"
        ],
        "visualIcon": "🧠"
      }
    },
    {
      "id": "iso50001-3.4.13",
      "standard": "ISO 50001:2018",
      "code": "3.4.13",
      "term": "objetivo",
      "englishTerm": "objective",
      "category": "desempeno",
      "normativeReference": "Resultado que la organización decide alcanzar.",
      "ownWords": "Un objetivo es un resultado que la organización decide alcanzar. Marca una dirección y permite ordenar las acciones que se necesitan para llegar a ella.",
      "caseApplication": "La planta puede fijar como objetivo reducir la intensidad energética sin afectar la calidad de las piezas. Después debe convertirlo en metas concretas para los hornos, la soldadura y el aire comprimido.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 usa los objetivos para orientar la mejora continua. ISO 50002 también puede tener un objetivo, pero se refiere al propósito específico de una auditoría puntual.",
      "discussionQuestion": "¿Qué objetivo energético conectaría mejor el ahorro con las prioridades de producción?",
      "discussionKeyPoints": [
        "Debe expresar un resultado importante para la planta.",
        "Debe poder convertirse en metas y acciones con responsables."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Resultado que la organización decide alcanzar.",
        "citedRef": "ISO 50001",
        "keywords": [
          "resultado",
          "prioridad",
          "plan"
        ],
        "visualIcon": "🎯"
      }
    },
    {
      "id": "iso50001-3.4.14",
      "standard": "ISO 50001:2018",
      "code": "3.4.14",
      "term": "eficacia",
      "englishTerm": "effectiveness",
      "category": "desempeno",
      "normativeReference": "Grado en que se realizan las acciones y se alcanzan los resultados previstos.",
      "ownWords": "La eficacia muestra si se hicieron las actividades previstas y si se alcanzaron los resultados esperados. Una acción puede estar terminada, pero solo es eficaz si ayudó a lograr el resultado.",
      "caseApplication": "La planta será eficaz si ejecuta su plan de capacitación, repara fugas y alcanza sus metas de consumo. La revisión debe mirar tanto las tareas realizadas como el cambio obtenido.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 usa la eficacia para revisar el sistema y sus planes. ISO 50002 evalúa la calidad del diagnóstico, no el cumplimiento de una gestión energética permanente.",
      "discussionQuestion": "¿Cómo saber si un plan de ahorro fue eficaz y no solo quedó terminado?",
      "discussionKeyPoints": [
        "Hay que comparar el resultado con la meta.",
        "El cumplimiento de tareas no reemplaza la comprobación del ahorro."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Grado en que se realizan las acciones y se alcanzan los resultados previstos.",
        "citedRef": "ISO 50001",
        "keywords": [
          "resultado",
          "acciones",
          "metas"
        ],
        "visualIcon": "✅"
      }
    },
    {
      "id": "iso50001-3.4.15",
      "standard": "ISO 50001:2018",
      "code": "3.4.15",
      "term": "meta energética",
      "englishTerm": "energy target",
      "category": "desempeno",
      "normativeReference": "Objetivo energético expresado con una cantidad y un plazo que se pueden comprobar.",
      "ownWords": "Una meta energética es un objetivo expresado de manera concreta y medible. Indica cuánto se quiere mejorar, en qué plazo y con qué dato se comprobará.",
      "caseApplication": "La planta podría fijar una meta para reducir el consumo de aire comprimido en un año o bajar el gas por kilogramo tratado. Cada meta debe tener responsable, fecha y forma de seguimiento.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 usa las metas para convertir la política y los objetivos en resultados verificables. ISO 50002 puede aportar oportunidades para definirlas, pero no las mantiene como parte de una gestión continua.",
      "discussionQuestion": "¿Qué meta energética sería ambiciosa pero realista para el primer año?",
      "discussionKeyPoints": [
        "Debe partir de datos actuales y un plazo definido.",
        "Debe ser exigente sin poner en riesgo la calidad ni la seguridad."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Objetivo energético expresado con una cantidad y un plazo que se pueden comprobar.",
        "citedRef": "ISO 50001",
        "keywords": [
          "cantidad",
          "plazo",
          "seguimiento"
        ],
        "visualIcon": "🎯"
      }
    },
    {
      "id": "iso50001-3.4.16",
      "standard": "ISO 50001:2018",
      "code": "3.4.16",
      "term": "mejora continua",
      "englishTerm": "continual improvement",
      "category": "desempeno",
      "normativeReference": "Proceso permanente de revisar resultados y hacer ajustes para mejorar.",
      "ownWords": "La mejora continua es el trabajo repetido de revisar, aprender y ajustar para obtener mejores resultados. No es una acción aislada, sino una forma de mantener avances y corregir retrocesos.",
      "caseApplication": "La planta puede mejorar de manera continua si revisa sus indicadores, escucha a los turnos y actualiza sus acciones. Después de una primera reducción de fugas, deberá seguir inspeccionando la red para conservar el resultado.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 organiza la mejora continua como parte de la gestión. ISO 50002 aporta una fotografía técnica y oportunidades que pueden alimentar ese proceso, pero no lo sustituye.",
      "discussionQuestion": "¿Qué rutina ayudaría a que el ahorro de la planta no desaparezca después de la primera intervención?",
      "discussionKeyPoints": [
        "Revisar indicadores y acciones en fechas definidas.",
        "Aprender de fallas y actualizar procedimientos."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Proceso permanente de revisar resultados y hacer ajustes para mejorar.",
        "citedRef": "ISO 50001",
        "keywords": [
          "aprendizaje",
          "ajuste",
          "continuidad"
        ],
        "visualIcon": "🔄"
      }
    },
    {
      "id": "iso50001-3.5.1",
      "standard": "ISO 50001:2018",
      "code": "3.5.1",
      "term": "energía",
      "englishTerm": "energy",
      "category": "energia",
      "normativeReference": "Capacidad que permite operar equipos y transformar materiales.",
      "ownWords": "La energía es aquello que permite realizar una actividad, mover un equipo o transformar un material. En la planta aparece principalmente como electricidad y gas natural, además del aire comprimido que se genera para trabajar.",
      "caseApplication": "La organización debe reconocer dónde entra la energía y cómo se transforma en cada proceso. Ver esa ruta ayuda a identificar consumos necesarios, pérdidas y posibilidades de ahorro.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "Ambas normas parten de entender las formas de energía que usa la planta. ISO 50001 las gestiona dentro de un sistema, mientras ISO 50002 las analiza en el diagnóstico.",
      "discussionQuestion": "¿En qué punto del proceso se transforma más energía y qué se podría revisar allí?",
      "discussionKeyPoints": [
        "Conviene seguir la energía desde la entrada hasta el producto.",
        "Las pérdidas suelen aparecer en conversiones, esperas o fugas."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Capacidad que permite operar equipos y transformar materiales.",
        "citedRef": "ISO 50001",
        "keywords": [
          "electricidad",
          "gas",
          "transformación"
        ],
        "visualIcon": "⚡"
      }
    },
    {
      "id": "iso50001-3.5.2",
      "standard": "ISO 50001:2018",
      "code": "3.5.2",
      "term": "consumo de energía",
      "englishTerm": "energy consumption",
      "category": "energia",
      "normativeReference": "Cantidad de energía utilizada por la organización en una actividad o periodo.",
      "ownWords": "El consumo de energía es la cantidad de energía utilizada durante una actividad o periodo. Se puede expresar como electricidad, gas u otra forma de energía y debe relacionarse con lo que produce la planta.",
      "caseApplication": "La planta consume 38.000 kWh de electricidad y 2.500 m³ de gas natural al mes, además de la electricidad que usa para generar aire comprimido. Medir por proceso permitirá encontrar dónde se concentra el costo y dónde conviene actuar.",
      "relationType": "Equivalente en ambas",
      "pairedTermCode": "ISO 50002 · 3.7",
      "isoComparison": "ISO 50001 sigue el consumo para gestionar y mejorar el desempeño. ISO 50002 lo descompone para elaborar un diagnóstico y encontrar oportunidades de reducción.",
      "discussionQuestion": "¿Qué diferencia habría entre conocer el consumo total y conocer el consumo de cada proceso?",
      "discussionKeyPoints": [
        "El total sirve para ver el costo general.",
        "El detalle permite asignar causas y priorizar acciones."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Cantidad de energía utilizada por la organización en una actividad o periodo.",
        "citedRef": "ISO 50001",
        "keywords": [
          "cantidad",
          "uso",
          "costos"
        ],
        "visualIcon": "⚡"
      }
    },
    {
      "id": "iso50001-3.5.3",
      "standard": "ISO 50001:2018",
      "code": "3.5.3",
      "term": "eficiencia energética",
      "englishTerm": "energy efficiency",
      "category": "energia",
      "normativeReference": "Relación entre el resultado obtenido y la energía necesaria para lograrlo.",
      "ownWords": "La eficiencia energética relaciona el resultado obtenido con la energía necesaria para obtenerlo. Mejorar la eficiencia significa producir lo mismo o más con menos energía, sin afectar la calidad.",
      "caseApplication": "La planta puede mejorar su eficiencia si reduce el gas por kilogramo tratado o los kWh por pieza soldada. Reparar fugas y ajustar equipos debe evaluarse junto con la producción para comprobar que el resultado se mantiene.",
      "relationType": "Equivalente en ambas",
      "pairedTermCode": "ISO 50002 · 3.8",
      "isoComparison": "ISO 50001 usa la eficiencia como parte del desempeño que se mejora. ISO 50002 la calcula o estima al revisar equipos, procesos y oportunidades durante una auditoría.",
      "discussionQuestion": "¿Qué medida mostraría mejor una mejora de eficiencia en el tratamiento térmico?",
      "discussionKeyPoints": [
        "El consumo por kilogramo tratado es más útil que el total de gas.",
        "También deben mantenerse la calidad y el ritmo de producción."
      ],
      "relatedProcesses": [
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "corte_prensado"
      ],
      "quick": {
        "concept": "Relación entre el resultado obtenido y la energía necesaria para lograrlo.",
        "citedRef": "ISO 50001",
        "keywords": [
          "eficiencia",
          "producción",
          "ahorro"
        ],
        "visualIcon": "📊"
      }
    },
    {
      "id": "iso50001-3.5.4",
      "standard": "ISO 50001:2018",
      "code": "3.5.4",
      "term": "uso de la energía",
      "englishTerm": "energy use",
      "category": "energia",
      "normativeReference": "Forma en que la organización emplea la energía en equipos y actividades.",
      "ownWords": "El uso de la energía es la manera en que la organización emplea la energía en sus equipos y actividades. Puede ser calentar, soldar, mover materiales, iluminar o producir aire comprimido.",
      "caseApplication": "La planta debe identificar cómo se usa la electricidad y el gas en cada proceso. Esta información permite distinguir entre un uso necesario, un equipo mal ajustado y una pérdida que puede corregirse.",
      "relationType": "Equivalente en ambas",
      "pairedTermCode": "ISO 50002 · 3.12",
      "isoComparison": "ISO 50001 gestiona los usos de energía y prioriza los que tienen mayor importancia. ISO 50002 observa esos usos para explicar el consumo y proponer mejoras técnicas.",
      "discussionQuestion": "¿Qué uso de energía debería analizarse primero en la planta y con qué información?",
      "discussionKeyPoints": [
        "Conviene comenzar por los usos de mayor consumo o costo.",
        "Hay que observar equipos, horarios y condiciones de operación."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Forma en que la organización emplea la energía en equipos y actividades.",
        "citedRef": "ISO 50001",
        "keywords": [
          "equipos",
          "actividades",
          "prioridad"
        ],
        "visualIcon": "🛠️"
      }
    },
    {
      "id": "iso50001-3.5.5",
      "standard": "ISO 50001:2018",
      "code": "3.5.5",
      "term": "revisión energética",
      "englishTerm": "energy review",
      "category": "energia",
      "normativeReference": "Análisis ordenado de los usos, consumos y oportunidades de energía.",
      "ownWords": "La revisión energética es un análisis ordenado de cómo se usa y consume la energía. Sirve para reconocer los usos más importantes, sus variables y las oportunidades de mejora.",
      "caseApplication": "La planta debe revisar sus cinco procesos, comparar electricidad y gas, y observar las pérdidas del aire comprimido. El resultado debe servir para decidir qué medir mejor y qué acciones tienen mayor impacto.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 usa la revisión para planear y mantener la gestión energética. ISO 50002 puede profundizar el diagnóstico de un proceso y entregar datos útiles para esa revisión.",
      "discussionQuestion": "¿Qué información no debería faltar en la primera revisión energética de la planta?",
      "discussionKeyPoints": [
        "Debe incluir consumos, procesos, producción y oportunidades.",
        "También debe señalar datos faltantes y cómo obtenerlos."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Análisis ordenado de los usos, consumos y oportunidades de energía.",
        "citedRef": "ISO 50001",
        "keywords": [
          "análisis",
          "consumos",
          "oportunidades"
        ],
        "visualIcon": "🔍"
      }
    },
    {
      "id": "iso50001-3.5.6",
      "standard": "ISO 50001:2018",
      "code": "3.5.6",
      "term": "uso significativo de la energía (USE)",
      "englishTerm": "significant energy use (SEU)",
      "category": "energia",
      "normativeReference": "Uso o equipo con consumo alto o con un potencial importante de mejora.",
      "ownWords": "Un uso significativo de la energía es una actividad o equipo que consume mucho o tiene un potencial importante de mejora. Identificarlo ayuda a concentrar el esfuerzo donde puede producir más resultado.",
      "caseApplication": "En la planta pueden ser significativos los hornos, la soldadura y la generación de aire comprimido. La decisión debe apoyarse en datos de consumo, costo, pérdidas y posibilidad real de intervenir.",
      "relationType": "Propio de ISO 50001",
      "pairedTermCode": "",
      "isoComparison": "ISO 50001 usa esta idea para definir prioridades dentro del sistema. ISO 50002 ayuda a estudiar técnicamente esos usos y a cuantificar oportunidades durante una auditoría.",
      "discussionQuestion": "¿Cuál de los cinco procesos debería considerarse prioritario y qué datos lo demostrarían?",
      "discussionKeyPoints": [
        "El consumo y el potencial de ahorro deben guiar la selección.",
        "También importa que la organización pueda controlar el uso."
      ],
      "relatedProcesses": [
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "corte_prensado",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Uso o equipo con consumo alto o con un potencial importante de mejora.",
        "citedRef": "ISO 50001",
        "keywords": [
          "prioridad",
          "consumo",
          "potencial"
        ],
        "visualIcon": "🎯"
      }
    },
    {
      "id": "iso50002-3.1",
      "standard": "ISO 50002:2014",
      "code": "3.1",
      "term": "objetivo de la auditoría",
      "englishTerm": "audit objective",
      "category": "requisitos",
      "normativeReference": "Resultado o pregunta que se espera resolver con la auditoría energética.",
      "ownWords": "El objetivo de la auditoría es lo que se espera obtener con el diagnóstico energético. Define la pregunta que se quiere responder y ayuda a decidir qué información se necesita.",
      "caseApplication": "Para la planta, el objetivo puede ser identificar las causas del consumo eléctrico y del gas, y proponer acciones que reduzcan costos. Debe acordarse antes de iniciar el trabajo para no revisar temas sin relación con la decisión.",
      "relationType": "Complementario",
      "pairedTermCode": "ISO 50001 · 3.4.13",
      "isoComparison": "ISO 50002 usa este objetivo para orientar una auditoría puntual. ISO 50001 tiene objetivos más amplios y permanentes que guían la mejora del sistema.",
      "discussionQuestion": "¿Qué objetivo haría que la primera auditoría de la planta fuera útil para la gerencia?",
      "discussionKeyPoints": [
        "Debe relacionarse con costos, consumo y decisiones de inversión.",
        "Debe ser claro y posible de responder con los datos disponibles."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Resultado o pregunta que se espera resolver con la auditoría energética.",
        "citedRef": "ISO 50002",
        "keywords": [
          "propósito",
          "diagnóstico",
          "decisión"
        ],
        "visualIcon": "🎯"
      }
    },
    {
      "id": "iso50002-3.2",
      "standard": "ISO 50002:2014",
      "code": "3.2",
      "term": "límite",
      "englishTerm": "boundary",
      "category": "organizacion",
      "normativeReference": "Frontera física o funcional que delimita una auditoría energética.",
      "ownWords": "El límite de una auditoría es la frontera física o funcional que se revisará. Puede abarcar toda la planta o concentrarse en un sistema, equipo o proceso.",
      "caseApplication": "Una primera auditoría podría revisar la red de aire comprimido y los hornos, siempre que se explique qué queda fuera. El límite debe permitir obtener información suficiente sin perder de vista los procesos relacionados.",
      "relationType": "Diferencia clave",
      "pairedTermCode": "ISO 50001 · 3.1.3",
      "isoComparison": "ISO 50002 permite acotar el diagnóstico según el objetivo acordado. ISO 50001 define una frontera más estable para gestionar la energía de toda la organización.",
      "discussionQuestion": "¿Conviene auditar toda la planta o empezar por los dos procesos de mayor consumo?",
      "discussionKeyPoints": [
        "Un alcance inicial acotado puede facilitar un diagnóstico profundo.",
        "Debe dejarse claro cómo se conectan los resultados con el resto de la planta."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Frontera física o funcional que delimita una auditoría energética.",
        "citedRef": "ISO 50002",
        "keywords": [
          "frontera",
          "equipos",
          "diagnóstico"
        ],
        "visualIcon": "🗺️"
      }
    },
    {
      "id": "iso50002-3.3",
      "standard": "ISO 50002:2014",
      "code": "3.3",
      "term": "auditoría energética",
      "englishTerm": "energy audit",
      "category": "requisitos",
      "normativeReference": "Diagnóstico ordenado que analiza energía y propone oportunidades de mejora.",
      "ownWords": "La auditoría energética es un diagnóstico ordenado del uso y consumo de energía. Busca explicar cómo se consume, cuantificar pérdidas y proponer oportunidades de mejora.",
      "caseApplication": "En la planta debe revisar equipos, mediciones, formas de operación y datos de producción en los cinco procesos. El informe debería priorizar acciones con ahorro, costo, plazo y condiciones de implementación.",
      "relationType": "Diferencia clave",
      "pairedTermCode": "ISO 50001 · 3.3.8",
      "isoComparison": "ISO 50002 se enfoca en este diagnóstico técnico puntual. ISO 50001 se enfoca en gestionar de forma continua lo que el diagnóstico ayuda a conocer y mejorar.",
      "discussionQuestion": "¿Qué debería contener el informe para que la planta pueda pasar del diagnóstico a la acción?",
      "discussionKeyPoints": [
        "Debe cuantificar oportunidades y explicar sus supuestos.",
        "Debe ordenar las acciones según ahorro, costo y facilidad."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Diagnóstico ordenado que analiza energía y propone oportunidades de mejora.",
        "citedRef": "ISO 50002",
        "keywords": [
          "diagnóstico",
          "pérdidas",
          "oportunidades"
        ],
        "visualIcon": "🔍"
      }
    },
    {
      "id": "iso50002-3.4",
      "standard": "ISO 50002:2014",
      "code": "3.4",
      "term": "alcance de la auditoría energética",
      "englishTerm": "energy audit scope",
      "category": "organizacion",
      "normativeReference": "Conjunto de usos, equipos y actividades incluidos en una auditoría.",
      "ownWords": "El alcance de la auditoría indica qué usos, equipos, procesos y periodos se incluirán en el diagnóstico. Debe ser concreto para que todos sepan qué se va a revisar.",
      "caseApplication": "El alcance puede incluir electricidad, gas, aire comprimido y los cinco procesos, o comenzar por hornos y compresores. En cualquier caso, debe registrar las exclusiones y explicar cómo afectan las conclusiones.",
      "relationType": "Diferencia clave",
      "pairedTermCode": "ISO 50001 · 3.1.4",
      "isoComparison": "ISO 50002 define un alcance práctico para cada auditoría. ISO 50001 mantiene un alcance de gestión más amplio y continuo, aunque use los resultados de auditorías parciales.",
      "discussionQuestion": "¿Qué debería quedar escrito antes de iniciar la auditoría energética de la planta?",
      "discussionKeyPoints": [
        "Deben quedar claros procesos, energéticos, periodo y objetivos.",
        "También deben señalarse límites, datos faltantes y responsables."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Conjunto de usos, equipos y actividades incluidos en una auditoría.",
        "citedRef": "ISO 50002",
        "keywords": [
          "procesos",
          "periodo",
          "cobertura"
        ],
        "visualIcon": "📏"
      }
    },
    {
      "id": "iso50002-3.5",
      "standard": "ISO 50002:2014",
      "code": "3.5",
      "term": "auditor energético",
      "englishTerm": "energy auditor",
      "category": "sistema_gestion",
      "normativeReference": "Persona o equipo que realiza y documenta el diagnóstico energético.",
      "ownWords": "El auditor energético es la persona o equipo que planea y realiza el diagnóstico. Necesita comprender los procesos, las mediciones y las oportunidades de ahorro.",
      "caseApplication": "El auditor de la planta debe recorrer los cinco procesos, conversar con los turnos y revisar datos de electricidad, gas y aire comprimido. También debe explicar sus cálculos para que la gerencia pueda valorar las propuestas.",
      "relationType": "Propio de ISO 50002",
      "pairedTermCode": "",
      "isoComparison": "ISO 50002 define el papel técnico del auditor durante una revisión puntual. ISO 50001 asigna la gestión diaria al equipo de energía de la organización, por lo que ambos roles se complementan.",
      "discussionQuestion": "¿Qué conocimientos debería demostrar el auditor antes de revisar esta planta?",
      "discussionKeyPoints": [
        "Debe entender equipos, datos y operación industrial.",
        "Debe comunicar resultados de forma clara y sin favorecer una solución."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Persona o equipo que realiza y documenta el diagnóstico energético.",
        "citedRef": "ISO 50002",
        "keywords": [
          "auditor",
          "equipos",
          "datos"
        ],
        "visualIcon": "🧪"
      }
    },
    {
      "id": "iso50002-3.6",
      "standard": "ISO 50002:2014",
      "code": "3.6",
      "term": "balance energético",
      "englishTerm": "energy balance",
      "category": "energia",
      "normativeReference": "Comparación de las entradas, transformaciones, usos y salidas de energía.",
      "ownWords": "El balance energético compara la energía que entra, se transforma, se usa y sale de un sistema. Ayuda a detectar diferencias y pérdidas que no se ven en una factura general.",
      "caseApplication": "En la planta se deben comparar la electricidad y el gas que entran con lo que usan hornos, soldadura, compresores y demás equipos. El balance puede mostrar cuánto se pierde en fugas, esperas o conversiones.",
      "relationType": "Propio de ISO 50002",
      "pairedTermCode": "",
      "isoComparison": "ISO 50002 usa el balance para cuantificar el estado energético en una auditoría. ISO 50001 puede usarlo como insumo de la revisión energética, pero además necesita mantener acciones y seguimiento.",
      "discussionQuestion": "¿Qué dato faltante impediría cerrar el balance energético de la planta?",
      "discussionKeyPoints": [
        "Los consumos de los principales equipos son necesarios.",
        "Las entradas y salidas deben expresarse con unidades compatibles."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Comparación de las entradas, transformaciones, usos y salidas de energía.",
        "citedRef": "ISO 50002",
        "keywords": [
          "entradas",
          "salidas",
          "pérdidas"
        ],
        "visualIcon": "⚖️"
      }
    },
    {
      "id": "iso50002-3.7",
      "standard": "ISO 50002:2014",
      "code": "3.7",
      "term": "consumo de energía",
      "englishTerm": "energy consumption",
      "category": "energia",
      "normativeReference": "Cantidad de energía que utiliza un proceso o equipo en un periodo.",
      "ownWords": "El consumo de energía es la cantidad utilizada por un equipo, proceso o instalación durante un periodo. En una auditoría se desagrega para entender de dónde sale el costo.",
      "caseApplication": "El diagnóstico debe separar los 38.000 kWh mensuales de electricidad y los 2.500 m³ de gas según los procesos que los utilizan. Esto permitirá priorizar acciones con base en consumos reales y no solo en estimaciones.",
      "relationType": "Equivalente en ambas",
      "pairedTermCode": "ISO 50001 · 3.5.2",
      "isoComparison": "Ambas normas usan el consumo como dato básico. ISO 50001 lo sigue dentro de una gestión continua y ISO 50002 lo analiza durante la auditoría para explicar oportunidades.",
      "discussionQuestion": "¿Qué nivel de detalle del consumo sería suficiente para tomar las primeras decisiones?",
      "discussionKeyPoints": [
        "Debe distinguir los procesos y equipos más importantes.",
        "Un detalle excesivo que no apoye decisiones puede retrasar el proyecto."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Cantidad de energía que utiliza un proceso o equipo en un periodo.",
        "citedRef": "ISO 50002",
        "keywords": [
          "consumo",
          "procesos",
          "costos"
        ],
        "visualIcon": "⚡"
      }
    },
    {
      "id": "iso50002-3.8",
      "standard": "ISO 50002:2014",
      "code": "3.8",
      "term": "eficiencia energética",
      "englishTerm": "energy efficiency",
      "category": "energia",
      "normativeReference": "Relación entre la producción o resultado y la energía utilizada.",
      "ownWords": "La eficiencia energética compara lo que produce un proceso con la energía que necesita. Permite valorar si un equipo o una forma de operar está usando más energía de la necesaria.",
      "caseApplication": "La auditoría puede comparar el gas por kilogramo tratado y la electricidad por pieza fabricada. Con esas relaciones se pueden priorizar ajustes que reduzcan costos sin disminuir la calidad.",
      "relationType": "Equivalente en ambas",
      "pairedTermCode": "ISO 50001 · 3.5.3",
      "isoComparison": "ISO 50002 calcula la eficiencia para encontrar oportunidades técnicas. ISO 50001 usa esa información para mantener una mejora continua y comprobar sus resultados.",
      "discussionQuestion": "¿Qué indicador de eficiencia ayudaría más a comparar dos equipos que hacen el mismo trabajo?",
      "discussionKeyPoints": [
        "Debe relacionar energía con una salida comparable.",
        "La comparación debe considerar capacidad, calidad y condiciones de trabajo."
      ],
      "relatedProcesses": [
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "corte_prensado"
      ],
      "quick": {
        "concept": "Relación entre la producción o resultado y la energía utilizada.",
        "citedRef": "ISO 50002",
        "keywords": [
          "eficiencia",
          "producción",
          "comparación"
        ],
        "visualIcon": "📊"
      }
    },
    {
      "id": "iso50002-3.9",
      "standard": "ISO 50002:2014",
      "code": "3.9",
      "term": "flujo energético",
      "englishTerm": "energy flow",
      "category": "energia",
      "normativeReference": "Mapa de cómo se mueve y se transforma la energía dentro de un proceso.",
      "ownWords": "El flujo energético muestra cómo se mueve y se transforma la energía dentro del alcance de la auditoría. Es una forma de ver entradas, equipos, procesos y pérdidas en una misma imagen.",
      "caseApplication": "Un diagrama de la planta puede mostrar la electricidad que llega a compresores y soldadoras, el gas que alimenta los hornos y las pérdidas que aparecen en cada etapa. Esto ayuda a decidir dónde medir y dónde intervenir.",
      "relationType": "Propio de ISO 50002",
      "pairedTermCode": "",
      "isoComparison": "ISO 50002 usa el flujo para entender el recorrido físico de la energía. ISO 50001 puede aprovecharlo en la revisión energética y en la planificación de mejoras.",
      "discussionQuestion": "¿Qué pérdida sería más fácil de detectar al dibujar el flujo energético de la planta?",
      "discussionKeyPoints": [
        "Las fugas y los equipos que trabajan sin carga suelen hacerse visibles.",
        "El diagrama debe conectarse con datos medidos y observaciones de campo."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Mapa de cómo se mueve y se transforma la energía dentro de un proceso.",
        "citedRef": "ISO 50002",
        "keywords": [
          "flujo",
          "transformación",
          "pérdidas"
        ],
        "visualIcon": "🗺️"
      }
    },
    {
      "id": "iso50002-3.10",
      "standard": "ISO 50002:2014",
      "code": "3.10",
      "term": "desempeño energético",
      "englishTerm": "energy performance",
      "category": "desempeno",
      "normativeReference": "Resultado medible del uso y consumo de energía en una actividad.",
      "ownWords": "El desempeño energético muestra el resultado del uso y consumo de energía en relación con la actividad realizada. En una auditoría ayuda a explicar si un proceso trabaja bien o si tiene margen de mejora.",
      "caseApplication": "El diagnóstico puede calcular el consumo por pieza, por kilogramo tratado o por unidad de aire comprimido. Así la planta podrá comparar procesos y escoger acciones que tengan efecto en los costos.",
      "relationType": "Equivalente en ambas",
      "pairedTermCode": "ISO 50001 · 3.4.3",
      "isoComparison": "El concepto es equivalente en ambas normas. ISO 50002 lo utiliza para describir el estado encontrado y las oportunidades, mientras ISO 50001 lo sigue y mejora como parte del sistema.",
      "discussionQuestion": "¿Qué resultado energético debería presentar primero el auditor a la gerencia?",
      "discussionKeyPoints": [
        "Conviene mostrar un dato fácil de relacionar con producción y costos.",
        "También debe señalar las causas y el potencial de mejora."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Resultado medible del uso y consumo de energía en una actividad.",
        "citedRef": "ISO 50002",
        "keywords": [
          "resultado",
          "consumo",
          "producción"
        ],
        "visualIcon": "📈"
      }
    },
    {
      "id": "iso50002-3.11",
      "standard": "ISO 50002:2014",
      "code": "3.11",
      "term": "indicador de desempeño energético (IDEn)",
      "englishTerm": "energy performance indicator (EnPI)",
      "category": "desempeno",
      "normativeReference": "Medida que relaciona el consumo de energía con una actividad o resultado.",
      "ownWords": "El indicador de desempeño energético es una medida que permite comparar el consumo con una actividad o resultado. Puede ser una relación sencilla, un consumo específico o una medida de un equipo.",
      "caseApplication": "El auditor puede proponer kWh por pieza soldada, gas por kilogramo tratado y kWh por volumen de aire comprimido. La planta debe escoger indicadores que pueda medir y usar después para seguir las mejoras.",
      "relationType": "Equivalente en ambas",
      "pairedTermCode": "ISO 50001 · 3.4.4",
      "isoComparison": "El término es equivalente en ambas normas. ISO 50002 lo aplica al diagnóstico y ISO 50001 lo incorpora a una gestión que conserva los indicadores y revisa su evolución.",
      "discussionQuestion": "¿Qué indicador debería quedar instalado después de terminar la auditoría?",
      "discussionKeyPoints": [
        "Debe medir un uso importante y apoyar una decisión.",
        "Tiene que ser comprensible para operadores y responsables."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Medida que relaciona el consumo de energía con una actividad o resultado.",
        "citedRef": "ISO 50002",
        "keywords": [
          "indicador",
          "consumo",
          "actividad"
        ],
        "visualIcon": "🧮"
      }
    },
    {
      "id": "iso50002-3.12",
      "standard": "ISO 50002:2014",
      "code": "3.12",
      "term": "uso de la energía",
      "englishTerm": "energy use",
      "category": "energia",
      "normativeReference": "Forma concreta en que un equipo o proceso emplea la energía.",
      "ownWords": "El uso de la energía es la forma concreta en que un equipo o proceso emplea la energía. Conocerlo permite distinguir entre el trabajo útil y las pérdidas por operación o mantenimiento.",
      "caseApplication": "El auditor debe observar cómo se usan la electricidad, el gas y el aire comprimido en cada área. Revisar horarios, cargas y ajustes puede revelar equipos encendidos sin necesidad o presiones mayores de las requeridas.",
      "relationType": "Equivalente en ambas",
      "pairedTermCode": "ISO 50001 · 3.5.4",
      "isoComparison": "El término es equivalente en ambas normas. ISO 50002 lo examina para encontrar oportunidades y ISO 50001 lo integra a la gestión de los usos prioritarios.",
      "discussionQuestion": "¿Qué observación en campo podría revelar un uso innecesario de energía?",
      "discussionKeyPoints": [
        "Equipos encendidos sin producción son una señal clara.",
        "También conviene revisar presiones, temperaturas y tiempos de espera."
      ],
      "relatedProcesses": [
        "corte_prensado",
        "soldadura",
        "tratamiento_termico",
        "aire_comprimido",
        "ensamble_embalaje"
      ],
      "quick": {
        "concept": "Forma concreta en que un equipo o proceso emplea la energía.",
        "citedRef": "ISO 50002",
        "keywords": [
          "equipos",
          "operación",
          "pérdidas"
        ],
        "visualIcon": "🛠️"
      }
    },
    {
      "id": "iso50002-3.13",
      "standard": "ISO 50002:2014",
      "code": "3.13",
      "term": "organización",
      "englishTerm": "organization",
      "category": "organizacion",
      "normativeReference": "Empresa o parte de ella que coordina y puede actuar sobre el diagnóstico.",
      "ownWords": "La organización es la empresa o parte de ella que solicita, coordina y puede actuar sobre el diagnóstico. Debe facilitar información y tomar decisiones sobre las oportunidades encontradas.",
      "caseApplication": "En este caso, la planta debe entregar datos, permitir recorridos y reunir a producción, mantenimiento y gerencia. También debe decidir cuáles propuestas pueden aplicarse con sus recursos y prioridades.",
      "relationType": "Equivalente en ambas",
      "pairedTermCode": "ISO 50001 · 3.1.1",
      "isoComparison": "El concepto es equivalente en ambas normas. ISO 50001 añade la responsabilidad de mantener el sistema, mientras ISO 50002 necesita una organización que permita realizar y aprovechar la auditoría.",
      "discussionQuestion": "¿Qué debe aportar la organización para que la auditoría no sea solo un informe?",
      "discussionKeyPoints": [
        "Debe facilitar datos, acceso y personas conocedoras del proceso.",
        "Debe tomar decisiones y asignar responsables después del diagnóstico."
      ],
      "relatedProcesses": [
        "transversal"
      ],
      "quick": {
        "concept": "Empresa o parte de ella que coordina y puede actuar sobre el diagnóstico.",
        "citedRef": "ISO 50002",
        "keywords": [
          "empresa",
          "decisiones",
          "coordinación"
        ],
        "visualIcon": "🏭"
      }
    },
    {
      "id": "iso50002-3.14",
      "standard": "ISO 50002:2014",
      "code": "3.14",
      "term": "variable pertinente",
      "englishTerm": "relevant variable",
      "category": "desempeno",
      "normativeReference": "Dato del contexto que puede afectar el consumo o la interpretación del diagnóstico.",
      "ownWords": "Una variable pertinente es un dato del contexto que puede cambiar el consumo o la interpretación de los resultados. Puede ser la producción, las horas de operación, la carga de los hornos o las condiciones del proceso.",
      "caseApplication": "Durante la auditoría se deben registrar producción, horas y cargas para explicar las diferencias entre los consumos. Con esa información será más fácil distinguir una pérdida de un cambio normal en la operación.",
      "relationType": "Diferencia clave",
      "pairedTermCode": "ISO 50001 · 3.4.9",
      "isoComparison": "ISO 50002 usa estas variables para interpretar el diagnóstico. ISO 50001 también trabaja con variables cambiantes, pero las incorpora a un seguimiento más estable para comparar el desempeño.",
      "discussionQuestion": "¿Qué variable del caso puede explicar mejor los cambios mensuales de consumo?",
      "discussionKeyPoints": [
        "La producción por proceso es una candidata principal.",
        "Las horas de operación ayudan a interpretar consumos fijos y variables."
      ],
      "relatedProcesses": [
        "tratamiento_termico",
        "soldadura",
        "aire_comprimido",
        "corte_prensado"
      ],
      "quick": {
        "concept": "Dato del contexto que puede afectar el consumo o la interpretación del diagnóstico.",
        "citedRef": "ISO 50002",
        "keywords": [
          "producción",
          "horas",
          "contexto"
        ],
        "visualIcon": "🌡️"
      }
    }
  ],
  "conceptMap": {
    "nodes": [
      {
        "id": "pdca_planificar",
        "label": "Planificar",
        "group": "pdca",
        "detail": "Definir el contexto, revisar la energía y fijar objetivos y metas."
      },
      {
        "id": "pdca_hacer",
        "label": "Hacer",
        "group": "pdca",
        "detail": "Aplicar planes, capacitar al personal y controlar la operación."
      },
      {
        "id": "pdca_verificar",
        "label": "Verificar",
        "group": "pdca",
        "detail": "Medir resultados, revisar datos y comprobar el funcionamiento."
      },
      {
        "id": "pdca_actuar",
        "label": "Actuar",
        "group": "pdca",
        "detail": "Corregir problemas y ajustar las acciones para seguir mejorando."
      },
      {
        "id": "i01_politica",
        "label": "Política energética",
        "group": "iso50001",
        "detail": "Compromiso de la dirección para mejorar el desempeño energético."
      },
      {
        "id": "i01_revision",
        "label": "Revisión energética",
        "group": "iso50001",
        "detail": "Análisis de consumos, usos importantes y oportunidades de mejora."
      },
      {
        "id": "i01_use",
        "label": "Uso significativo de energía (USE)",
        "group": "iso50001",
        "detail": "Uso o equipo con consumo alto o gran potencial de mejora."
      },
      {
        "id": "i01_lben",
        "label": "Línea de base energética (LBEn)",
        "group": "iso50001",
        "detail": "Referencia para comparar el desempeño energético."
      },
      {
        "id": "i01_iden",
        "label": "Indicadores de desempeño (IDEn)",
        "group": "iso50001",
        "detail": "Medida que permite seguir el desempeño y sus resultados."
      },
      {
        "id": "i01_meta",
        "label": "Objetivos y metas energéticas",
        "group": "iso50001",
        "detail": "Resultados que se quieren alcanzar y forma de medirlos."
      },
      {
        "id": "i01_auditoria",
        "label": "Auditoría interna del sistema",
        "group": "iso50001",
        "detail": "Revisión de que el sistema se aplica y funciona."
      },
      {
        "id": "i01_normalizacion",
        "label": "Normalización de datos",
        "group": "iso50001",
        "detail": "Ajuste de datos para comparar periodos parecidos."
      },
      {
        "id": "i01_factor",
        "label": "Factores y variables del consumo",
        "group": "iso50001",
        "detail": "Condiciones estables y cambiantes que afectan el consumo."
      },
      {
        "id": "i02_auditoria",
        "label": "Auditoría energética",
        "group": "iso50002",
        "detail": "Diagnóstico técnico para encontrar y cuantificar oportunidades."
      },
      {
        "id": "i02_balance",
        "label": "Balance energético",
        "group": "iso50002",
        "detail": "Comparación de entradas, usos y salidas de energía."
      },
      {
        "id": "i02_flujo",
        "label": "Flujo energético",
        "group": "iso50002",
        "detail": "Mapa del recorrido y transformación de la energía."
      },
      {
        "id": "i02_alcance",
        "label": "Alcance y límites de la auditoría",
        "group": "iso50002",
        "detail": "Frontera que define qué se revisa en el diagnóstico."
      },
      {
        "id": "i02_auditor",
        "label": "Auditor energético",
        "group": "iso50002",
        "detail": "Persona o equipo que realiza la auditoría energética."
      },
      {
        "id": "i02_variable",
        "label": "Variables que afectan el consumo",
        "group": "iso50002",
        "detail": "Dato del contexto que ayuda a explicar el consumo."
      }
    ],
    "links": [
      {
        "source": "pdca_planificar",
        "target": "pdca_hacer",
        "label": "ejecuta el plan",
        "type": "pdca"
      },
      {
        "source": "pdca_hacer",
        "target": "pdca_verificar",
        "label": "verifica resultados",
        "type": "pdca"
      },
      {
        "source": "pdca_verificar",
        "target": "pdca_actuar",
        "label": "detecta desviaciones",
        "type": "pdca"
      },
      {
        "source": "pdca_actuar",
        "target": "pdca_planificar",
        "label": "retroalimenta el ciclo",
        "type": "pdca"
      },
      {
        "source": "i01_politica",
        "target": "i01_meta",
        "label": "desciende en",
        "type": "iso50001"
      },
      {
        "source": "i01_revision",
        "target": "i01_use",
        "label": "identifica",
        "type": "iso50001"
      },
      {
        "source": "i01_revision",
        "target": "i01_lben",
        "label": "alimenta",
        "type": "iso50001"
      },
      {
        "source": "i01_use",
        "target": "i01_iden",
        "label": "define indicadores sobre",
        "type": "iso50001"
      },
      {
        "source": "i01_lben",
        "target": "i01_iden",
        "label": "referencia de comparación",
        "type": "iso50001"
      },
      {
        "source": "i01_iden",
        "target": "i01_meta",
        "label": "cuantifica el avance hacia",
        "type": "iso50001"
      },
      {
        "source": "i01_factor",
        "target": "i01_normalizacion",
        "label": "insumo de",
        "type": "iso50001"
      },
      {
        "source": "i01_normalizacion",
        "target": "i01_lben",
        "label": "hace comparable",
        "type": "iso50001"
      },
      {
        "source": "i01_meta",
        "target": "pdca_planificar",
        "label": "se planifica en",
        "type": "cross"
      },
      {
        "source": "i01_auditoria",
        "target": "pdca_verificar",
        "label": "instrumento de",
        "type": "cross"
      },
      {
        "source": "i02_alcance",
        "target": "i02_auditoria",
        "label": "delimita",
        "type": "iso50002"
      },
      {
        "source": "i02_auditor",
        "target": "i02_auditoria",
        "label": "conduce",
        "type": "iso50002"
      },
      {
        "source": "i02_auditoria",
        "target": "i02_balance",
        "label": "requiere cerrar",
        "type": "iso50002"
      },
      {
        "source": "i02_auditoria",
        "target": "i02_flujo",
        "label": "requiere mapear",
        "type": "iso50002"
      },
      {
        "source": "i02_variable",
        "target": "i02_balance",
        "label": "explica variaciones de",
        "type": "iso50002"
      },
      {
        "source": "i02_balance",
        "target": "i01_revision",
        "label": "operacionaliza",
        "type": "cross"
      },
      {
        "source": "i02_flujo",
        "target": "i01_revision",
        "label": "localiza pérdidas para",
        "type": "cross"
      },
      {
        "source": "i02_auditoria",
        "target": "i01_revision",
        "label": "insumo técnico de",
        "type": "cross"
      },
      {
        "source": "i02_auditoria",
        "target": "i01_auditoria",
        "label": "se diferencia de",
        "type": "contraste"
      },
      {
        "source": "i02_alcance",
        "target": "i01_lben",
        "label": "aporta datos para",
        "type": "cross"
      }
    ]
  }
};
