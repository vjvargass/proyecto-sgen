# Plataforma Interactiva SGEn

> 🌐 **Ver la aplicación en línea (estudiantes y docente):**  
> 👉 **[https://vjvargass.github.io/proyecto-sgen/](https://vjvargass.github.io/proyecto-sgen/)**

## ¿De qué trata este proyecto?

Esta es una **aplicación web educativa** creada para una actividad del curso de **Gestión de la Energía** (Doctorado en Automática, Universidad de Pamplona). Su propósito es sencillo: **explicar, de forma visual y comprensible, cómo se implementa un Sistema de Gestión de la Energía (SGEn)** siguiendo las normas **ISO 50001:2018** e **ISO 50002:2014**.

En lugar de leer únicamente los documentos normativos —que suelen ser extensos y técnicos—, la aplicación te invita a **explorar un caso realista**: una planta manufacturera que fabrica componentes metálicos para el sector automotriz. A partir de ese caso vas viendo, paso a paso, cómo se analiza la energía de una empresa, cómo se detectan sus debilidades y cómo se proponen mejoras.

> En pocas palabras: es una guía interactiva que transforma un ejercicio académico (analizar definiciones, hacer un diagnóstico y plantear un plan de mejora) en una experiencia que se puede **tocar, recorrer y practicar**.

---

## ¿Por qué existe esta aplicación?

La Guía de Trabajo pedía tres cosas: (1) aplicar los requisitos de ISO 50001 a un caso simulado, (2) interpretar las definiciones clave de ambas normas y (3) construir un checklist de brechas con su plan de acción. Hacerlo solo con texto resultaría pesado y difícil de seguir.

Por eso la aplicación se apoya en tres ideas:

- **Humanizar el contenido.** Todos los textos están redactados con lenguaje claro y directo, explicando cada concepto "con nuestras propias palabras", sin jerga ni referencias que distraigan.
- **Ver los números, no solo leerlos.** Cada dato de la planta (kWh, metros cúbicos de gas, megajulios, costos) tiene su esquema, su gráfico y, sobre todo, su **fórmula explicada** para entender de dónde sale.
- **Permitir practicar.** Después de estudiar el caso original, el estudiante puede generar escenarios aleatorios y hacer su propio diagnóstico, comprobando si lo entendió.

---

## ¿Qué encuentras en cada pestaña?

La aplicación está organizada en cinco pestañas que siguen, en orden, la lógica de la Guía de Trabajo.

### 1 · Caso Original
Aquí se presenta la empresa del caso: **60 empleados, 3.000 m², dos turnos (día y noche) de 6 días a la semana**, que consumen **38.000 kWh de electricidad** y **2.500 m³ de gas natural** al mes, además de aire comprimido que generan internamente.

- Verás su **ficha técnica** y las **7 condiciones de partida** (por ejemplo: no hay política energética, no se identifican los usos significativos, solo se archivan facturas mensuales).
- Un **esquema interactivo de procesos** donde, al hacer clic en cualquier proceso (corte y prensado, soldadura, tratamiento térmico, ensamble o aire comprimido), se abre una ficha con su **detalle energético**, incluidas las **fórmulas y operaciones** que explican de dónde salen los números.
- La comparación entre **energía física** (cuánto se consume) y **costo** (cuánto se paga), y un **diagrama Sankey** que muestra cómo fluye la energía y dónde se pierde.

### 2 · Definiciones Clave (Actividad 1)
Se analizan los **55 términos** de las dos normas (41 de ISO 50001 y 14 de ISO 50002), agrupados en cinco conjuntos: *organización, sistema de gestión, requisitos, desempeño y energía*.

Para cada término encontrarás, de forma clara:
1. Una **definición con nuestras propias palabras**.
2. Su **aplicación al caso** de la planta.
3. La **relación o comparación** entre ISO 50001 e ISO 50002.
4. Una **pregunta de análisis** para discutir en clase.

Además hay un **mapa conceptual interactivo** que conecta la gestión continua de la energía (ISO 50001), el ciclo PHVA y la auditoría energética (ISO 50002).

### 3 · Checklist de Brechas (Actividad 2 — Parte A)
Es el **diagnóstico de la planta**: qué tan lejos está de cumplir los requisitos de ISO 50001.

- Un **resumen** con el resultado general (inicialmente, un cumplimiento de solo el **5,6 %**).
- Un **radar y barras de madurez** por capítulo (del 4 al 10) y por fase del ciclo PHVA.
- La **tabla completa de las 27 cláusulas**, con el requisito redactado por el grupo, el nivel de aplicación (*Sí / Parcial / No*), el cumplimiento, la justificación, la acción propuesta y su relación con ISO 50002.
- Puedes **hacer clic en el estado** de cada cláusula para simular avances y ver cómo cambia el diagnóstico, y **exportar la tabla a CSV**.

### 4 · Plan de Mejora (Actividad 2 — Parte B)
Presenta las **3 brechas principales** que explican por qué la planta gasta de más:

1. Falta una revisión energética y no se conocen los usos significativos de energía.
2. Los registros de consumo son mensuales y generales, sin medición por proceso, línea base ni indicadores.
3. Falta política energética, capacitación del personal en los dos turnos y control operativo.

Cada brecha incluye su **hallazgo**, la **acción recomendada**, su **justificación** y un **plan de actividades paso a paso** con responsables, plazos y forma de verificación.

### 5 · Casos de Práctica (Generador Aleatorio)
La parte pensada para **practicar**. Después de estudiar el caso original, esta pestaña genera **escenarios aleatorios** basados en la misma planta (cambian los consumos, los empleados, el área, los turnos y el peso de la energía en los costos), **sin alterar el caso original**.

Cada escenario nuevo te muestra:
- La **ficha del caso generado**.
- La **distribución del consumo por procesos**, con la identificación de los usos significativos (regla 80/20).
- Un **taller de tres retos** de autoevaluación: identificar los USE, elegir el indicador más apropiado y proponer la primera acción de mejora, con retroalimentación inmediata.

---

## Recorrido guiado y exportación a PDF

- **Tour guiado:** la cabecera tiene un botón **🎓 Tour Completo** que recorre las 5 pestañas explicando el contexto y el trasfondo de cada actividad, y cada pestaña tiene su botón **🧭 Guía de esta Pestaña** para entender solo lo esencial de esa sección.
- **Botón PDF:** genera un **reporte imprimible** en A4 con el Caso Original, el Checklist de Brechas, el Plan de Mejora y el Caso de Práctica, respetando márgenes y tamaños.

---

## Cómo ejecutarla

No necesita instalación ni compilación. Solo abre `index.html` en tu navegador, o levanta un servidor local:

```bash
python3 -m http.server 8080
# Luego abre http://localhost:8080
```

---

## Tecnología y archivos

La aplicación es **100 % HTML, CSS y JavaScript puro** (sin dependencias ni compilación). Su contenido está separado de la lógica para que sea fácil de revisar y mantener:

```
Proyecto SGEn/
├── index.html                       # Estructura de las 5 pestañas y los paneles
├── styles.css                       # Diseño visual (tema oscuro/claro, responsive, impresión)
├── app.js                           # Lógica, gráficos SVG, tour y generador aleatorio
├── data/
│   ├── terms-data.js                # Los 55 términos normativos y el mapa conceptual
│   └── gaps-and-engineering-data.js # Checklist de brechas, plan de mejora y modelos
└── assets/img/                      # Ilustraciones de la planta y los procesos
```

---

## Créditos

Material académico desarrollado para el curso **Gestión de la Energía** del **Doctorado en Automática** (Universidad de Pamplona), bajo la orientación del docente **PhD. Milen Balbis Morejón**. Los contenidos normativos citados (ISO 50001 e ISO 50002) se usan con fines exclusivamente educativos.
