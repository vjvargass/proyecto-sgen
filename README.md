# Plataforma Interactiva SGEn — Simulador del Caso de Estudio ISO 50001:2018 e ISO 50002:2014

Aplicación web educativa e interactiva para el **Curso de Sistemas de Gestión de la Energía (SGEn)**. Permite **configurar y simular** el caso de una planta manufacturera de componentes metálicos automotrices en Colombia, generar escenarios aleatorios, analizar el balance energético-productivo y diagnosticar la madurez del SGEn frente a **NTC-ISO 50001:2019 (ISO 50001:2018)** e **INTE-ISO 50002:2018 (ISO 50002:2014)**.

> **Objetivo pedagógico:** Que cada estudiante pueda experimentar con los datos, visualizar en tiempo real cómo se comporta el sistema bajo distintos escenarios industriales (tamaño, turnos, tarifas, consumo) y entender las herramientas de gestión energética sin necesidad de leer largos textos normativos.

---

## Inicio Rápido

### Ejecución local
No requiere instalación ni compilación. Solo abre `index.html` en tu navegador o ejecuta:

```bash
python3 -m http.server 8080
# Abre http://localhost:8080
```

### Publicación gratuita en GitHub Pages
```bash
git init && git add . && git commit -m "Plataforma SGEn ISO 50001 / ISO 50002"
git branch -M main
git remote add origin https://github.com/<TU_USUARIO>/<REPO>.git
git push -u origin main
```
En GitHub: **Settings → Pages → Deploy from a branch → `main` / `/ (root)` → Save**. En ~1 minuto estará en línea.

---

## Contenido y Funcionalidades

### Vista 01 — Caso de Estudio y Balance Energético-Productivo
- **Hero ilustrado** con la planta industrial y sus flujos energéticos.
- **Configurador interactivo del caso:** 8 deslizadores (electricidad, gas natural, empleados, área, turnos, tarifas y peso en el OPEX), 3 escenarios predefinidos y **generación aleatoria** (`🎲 Generar Caso Aleatorio`) con semilla reproducible.
- **Propagación dinámica en tiempo real:** la matriz energética dual (`MJ` vs. `COP`), el **Digrama de Sankey**, el censo de cargas, las líneas de base y los KPIs se recalculan automáticamente.
- Ilustraciones de procesos y equipos clave.

### Vista 02 — Definiciones Clave (ISO 50001 vs. ISO 50002)
- **55 términos normativos** (41 de ISO 50001 + 14 de ISO 50002) en tarjetas visuales ultra-compactas con ícono, código, concepto corto y referencia oficial.
- **Panel lateral deslizante** con análisis profundo: definición normativa referenciada, reescritura propia, aplicación al caso, comparación bilateral y pregunta de discusión.
- **Mapa conceptual interactivo** de la familia ISO 50000.

### Vista 03 — Laboratorio Cuantitativo SGEn
- **Pareto 80/20** para la identificación de los Usos Significativos de la Energía (USE).
- **Simulador de Línea de Base Energética (`E = m·P + E₀`), Línea Meta, `IB100` y `CUSUM`** para electricidad y gas natural.
- Generador de datos históricos aleatorios (**Monte Carlo ±10–18%**).

### Vista 04 — Checklist de Brechas Interactivo
- **27 cláusulas** de ISO 50001 (4.1–10.2) cruzadas con ISO 50002.
- **Radar de madurez** y barras por capítulo dentro del ciclo PHVA.
- **Re-evaluación en vivo:** clic en cualquier cláusula para alternar `Sí / Parcial / No` y observar instantáneamente cómo cambian los KPIs, el radar y el índice global.
- Exportación del checklist a CSV.

### Vista 05 — Top 3 Brechas, Planes de Acción y Viabilidad UPME
- **3 brechas prioritarias** con diagnóstico, justificación técnica e impacto financiero/energético.
- **Planes de acción en timeline visual de 5 pasos** (responsable, plazo, presupuesto, verificación e IDEn).
- **Calculadora interactiva de fugas de aire comprimido**.
- **Incentivos tributarios** Ley 1715 / Resolución UPME 463 de 2018.

### Vista 06 — Manual de Usuario Interactivo y Glosario Visual
- **Tour guiado** paso a paso por toda la plataforma.
- Guía visual de 6 módulos.
- **Glosario visual** con los 10 conceptos centrales del SGEn.
- Acceso al informe académico completo.

---

## Archivos del Proyecto

```
proyecto-sgen-iso50001-50002/
├── index.html                          # Interfaz principal de 6 vistas
├── styles.css                          # Sistema de diseño (tema oscuro / papel claro, responsive, impresión)
├── app.js                              # Lógica interactiva, simuladores, gráficos SVG, tour
├── data/
│   ├── terms-data.js                   # 55 términos normativos (ISO 50001 + ISO 50002)
│   └── gaps-and-engineering-data.js    # 27 cláusulas de brechas, 3 brechas críticas, modelos de ingeniería, presets y manual
├── assets/img/
│   ├── hero-plant.jpg                  # Ilustración principal de la planta
│   ├── plant-processes.jpg             # Layout isométrico de procesos
│   ├── equipment-grid.jpg              # Equipos industriales clave
│   └── pdca-cycle.jpg                  # Ciclo PHVA / PDCA
├── docs/
│   ├── INFORME_COMPLETO_ACTIVIDADES_1_Y_2.md  # Informe académico completo
│   └── MANUAL_DE_USUARIO.md            # Manual de usuario en Markdown
└── README.md                           # Esta portada
```

---

## Marco Normativo y Metodológico

- **NTC-ISO 50001:2019** — Sistemas de gestión de la energía (ISO 50001:2018).
- **INTE-ISO 50002:2018** — Auditorías energéticas (ISO 50002:2014).
- **Guía RECIEE – UPME – ONUDI (2019)** — Implementación de un SGEn con base en ISO 50001:2018.
- **UPME (2007)** — Guía didáctica para el desarrollo de auditorías energéticas.
- **BCIE / GIZ (2015)** — Manual para la preparación de auditorías energéticas y evaluación financiera.
- **GIZ / MEN (2019)** — Guía para realizar una auditoría energética.

---

## Licencia y Créditos

Material académico desarrollado para el **Doctorado en Ingeniería — Curso de Sistemas de Gestión de la Energía (SGEn)**. Los contenidos normativos citados son propiedad de ISO e ICONTEC; este repositorio tiene fines exclusivamente educativos y de discusión académica.
