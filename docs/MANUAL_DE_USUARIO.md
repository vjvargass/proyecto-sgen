# Manual de Usuario — Plataforma Interactiva SGEn (ISO 50001:2018 & ISO 50002:2014)

Bienvenido a la **Plataforma Analítica Interactiva del Sistema de Gestión de la Energía (SGEn)** desarrollada para el curso doctoral. Esta herramienta te permite configurar, simular, diagnosticar y analizar un caso industrial de una planta manufacturera de componentes metálicos para el sector automotriz en Colombia, bajo los marcos normativos de **NTC-ISO 50001:2019 (ISO 50001:2018)** e **INTE-ISO 50002:2018 (ISO 50002:2014)**.

---

## 1. Inicio Rápido

La aplicación funciona sin instalación. Solo necesitas un navegador moderno (Chrome, Edge, Firefox, Safari).

### 1.1. Ejecución Local
1. Abre la carpeta del proyecto en tu computador.
2. Haz doble clic en **`index.html`** o inicia un servidor local con:
   ```bash
   python3 -m http.server 8080
   ```
   y abre `http://localhost:8080` en tu navegador.

### 1.2. Interfaz General
En la parte superior encontrarás siempre:
* **Insignia del Curso y Título Principal.**
* **Barra de Telemetría de Planta:** Muestra en tiempo real los 6 parámetros clave del caso (`kWh/mes`, `m³/mes`, balance `MJ/mes`, empleados, turnos, área y % de OPEX energético).
* **Botones Globales:**
  * `Telemetría`: Muestra u oculta la barra de indicadores.
  * `Papel Claro / Oscuro Industrial`: Alterna el tema visual de la plataforma.
  * `Imprimir / PDF`: Genera una versión imprimible del análisis actual.
* **Barra de Navegación de 6 Vistas:** Te permite moverte entre los módulos del caso.

### 1.3. Atajos de Teclado
* Presiona `?` en cualquier momento para abrir el menú de comandos rápidos.
* Presiona `1` a `6` para saltar directamente a cada vista.
* Presiona `T` para alternar el tema de color.

---

## 2. Guía Paso a Paso de las 6 Vistas Interactivas

### Vista 01 — Caso de Estudio y Balance Energético-Productivo
**Qué hace:** Caracteriza la planta, su matriz energética física vs. económica y su balance de flujos energéticos.

1. **Hero Banner:** Muestra una ilustración técnica de la planta. Presiona **"Comenzar Simulación"** para bajar al configurador.
2. **Configurador del Caso de Estudio:** Aquí puedes **personalizar los datos de la ficha técnica**:
   * Ajusta los deslizadores de `Consumo de Energía Eléctrica` (`kWh/mes`), `Consumo de Gas Natural` (`m³/mes`), `Empleados`, `Área`, `Turnos`, `Tarifas` (`COP`) y `% OPEX energético`.
   * Usa los **3 preajustes** (`PyME Metalúrgica`, `Alta Demanda`, `Eficiencia Máxima`) para cargar escenarios predefinidos.
   * Presiona **`🎲 Generar Caso Aleatorio`** para crear un escenario industrial completamente nuevo dentro de rangos realistas, o **`↺ Restablecer Caso Base`** para volver a los valores originales del curso.
   * **¡Todos los gráficos, balances, matrices, Sankey, Pareto y simuladores de la aplicación se actualizarán automáticamente en tiempo real con tus nuevos datos!**
3. **Matriz Energética Dual (`Guía RECIEE Ilustración 6`):** Compara visualmente el consumo físico en `MJ/mes` contra el impacto económico en `COP/mes`.
4. **Diagrama Sankey Interactivo (`Guía RECIEE Ilustración 7`):** Visualiza los flujos de energía eléctrica, gas natural y aire comprimido hacia cada proceso y sus pérdidas. Usa los filtros superiores para aislar electricidad, gas natural o resaltar pérdidas.

### Vista 02 — Definiciones Clave (ISO 50001:2018 vs. ISO 50002:2014)
**Qué hace:** Explora de forma visual y compacta los **55 términos normativos** (41 de ISO 50001 y 14 de ISO 50002).

1. **Filtros y Búsqueda:** Usa la barra de búsqueda o filtra por `Norma`, `Categoría`, `Tipo de Relación` o `Proceso de Planta`.
2. **Tarjetas Visuales de Términos:** Cada tarjeta muestra un ícono, el código normativo (ej. `3.4.9`), el término, una definición ultra-concisa, la referencia oficial corta y etiquetas de color.
3. **Modal de Análisis Profundo:** Haz clic en cualquier tarjeta para abrir el panel detallado con:
   * Definición normativa referenciada.
   * Reescritura con palabras propias.
   * Aplicación concreta al caso automotriz.
   * Comparación ISO 50001 ↔ ISO 50002.
   * Pregunta de análisis para discusión doctoral con guía desplegable.
4. **Modos de Vista:** Cambia entre `Tarjetas Visuales`, `Tabla Comparativa Bilateral` y `Mapa Conceptual Interactivo` (grafo SVG de la familia ISO 50000).

### Vista 03 — Laboratorio Cuantitativo SGEn
**Qué hace:** Permite experimentar con las herramientas de ingeniería del SGEn.

1. **Censo de Cargas y Diagrama de Pareto 80/20:** Visualiza qué equipos/procesos concentran el consumo y cruzan el umbral de Usos Significativos de Energía (USE).
2. **Simulador de Línea de Base Energética (LBEn) y Línea Meta:**
   * Alterna entre **Electricidad** y **Gas Natural**.
   * Ajusta los deslizadores de producción equivalente, reducción de carga base ($E_0$) y mejora de pendiente ($m$) para ver en vivo el cambio en el **Indicador Base 100 ($IB_{100}$)** y el gráfico **CUSUM**.
3. **Generador de Datos Históricos (Monte Carlo):** Presiona el botón para simular 12 meses de registros de producción y consumo con variabilidad aleatoria y observa cómo se comportan las líneas de base, el $IB_{100}$ y el CUSUM.

### Vista 04 — Checklist de Brechas (ISO 50001:2018 ↔ ISO 50002:2014)
**Qué hace:** Diagnostica la madurez del SGEn de la planta y te permite reevaluarlo.

1. **Radar de Madurez y Barras por Capítulo:** Visualiza el cumplimiento de las cláusulas 4 a 10 agrupadas en el ciclo PHVA.
2. **Checklist Interactivo de 27 Cláusulas:** Cada fila muestra el requisito, el nivel de aplicación, cumplimiento, hallazgo, propuesta y correspondencia ISO 50002.
3. **Modo de Re-evaluación Interactiva:** Haz clic en los selectores de `Aplicación` (`Sí` / `Parcial` / `No`) y `Cumplimiento` para modificar la evaluación. El radar, las barras, los KPIs y el CSV se **recalculan instantáneamente**.
4. Usa **`Restaurar Evaluación Inicial`** para volver al diagnóstico base de la ficha técnica y **`Exportar Checklist a CSV`** para descargar la tabla.

### Vista 05 — Top 3 Brechas, Planes de Acción y Viabilidad UPME
**Qué hace:** Presenta las 3 brechas prioritarias y sus planes de acción detallados.

1. **Selector de Prioridades:** Cambia entre las 3 brechas críticas para ver su diagnóstico, justificación técnica e impacto financiero/energético.
2. **Plan de Acción Visual:** Revisa las 5 actividades de cada plan en formato de tarjetas con responsable, plazo, presupuesto, método de verificación e IDEn.
3. **Calculadora de Fugas de Aire Comprimido:** Selecciona el diámetro de fuga (mm) y la presión de la red (PSI) para calcular el consumo eléctrico desperdiciado (`kWh/mes`) y el ahorro económico en `COP/mes`.
4. **Incentivos UPME / Ley 1715:** Consulta los beneficios tributarios disponibles en Colombia para financiar las mejoras.

### Vista 06 — Manual de Usuario y Glosario Visual
**Qué hace:** Guía visual completa para navegar y sacar el máximo provecho a la aplicación.

1. **Tour Guiado:** Presiona **"Iniciar Tour Interactivo"** para recorrer paso a paso las funciones clave de las 6 vistas.
2. **Guía Visual en 6 Pasos:** Tarjetas con ilustraciones y micro-instrucciones.
3. **Glosario Visual SGEn:** 10 tarjetas visuales de los conceptos centrales (`SGEn`, `Revisión Energética`, `USE`, `IDEn`, `LBEn`, `IB100`, `CUSUM`, etc.) con definición corta y referencia normativa.
4. **Documentos del Proyecto:** Acceso directo para descargar el **Informe Completo de las Actividades 1 y 2** y al repositorio de código fuente.

---

## 3. Buenas Prácticas de Análisis Académico

* **No olvides las referencias:** Todas las definiciones, modelos, porcentajes y herramientas (Pareto, LBEn, IB100, CUSUM, Incentivos UPME, ASNM, Factor de Potencia en Soldadura, etc.) están respaldadas por sus referencias exactas en `NTC-ISO 50001:2019`, `INTE-ISO 50002:2018`, `Guía RECIEE–UPME–ONUDI (2019)`, `UPME (2007)`, `Manual BCIE/GIZ (2015)` y `Guía GIZ (2019)`.
* **Genera hipótesis y verifícalas:** Usa el configurador y el simulador Monte Carlo para probar cómo cambian las brechas, el desempeño energético y la viabilidad financiera al modificar el tamaño, régimen de turnos, tarifas o consumo de la planta.
* **Documenta tus hallazgos:** Usa el botón **`Imprimir / PDF`** para guardar evidencia de tus simulaciones y análisis para tus entregas.

---

## 4. Preguntas Frecuentes (FAQ)

**P: ¿La aplicación funciona sin internet?**
R: Sí. Toda la lógica, los datos, los gráficos SVG y los manuales se ejecutan en tu navegador de forma local. Solo las fuentes tipográficas (Google Fonts) requieren conexión; si no hay internet, la aplicación usará las fuentes del sistema sin perder funcionalidad.

**P: ¿Cómo restauro el caso de estudio original de la guía?**
R: Ve a la **Vista 01** y presiona **`↺ Restablecer Caso Base`**. Esto restaurará los valores exactos de la ficha técnica (38.000 kWh/mes, 2.500 m³/mes, 60 empleados, 3.000 m², 2 turnos, 15 % OPEX).

**P: ¿Puedo usar esta plataforma para otro caso de estudio?**
R: ¡Claro! El configurador y el checklist interactivo te permiten simular cualquier planta manufacturera ajustando los parámetros de consumo, tarifas, área, empleados y turnos, y luego reevaluando las 27 cláusulas del SGEn.

**P: ¿Dónde encuentro el informe académico completo con la tabla de brechas y el análisis detallado de las 55 definiciones?**
R: En la carpeta `docs/INFORME_COMPLETO_ACTIVIDADES_1_Y_2.md` del repositorio o presionando **`Descargar Informe Completo`** en la **Vista 06**.

---

*Desarrollado con fines académicos para el Curso de Sistemas de Gestión de la Energía (SGEn) — Doctorado en Ingeniería. Metodología basada en la Guía RECIEE – UPME – ONUDI (2019), UPME (2007), BCIE/GIZ (2015), GIZ (2019), NTC-ISO 50001:2019 e INTE-ISO 50002:2018.*
