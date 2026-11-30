/* ==========================================================================
   SGEn ISO 50001:2018 & ISO 50002:2014 — Interactive Application Logic v2
   Zero-build Vanilla ES6+ | Live Case Configurator | Interactive SVGs & Tour
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. UTILITIES, FORMATTERS & SVG IMAGE FALLBACKS
  ------------------------------------------------------------------------ */
  const esc = (val) => {
    if (val === null || val === undefined) return '';
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  const pick = (obj, keys, fallback = undefined) => {
    if (!obj || typeof obj !== 'object') return fallback;
    for (const k of keys) {
      if (obj[k] !== undefined && obj[k] !== null && obj[k] !== '') {
        return obj[k];
      }
    }
    return fallback;
  };

  const toNum = (val, fallback = 0) => {
    if (typeof val === 'number' && Number.isFinite(val)) return val;
    if (typeof val === 'string') {
      const cleaned = val.replace(/[^\d.,-]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
      const parsed = Number(cleaned);
      if (Number.isFinite(parsed)) return parsed;
    }
    return fallback;
  };

  const fmtNum = (n, decimals = 0) => {
    const num = toNum(n, 0);
    return new Intl.NumberFormat('es-CO', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(num);
  };

  const fmtPct = (n, decimals = 1) => `${fmtNum(n, decimals)}%`;

  const fmtCOP = (n, compact = false) => {
    const num = toNum(n, 0);
    if (compact && Math.abs(num) >= 1_000_000) {
      return `$${fmtNum(num / 1_000_000, 1)} M COP`;
    }
    return `$${fmtNum(Math.round(num), 0)} COP`;
  };

  const slugify = (s) =>
    String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

  const extractChapterNum = (val) => {
    const m = String(val || '').match(/^\d+/);
    return m ? m[0] : String(val || '');
  };

  /* Seeded PRNG (Mulberry32) for reproducible random case generation */
  const mulberry32 = (seed) => {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  /* Bespoke Blueprint SVG Fallback Data URI for any missing illustration */
  const wrapSvgLabel = (raw, maxChars = 34) => {
    const words = String(raw || 'SGEn').replace(/[<>&'"]/g, '').trim().split(/\s+/);
    const lines = [];
    let current = '';
    words.forEach((w) => {
      const candidate = current ? `${current} ${w}` : w;
      if (candidate.length <= maxChars) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = w;
      }
    });
    if (current) lines.push(current);
    if (lines.length > 2) {
      lines.length = 2;
      lines[1] = `${lines[1].slice(0, maxChars - 1)}…`;
    }
    return lines;
  };

  const makeSvgFallbackUri = (icon = '⚡', label = 'SGEn', accent = '#38bdf8', accent2 = '#10b981') => {
    const labelLines = wrapSvgLabel(label, 34);
    const textEls = labelLines.map((line, i) =>
      `<text x="200" y="${126 + i * 17}" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="13" font-weight="700" letter-spacing="0.3">${line}</text>`
    ).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 180">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0b1324"/>
          <stop offset="55%" stop-color="#13223b"/>
          <stop offset="100%" stop-color="#0d1b2a"/>
        </linearGradient>
        <linearGradient id="a" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="${accent2}" stop-opacity="0.18"/>
        </linearGradient>
        <pattern id="p" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#94a3b8" fill-opacity="0.18"/>
        </pattern>
      </defs>
      <rect width="400" height="180" fill="url(#g)"/>
      <rect width="400" height="180" fill="url(#p)"/>
      <circle cx="330" cy="40" r="85" fill="${accent}" fill-opacity="0.12"/>
      <circle cx="70" cy="155" r="70" fill="${accent2}" fill-opacity="0.1"/>
      <path d="M0 135 Q120 95 220 128 T400 105" fill="none" stroke="url(#a)" stroke-width="3"/>
      <rect x="166" y="26" width="68" height="68" rx="18" fill="#0f172a" fill-opacity="0.82" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.5"/>
      <text x="200" y="71" text-anchor="middle" font-size="34">${icon}</text>
      ${textEls}
    </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  };

  const attachStaticImageFallbacks = () => {
    document.querySelectorAll('img[data-fallback-label]').forEach((img) => {
      const applyFallback = () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = '1';
        img.src = makeSvgFallbackUri(
          img.dataset.fallbackIcon || '🏭',
          img.dataset.fallbackLabel || 'SGEn',
          '#38bdf8',
          '#10b981'
        );
      };
      img.addEventListener('error', applyFallback, { once: true });
      if (img.complete && img.naturalWidth === 0) applyFallback();
    });
  };

  const showToast = (message) => {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    window.setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'all 200ms ease';
      window.setTimeout(() => el.remove(), 220);
    }, 2800);
  };

  const triggerChartAnim = (el) => {
    if (!el) return;
    el.classList.remove('is-animating');
    void el.offsetWidth;
    el.classList.add('is-animating');
  };

  /* ------------------------------------------------------------------------
     2. FLOATING TOOLTIP CONTROLLER (SVGs + ⓘ Info Badges)
  ------------------------------------------------------------------------ */
  const tooltipEl = document.getElementById('svg-tooltip');

  const showTooltip = (evt, title, bodyHtml) => {
    if (!tooltipEl) return;
    tooltipEl.innerHTML = `${title ? `<div class="tooltip-title">${esc(title)}</div>` : ''}<div>${bodyHtml}</div>`;
    tooltipEl.classList.remove('is-hidden');
    tooltipEl.setAttribute('aria-hidden', 'false');
    moveTooltip(evt);
  };

  const moveTooltip = (evt) => {
    if (!tooltipEl || tooltipEl.classList.contains('is-hidden')) return;
    const pad = 14;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = tooltipEl.getBoundingClientRect();
    let cx = evt && typeof evt.clientX === 'number' ? evt.clientX : vw / 2;
    let cy = evt && typeof evt.clientY === 'number' ? evt.clientY : vh / 2;
    if (evt && evt.target && typeof evt.clientX !== 'number') {
      const r = evt.target.getBoundingClientRect();
      cx = r.left + r.width / 2;
      cy = r.bottom;
    }
    let x = cx + pad;
    let y = cy + pad;
    if (x + rect.width > vw - 12) x = cx - rect.width - pad;
    if (y + rect.height > vh - 12) y = cy - rect.height - pad;
    tooltipEl.style.left = `${Math.max(8, x)}px`;
    tooltipEl.style.top = `${Math.max(8, y)}px`;
  };

  const hideTooltip = () => {
    if (!tooltipEl) return;
    tooltipEl.classList.add('is-hidden');
    tooltipEl.setAttribute('aria-hidden', 'true');
  };

  const bindGlobalInfoTips = () => {
    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('[data-info-tip]');
      if (!target) return;
      showTooltip(e, target.dataset.infoTitle || 'Información técnica', esc(target.dataset.infoTip));
    });
    document.addEventListener('mousemove', (e) => {
      if (e.target.closest('[data-info-tip]')) moveTooltip(e);
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest('[data-info-tip]')) hideTooltip();
    });
    document.addEventListener('focusin', (e) => {
      const target = e.target.closest('[data-info-tip]');
      if (!target) return;
      showTooltip(e, target.dataset.infoTitle || 'Información técnica', esc(target.dataset.infoTip));
    });
    document.addEventListener('focusout', (e) => {
      if (e.target.closest('[data-info-tip]')) hideTooltip();
    });
  };

  /* ------------------------------------------------------------------------
     3. DEFAULT FALLBACK CONFIG & ENGINEERING MODELS
  ------------------------------------------------------------------------ */
  const FALLBACK_CONFIG = {
    kwhMonth: { label: 'Consumo de Energía Eléctrica', unit: 'kWh/mes', icon: '⚡', min: 15000, max: 60000, step: 500, default: 38000, description: 'Demanda eléctrica mensual total de la planta.' },
    gasM3Month: { label: 'Consumo de Gas Natural', unit: 'm³/mes', icon: '🔥', min: 800, max: 4500, step: 50, default: 2500, description: 'Volumen mensual de gas natural para hornos de tratamiento térmico.' },
    employees: { label: 'Número de Empleados', unit: 'trabajadores', icon: '👥', min: 20, max: 150, step: 5, default: 60, description: 'Personal total operando en planta.' },
    areaM2: { label: 'Área Construida', unit: 'm²', icon: '🏭', min: 1500, max: 6000, step: 100, default: 3000, description: 'Área total de la nave industrial.' },
    shifts: { label: 'Régimen de Turnos', type: 'select', options: ['1 turno (8 h)', '2 turnos (16 h)', '3 turnos (24 h)'], default: '2 turnos (16 h)', icon: '🕒', description: 'Turnos diarios de operación.' },
    elecTariffCOP: { label: 'Tarifa Eléctrica', unit: 'COP/kWh', icon: '💰', min: 350, max: 1100, step: 10, default: 680, description: 'Costo unitario de energía eléctrica.' },
    gasTariffCOP: { label: 'Tarifa Gas Natural', unit: 'COP/m³', icon: '💰', min: 1200, max: 3500, step: 20, default: 2160, description: 'Costo unitario del gas natural.' },
    energyOpexPct: { label: 'Peso Energético en OPEX', unit: '%', icon: '📊', min: 5, max: 25, step: 1, default: 15, description: 'Participación de los costos energéticos en OPEX.' }
  };

  const FALLBACK_PRESETS = [
    {
      id: 'pyme-metalurgica',
      label: 'PYME Metalúrgica (Caso Base)',
      icon: '🏭',
      description: 'Parámetros de referencia de la planta automotriz.',
      params: { kwhMonth: 38000, gasM3Month: 2500, employees: 60, areaM2: 3000, shifts: '2 turnos (16 h)', elecTariffCOP: 680, gasTariffCOP: 2160, energyOpexPct: 15 }
    },
    {
      id: 'alta-demanda',
      label: 'Alta Demanda',
      icon: '🔥',
      description: 'Operación a 3 turnos con alta carga y tarifas elevadas.',
      params: { kwhMonth: 48000, gasM3Month: 2800, employees: 90, areaM2: 4500, shifts: '3 turnos (24 h)', elecTariffCOP: 900, gasTariffCOP: 3200, energyOpexPct: 18 }
    },
    {
      id: 'eficiencia-maxima',
      label: 'Eficiencia Máxima',
      icon: '📉',
      description: 'Planta optimizada con bajo consumo específico.',
      params: { kwhMonth: 24000, gasM3Month: 1500, employees: 40, areaM2: 2200, shifts: '2 turnos (16 h)', elecTariffCOP: 500, gasTariffCOP: 1800, energyOpexPct: 11 }
    }
  ];

  const FALLBACK_CASE = {
    name: 'MetalMecánica Automotriz de Colombia S.A.S.',
    location: 'Zona Industrial, Colombia',
    sector: 'Metalmecánica y Autopartes (CIIU 2930)',
    employees: 60,
    areaM2: 3000,
    shifts: '2 turnos (16 h)',
    primaryEnergy: 'Electricidad (38.000 kWh/mes · 136.800 MJ/mes)',
    secondaryEnergies: 'Gas Natural (2.500 m³/mes · 93.150 MJ/mes)',
    totalMonthlyEnergyMJ: 229950,
    totalMonthlyEnergyKwhEq: 63875,
    energyOpexPct: 15,
    processes: [
      { id: 'corte_prensado', name: 'Corte y Prensado', mainEnergy: 'Electricidad + Aire Comprimido', keyIssues: ['Marcha en vacío (35%)', 'Motores sobredimensionados'] },
      { id: 'soldadura', name: 'Soldadura Automatizada', mainEnergy: 'Electricidad (Trifásica)', keyIssues: ['FP bajo (0.48)', 'Armónicos THD 18%'] },
      { id: 'tratamiento_termico', name: 'Tratamiento Térmico', mainEnergy: 'Gas Natural + Auxiliares', keyIssues: ['Pérdidas chimenea (52%)', 'Exceso de aire combustión'] },
      { id: 'aire_comprimido', name: 'Red Aire Comprimido', mainEnergy: 'Electricidad (Compresor 40 HP)', keyIssues: ['Fugas 25–30%', 'Sobrepresión sin VFD'] },
      { id: 'ensamble_embalaje', name: 'Ensamble y Embalaje', mainEnergy: 'Electricidad + Neumática', keyIssues: ['Iluminación 3.000 m²', 'Bandas continuas'] }
    ],
    currentSituation: [
      'Sin política energética ni identificación formal de USE.',
      'Medición solo global por factura (sin submedición por proceso).',
      'Sin LBEn normalizada, IDEn ni control CUSUM / IB100.',
      'Personal (2 turnos) sin formación en eficiencia energética.',
      'Fugas de aire comprimido (28%), FP 0.48 y pérdidas térmicas en hornos.'
    ]
  };

  const FALLBACK_PARETO = [
    { id: 'hornos-tt', name: 'Hornos de tratamiento térmico', energySource: 'Gas Natural + Aux.', gasM3: 2500, elecKwh: 2200, energyMJ: 101070 },
    { id: 'soldadura', name: 'Celdas de soldadura automatizada', energySource: 'Electricidad', gasM3: 0, elecKwh: 11400, energyMJ: 41040 },
    { id: 'aire-comprimido', name: 'Sistema de aire comprimido', energySource: 'Electricidad', gasM3: 0, elecKwh: 10450, energyMJ: 37620 },
    { id: 'prensas', name: 'Prensas y cizallas de corte', energySource: 'Electricidad', gasM3: 0, elecKwh: 9120, energyMJ: 32832 },
    { id: 'iluminacion', name: 'Iluminación y servicios admin.', energySource: 'Electricidad', gasM3: 0, elecKwh: 2550, energyMJ: 9180 },
    { id: 'ensamble', name: 'Ensamble y transporte interno', energySource: 'Electricidad', gasM3: 0, elecKwh: 2280, energyMJ: 8208 }
  ];

  const FALLBACK_REGRESSION = {
    electricity: {
      label: 'Electricidad',
      unit: 'kWh/mes',
      prodLabel: 'Producción Equivalente',
      prodUnit: 't_eq/mes',
      prodVar: 'P_eq',
      m: 212.0,
      e0: 11500,
      r2: 0.914,
      tariffCOP: 680,
      mjPerUnit: 3.6,
      defaultProd: 125,
      minProd: 80,
      maxProd: 175,
      recommendedDeltaE0: 20,
      recommendedDeltaM: 8,
      monthlyData: [
        { month: 'Ene', production: 95, actual: 31790 },
        { month: 'Feb', production: 105, actual: 33680 },
        { month: 'Mar', production: 112, actual: 35544 },
        { month: 'Abr', production: 120, actual: 36740 },
        { month: 'May', production: 128, actual: 39056 },
        { month: 'Jun', production: 135, actual: 40000 },
        { month: 'Jul', production: 142, actual: 41864 },
        { month: 'Ago', production: 148, actual: 43216 },
        { month: 'Sep', production: 152, actual: 43544 },
        { month: 'Oct', production: 138, actual: 40966 },
        { month: 'Nov', production: 118, actual: 36416 },
        { month: 'Dic', production: 102, actual: 33184 }
      ]
    },
    naturalGas: {
      label: 'Gas Natural',
      unit: 'm³/mes',
      prodLabel: 'Producción Equivalente',
      prodUnit: 't_eq/mes',
      prodVar: 'P_term',
      m: 14.8,
      e0: 650,
      r2: 0.892,
      tariffCOP: 2160,
      mjPerUnit: 37.26,
      defaultProd: 125,
      minProd: 80,
      maxProd: 175,
      recommendedDeltaE0: 26,
      recommendedDeltaM: 4,
      monthlyData: [
        { month: 'Ene', production: 95, actual: 2066 },
        { month: 'Feb', production: 105, actual: 2199 },
        { month: 'Mar', production: 112, actual: 2325.6 },
        { month: 'Abr', production: 120, actual: 2414 },
        { month: 'May', production: 128, actual: 2564.4 },
        { month: 'Jun', production: 135, actual: 2642 },
        { month: 'Jul', production: 142, actual: 2766.6 },
        { month: 'Ago', production: 148, actual: 2862.4 },
        { month: 'Sep', production: 152, actual: 2889.6 },
        { month: 'Oct', production: 138, actual: 2700.4 },
        { month: 'Nov', production: 118, actual: 2392.4 },
        { month: 'Dic', production: 102, actual: 2177.6 }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     4. RESILIENT DATA ADAPTERS
  ------------------------------------------------------------------------ */
  const rawTerms = window.SGEN_TERMS_DATA || {};
  const rawGaps = window.SGEN_GAPS_DATA || {};

  const CASE_CONFIG = rawGaps.caseStudyConfig || FALLBACK_CONFIG;
  const SIMULATION_PRESETS = Array.isArray(rawGaps.simulationPresets) && rawGaps.simulationPresets.length
    ? rawGaps.simulationPresets
    : FALLBACK_PRESETS;
  const USER_MANUAL = Array.isArray(rawGaps.userManual) ? rawGaps.userManual : [];
  const QUICK_GLOSSARY = Array.isArray(rawGaps.quickGlossary) ? rawGaps.quickGlossary : [];

  const getDefaultCaseParams = () => {
    const out = {};
    Object.entries(CASE_CONFIG).forEach(([k, cfg]) => {
      out[k] = cfg.default;
    });
    return out;
  };

  const normalizeCaseStudy = () => {
    const cs = rawTerms.caseStudy || {};
    const processes = Array.isArray(cs.processes) && cs.processes.length
      ? cs.processes.map((p, idx) => {
          let issues = [];
          if (Array.isArray(p.keyIssues)) issues = p.keyIssues;
          else if (typeof p.keyIssues === 'string' && p.keyIssues.trim()) {
            issues = p.keyIssues.split(/,(?![^(]*\))/).map((s) => s.trim()).filter(Boolean);
          }
          return {
            id: p.id || slugify(p.name || `proc-${idx}`),
            name: p.name || `Proceso ${idx + 1}`,
            mainEnergy: p.mainEnergy || 'Electricidad',
            keyIssues: issues
          };
        })
      : FALLBACK_CASE.processes;

    const currentSituation = Array.isArray(cs.currentSituation) && cs.currentSituation.length
      ? cs.currentSituation.map((item) => (typeof item === 'string' ? item : String(item.description || item.title || item)))
      : FALLBACK_CASE.currentSituation;

    return {
      name: pick(cs, ['name', 'plantName'], FALLBACK_CASE.name),
      location: pick(cs, ['location'], FALLBACK_CASE.location),
      sector: pick(cs, ['sector'], FALLBACK_CASE.sector),
      employees: toNum(pick(cs, ['employees'], 60), 60),
      areaM2: toNum(pick(cs, ['areaM2'], 3000), 3000),
      shifts: pick(cs, ['shifts'], '2 turnos (16 h)'),
      primaryEnergy: pick(cs, ['primaryEnergy'], FALLBACK_CASE.primaryEnergy),
      secondaryEnergies: Array.isArray(cs.secondaryEnergies) ? cs.secondaryEnergies[0] : String(cs.secondaryEnergies || FALLBACK_CASE.secondaryEnergies),
      totalMonthlyEnergyMJ: toNum(pick(cs, ['totalMonthlyEnergyMJ'], 229950), 229950),
      totalMonthlyEnergyKwhEq: toNum(pick(cs, ['totalMonthlyEnergyKwhEq'], 63875), 63875),
      energyOpexPct: 15,
      totalMonthlyCostCOP: 31240000,
      processes,
      currentSituation
    };
  };

  const normalizeTerms = () => {
    const list = Array.isArray(rawTerms.terms) ? rawTerms.terms : [];
    const fallbackIcons = { organizacion: '🏭', sistema_gestion: '🧭', requisitos: '📋', desempeno: '📊', energia: '⚡' };
    return list.map((t, i) => {
      const cat = pick(t, ['category', 'categoryId'], 'desempeno');
      const q = t.quick && typeof t.quick === 'object' ? t.quick : {};
      const own = pick(t, ['ownWords', 'paraphrase'], '');
      return {
        id: t.id || `term-${i + 1}`,
        standard: pick(t, ['standard', 'norm'], 'ISO 50001:2018'),
        code: String(pick(t, ['code', 'clause'], `${i + 1}`)),
        term: pick(t, ['term', 'name', 'title'], 'Término'),
        englishTerm: pick(t, ['englishTerm', 'english'], ''),
        category: cat,
        normativeReference: pick(t, ['normativeReference'], ''),
        ownWords: own,
        caseApplication: pick(t, ['caseApplication'], ''),
        relationType: pick(t, ['relationType'], 'Complementario'),
        pairedTermCode: pick(t, ['pairedTermCode'], ''),
        isoComparison: pick(t, ['isoComparison'], ''),
        discussionQuestion: pick(t, ['discussionQuestion'], ''),
        discussionKeyPoints: Array.isArray(t.discussionKeyPoints)
          ? t.discussionKeyPoints
          : (t.discussionKeyPoints ? [String(t.discussionKeyPoints)] : []),
        relatedProcesses: Array.isArray(t.relatedProcesses)
          ? t.relatedProcesses
          : (t.relatedProcesses ? [String(t.relatedProcesses)] : []),
        quick: {
          concept: q.concept || (own.length > 130 ? `${own.slice(0, 126)}…` : own),
          citedRef: q.citedRef || `${pick(t, ['standard'], 'ISO 50001')}, ${pick(t, ['code'], '')}`,
          keywords: Array.isArray(q.keywords) ? q.keywords : [],
          visualIcon: q.visualIcon || fallbackIcons[cat] || '⚡'
        }
      };
    });
  };

  const normalizeCategories = (terms) => {
    const defaultCats = [
      { id: 'organizacion', code: '3.1', name: 'Organización', color: '#38bdf8', summary: 'Actores, liderazgo y límites.' },
      { id: 'sistema_gestion', code: '3.2', name: 'Sistema de gestión', color: '#a78bfa', summary: 'Política, alcance y gobernanza.' },
      { id: 'requisitos', code: '3.3', name: 'Requisitos', color: '#f59e0b', summary: 'Conformidad, documentos y auditoría.' },
      { id: 'desempeno', code: '3.4', name: 'Desempeño', color: '#10b981', summary: 'IDEn, LBEn y normalización.' },
      { id: 'energia', code: '3.5', name: 'Energía', color: '#f43f5e', summary: 'Uso, consumo, USE y revisión.' }
    ];
    const source = Array.isArray(rawTerms.categories) && rawTerms.categories.length ? rawTerms.categories : defaultCats;
    return source.map((c, idx) => {
      const id = c.id || defaultCats[idx]?.id || `cat-${idx}`;
      return {
        id,
        code: c.code || defaultCats[idx]?.code || `3.${idx + 1}`,
        name: c.name || defaultCats[idx]?.name || id,
        shortName: defaultCats.find((d) => d.id === id)?.name || c.name || id,
        count50001: c.count50001 !== undefined ? toNum(c.count50001, 0) : terms.filter((t) => t.category === id && t.standard.includes('50001')).length,
        count50002: c.count50002 !== undefined ? toNum(c.count50002, 0) : terms.filter((t) => t.category === id && t.standard.includes('50002')).length,
        color: c.color || defaultCats[idx]?.color || '#38bdf8',
        summary: c.summary || defaultCats[idx]?.summary || ''
      };
    });
  };

  const normalizeBasePareto = () => {
    const raw = rawGaps.engineeringModels && rawGaps.engineeringModels.loadCensusAndPareto;
    const list = Array.isArray(raw) && raw.length ? raw : FALLBACK_PARETO;
    return list.map((item, idx) => {
      const rawCarrier = pick(item, ['energyCarrier', 'energySource'], 'Electricidad');
      const carrierStr = Array.isArray(rawCarrier) ? rawCarrier.join(' + ') : String(rawCarrier);
      const gasM3 = toNum(item.gasM3PerMonth ?? item.gasM3, 0);
      const elecKwh = toNum(item.elecKwhPerMonth ?? item.elecKwh, 0);
      const mj = toNum(item.mjPerMonth ?? item.energyMJ, gasM3 * 37.26 + elecKwh * 3.6);
      return {
        id: item.id || `load-${idx + 1}`,
        name: pick(item, ['system', 'name'], `Carga ${idx + 1}`),
        energySource: carrierStr,
        baseGasM3: gasM3,
        baseElecKwh: elecKwh,
        baseMJ: mj,
        keyEquipment: pick(item, ['keyEquipment'], ''),
        improvementOpportunity: pick(item, ['improvementOpportunity'], '')
      };
    });
  };

  const normalizeBaseRegression = () => {
    const raw = rawGaps.engineeringModels && rawGaps.engineeringModels.baselineRegression;
    if (raw && raw.electricityModel && raw.gasModel && Array.isArray(raw.monthlyData) && raw.monthlyData.length >= 4) {
      const em = raw.electricityModel;
      const gm = raw.gasModel;
      const md = raw.monthlyData;
      const prods = md.map((d) => toNum(d.pEqTons, 125));
      const minP = Math.max(20, Math.floor(Math.min(...prods) * 0.85));
      const maxP = Math.ceil(Math.max(...prods) * 1.15);
      const avgP = Math.round(toNum(raw.meta && raw.meta.meanPEquivalentTons, 125));

      const elecM = toNum(em.slopeKwhPerTon, 212);
      const elecE0 = toNum(em.interceptKwh, 11500);
      const elecDeltaE0 = Math.max(5, Math.min(40, Math.round(((elecE0 - toNum(em.targetInterceptKwh, 9200)) / elecE0) * 100)));
      const elecDeltaM = Math.max(1, Math.min(25, Math.round(((elecM - toNum(em.targetSlopeKwhPerTon, 208.5)) / elecM) * 100)));

      const gasM = toNum(gm.slopeM3PerTon, 14.8);
      const gasE0 = toNum(gm.interceptM3, 650);
      const gasDeltaE0 = Math.max(5, Math.min(40, Math.round(((gasE0 - toNum(gm.targetInterceptM3, 480)) / gasE0) * 100)));
      const gasDeltaM = Math.max(1, Math.min(25, Math.round(((gasM - toNum(gm.targetSlopeM3PerTon, 14.2)) / gasM) * 100)));

      return {
        electricity: {
          label: 'Electricidad',
          unit: 'kWh/mes',
          prodLabel: 'Producción Equivalente',
          prodUnit: 't_eq/mes',
          prodVar: 'P_eq',
          m: elecM,
          e0: elecE0,
          r2: toNum(em.r2, 0.914),
          tariffCOP: CASE_CONFIG.elecTariffCOP.default,
          mjPerUnit: 3.6,
          defaultProd: avgP,
          minProd: minP,
          maxProd: maxP,
          recommendedDeltaE0: elecDeltaE0,
          recommendedDeltaM: elecDeltaM,
          monthlyData: md.map((d) => ({ month: d.month, production: toNum(d.pEqTons, 125), actual: toNum(d.elecRealKwh, 38000) }))
        },
        naturalGas: {
          label: 'Gas Natural',
          unit: 'm³/mes',
          prodLabel: 'Producción Equivalente',
          prodUnit: 't_eq/mes',
          prodVar: 'P_term',
          m: gasM,
          e0: gasE0,
          r2: toNum(gm.r2, 0.892),
          tariffCOP: CASE_CONFIG.gasTariffCOP.default,
          mjPerUnit: 37.26,
          defaultProd: avgP,
          minProd: minP,
          maxProd: maxP,
          recommendedDeltaE0: gasDeltaE0,
          recommendedDeltaM: gasDeltaM,
          monthlyData: md.map((d) => ({ month: d.month, production: toNum(d.pEqTons, 125), actual: toNum(d.gasRealM3, 2500) }))
        }
      };
    }
    return JSON.parse(JSON.stringify(FALLBACK_REGRESSION));
  };

  const normalizeUpmeIncentives = () => {
    const raw = rawGaps.engineeringModels && rawGaps.engineeringModels.taxIncentivesUPME;
    if (!Array.isArray(raw) || !raw.length) return [];
    return raw.map((it) => {
      const incArr = Array.isArray(it.applicableIncentives) ? it.applicableIncentives : null;
      const estBenefit = it.estimatedBenefitCopPerYear !== undefined ? `~${fmtCOP(it.estimatedBenefitCopPerYear, true)}/año` : 'Beneficio Ley 1715';
      return {
        name: pick(it, ['investment', 'name'], 'Proyecto GEE'),
        legalBasis: pick(it, ['baseLegal', 'legalBasis'], 'Ley 1715 / Res. UPME 463'),
        benefit: incArr ? incArr.join(' · ') : pick(it, ['benefit'], ''),
        rate: estBenefit,
        applicability: pick(it, ['condition', 'applicability'], '')
      };
    });
  };

  const normalizeConceptMap = () => {
    const raw = rawTerms.conceptMap;
    if (!raw || !Array.isArray(raw.nodes) || raw.nodes.length < 4) {
      return { nodes: [], links: [] };
    }
    const rawLinks = Array.isArray(raw.links) ? raw.links : (Array.isArray(raw.edges) ? raw.edges : []);
    const pdcaNodes = raw.nodes.filter((n) => n.group === 'pdca');
    const i01Nodes = raw.nodes.filter((n) => n.group === 'iso50001');
    const i02Nodes = raw.nodes.filter((n) => n.group === 'iso50002');
    const famNodes = raw.nodes.filter((n) => n.group === 'familia');
    const otherNodes = raw.nodes.filter((n) => !['pdca', 'iso50001', 'iso50002', 'familia'].includes(n.group));

    const coordMap = {};
    const pdcaCoords = [{ x: 470, y: 120 }, { x: 565, y: 215 }, { x: 470, y: 310 }, { x: 375, y: 215 }];
    pdcaNodes.forEach((n, i) => { coordMap[n.id] = pdcaCoords[i % 4]; });

    i01Nodes.forEach((n, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      coordMap[n.id] = { x: col === 0 ? 105 : 250, y: 66 + row * 82 + (col === 1 ? 26 : 0) };
    });

    i02Nodes.forEach((n, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      coordMap[n.id] = { x: col === 0 ? 695 : 835, y: 92 + row * 104 + (col === 1 ? 30 : 0) };
    });

    famNodes.forEach((n, i) => {
      const x = famNodes.length > 1 ? 210 + (i / (famNodes.length - 1)) * 520 : 470;
      coordMap[n.id] = { x: Math.round(x), y: 455 };
    });

    otherNodes.forEach((n, i) => {
      const angle = (i / Math.max(1, otherNodes.length)) * Math.PI * 2;
      coordMap[n.id] = { x: Math.round(470 + Math.cos(angle) * 280), y: Math.round(250 + Math.sin(angle) * 160) };
    });

    const groupStd = (g) => {
      if (g === 'iso50001') return 'ISO 50001:2018';
      if (g === 'iso50002') return 'ISO 50002:2014';
      if (g === 'pdca') return 'Ciclo PHVA';
      if (g === 'familia') return 'Familia ISO 50000 / RECIEE';
      return 'ISO 50001:2018';
    };

    const nodes = raw.nodes.map((n, idx) => {
      const pos = (typeof n.x === 'number' && typeof n.y === 'number') ? { x: n.x, y: n.y } : (coordMap[n.id] || { x: 470, y: 230 });
      return {
        id: String(n.id || `n-${idx}`),
        label: pick(n, ['label', 'name'], `Nodo ${idx + 1}`),
        group: pick(n, ['group'], 'sistema_gestion'),
        standard: pick(n, ['standard'], groupStd(n.group)),
        x: pos.x,
        y: pos.y,
        description: pick(n, ['detail', 'description'], '')
      };
    });

    const nodeIds = new Set(nodes.map((n) => n.id));
    const links = rawLinks
      .map((l) => ({
        source: String(pick(l, ['source', 'from'], '')),
        target: String(pick(l, ['target', 'to'], '')),
        label: pick(l, ['label', 'relation'], ''),
        type: pick(l, ['type'], '')
      }))
      .filter((l) => nodeIds.has(l.source) && nodeIds.has(l.target));

    return { nodes, links };
  };

  /* Immutable Baselines for Live Scaling & Reset */
  const BASE_PARAMS = getDefaultCaseParams();
  const BASE_PARETO = normalizeBasePareto();
  const BASE_REGRESSION = normalizeBaseRegression();
  const BASE_GAPS = (Array.isArray(rawGaps.gapChecklist) ? rawGaps.gapChecklist : []).map((g) => ({
    ...g,
    chapterNum: extractChapterNum(g.chapter)
  }));
  const BASE_CHAPTER_MATURITY = (Array.isArray(rawGaps.chapterMaturity) ? rawGaps.chapterMaturity : []).map((c) => ({
    ...c,
    chapter: extractChapterNum(c.chapter)
  }));
  const BASE_SUMMARY_METRICS = { ...(rawGaps.summaryMetrics || {}) };

  const DATA = {
    caseStudy: normalizeCaseStudy(),
    terms: normalizeTerms(),
    epistemologicalPillars: Array.isArray(rawTerms.epistemologicalPillars) ? rawTerms.epistemologicalPillars : [],
    conceptMap: normalizeConceptMap(),
    summaryMetrics: { ...BASE_SUMMARY_METRICS },
    chapterMaturity: BASE_CHAPTER_MATURITY.map((c) => ({ ...c })),
    gapChecklist: BASE_GAPS.map((g) => ({ ...g })),
    topThreeGaps: Array.isArray(rawGaps.topThreeGaps) ? rawGaps.topThreeGaps : [],
    energyMatrix: [],
    pareto: { items: [], totalMJ: 229950 },
    regression: JSON.parse(JSON.stringify(BASE_REGRESSION)),
    upmeIncentives: normalizeUpmeIncentives(),
    sankeyModel: null
  };
  DATA.categories = normalizeCategories(DATA.terms);

  const STATE = {
    activeView: 'vista-1',
    caseParams: { ...BASE_PARAMS },
    randomSeed: 2026,
    sankeyFilter: 'all',
    sankeyHighlight: null,
    activeProcessId: null,

    // Vista 2: Terms Explorer & Drawer
    termSearch: '',
    termStandard: 'all',
    termCategory: 'all',
    termRelation: 'all',
    termProcess: 'all',
    termViewMode: 'cards',
    activeDrawerTermId: null,
    selectedConceptNode: DATA.conceptMap.nodes[0] ? DATA.conceptMap.nodes[0].id : null,

    // Vista 3: Quantitative Lab + Monte Carlo
    carrier: 'electricity',
    simProd: BASE_REGRESSION.electricity.defaultProd,
    simDeltaE0: BASE_REGRESSION.electricity.recommendedDeltaE0,
    simDeltaM: BASE_REGRESSION.electricity.recommendedDeltaM,
    monteCarloActive: { electricity: false, naturalGas: false },
    monteCarloPoints: { electricity: null, naturalGas: null },
    monteCarloR2: { electricity: null, naturalGas: null },

    // Vista 4: Interactive Gap Checklist
    gapSearch: '',
    gapChapter: 'all',
    gapPdca: 'all',
    gapCompliance: 'all',
    gapApplication: 'all',
    gapPriority: 'all',
    gapViewMode: 'table',
    expandedGapIds: new Set(),
    gapEditsCount: 0,

    // Vista 5: Top 3 Gaps
    activeTopGapIndex: 0,
    showAllTopGaps: false,

    // Guided Tour
    tourActive: false,
    tourStep: 0
  };

  /* ------------------------------------------------------------------------
     5. LIVE DATA PROPAGATION ENGINE (CONFIGURATOR → ALL DOWNSTREAM VIEWS)
  ------------------------------------------------------------------------ */
  const hoursFromShifts = (shiftStr) => {
    const s = String(shiftStr || '');
    if (s.includes('1 turno')) return 208;
    if (s.includes('3 turnos')) return 624;
    return 416;
  };

  const computeScaledSankey = (kwhMonth, gasM3Month) => {
    const elecScale = kwhMonth / 38000;
    const gasScale = gasM3Month / 2500;
    const live = rawGaps.engineeringModels && rawGaps.engineeringModels.sankeyFlows;

    if (live && Array.isArray(live.nodes) && Array.isArray(live.links)) {
      const colOf = (type) => (type === 'input' ? 0 : (type === 'process' || type === 'transform' ? 1 : 2));
      const colorOf = (n) => {
        if (n.type === 'input') return /gas/i.test(n.name || n.id) ? '#f59e0b' : '#38bdf8';
        if (n.type === 'useful') return '#10b981';
        if (n.type === 'loss') return '#f43f5e';
        if (/horno/i.test(n.name || n.id)) return '#f59e0b';
        if (/aire/i.test(n.name || n.id)) return '#818cf8';
        return '#0ea5e9';
      };

      const origNodeMap = Object.fromEntries(live.nodes.map((n) => [n.id, n]));
      const procTotals = {};
      const scaledLinks = [];

      // First scale input -> process links
      live.links.forEach((lk) => {
        const src = origNodeMap[lk.source];
        const tgt = origNodeMap[lk.target];
        if (src && src.type === 'input') {
          const isGas = /gas/i.test(lk.source);
          const val = Math.round(toNum(lk.value, 0) * (isGas ? gasScale : elecScale));
          procTotals[lk.target] = (procTotals[lk.target] || 0) + val;
          scaledLinks.push({
            source: lk.source,
            target: lk.target,
            value: val,
            carrier: isGas ? 'gas' : 'electricity',
            isLoss: false,
            note: isGas
              ? `${fmtNum(gasM3Month)} m³/mes de gas natural`
              : `${fmtNum(Math.round(val / 3.6))} kWh/mes hacia ${tgt ? tgt.name : lk.target}`
          });
        }
      });

      // Then scale process -> output links preserving exact useful/loss ratios per process
      const outTotals = {};
      live.links.forEach((lk) => {
        const src = origNodeMap[lk.source];
        const tgt = origNodeMap[lk.target];
        if (src && src.type === 'process') {
          const origSrcTotal = toNum(src.mjPerMonth, 1) || 1;
          const ratio = toNum(lk.value, 0) / origSrcTotal;
          const newSrcTotal = procTotals[lk.source] || Math.round(origSrcTotal * elecScale);
          const val = Math.round(newSrcTotal * ratio);
          outTotals[lk.target] = (outTotals[lk.target] || 0) + val;
          const isLoss = tgt && tgt.type === 'loss';
          const isGas = /horno|chimenea|termic/i.test(`${lk.source} ${lk.target}`);
          scaledLinks.push({
            source: lk.source,
            target: lk.target,
            value: val,
            carrier: isGas ? 'gas' : 'electricity',
            isLoss,
            note: lk.label || `${src.name} → ${tgt ? tgt.name : lk.target}`
          });
        }
      });

      const elecMJ = Math.round(kwhMonth * 3.6);
      const gasMJ = Math.round(gasM3Month * 37.26);
      const totalInputMJ = elecMJ + gasMJ;

      const nodes = live.nodes.map((n) => {
        let value = toNum(n.mjPerMonth, 0);
        if (n.type === 'input') value = /gas/i.test(n.id) ? gasMJ : elecMJ;
        else if (n.type === 'process') value = procTotals[n.id] || Math.round(value * elecScale);
        else value = outTotals[n.id] || Math.round(value * elecScale);
        return {
          id: n.id,
          col: colOf(n.type),
          type: n.type,
          label: n.name || n.id,
          sub: n.type === 'useful' ? 'Salida útil verificada' : (n.type === 'loss' ? 'Pérdida energética' : (n.type === 'input' ? 'Portador primario' : 'Proceso / USE')),
          value,
          color: colorOf(n)
        };
      });

      const totalUsefulMJ = nodes.filter((n) => n.type === 'useful').reduce((s, n) => s + n.value, 0);
      const totalLossesMJ = nodes.filter((n) => n.type === 'loss').reduce((s, n) => s + n.value, 0);
      const overallEfficiencyPct = totalInputMJ > 0 ? (totalUsefulMJ / totalInputMJ) * 100 : 58.2;

      return {
        nodes,
        links: scaledLinks,
        totalMJ: totalInputMJ,
        colCount: 3,
        totals: { totalInputMJ, totalUsefulMJ, totalLossesMJ, overallEfficiencyPct }
      };
    }
    return null;
  };

  const recomputeCaseModels = (rerenderAll = false) => {
    const p = STATE.caseParams;
    const kwhMonth = toNum(p.kwhMonth, 38000);
    const gasM3Month = toNum(p.gasM3Month, 2500);
    const employees = toNum(p.employees, 60);
    const areaM2 = toNum(p.areaM2, 3000);
    const shifts = String(p.shifts || '2 turnos (16 h)');
    const elecTariff = toNum(p.elecTariffCOP, 680);
    const gasTariff = toNum(p.gasTariffCOP, 2160);
    const opexPct = toNum(p.energyOpexPct, 15);

    // 1. Physical & Financial Matrix
    const elecMJ = Math.round(kwhMonth * 3.6);
    const gasMJ = Math.round(gasM3Month * 37.26);
    const totalMJ = elecMJ + gasMJ;
    const totalKwhEq = Math.round(totalMJ / 3.6);
    const elecPct = totalMJ > 0 ? (elecMJ / totalMJ) * 100 : 50;
    const gasPct = 100 - elecPct;

    const elecCostCOP = Math.round(kwhMonth * elecTariff);
    const gasCostCOP = Math.round(gasM3Month * gasTariff);
    const totalCostCOP = elecCostCOP + gasCostCOP;
    const elecCostPct = totalCostCOP > 0 ? (elecCostCOP / totalCostCOP) * 100 : 80;
    const gasCostPct = 100 - elecCostPct;

    const elecCO2 = (kwhMonth * 0.164) / 1000;
    const gasCO2 = (gasM3Month * 1.98) / 1000;

    DATA.energyMatrix = [
      {
        id: 'electricity',
        name: 'Electricidad',
        icon: CASE_CONFIG.kwhMonth.icon || '⚡',
        unit: 'kWh/mes',
        quantity: kwhMonth,
        conversionFactor: '3,60 MJ/kWh',
        energyMJ: elecMJ,
        energyPct: elecPct,
        unitCostCOP: elecTariff,
        costCOP: elecCostCOP,
        costPct: elecCostPct,
        co2TonsMonth: elecCO2,
        color: 'var(--cobalt)'
      },
      {
        id: 'naturalGas',
        name: 'Gas Natural',
        icon: CASE_CONFIG.gasM3Month.icon || '🔥',
        unit: 'm³/mes',
        quantity: gasM3Month,
        conversionFactor: '37,26 MJ/m³',
        energyMJ: gasMJ,
        energyPct: gasPct,
        unitCostCOP: gasTariff,
        costCOP: gasCostCOP,
        costPct: gasCostPct,
        co2TonsMonth: gasCO2,
        color: 'var(--amber)'
      }
    ];

    // 2. Update Case Study & propagate back to window.SGEN_TERMS_DATA.caseStudy
    DATA.caseStudy.employees = employees;
    DATA.caseStudy.areaM2 = areaM2;
    DATA.caseStudy.shifts = shifts;
    DATA.caseStudy.energyOpexPct = opexPct;
    DATA.caseStudy.totalMonthlyEnergyMJ = totalMJ;
    DATA.caseStudy.totalMonthlyEnergyKwhEq = totalKwhEq;
    DATA.caseStudy.totalMonthlyCostCOP = totalCostCOP;
    DATA.caseStudy.primaryEnergy = `Electricidad (${fmtNum(kwhMonth)} kWh/mes · ${fmtNum(elecMJ)} MJ/mes)`;
    DATA.caseStudy.secondaryEnergies = `Gas Natural (${fmtNum(gasM3Month)} m³/mes · ${fmtNum(gasMJ)} MJ/mes)`;

    if (window.SGEN_TERMS_DATA && window.SGEN_TERMS_DATA.caseStudy) {
      window.SGEN_TERMS_DATA.caseStudy.employees = employees;
      window.SGEN_TERMS_DATA.caseStudy.areaM2 = areaM2;
      window.SGEN_TERMS_DATA.caseStudy.shifts = shifts;
      window.SGEN_TERMS_DATA.caseStudy.totalMonthlyEnergyMJ = totalMJ;
      window.SGEN_TERMS_DATA.caseStudy.totalMonthlyEnergyKwhEq = totalKwhEq;
      window.SGEN_TERMS_DATA.caseStudy.primaryEnergy = DATA.caseStudy.primaryEnergy;
    }

    // 3. Scale Sankey Flows
    DATA.sankeyModel = computeScaledSankey(kwhMonth, gasM3Month);

    // 4. Scale Pareto Census (preserving carrier shares)
    const elecScale = kwhMonth / 38000;
    const gasScale = gasM3Month / 2500;
    const scaledPareto = BASE_PARETO.map((it) => {
      const gM3 = it.baseGasM3 * gasScale;
      const eKwh = it.baseElecKwh * elecScale;
      const mj = Math.round(gM3 * 37.26 + eKwh * 3.6);
      return {
        ...it,
        gasM3: Math.round(gM3),
        elecKwh: Math.round(eKwh),
        energyMJ: mj
      };
    }).sort((a, b) => b.energyMJ - a.energyMJ);

    const pTotal = scaledPareto.reduce((s, x) => s + x.energyMJ, 0) || 1;
    let runPct = 0;
    scaledPareto.forEach((x) => {
      x.sharePct = (x.energyMJ / pTotal) * 100;
      const prev = runPct;
      runPct += x.sharePct;
      x.cumulativePct = Math.min(100, runPct);
      x.isUSE = prev < 80;
    });
    DATA.pareto = { items: scaledPareto, totalMJ: pTotal };

    // 5. Scale LBEn Regression Datasets so mean == new kwhMonth & gasM3Month (preserving R² & shape)
    const scaleCarrierReg = (baseReg, targetMean, tariff) => {
      const baseMean = baseReg.monthlyData.reduce((s, d) => s + d.actual, 0) / baseReg.monthlyData.length;
      const factor = baseMean > 0 ? targetMean / baseMean : 1;
      return {
        ...baseReg,
        m: baseReg.m * factor,
        e0: baseReg.e0 * factor,
        tariffCOP: tariff,
        monthlyData: baseReg.monthlyData.map((d) => ({
          month: d.month,
          production: d.production,
          actual: d.actual * factor
        }))
      };
    };

    DATA.regression.electricity = scaleCarrierReg(BASE_REGRESSION.electricity, kwhMonth, elecTariff);
    DATA.regression.naturalGas = scaleCarrierReg(BASE_REGRESSION.naturalGas, gasM3Month, gasTariff);

    // Clear Monte Carlo points when base consumption scales so series stays synchronized
    STATE.monteCarloActive = { electricity: false, naturalGas: false };
    STATE.monteCarloPoints = { electricity: null, naturalGas: null };
    STATE.monteCarloR2 = { electricity: null, naturalGas: null };
    document.getElementById('btn-reset-monte-carlo')?.classList.add('is-hidden');

    // 6. Scale estimated annual savings in summaryMetrics for Vista 4 & Vista 5
    const targetSavPct = toNum(BASE_SUMMARY_METRICS.targetSavingsPct, 16.4);
    DATA.summaryMetrics.estimatedAnnualSavingsCOP = Math.round(totalCostCOP * 12 * (targetSavPct / 100));
    DATA.summaryMetrics.estimatedAnnualEnergySavedMJ = Math.round(totalMJ * 12 * (targetSavPct / 100));
    DATA.summaryMetrics.estimatedCO2AvoidedTonsYr = Number(((elecCO2 + gasCO2) * 12 * (targetSavPct / 100)).toFixed(1));

    if (rerenderAll) {
      renderTelemetryRibbon();
      renderHeroLiveStats();
      renderConfiguratorLiveFooter();
      renderCaseProfile();
      renderPlantSchematics();
      renderProcessesGrid();
      renderEnergyMatrix();
      renderSankey();
      renderPareto();
      renderSimulator(true);
      renderGapsSummaryKpis();
      updateContextPills();
      renderTop3ExecutiveBanner();
      syncLeakCalcWithCase();
    }
  };

  const updateContextPills = () => {
    const p = STATE.caseParams;
    const txt = `⚡ ${fmtNum(p.kwhMonth)} kWh · 🔥 ${fmtNum(p.gasM3Month)} m³ · 👥 ${p.employees}`;
    const labPill = document.getElementById('lab-case-context-pill');
    const v4Pill = document.getElementById('vista4-context-pill');
    if (labPill) labPill.textContent = txt;
    if (v4Pill) v4Pill.textContent = txt;
  };

  /* ------------------------------------------------------------------------
     6. GLOBAL SHELL: THEME, TABS (6 VIEWS), KEYBOARD SHORTCUTS, TOUR
  ------------------------------------------------------------------------ */
  const VALID_VIEWS = ['vista-1', 'vista-2', 'vista-3', 'vista-4', 'vista-5', 'vista-6'];

  const checkDataHealth = () => {
    const banner = document.getElementById('data-status-banner');
    if (!banner) return;
    const warnings = [];
    if (!window.SGEN_TERMS_DATA || !DATA.terms.length) warnings.push('data/terms-data.js');
    if (!window.SGEN_GAPS_DATA || !DATA.gapChecklist.length) warnings.push('data/gaps-and-engineering-data.js');
    if (warnings.length) {
      banner.textContent = `Aviso: no se detectaron ${warnings.join(' y ')}. Usando modelos de respaldo.`;
      banner.classList.remove('is-hidden');
    }
  };

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    const lbl = document.getElementById('theme-label');
    if (lbl) lbl.textContent = theme === 'dark' ? 'Papel Claro' : 'Oscuro Industrial';
  };

  const toggleTheme = () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('sgen-theme', next);
    showToast(`Tema visual: ${next === 'dark' ? 'Oscuro Industrial' : 'Papel Claro'}`);
  };

  const initTheme = () => {
    const saved = localStorage.getItem('sgen-theme');
    applyTheme(saved === 'light' ? 'light' : 'dark');
    document.getElementById('btn-theme-toggle')?.addEventListener('click', toggleTheme);
  };

  const initHeaderActions = () => {
    const ribbon = document.getElementById('telemetry-ribbon');
    const btnRibbon = document.getElementById('btn-toggle-ribbon');
    btnRibbon?.addEventListener('click', () => {
      const collapsed = ribbon.classList.toggle('is-collapsed');
      btnRibbon.setAttribute('aria-expanded', String(!collapsed));
    });
    document.getElementById('btn-print')?.addEventListener('click', () => window.print());
    document.getElementById('btn-print-from-manual')?.addEventListener('click', () => window.print());
    document.getElementById('btn-shortcuts-modal')?.addEventListener('click', () => toggleShortcutsModal(true));
    document.getElementById('btn-open-shortcuts-from-manual')?.addEventListener('click', () => toggleShortcutsModal(true));
    document.getElementById('btn-close-shortcuts')?.addEventListener('click', () => toggleShortcutsModal(false));
    document.getElementById('btn-ok-shortcuts')?.addEventListener('click', () => toggleShortcutsModal(false));
    document.getElementById('shortcuts-modal-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'shortcuts-modal-backdrop') toggleShortcutsModal(false);
    });
    document.getElementById('btn-start-tour-header')?.addEventListener('click', () => startGuidedTour());
    document.getElementById('btn-start-tour-manual')?.addEventListener('click', () => startGuidedTour());
    document.getElementById('btn-start-tour-from-modal')?.addEventListener('click', () => {
      toggleShortcutsModal(false);
      startGuidedTour();
    });
  };

  const toggleShortcutsModal = (show) => {
    const backdrop = document.getElementById('shortcuts-modal-backdrop');
    if (!backdrop) return;
    const isHidden = backdrop.classList.contains('is-hidden');
    const nextShow = show !== undefined ? show : isHidden;
    backdrop.classList.toggle('is-hidden', !nextShow);
    backdrop.setAttribute('aria-hidden', String(!nextShow));
    syncOverlayLock();
  };

  const initKeyboardShortcuts = () => {
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName || '').toLowerCase();
      const isInput = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable;

      if (e.key === 'Escape') {
        closeTermDrawer();
        closeProcessDrawer();
        toggleShortcutsModal(false);
        stopGuidedTour();
        return;
      }
      if (isInput || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        toggleShortcutsModal();
        return;
      }
      if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        toggleTheme();
        return;
      }
      if (e.key >= '1' && e.key <= '6') {
        e.preventDefault();
        const viewId = `vista-${e.key}`;
        switchView(viewId, true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  };

  const renderTelemetryRibbon = () => {
    const grid = document.getElementById('telemetry-grid');
    if (!grid) return;
    const cs = DATA.caseStudy;
    const elec = DATA.energyMatrix[0];
    const gas = DATA.energyMatrix[1];
    const readiness = toNum(DATA.summaryMetrics.overallReadinessPct, 6.5);

    const cells = [
      { label: `${CASE_CONFIG.kwhMonth.icon} Electricidad`, val: `${fmtNum(elec.quantity)} kWh/mes`, sub: `${fmtNum(elec.energyMJ)} MJ (${fmtPct(elec.energyPct)})`, accent: '' },
      { label: `${CASE_CONFIG.gasM3Month.icon} Gas Natural`, val: `${fmtNum(gas.quantity)} m³/mes`, sub: `${fmtNum(gas.energyMJ)} MJ (${fmtPct(gas.energyPct)})`, accent: 'accent-amber' },
      { label: 'Balance Total', val: `${fmtNum(cs.totalMonthlyEnergyMJ)} MJ/mes`, sub: `${fmtNum(cs.totalMonthlyEnergyKwhEq)} kWh-eq`, accent: 'accent-emerald' },
      { label: `${CASE_CONFIG.employees.icon} Planta`, val: `${cs.employees} emp. · ${fmtNum(cs.areaM2)} m²`, sub: cs.shifts, accent: 'accent-violet' },
      { label: 'Gasto Energético', val: fmtCOP(cs.totalMonthlyCostCOP, true), sub: `${cs.energyOpexPct}% del OPEX`, accent: 'accent-crimson' },
      { label: 'Madurez SGEn', val: `${fmtNum(readiness, 1)}%`, sub: `Meta ahorro: -${fmtNum(DATA.summaryMetrics.targetSavingsPct, 1)}%`, accent: 'accent-emerald' }
    ];

    grid.innerHTML = cells.map((c) => `
      <div class="telemetry-cell ${c.accent}">
        <span class="telemetry-label">${esc(c.label)}</span>
        <span class="telemetry-val">${esc(c.val)}</span>
        <span class="telemetry-sub">${esc(c.sub)}</span>
      </div>
    `).join('');
  };

  const switchView = (viewId, updateHash = true) => {
    if (!VALID_VIEWS.includes(viewId)) viewId = 'vista-1';
    STATE.activeView = viewId;

    document.querySelectorAll('.nav-tab').forEach((tab) => {
      const active = tab.dataset.view === viewId;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    document.querySelectorAll('.view-panel').forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === viewId);
    });

    if (updateHash && window.location.hash !== `#v=${viewId}`) {
      history.replaceState(null, '', `#v=${viewId}`);
    }
    hideTooltip();
  };

  const initTabs = () => {
    const parseHashView = () => {
      const raw = window.location.hash.replace(/^#/, '').replace(/^v=/, '');
      return VALID_VIEWS.includes(raw) ? raw : null;
    };

    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        switchView(tab.dataset.view, true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    const initialView = parseHashView();
    if (initialView) {
      switchView(initialView, true);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    window.addEventListener('hashchange', () => {
      const h = parseHashView();
      if (h) {
        switchView(h, false);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    });
  };

  /* Guided 6-Step Interactive Tour */
  const TOUR_STEPS = [
    {
      view: 'vista-1',
      selector: '#case-configurator-section',
      title: '1. Configurador Interactivo del Caso',
      desc: 'Mueve los sliders, aplica presets o genera un caso aleatorio: toda la plataforma (Sankey, Pareto, LBEn y ahorros) se recalcula en tiempo real.'
    },
    {
      view: 'vista-1',
      selector: '#sankey-diagram-stage',
      title: '2. Diagrama Sankey Energético',
      desc: 'Filtra por electricidad, gas o pérdidas y haz clic en cualquier banda para inspeccionar su flujo en MJ/mes y kWh-eq.'
    },
    {
      view: 'vista-2',
      selector: '#terms-explorer-container',
      title: '3. Mosaico Visual de 55 Términos ISO',
      desc: 'Tarjetas ultra-compactas con icono y concepto rápido. Haz clic en cualquiera para abrir la ficha doctoral completa y saltar al término par.'
    },
    {
      view: 'vista-3',
      selector: '#lab-simulator-section',
      title: '4. Laboratorio LBEn · IB100 · CUSUM',
      desc: 'Alterna entre ⚡ Electricidad y 🔥 Gas, ajusta ΔE₀/Δm o pulsa "Monte Carlo" para simular series aleatorias históricas (±10–18%).'
    },
    {
      view: 'vista-4',
      selector: '#gaps-checklist-container',
      title: '5. Checklist Interactivo de 27 Cláusulas',
      desc: 'Haz clic sobre el estado de cualquier cláusula para cambiar su cumplimiento y ver animarse en vivo el radar de madurez y los KPIs.'
    },
    {
      view: 'vista-5',
      selector: '#top3-dossier-container',
      title: '6. Top 3 Brechas & Planes de Acción',
      desc: 'Explora la hoja de ruta visual en 5 pasos con presupuestos, cronogramas, calculadora de fugas e incentivos tributarios UPME.'
    }
  ];

  const clearTourHighlights = () => {
    document.querySelectorAll('.tour-highlight-target').forEach((el) => el.classList.remove('tour-highlight-target'));
  };

  const renderTourStep = () => {
    const pop = document.getElementById('tour-popover');
    if (!pop || !STATE.tourActive) return;

    clearTourHighlights();
    const step = TOUR_STEPS[STATE.tourStep];
    if (!step) {
      stopGuidedTour();
      return;
    }

    if (STATE.activeView !== step.view) {
      switchView(step.view, true);
    }

    document.getElementById('tour-step-badge').textContent = `PASO ${STATE.tourStep + 1} / ${TOUR_STEPS.length}`;
    document.getElementById('tour-title').textContent = step.title;
    document.getElementById('tour-desc').textContent = step.desc;
    document.getElementById('tour-progress-fill').style.width = `${((STATE.tourStep + 1) / TOUR_STEPS.length) * 100}%`;

    const prevBtn = document.getElementById('btn-tour-prev');
    const nextBtn = document.getElementById('btn-tour-next');
    if (prevBtn) prevBtn.disabled = STATE.tourStep === 0;
    if (nextBtn) nextBtn.textContent = STATE.tourStep === TOUR_STEPS.length - 1 ? 'Finalizar ✓' : 'Siguiente →';

    pop.classList.remove('is-hidden');

    window.setTimeout(() => {
      const target = document.querySelector(step.selector);
      if (target) {
        target.classList.add('tour-highlight-target');
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);
  };

  const startGuidedTour = () => {
    STATE.tourActive = true;
    STATE.tourStep = 0;
    renderTourStep();
  };

  const stopGuidedTour = () => {
    STATE.tourActive = false;
    clearTourHighlights();
    document.getElementById('tour-popover')?.classList.add('is-hidden');
  };

  const bindTourControls = () => {
    document.getElementById('btn-tour-close')?.addEventListener('click', stopGuidedTour);
    document.getElementById('btn-tour-prev')?.addEventListener('click', () => {
      if (STATE.tourStep > 0) {
        STATE.tourStep -= 1;
        renderTourStep();
      }
    });
    document.getElementById('btn-tour-next')?.addEventListener('click', () => {
      if (STATE.tourStep < TOUR_STEPS.length - 1) {
        STATE.tourStep += 1;
        renderTourStep();
      } else {
        stopGuidedTour();
        showToast('Tour guiado completado. ¡Explora libremente la plataforma!');
      }
    });
  };

  /* ------------------------------------------------------------------------
     7. VISTA 1: HERO, INTERACTIVE CONFIGURATOR, PROCESSES, MATRIX & SANKEY
  ------------------------------------------------------------------------ */
  const renderVista1 = () => {
    renderHeroLiveStats();
    bindHeroActions();
    renderCaseConfigurator();
    renderCaseProfile();
    renderPlantSchematics();
    renderProcessesGrid();
    renderEnergyMatrix();
    renderSankey();
    bindSankeyFilters();
  };

  const renderHeroLiveStats = () => {
    const el = document.getElementById('hero-live-stats');
    if (!el) return;
    const cs = DATA.caseStudy;
    const eff = DATA.sankeyModel?.totals?.overallEfficiencyPct ?? 58.2;
    el.innerHTML = `
      <div class="hero-stat-pill">
        <span class="hero-stat-label">Balance Mensual</span>
        <span class="hero-stat-val">${fmtNum(cs.totalMonthlyEnergyMJ)} MJ</span>
        <span class="hero-stat-sub">${fmtNum(cs.totalMonthlyEnergyKwhEq)} kWh-eq/mes</span>
      </div>
      <div class="hero-stat-pill">
        <span class="hero-stat-label">Factura Energética</span>
        <span class="hero-stat-val">${fmtCOP(cs.totalMonthlyCostCOP, true)}</span>
        <span class="hero-stat-sub">${cs.energyOpexPct}% del OPEX operativo</span>
      </div>
      <div class="hero-stat-pill">
        <span class="hero-stat-label">Eficiencia Global</span>
        <span class="hero-stat-val">${fmtPct(eff, 1)}</span>
        <span class="hero-stat-sub">${fmtPct(100 - eff, 1)} pérdidas evitables</span>
      </div>
      <div class="hero-stat-pill">
        <span class="hero-stat-label">Ahorro Potencial</span>
        <span class="hero-stat-val">${fmtCOP(DATA.summaryMetrics.estimatedAnnualSavingsCOP, true)}</span>
        <span class="hero-stat-sub">${fmtNum(DATA.summaryMetrics.estimatedCO2AvoidedTonsYr, 1)} tCO₂/año</span>
      </div>
    `;
  };

  const bindHeroActions = () => {
    document.getElementById('btn-hero-simulate')?.addEventListener('click', () => {
      document.getElementById('case-configurator-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    document.getElementById('btn-hero-tour')?.addEventListener('click', () => startGuidedTour());
  };

  const formatParamVal = (key, val, cfg) => {
    if (cfg.type === 'select') return String(val);
    if (key.includes('Tariff')) return `$${fmtNum(val, 0)}`;
    if (cfg.unit === '%') return `${fmtNum(val, 0)}%`;
    return fmtNum(val, 0);
  };

  const getMatchingPresetId = () => {
    const p = STATE.caseParams;
    const found = SIMULATION_PRESETS.find((pr) =>
      Object.entries(pr.params).every(([k, v]) => String(p[k]) === String(v))
    );
    return found ? found.id : null;
  };

  const renderPresetsBar = () => {
    const bar = document.getElementById('simulation-presets-bar');
    if (!bar) return;
    const activeId = getMatchingPresetId();
    bar.innerHTML = `
      <span class="presets-label">Escenarios:</span>
      ${SIMULATION_PRESETS.map((pr) => `
        <button
          type="button"
          class="preset-chip ${activeId === pr.id ? 'is-active' : ''}"
          data-preset-id="${esc(pr.id)}"
          data-info-title="${esc(pr.label)}"
          data-info-tip="${esc(pr.description)}"
        >
          <span>${esc(pr.icon)}</span>
          <span>${esc(pr.label)}</span>
        </button>
      `).join('')}
      ${!activeId ? `<span class="pill pill-violet mono" style="margin-left:auto">Escenario Personalizado</span>` : ''}
    `;

    bar.querySelectorAll('[data-preset-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pr = SIMULATION_PRESETS.find((x) => x.id === btn.dataset.presetId);
        if (!pr) return;
        applyCaseParams({ ...pr.params }, `Preset aplicado: ${pr.label}`);
      });
    });
  };

  const renderConfiguratorSliders = () => {
    const grid = document.getElementById('config-sliders-grid');
    if (!grid) return;

    grid.innerHTML = Object.entries(CASE_CONFIG).map(([key, cfg]) => {
      const val = STATE.caseParams[key];
      const isSelect = cfg.type === 'select';
      return `
        <div class="param-card" data-param-card="${esc(key)}">
          <div class="param-card-top">
            <div class="param-title-wrap">
              <span class="param-icon">${esc(cfg.icon || '⚙️')}</span>
              <label class="param-label" for="cfg-${esc(key)}">${esc(cfg.label)}</label>
            </div>
            <button type="button" class="info-badge" data-info-title="${esc(cfg.label)}" data-info-tip="${esc(cfg.description || '')}" aria-label="Info ${esc(cfg.label)}">ⓘ</button>
          </div>
          ${isSelect ? `
            <select id="cfg-${esc(key)}" class="select-input mono" data-cfg-key="${esc(key)}">
              ${(cfg.options || []).map((opt) => `<option value="${esc(opt)}" ${String(val) === String(opt) ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
            </select>
          ` : `
            <div class="param-value-row">
              <span class="param-value" id="cfg-val-${esc(key)}">${esc(formatParamVal(key, val, cfg))}</span>
              <span class="param-unit">${esc(cfg.unit || '')}</span>
            </div>
            <input
              type="range"
              id="cfg-${esc(key)}"
              class="range-slider ${key.includes('kwh') ? 'range-cobalt' : (key.includes('Opex') ? 'range-emerald' : '')}"
              data-cfg-key="${esc(key)}"
              min="${cfg.min}"
              max="${cfg.max}"
              step="${cfg.step || 1}"
              value="${val}"
            />
            <div class="param-bounds">
              <span>${fmtNum(cfg.min)}</span>
              <span>${fmtNum(cfg.max)}</span>
            </div>
          `}
        </div>
      `;
    }).join('');

    grid.querySelectorAll('[data-cfg-key]').forEach((input) => {
      const key = input.dataset.cfgKey;
      const cfg = CASE_CONFIG[key];
      const onChange = () => {
        STATE.caseParams[key] = cfg.type === 'select' ? input.value : toNum(input.value, cfg.default);
        const readout = document.getElementById(`cfg-val-${key}`);
        if (readout) readout.textContent = formatParamVal(key, STATE.caseParams[key], cfg);
        renderPresetsBar();
        recomputeCaseModels(true);
      };
      input.addEventListener('input', onChange);
      input.addEventListener('change', onChange);
    });
  };

  const renderConfiguratorLiveFooter = () => {
    const el = document.getElementById('config-live-footer');
    if (!el) return;
    const cs = DATA.caseStudy;
    const mtx = DATA.energyMatrix;
    const elec = mtx.find((r) => r.id === 'electricity');
    const gas = mtx.find((r) => r.id === 'naturalGas');
    const totalCO2 = mtx.reduce((s, r) => s + r.co2TonsMonth, 0);
    const intensity = cs.areaM2 > 0 ? cs.totalMonthlyEnergyKwhEq / cs.areaM2 : 0;
    const perEmp = cs.employees > 0 ? cs.totalMonthlyEnergyKwhEq / cs.employees : 0;

    const eQty = elec ? toNum(elec.quantity) : 0;
    const eMJ = elec ? toNum(elec.energyMJ) : 0;
    const eTar = elec ? toNum(elec.unitCostCOP) : 0;
    const gQty = gas ? toNum(gas.quantity) : 0;
    const gMJ = gas ? toNum(gas.energyMJ) : 0;
    const gTar = gas ? toNum(gas.unitCostCOP) : 0;

    const factE = eQty > 0 ? eMJ / eQty : 3.6;
    const factG = gQty > 0 ? gMJ / gQty : 37.26;

    const chips = [
      {
        key: 'energiaTotal',
        icon: '🔋',
        label: 'Energía Total',
        value: `<span class="live-metric-v text-cobalt">${fmtNum(cs.totalMonthlyEnergyMJ)} <small>MJ/mes</small></span>`,
        formula: 'E<sub>total</sub> = Σ (C<sub>i</sub> × f<sub>i</sub>)',
        equation: `(${fmtNum(eQty)} kWh × ${fmtNum(factE, 2)}) + (${fmtNum(gQty)} m³ × ${fmtNum(factG, 2)}) = ${fmtNum(cs.totalMonthlyEnergyMJ)} MJ`,
        coeffs: [
          { sym: 'C<sub>i</sub>', desc: 'consumo del portador i' },
          { sym: 'f<sub>i</sub>', desc: 'factor de conversión a MJ' }
        ],
        tip: `Suma de todos los portadores energéticos convertidos a una unidad común (MJ).

E = (${fmtNum(eQty)} kWh × ${fmtNum(factE, 2)} MJ/kWh) + (${fmtNum(gQty)} m³ × ${fmtNum(factG, 2)} MJ/m³)
E = ${fmtNum(eMJ)} + ${fmtNum(gMJ)} = ${fmtNum(cs.totalMonthlyEnergyMJ)} MJ/mes

Factores de conversión: 1 kWh = 3,6 MJ · 1 m³ de gas natural = 37,26 MJ.`
      },
      {
        key: 'equivalencia',
        icon: '🔄',
        label: 'Equivalencia',
        value: `<span class="live-metric-v">${fmtNum(cs.totalMonthlyEnergyKwhEq)} <small>kWh-eq</small></span>`,
        formula: 'E<sub>eq</sub> = E<sub>total</sub> ÷ 3,6',
        equation: `${fmtNum(cs.totalMonthlyEnergyMJ)} MJ ÷ 3,6 = ${fmtNum(cs.totalMonthlyEnergyKwhEq)} kWh-eq`,
        coeffs: [
          { sym: 'E<sub>total</sub>', desc: 'energía total en MJ' },
          { sym: '3,6', desc: 'MJ que equivale a 1 kWh' }
        ],
        tip: `Expresa la energía total en kilovatios-hora equivalentes para comparar portadores con una misma base eléctrica.

Eeq = Etotal ÷ 3,6 = ${fmtNum(cs.totalMonthlyEnergyMJ)} ÷ 3,6 = ${fmtNum(cs.totalMonthlyEnergyKwhEq)} kWh-eq/mes

Equivalencia termodinámica: 1 kWh = 3,6 MJ.`
      },
      {
        key: 'costo',
        icon: '💰',
        label: 'Costo Mensual',
        value: `<span class="live-metric-v text-amber">${fmtCOP(cs.totalMonthlyCostCOP, true)}</span>`,
        formula: 'C = Σ (C<sub>i</sub> × tarifa<sub>i</sub>)',
        equation: `(${fmtNum(eQty)} kWh × $${fmtNum(eTar)}) + (${fmtNum(gQty)} m³ × $${fmtNum(gTar)}) = ${fmtCOP(cs.totalMonthlyCostCOP, true)}`,
        coeffs: [
          { sym: 'C<sub>i</sub>', desc: 'consumo del portador i' },
          { sym: 'tarifa<sub>i</sub>', desc: 'precio unitario del portador i' }
        ],
        tip: `Facturación energética mensual sumando cada portador por su tarifa.

C = (${fmtNum(eQty)} kWh × $${fmtNum(eTar)}/kWh) + (${fmtNum(gQty)} m³ × $${fmtNum(gTar)}/m³)
C = ${fmtCOP(elec ? elec.costCOP : 0)} + ${fmtCOP(gas ? gas.costCOP : 0)} = ${fmtCOP(cs.totalMonthlyCostCOP)}/mes

Las tarifas se pueden ajustar en los controles del configurador.`
      },
      {
        key: 'intensidadArea',
        icon: '📐',
        label: 'Intensidad Área',
        value: `<span class="live-metric-v text-emerald">${fmtNum(intensity, 1)} <small>kWh-eq/m²</small></span>`,
        formula: 'I = E<sub>eq</sub> ÷ Área',
        equation: `${fmtNum(cs.totalMonthlyEnergyKwhEq)} kWh-eq ÷ ${fmtNum(cs.areaM2)} m² = ${fmtNum(intensity, 1)} kWh-eq/m²`,
        coeffs: [
          { sym: 'E<sub>eq</sub>', desc: 'energía equivalente en kWh-eq' },
          { sym: 'Área', desc: 'superficie construida en m²' }
        ],
        tip: `Densidad energética por metro cuadrado construido.

I = Eeq ÷ Área = ${fmtNum(cs.totalMonthlyEnergyKwhEq)} ÷ ${fmtNum(cs.areaM2)} m² = ${fmtNum(intensity, 1)} kWh-eq/m²/mes

Permite comparar la demanda energética entre plantas de similar actividad.`
      },
      {
        key: 'huella',
        icon: '🌍',
        label: 'Huella de Carbono',
        value: `<span class="live-metric-v text-crimson">${fmtNum(totalCO2, 2)} <small>tCO₂e/mes</small></span>`,
        formula: 'HC = Σ (C<sub>i</sub> × FE<sub>i</sub>) ÷ 1.000',
        equation: `(${fmtNum((elec ? elec.co2TonsMonth * 1000 : 0))} + ${fmtNum((gas ? gas.co2TonsMonth * 1000 : 0))}) kg ÷ 1.000 = ${fmtNum(totalCO2, 2)} t`,
        coeffs: [
          { sym: 'C<sub>i</sub>', desc: 'consumo del portador i' },
          { sym: 'FE<sub>i</sub>', desc: 'factor de emisión del portador i' },
          { sym: '1.000', desc: 'kg que equivalen a 1 tonelada' }
        ],
        tip: `Emisiones equivalentes de CO₂ asociadas al consumo energético mensual.

HC = (${fmtNum(eQty)} kWh × 0,164 kgCO₂/kWh + ${fmtNum(gQty)} m³ × 1,98 kgCO₂/m³) ÷ 1000
HC = (${fmtNum((elec ? elec.co2TonsMonth * 1000 : 0))} + ${fmtNum((gas ? gas.co2TonsMonth * 1000 : 0))}) kgCO₂ ÷ 1000 = ${fmtNum(totalCO2, 2)} tCO₂e/mes

Factor de emisión de la electricidad: 0,164 kgCO₂/kWh · Factor de emisión del gas natural: 1,98 kgCO₂/m³.`
      },
      {
        key: 'energiaEmpleado',
        icon: '👤',
        label: 'Energía por Empleado',
        value: `<span class="live-metric-v text-violet">${fmtNum(perEmp, 0)} <small>kWh-eq/emp</small></span>`,
        formula: 'E<sub>emp</sub> = E<sub>eq</sub> ÷ N',
        equation: `${fmtNum(cs.totalMonthlyEnergyKwhEq)} kWh-eq ÷ ${fmtNum(cs.employees)} emp = ${fmtNum(perEmp, 0)} kWh-eq/emp`,
        coeffs: [
          { sym: 'E<sub>eq</sub>', desc: 'energía equivalente en kWh-eq' },
          { sym: 'N', desc: 'número de empleados' }
        ],
        tip: `Intensidad energética por trabajador.

Eemp = Eeq ÷ N = ${fmtNum(cs.totalMonthlyEnergyKwhEq)} ÷ ${fmtNum(cs.employees)} empleados = ${fmtNum(perEmp, 0)} kWh-eq/empleado/mes

Varía con el tamaño de la plantilla y el régimen de turnos.`
      }
    ];

    el.innerHTML = chips.map((c) => `
      <div class="live-metric-chip live-metric-${c.key}">
        <div class="live-metric-head">
          <span class="live-metric-icon" aria-hidden="true">${c.icon}</span>
          <span class="live-metric-k">${c.label}</span>
          <button type="button" class="info-badge" data-info-title="${esc(c.label)}" data-info-tip="${esc(c.tip)}" aria-label="Fórmula y detalle de ${esc(c.label)}">ⓘ</button>
        </div>
        ${c.value}
        <div class="live-metric-formula">${c.formula}</div>
        ${c.equation ? `<div class="live-metric-equation">${c.equation}</div>` : ''}
        <ul class="live-metric-coeffs">
          ${c.coeffs.map((k) => `<li><b>${k.sym}</b> = ${esc(k.desc)}</li>`).join('')}
        </ul>
      </div>
    `).join('');
  };

  const applyCaseParams = (nextParams, toastMsg) => {
    STATE.caseParams = { ...STATE.caseParams, ...nextParams };
    renderPresetsBar();
    renderConfiguratorSliders();
    recomputeCaseModels(true);
    if (toastMsg) showToast(toastMsg);
  };

  const renderCaseConfigurator = () => {
    renderPresetsBar();
    renderConfiguratorSliders();
    renderConfiguratorLiveFooter();

    document.getElementById('btn-random-case')?.addEventListener('click', () => {
      STATE.randomSeed += 137;
      const rand = mulberry32(STATE.randomSeed);
      const next = {};
      Object.entries(CASE_CONFIG).forEach(([key, cfg]) => {
        if (cfg.type === 'select' && Array.isArray(cfg.options)) {
          next[key] = cfg.options[Math.floor(rand() * cfg.options.length)];
        } else {
          const steps = Math.max(1, Math.floor((cfg.max - cfg.min) / (cfg.step || 1)));
          const pickStep = Math.floor(rand() * (steps + 1));
          next[key] = cfg.min + pickStep * (cfg.step || 1);
        }
      });
      applyCaseParams(next, `🎲 Caso aleatorio generado (semilla #${STATE.randomSeed})`);
    });

    document.getElementById('btn-reset-case')?.addEventListener('click', () => {
      applyCaseParams({ ...BASE_PARAMS }, '↺ Caso Base restablecido (38.000 kWh · 2.500 m³)');
    });
  };

  const renderCaseProfile = () => {
    const el = document.getElementById('case-profile-container');
    if (!el) return;
    const cs = DATA.caseStudy;
    const readiness = toNum(DATA.summaryMetrics.overallReadinessPct, 5.6);

    // Live values for the scenario-driven structural gaps
    const kwh = toNum(STATE.caseParams.kwhMonth);
    const gasM3 = toNum(STATE.caseParams.gasM3Month);
    const totalMJ = toNum(cs.totalMonthlyEnergyMJ);
    const totalKwhEq = toNum(cs.totalMonthlyEnergyKwhEq);
    const emp = toNum(cs.employees);
    const shiftsLabel = String(cs.shifts || '').toLowerCase();
    const area = toNum(cs.areaM2);
    const nProc = (DATA.caseStudy.processes || []).length;
    const cost = toNum(cs.totalMonthlyCostCOP);
    const perEmp = emp > 0 ? totalKwhEq / emp : 0;

    const starterGaps = [
      {
        title: 'Sin política energética ni gobernanza',
        detail: `${fmtNum(emp)} empleados operando en ${shiftsLabel} sin política formal, sin gestor energético ni comité de energía asignados.`
      },
      {
        title: 'Sin revisión energética ni USE identificados',
        detail: `Los ${fmtNum(kwh)} kWh/mes y ${fmtNum(gasM3)} m³/mes (${fmtNum(totalMJ)} MJ/mes) se reparten entre ${nProc} procesos sin desagregación por uso significativo de energía.`
      },
      {
        title: 'Registros agregados sin submedición',
        detail: `Solo facturación global (${fmtNum(kwh)} kWh y ${fmtNum(gasM3)} m³); ${fmtNum(area)} m² y ${shiftsLabel} sin medición por área, turno o equipo.`
      },
      {
        title: 'Sin IDEn, LBEn ni metas energéticas',
        detail: `No existe línea base normalizada ni indicadores: el consumo de ${fmtNum(totalKwhEq)} kWh-eq/mes (${fmtNum(perEmp, 0)} kWh-eq/empleado) no se compara con referencia alguna.`
      },
      {
        title: 'Personal no capacitado ni control operacional',
        detail: `${fmtNum(emp)} trabajadores en ${shiftsLabel} sin formación en eficiencia; un gasto de ${fmtCOP(cost, true)}/mes (${fmtNum(cs.energyOpexPct)}% del OPEX) sin acciones correctivas documentadas.`
      }
    ];

    el.innerHTML = `
      <div class="card">
        <div class="ficha-header">
          <div>
            <span class="eyebrow mono">FICHA TÉCNICA ACTIVA</span>
            <h3 class="ficha-title">${esc(cs.name)}</h3>
          </div>
          <span class="pill pill-cobalt mono">${esc(cs.sector.split('(')[0].trim())}</span>
        </div>
        <div class="ficha-meta-grid">
          <div class="ficha-kv">
            <span class="ficha-k">Operación</span>
            <span class="ficha-v">${esc(cs.shifts)} · ${fmtNum(cs.employees)} emp.</span>
          </div>
          <div class="ficha-kv">
            <span class="ficha-k">Nave Industrial</span>
            <span class="ficha-v mono">${fmtNum(cs.areaM2)} m²</span>
          </div>
          <div class="ficha-kv">
            <span class="ficha-k">⚡ Eléctrico</span>
            <span class="ficha-v mono">${fmtNum(STATE.caseParams.kwhMonth)} kWh/mes</span>
          </div>
          <div class="ficha-kv">
            <span class="ficha-k">🔥 Gas Natural</span>
            <span class="ficha-v mono">${fmtNum(STATE.caseParams.gasM3Month)} m³/mes</span>
          </div>
          <div class="ficha-kv">
            <span class="ficha-k">Gasto / OPEX</span>
            <span class="ficha-v mono text-amber">${fmtCOP(cs.totalMonthlyCostCOP, true)}/mes (${cs.energyOpexPct}% OPEX)</span>
          </div>
          <div class="ficha-kv">
            <span class="ficha-k">Madurez SGEn</span>
            <span class="ficha-v mono ${readiness >= 50 ? 'text-emerald' : 'text-crimson'}">${fmtNum(readiness, 1)}% ISO 50001</span>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="ficha-header">
          <div>
            <span class="eyebrow mono">DIAGNÓSTICO INICIAL PRE-SGEn · ESCENARIO ACTIVO</span>
            <h3 class="ficha-title">5 Brechas Estructurales de Partida</h3>
          </div>
          <span class="pill pill-amber mono">${esc(cs.shifts.split('(')[0].trim())} · ${fmtNum(cs.employees)} emp.</span>
        </div>
        <div class="situation-chips">
          ${starterGaps.map((gap, idx) => `
            <div class="situation-item">
              <span class="situation-idx">0${idx + 1}</span>
              <div class="situation-body">
                <span class="situation-title">${esc(gap.title)}</span>
                <span class="situation-detail">${esc(gap.detail)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  };

  /* ------------------------------------------------------------------------
     PROCESO → PERFIL ENERGÉTICO (drawer) + RESALTADO EN SANKEY
  ------------------------------------------------------------------------ */
  const PROC_SANKEY_NODE = {
    corte_prensado: 'prensas',
    soldadura: 'soldadura',
    tratamiento_termico: 'hornos',
    aire_comprimido: 'aireComprimido',
    ensamble_embalaje: 'ensamble'
  };

  const PROCESS_PROFILES = {
    corte_prensado: {
      icon: '🔧',
      variables: ['Tiempo en vacío entre lotes', 'Presión hidráulica de trabajo', 'Ciclos por hora y carga por golpe', 'Estado de aceite y sellos'],
      opportunities: [
        { name: 'Apagado automático en vacío > 10 min', pct: 12 },
        { name: 'Redimensionar motores sobredimensionados a IE3/IE4', pct: 6 },
        { name: 'Mantenimiento hidráulico y corrección de fugas', pct: 3 }
      ]
    },
    soldadura: {
      icon: '🤖',
      variables: ['Factor de potencia (cos φ)', 'Distorsión armónica (THD)', 'Duty cycle y tiempo de arco', 'Presión de aire en soplete'],
      opportunities: [
        { name: 'Banco de condensadores + filtro de armónicos', pct: 8 },
        { name: 'Optimizar aire de soplete y eliminar goteo', pct: 3 },
        { name: 'Apagado de fuentes en pausas y cambios de lote', pct: 2 }
      ]
    },
    tratamiento_termico: {
      icon: '🔥',
      variables: ['%O₂ en gases de chimenea', 'Tiro del horno (in H₂O)', 'Temperatura de carga y consigna', 'Densidad de carga por lote'],
      opportunities: [
        { name: 'Ajuste de combustión y exceso de aire', pct: 7 },
        { name: 'Recuperación de calor de gases (recuperador)', pct: 6 },
        { name: 'Mejora de aislamiento refractario y sellado de puertas', pct: 4 },
        { name: 'Programación de lotes para evitar marcha en vacío', pct: 3 }
      ]
    },
    aire_comprimido: {
      icon: '💨',
      variables: ['Presión de descarga (bar)', 'Caudal y horas de operación', 'Temperatura de admisión', 'Nivel de fugas de la red'],
      opportunities: [
        { name: 'Campaña de detección y reparación de fugas', pct: 10 },
        { name: 'Reducir presión de descarga (110 → 90 psi)', pct: 4 },
        { name: 'Control VFD por presión y apagado sin demanda', pct: 5 }
      ]
    },
    ensamble_embalaje: {
      icon: '📦',
      variables: ['Horas de línea y paradas', 'Iluminación por zonas y horario', 'Uso de aire en soplado/limpieza', 'Cargas de transporte interno'],
      opportunities: [
        { name: 'Sectorización de iluminación y sensores de presencia', pct: 4 },
        { name: 'Sustituir soplado neumático por boquillas eficientes', pct: 3 },
        { name: 'Apagado de bandas y montacargas en pausas', pct: 2 }
      ]
    }
  };

  const getProcessMetrics = (procId) => {
    const model = DATA.sankeyModel || { nodes: [], links: [], totalMJ: 1 };
    const nodeId = PROC_SANKEY_NODE[procId];
    const node = (model.nodes || []).find((n) => n.id === nodeId);
    const mj = node ? toNum(node.value) : 0;
    const total = toNum(model.totalMJ, 1) || 1;
    const pct = (mj / total) * 100;
    const outLinks = (model.links || []).filter((l) => l.source === nodeId);
    const useful = outLinks.filter((l) => !l.isLoss).reduce((s, l) => s + toNum(l.value), 0);
    const losses = outLinks.filter((l) => l.isLoss).reduce((s, l) => s + toNum(l.value), 0);
    const elecRow = (DATA.energyMatrix || []).find((r) => r.id === 'electricity');
    const gasRow = (DATA.energyMatrix || []).find((r) => r.id === 'naturalGas');
    const costPerMJ = procId === 'tratamiento_termico'
      ? (gasRow && gasRow.energyMJ ? gasRow.costCOP / gasRow.energyMJ : 58)
      : (elecRow && elecRow.energyMJ ? elecRow.costCOP / elecRow.energyMJ : 189);
    return { nodeId, mj, pct, useful, losses, costPerMJ };
  };

  const capFirst = (s) => {
    const str = String(s || '');
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : str;
  };

  const setSankeyHighlight = (nodeId, label, opts = {}) => {
    STATE.sankeyHighlight = nodeId || null;
    renderSankey();
    const inspector = document.getElementById('sankey-inspector');
    if (inspector) {
      if (!nodeId) {
        inspector.innerHTML = `
          <span class="mono inspector-tag">INSPECTOR DE FLUJO</span>
          <p class="inspector-text">Pasa el cursor o haz clic sobre cualquier banda del diagrama para inspeccionar su caudal energético, equivalencia eléctrica y diagnóstico de ingeniería.</p>
        `;
      } else {
        const m = getProcessMetrics(STATE.activeProcessId);
        inspector.innerHTML = `
          <span class="mono inspector-tag">🎯 PROCESO RESALTADO</span>
          <p class="inspector-text"><strong>${esc(label || nodeId)}</strong> · <span class="mono">${fmtNum(m.mj)} MJ/mes</span> (<span class="mono">${fmtPct(m.pct, 1)}</span>) · Útil <span class="mono">${fmtNum(m.useful)} MJ</span> · Pérdidas <span class="mono">${fmtNum(m.losses)} MJ</span>
            <button type="button" class="btn btn-sm btn-ghost" id="btn-clear-sankey-hl" style="margin-left:0.5rem">Quitar resaltado</button>
          </p>
        `;
        document.getElementById('btn-clear-sankey-hl')?.addEventListener('click', () => setSankeyHighlight(null));
      }
    }
    if (nodeId && opts.scroll !== false) {
      document.getElementById('sankey-diagram-stage')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const openProcessDrawer = (procId) => {
    const proc = (DATA.caseStudy.processes || []).find((p) => p.id === procId)
      || (DATA.caseStudy.processes || [])[0];
    if (!proc) return;
    const profile = PROCESS_PROFILES[proc.id] || PROCESS_PROFILES.corte_prensado;
    const m = getProcessMetrics(proc.id);
    const isUse = m.pct >= 10;
    const useLabel = isUse ? `USE · ${fmtPct(m.pct, 1)} del balance` : `No USE · ${fmtPct(m.pct, 1)} del balance`;
    const totalSavingPct = profile.opportunities.reduce((s, o) => s + o.pct, 0);

    STATE.activeProcessId = proc.id;

    const backdrop = document.getElementById('process-drawer-backdrop');
    const head = document.getElementById('process-drawer-header');
    const body = document.getElementById('process-drawer-body');
    const foot = document.getElementById('process-drawer-footer');
    if (!backdrop || !head || !body || !foot) return;

    head.innerHTML = `
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.6rem">
        <div>
          <span class="term-section-label">Ficha energética del proceso</span>
          <h3 id="process-drawer-title" style="margin:0;font-family:var(--font-display);font-size:1.15rem;line-height:1.25">
            <span aria-hidden="true">${profile.icon}</span> ${esc(proc.name)}
          </h3>
          <div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-top:0.45rem">
            <span class="pill ${/gas/i.test(proc.mainEnergy) ? 'pill-amber' : 'pill-cobalt'}">${esc(proc.mainEnergy)}</span>
            <span class="pill ${isUse ? 'pill-crimson' : 'pill-neutral'} mono">${esc(useLabel)}</span>
          </div>
        </div>
        <button type="button" class="btn-icon-close" id="btn-close-process-drawer" aria-label="Cerrar ficha del proceso">×</button>
      </div>
    `;

    body.innerHTML = `
      <div class="proc-stat-grid">
        <div class="proc-stat">
          <span class="proc-stat-k">Consumo</span>
          <span class="proc-stat-v mono">${fmtNum(m.mj)} <small>MJ/mes</small></span>
        </div>
        <div class="proc-stat">
          <span class="proc-stat-k">Participación</span>
          <span class="proc-stat-v mono text-cobalt">${fmtPct(m.pct, 1)}</span>
        </div>
        <div class="proc-stat">
          <span class="proc-stat-k">Energía útil</span>
          <span class="proc-stat-v mono text-emerald">${fmtNum(m.useful)} <small>MJ</small></span>
        </div>
        <div class="proc-stat">
          <span class="proc-stat-k">Pérdidas</span>
          <span class="proc-stat-v mono text-crimson">${fmtNum(m.losses)} <small>MJ</small></span>
        </div>
      </div>

      <div class="drawer-block">
        <span class="term-section-label">Variables relevantes a controlar</span>
        <ul class="proc-list">${profile.variables.map((v) => `<li>${esc(v)}</li>`).join('')}</ul>
      </div>

      <div class="drawer-block">
        <span class="term-section-label">Ineficiencias detectadas</span>
        <ul class="proc-list proc-list-warn">${proc.keyIssues.map((k) => `<li>${esc(capFirst(k))}</li>`).join('')}</ul>
      </div>

      <div class="drawer-block drawer-block-highlight">
        <span class="term-section-label">Oportunidades y ahorro estimado</span>
        <div class="proc-opp-list">
          ${profile.opportunities.map((o) => {
            const saveMJ = m.mj * (o.pct / 100);
            const saveCOP = saveMJ * m.costPerMJ;
            return `
              <div class="proc-opp">
                <div class="proc-opp-main">
                  <span class="proc-opp-name">${esc(o.name)}</span>
                  <span class="proc-opp-tag mono">-${o.pct}%</span>
                </div>
                <div class="proc-opp-sub mono">${o.pct}% × ${fmtNum(m.mj)} MJ = ${fmtNum(saveMJ)} MJ/mes · ${fmtCOP(saveCOP, true)}/mes</div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="proc-opp-total mono">
          Potencial agregado: ${fmtPct(totalSavingPct, 0)} × ${fmtNum(m.mj)} MJ/mes = ${fmtNum(m.mj * (totalSavingPct / 100))} MJ/mes
        </div>
      </div>
    `;

    foot.innerHTML = `
      <button type="button" class="btn btn-sm btn-primary" id="btn-process-highlight">
        🎯 Resaltar en Sankey
      </button>
      <button type="button" class="btn btn-sm btn-ghost" id="btn-close-process-drawer-foot">
        Cerrar
      </button>
    `;

    backdrop.classList.remove('is-hidden');
    backdrop.setAttribute('aria-hidden', 'false');
    syncOverlayLock();

    document.getElementById('btn-close-process-drawer')?.addEventListener('click', closeProcessDrawer);
    document.getElementById('btn-close-process-drawer-foot')?.addEventListener('click', closeProcessDrawer);
    document.getElementById('btn-process-highlight')?.addEventListener('click', () => {
      setSankeyHighlight(m.nodeId, proc.name);
      closeProcessDrawer();
    });

    // Resaltado automático del flujo correspondiente (sin desplazar la página bajo el panel)
    setSankeyHighlight(m.nodeId, proc.name, { scroll: false });
  };

  const closeProcessDrawer = () => {
    const backdrop = document.getElementById('process-drawer-backdrop');
    if (!backdrop) return;
    backdrop.classList.add('is-hidden');
    backdrop.setAttribute('aria-hidden', 'true');
    STATE.activeProcessId = null;
    syncOverlayLock();
  };

  const syncOverlayLock = () => {
    const ids = ['term-drawer-backdrop', 'process-drawer-backdrop', 'shortcuts-modal-backdrop'];
    const anyOpen = ids.some((id) => {
      const el = document.getElementById(id);
      return el && !el.classList.contains('is-hidden');
    });
    document.body.classList.toggle('has-overlay', anyOpen);
  };

  const bindProcessDrawerBackdrop = () => {
    document.getElementById('process-drawer-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'process-drawer-backdrop') closeProcessDrawer();
    });
  };

  /* ------------------------------------------------------------------------
     SECTION 1.3: INTERACTIVE ACADEMIC SVG SCHEMATICS + PROCESS CARDS
     Diagram A (#plant-layout-schematic) + Diagram B (#use-equipment-schematic)
     + Bidirectional Cross-Highlighting with #processes-grid
  ------------------------------------------------------------------------ */
  const PROCESS_META = {
    corte_prensado: {
      code: 'P1',
      icon: '🔧',
      shortTitle: 'Corte y Prensado',
      accent: 'cobalt',
      vectors: [
        { cls: 'pill-cobalt', label: '⚡ Eléc' },
        { cls: 'pill-violet', label: '💨 Aire' }
      ],
      inputCompact: '⚡ Eléc · 💨 Aire'
    },
    soldadura: {
      code: 'P2',
      icon: '🤖',
      shortTitle: 'Soldadura Autom.',
      accent: 'cobalt',
      vectors: [
        { cls: 'pill-cobalt', label: '⚡ Eléc' },
        { cls: 'pill-violet', label: '💨 Aire' }
      ],
      inputCompact: '⚡ Eléc · 💨 Aire'
    },
    tratamiento_termico: {
      code: 'P3',
      icon: '🔥',
      shortTitle: 'Tratamiento Térmico',
      accent: 'amber',
      vectors: [
        { cls: 'pill-amber', label: '🔥 Gas' },
        { cls: 'pill-cobalt', label: '⚡ Aux' }
      ],
      inputCompact: '🔥 Gas · ⚡ Aux'
    },
    aire_comprimido: {
      code: 'U1',
      icon: '💨',
      shortTitle: 'Aire Comprimido',
      accent: 'violet',
      vectors: [
        { cls: 'pill-cobalt', label: '⚡ Eléc' },
        { cls: 'pill-violet', label: '💨 Red' }
      ],
      inputCompact: '⚡ Eléc → 💨 Red'
    },
    ensamble_embalaje: {
      code: 'P4',
      icon: '📦',
      shortTitle: 'Ensamble y Embalaje',
      accent: 'emerald',
      vectors: [
        { cls: 'pill-cobalt', label: '⚡ Eléc' },
        { cls: 'pill-violet', label: '💨 Aire' }
      ],
      inputCompact: '⚡ Eléc · 💨 Aire'
    }
  };

  const USE_PROC_IDS = ['tratamiento_termico', 'soldadura', 'aire_comprimido', 'corte_prensado'];

  const getProcessDetailedMetrics = (procId) => {
    const base = getProcessMetrics(procId);
    const links = (DATA.sankeyModel && DATA.sankeyModel.links) || [];
    const inLinks = links.filter((l) => l.target === base.nodeId);
    const elecMJ = inLinks.filter((l) => l.carrier === 'electricity').reduce((s, l) => s + toNum(l.value), 0);
    const gasMJ = inLinks.filter((l) => l.carrier === 'gas').reduce((s, l) => s + toNum(l.value), 0);
    const elecKwh = Math.round(elecMJ / 3.6);
    const gasM3 = Math.round(gasMJ / 37.26);
    const kwhEq = Math.round(base.mj / 3.6);
    const usefulPct = base.mj > 0 ? (base.useful / base.mj) * 100 : 0;
    const lossPct = base.mj > 0 ? (base.losses / base.mj) * 100 : 0;
    return {
      ...base,
      elecMJ,
      gasMJ,
      elecKwh,
      gasM3,
      kwhEq,
      usefulPct,
      lossPct
    };
  };

  const getUseRanking = () => {
    const metrics = {};
    Object.keys(PROCESS_META).forEach((id) => {
      metrics[id] = getProcessDetailedMetrics(id);
    });
    const rankedUse = [...USE_PROC_IDS].sort((a, b) => metrics[b].mj - metrics[a].mj);
    const rankMap = {};
    rankedUse.forEach((id, idx) => {
      rankMap[id] = idx + 1;
    });
    const useTotalPct = USE_PROC_IDS.reduce((s, id) => s + (metrics[id]?.pct || 0), 0);
    return { metrics, rankMap, useTotalPct };
  };

  const getUseClassification = (procId, rankMap) => {
    const r = rankMap[procId];
    if (!r) {
      return {
        shortBadge: 'Auxiliar',
        cardBadge: 'No USE · Auxiliar',
        pillClass: 'pill-neutral',
        isUse: false
      };
    }
    const isCritical = r <= 3;
    return {
      shortBadge: `USE #${r}`,
      cardBadge: `USE #${r} · ${isCritical ? 'Crítico' : 'Alto'}`,
      pillClass: isCritical ? 'pill-crimson' : 'pill-amber',
      isUse: true,
      rank: r
    };
  };

  const setHoveredProcess = (procId) => {
    const containers = [
      document.getElementById('plant-layout-schematic'),
      document.getElementById('use-equipment-schematic'),
      document.getElementById('processes-grid')
    ].filter(Boolean);

    containers.forEach((box) => {
      box.classList.remove('has-proc-hover');
      box.querySelectorAll('.is-proc-hovered').forEach((node) => node.classList.remove('is-proc-hovered'));
    });

    if (!procId) return;

    containers.forEach((box) => {
      const matches = box.querySelectorAll(`[data-proc-id="${procId}"]`);
      if (matches.length) {
        box.classList.add('has-proc-hover');
        matches.forEach((node) => node.classList.add('is-proc-hovered'));
      }
    });
  };

  const buildProcessTooltip = (procId, ranking) => {
    const proc = (DATA.caseStudy.processes || []).find((p) => p.id === procId);
    const meta = PROCESS_META[procId] || { code: 'P', icon: '⚙️', shortTitle: procId };
    const m = (ranking && ranking.metrics[procId]) || getProcessDetailedMetrics(procId);
    const cls = getUseClassification(procId, (ranking && ranking.rankMap) || {});
    const title = `[${meta.code}] ${proc ? proc.name : meta.shortTitle} · ${cls.shortBadge}`;
    const carrierBits = [];
    if (m.gasM3 > 0) carrierBits.push(`🔥 ${fmtNum(m.gasM3)} m³ gas`);
    if (m.elecKwh > 0) carrierBits.push(`⚡ ${fmtNum(m.elecKwh)} kWh eléc`);
    const bodyHtml = `
      <div class="mono"><strong>${fmtNum(m.mj)} MJ/mes</strong> (${fmtPct(m.pct, 1)} · ${fmtNum(m.kwhEq)} kWh-eq)</div>
      ${carrierBits.length ? `<div class="mono" style="opacity:0.86">${carrierBits.join(' + ')}</div>` : ''}
      <div class="mono" style="margin-top:0.2rem">
        <span style="color:#34d399">Útil: ${fmtNum(m.useful)} MJ (${fmtPct(m.usefulPct, 0)})</span> ·
        <span style="color:#fb7185">Pérd.: ${fmtNum(m.losses)} MJ (${fmtPct(m.lossPct, 0)})</span>
      </div>
      <div style="margin-top:0.25rem;opacity:0.8;font-size:0.72rem">Clic para abrir Ficha Energética y resaltar flujo en Sankey</div>
    `;
    return { title, bodyHtml };
  };

  const bindInteractiveProcessNodes = (container, ranking, withTooltip = true) => {
    if (!container) return;
    container.querySelectorAll('[data-proc-id]').forEach((node) => {
      const procId = node.dataset.procId;
      node.addEventListener('mouseenter', (e) => {
        setHoveredProcess(procId);
        if (withTooltip) {
          const tip = buildProcessTooltip(procId, ranking);
          showTooltip(e, tip.title, tip.bodyHtml);
        }
      });
      if (withTooltip) {
        node.addEventListener('mousemove', (e) => moveTooltip(e));
      }
      node.addEventListener('mouseleave', () => {
        setHoveredProcess(null);
        if (withTooltip) hideTooltip();
      });
      node.addEventListener('focus', (e) => {
        setHoveredProcess(procId);
        if (withTooltip) {
          const tip = buildProcessTooltip(procId, ranking);
          showTooltip(e, tip.title, tip.bodyHtml);
        }
      });
      node.addEventListener('blur', () => {
        setHoveredProcess(null);
        if (withTooltip) hideTooltip();
      });
      node.addEventListener('click', () => {
        hideTooltip();
        openProcessDrawer(procId);
      });
      if (node.tagName.toLowerCase() !== 'button') {
        node.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            hideTooltip();
            openProcessDrawer(procId);
          }
        });
      }
    });
  };

  const renderPlantLayoutSchematic = (ranking) => {
    const container = document.getElementById('plant-layout-schematic');
    if (!container) return;

    const p = STATE.caseParams;
    const kwhMonth = toNum(p.kwhMonth, 38000);
    const gasM3Month = toNum(p.gasM3Month, 2500);
    const elecMJ = Math.round(kwhMonth * 3.6);
    const gasMJ = Math.round(gasM3Month * 37.26);
    const totalMJ = elecMJ + gasMJ;
    const effPct = DATA.sankeyModel?.totals?.overallEfficiencyPct ?? 58.2;

    const metaChip = document.getElementById('schematic-a-meta');
    if (metaChip) metaChip.textContent = `${fmtNum(totalMJ)} MJ/mes`;

    const mP1 = ranking.metrics.corte_prensado;
    const mP2 = ranking.metrics.soldadura;
    const mP3 = ranking.metrics.tratamiento_termico;
    const mU1 = ranking.metrics.aire_comprimido;
    const mP4 = ranking.metrics.ensamble_embalaje;

    const clsP1 = getUseClassification('corte_prensado', ranking.rankMap);
    const clsP2 = getUseClassification('soldadura', ranking.rankMap);
    const clsP3 = getUseClassification('tratamiento_termico', ranking.rankMap);
    const clsU1 = getUseClassification('aire_comprimido', ranking.rankMap);
    const clsP4 = getUseClassification('ensamble_embalaje', ranking.rankMap);

    const drawProcessCard = ({ id, x, code, title, inputStr, m, cls, headerFill, accentStroke, iconSvg }) => {
      const y = 228;
      const w = 144;
      const h = 138;
      const barW = 124;
      const usefulW = Math.max(4, Math.round((m.usefulPct / 100) * barW));
      const lossW = Math.max(0, barW - usefulW);
      const badgeFill = cls.isUse
        ? (cls.rank <= 3 ? 'var(--crimson-soft)' : 'var(--amber-soft)')
        : 'var(--emerald-soft)';
      const badgeStroke = cls.isUse
        ? (cls.rank <= 3 ? 'var(--crimson)' : 'var(--amber)')
        : 'var(--emerald)';
      const badgeText = cls.isUse
        ? (cls.rank <= 3 ? 'var(--crimson)' : 'var(--amber)')
        : 'var(--emerald)';

      return `
        <g class="sch-interactive" data-proc-id="${id}" tabindex="0" role="button" aria-label="${esc(`[${code}] ${title}: ${fmtNum(m.mj)} MJ/mes (${fmtPct(m.pct, 1)}). Abrir ficha energética.`)}">
          <rect class="sch-card-frame" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>
          <path d="M ${x + 7} ${y} H ${x + w - 7} Q ${x + w} ${y} ${x + w} ${y + 7} V ${y + 21} H ${x} V ${y + 7} Q ${x} ${y} ${x + 7} ${y} Z" fill="${headerFill}"/>
          <line x1="${x}" y1="${y + 21}" x2="${x + w}" y2="${y + 21}" stroke="${accentStroke}" stroke-opacity="0.45" stroke-width="1"/>
          <text x="${x + 8}" y="${y + 14.5}" fill="${accentStroke}" font-family="var(--font-mono)" font-size="9.2" font-weight="700">[${code}]</text>
          <rect x="${x + w - 54}" y="${y + 4}" width="47" height="13.5" rx="6.75" fill="${badgeFill}" stroke="${badgeStroke}" stroke-width="0.8"/>
          <text x="${x + w - 30.5}" y="${y + 13.5}" text-anchor="middle" fill="${badgeText}" font-family="var(--font-mono)" font-size="7.6" font-weight="700">${esc(cls.shortBadge)}</text>

          <!-- Equipment vector line-art -->
          <g transform="translate(${x + 32}, ${y + 27})">${iconSvg}</g>

          <!-- Process Title & Live Telemetry -->
          <text x="${x + w / 2}" y="${y + 84}" text-anchor="middle" fill="var(--sch-ink)" font-family="var(--font-display)" font-size="10.2" font-weight="700">${esc(title)}</text>
          <text x="${x + w / 2}" y="${y + 98}" text-anchor="middle" fill="var(--sch-ink-muted)" font-family="var(--font-mono)" font-size="8.2" font-weight="600">${esc(inputStr)}</text>
          <text x="${x + w / 2}" y="${y + 114}" text-anchor="middle" fill="var(--sch-ink)" font-family="var(--font-mono)" font-size="9.2" font-weight="700">${fmtNum(m.mj)} MJ · ${fmtPct(m.pct, 1)}</text>

          <!-- Mini Useful vs. Loss Bar -->
          <rect x="${x + 10}" y="${y + 122}" width="${barW}" height="6" rx="3" fill="var(--sch-bar-track)"/>
          <rect x="${x + 10}" y="${y + 122}" width="${usefulW}" height="6" rx="3" fill="var(--emerald)"/>
          ${lossW > 0 ? `<rect x="${x + 10 + usefulW}" y="${y + 122}" width="${lossW}" height="6" rx="1.5" fill="var(--crimson)"/>` : ''}
        </g>
      `;
    };

    const iconPress = `
      <rect x="10" y="2" width="60" height="8" rx="1.5" fill="var(--sch-equip-fill)" stroke="var(--cobalt)" stroke-width="1.5"/>
      <line x1="15" y1="10" x2="15" y2="39" stroke="var(--sch-equip-stroke)" stroke-width="2"/>
      <line x1="65" y1="10" x2="65" y2="39" stroke="var(--sch-equip-stroke)" stroke-width="2"/>
      <rect x="33" y="10" width="14" height="10" fill="var(--cobalt-soft)" stroke="var(--cobalt)" stroke-width="1.3"/>
      <polygon points="24,20 56,20 50,27 30,27" fill="var(--sch-equip-fill)" stroke="var(--sch-equip-stroke)" stroke-width="1.3"/>
      <line x1="20" y1="32" x2="60" y2="32" stroke="var(--emerald)" stroke-width="2.2"/>
      <rect x="22" y="34" width="36" height="6" rx="1" fill="var(--sch-node-head)" stroke="var(--sch-equip-stroke)" stroke-width="1.3"/>
      <line x1="8" y1="40" x2="72" y2="40" stroke="var(--sch-equip-stroke)" stroke-width="1.6"/>
    `;

    const iconWeld = `
      <rect x="6" y="16" width="18" height="23" rx="2" fill="var(--cobalt-soft)" stroke="var(--cobalt)" stroke-width="1.4"/>
      <path d="M 11 22 H 19 M 11 27 H 19 M 11 32 H 19" stroke="var(--cobalt)" stroke-width="1.1"/>
      <path d="M 24 34 L 36 14 L 54 16 L 59 25" fill="none" stroke="var(--sch-equip-stroke)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="36" cy="14" r="2.8" fill="var(--sch-node-bg)" stroke="var(--cobalt)" stroke-width="1.4"/>
      <circle cx="54" cy="16" r="2.5" fill="var(--sch-node-bg)" stroke="var(--cobalt)" stroke-width="1.4"/>
      <polygon points="60,26 63,31 58,30 61,35 55,31 59,30" fill="var(--amber)" stroke="var(--amber)" stroke-width="0.6"/>
      <rect x="44" y="34" width="28" height="6" rx="1" fill="var(--sch-equip-fill)" stroke="var(--emerald)" stroke-width="1.4"/>
    `;

    const iconFurnace = `
      <rect x="10" y="12" width="44" height="28" rx="3" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.6"/>
      <rect x="15" y="17" width="34" height="18" rx="2" fill="var(--sch-node-bg)" stroke="var(--sch-equip-stroke)" stroke-width="1.1" stroke-dasharray="3 2"/>
      <path d="M 27 32 C 25 26 29 22 32 19 C 35 22 39 26 37 32 C 35 34 29 34 27 32 Z" fill="var(--amber)" fill-opacity="0.88"/>
      <path d="M 30 32 C 29 29 31 26 32 24 C 33 26 35 29 34 32 Z" fill="#fef3c7"/>
      <rect x="56" y="4" width="10" height="36" rx="1.5" fill="var(--sch-node-head)" stroke="var(--sch-equip-stroke)" stroke-width="1.4"/>
      <line x1="54" y1="22" x2="56" y2="22" stroke="var(--sch-equip-stroke)" stroke-width="2"/>
      <path d="M 61 2 C 63 -2 58 -4 61 -7" fill="none" stroke="var(--crimson)" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M 65 2 C 67 -1 63 -3 65 -6" fill="none" stroke="var(--crimson)" stroke-width="1.2" stroke-linecap="round" opacity="0.75"/>
    `;

    const iconAssembly = `
      <line x1="10" y1="28" x2="70" y2="28" stroke="var(--sch-equip-stroke)" stroke-width="2"/>
      <line x1="10" y1="36" x2="70" y2="36" stroke="var(--sch-equip-stroke)" stroke-width="1.6"/>
      <circle cx="18" cy="32" r="3.4" fill="var(--sch-node-bg)" stroke="var(--emerald)" stroke-width="1.4"/>
      <circle cx="40" cy="32" r="3.4" fill="var(--sch-node-bg)" stroke="var(--emerald)" stroke-width="1.4"/>
      <circle cx="62" cy="32" r="3.4" fill="var(--sch-node-bg)" stroke="var(--emerald)" stroke-width="1.4"/>
      <rect x="18" y="13" width="18" height="14" rx="1.5" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="1.4"/>
      <line x1="27" y1="13" x2="27" y2="27" stroke="var(--emerald)" stroke-width="1" stroke-dasharray="2 2"/>
      <rect x="44" y="15" width="16" height="12" rx="1.5" fill="var(--cobalt-soft)" stroke="var(--cobalt)" stroke-width="1.4"/>
      <path d="M 32 4 H 48 L 44 9 H 36 Z" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.2"/>
    `;

    const u1UsefulW = Math.max(6, Math.round((mU1.usefulPct / 100) * 150));

    container.innerHTML = `
      <svg class="schematic-svg" viewBox="0 0 680 400" role="img" aria-label="Figura 1.1: Diagrama de bloques energético-productivo y flujo de planta">
        <defs>
          <pattern id="schA-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--sch-grid)" stroke-width="0.6"/>
          </pattern>
          <pattern id="schA-grid-major" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="var(--sch-grid-major)" stroke-width="0.9"/>
          </pattern>
          <marker id="arr-cobalt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 Z" fill="var(--cobalt)"/>
          </marker>
          <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 Z" fill="var(--amber)"/>
          </marker>
          <marker id="arr-violet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 Z" fill="var(--violet)"/>
          </marker>
          <marker id="arr-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 Z" fill="var(--emerald)"/>
          </marker>
          <marker id="arr-crimson" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 Z" fill="var(--crimson)"/>
          </marker>
        </defs>

        <!-- Blueprint Canvas & SGEn Boundary Frame -->
        <rect x="0" y="0" width="680" height="400" fill="var(--sch-bg)"/>
        <rect x="0" y="0" width="680" height="400" fill="url(#schA-grid)"/>
        <rect x="0" y="0" width="680" height="400" fill="url(#schA-grid-major)"/>
        <rect x="8" y="8" width="664" height="384" rx="6" fill="none" stroke="var(--sch-frame)" stroke-width="1" stroke-dasharray="6 4"/>

        <!-- TOP PRIMARY ENERGY HEADERS -->
        <!-- Electric Busbar Header Box -->
        <g>
          <rect x="18" y="14" width="318" height="23" rx="4" fill="var(--sch-node-bg)" stroke="var(--cobalt)" stroke-width="1.3"/>
          <rect x="18" y="14" width="4.5" height="23" rx="2" fill="var(--cobalt)"/>
          <text x="29" y="29" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="8.8" font-weight="700">⚡ BUS ELÉCTRICO · ${fmtNum(kwhMonth)} kWh/mes (${fmtNum(elecMJ)} MJ)</text>
        </g>

        <!-- Gas Natural Header Box -->
        <g>
          <rect x="344" y="14" width="318" height="23" rx="4" fill="var(--sch-node-bg)" stroke="var(--amber)" stroke-width="1.3"/>
          <rect x="344" y="14" width="4.5" height="23" rx="2" fill="var(--amber)"/>
          <text x="355" y="29" fill="var(--amber)" font-family="var(--font-mono)" font-size="8.8" font-weight="700">🔥 CABEZAL GAS NATURAL · ${fmtNum(gasM3Month)} m³/mes (${fmtNum(gasMJ)} MJ)</text>
        </g>

        <!-- MAIN ELECTRIC BUSBAR + MANHATTAN FEEDERS -->
        <line x1="176" y1="37" x2="176" y2="48" stroke="var(--cobalt)" stroke-width="2.2"/>
        <line x1="52" y1="48" x2="644" y2="48" stroke="var(--cobalt)" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Tap Junction Dots -->
        <circle cx="52" cy="48" r="2.8" fill="var(--cobalt)"/>
        <circle cx="152" cy="48" r="2.8" fill="var(--cobalt)"/>
        <circle cx="340" cy="48" r="2.8" fill="var(--cobalt)"/>
        <circle cx="386" cy="48" r="2.8" fill="var(--cobalt)"/>
        <circle cx="644" cy="48" r="2.8" fill="var(--cobalt)"/>

        <!-- Electric Feeder Drops -->
        <path d="M 52 48 L 52 223" fill="none" stroke="var(--cobalt)" stroke-width="1.8" marker-end="url(#arr-cobalt)"/>
        <path d="M 152 48 L 152 63" fill="none" stroke="var(--cobalt)" stroke-width="1.8" marker-end="url(#arr-cobalt)"/>
        <path d="M 340 48 L 340 207 L 236 207 L 236 223" fill="none" stroke="var(--cobalt)" stroke-width="1.8" stroke-linejoin="round" marker-end="url(#arr-cobalt)"/>
        <path d="M 386 48 L 386 223" fill="none" stroke="var(--cobalt)" stroke-width="1.5" stroke-dasharray="4 2" marker-end="url(#arr-cobalt)"/>
        <path d="M 644 48 L 644 223" fill="none" stroke="var(--cobalt)" stroke-width="1.8" marker-end="url(#arr-cobalt)"/>

        <!-- GAS NATURAL MAIN FEEDER TO P3 -->
        <path d="M 456 37 L 456 223" fill="none" stroke="var(--amber)" stroke-width="2.5" marker-end="url(#arr-amber)"/>
        <!-- Industrial Shutoff Valve Symbol on Gas Line -->
        <g transform="translate(456, 114)">
          <polygon points="-6,-6 6,-6 0,0" fill="var(--sch-node-bg)" stroke="var(--amber)" stroke-width="1.3"/>
          <polygon points="-6,6 6,6 0,0" fill="var(--sch-node-bg)" stroke="var(--amber)" stroke-width="1.3"/>
          <line x1="0" y1="0" x2="9" y2="0" stroke="var(--amber)" stroke-width="1.3"/>
          <line x1="9" y1="-4" x2="9" y2="4" stroke="var(--amber)" stroke-width="1.5"/>
        </g>

        <!-- INTERNAL UTILITY BLOCK [U1] AIRE COMPRIMIDO 40 HP -->
        <g class="sch-interactive" data-proc-id="aire_comprimido" tabindex="0" role="button" aria-label="${esc(`[U1] Generación Aire Comprimido 40 HP: ${fmtNum(mU1.mj)} MJ/mes (${fmtPct(mU1.pct, 1)}). Abrir ficha energética.`)}">
          <rect class="sch-card-frame" x="72" y="66" width="256" height="94" rx="7"/>
          <path d="M 79 66 H 321 Q 328 66 328 73 V 86 H 72 V 73 Q 72 66 79 66 Z" fill="var(--violet-soft)"/>
          <line x1="72" y1="86" x2="328" y2="86" stroke="var(--violet)" stroke-opacity="0.45" stroke-width="1"/>
          <text x="80" y="79.5" fill="var(--violet)" font-family="var(--font-mono)" font-size="8.8" font-weight="700">[U1] AIRE COMPRIMIDO · 40 HP</text>
          <rect x="275" y="69.5" width="46" height="13" rx="6.5" fill="var(--crimson-soft)" stroke="var(--crimson)" stroke-width="0.8"/>
          <text x="298" y="78.8" text-anchor="middle" fill="var(--crimson)" font-family="var(--font-mono)" font-size="7.5" font-weight="700">${esc(clsU1.shortBadge)}</text>

          <!-- Vector Compressor + Air Receiver Tank -->
          <g transform="translate(80, 93)">
            <!-- Screw Compressor Stage -->
            <circle cx="19" cy="24" r="14" fill="var(--violet-soft)" stroke="var(--violet)" stroke-width="1.6"/>
            <path d="M 12 18 L 28 21 M 12 30 L 28 27" stroke="var(--sch-equip-stroke)" stroke-width="1.4" stroke-linecap="round"/>
            <text x="19" y="47" text-anchor="middle" fill="var(--sch-ink-muted)" font-family="var(--font-mono)" font-size="7">COMP</text>
            <!-- Pipe to Receiver -->
            <line x1="33" y1="24" x2="46" y2="24" stroke="var(--violet)" stroke-width="1.8"/>
            <!-- Vertical Air Receiver Tank -->
            <rect x="46" y="7" width="20" height="33" rx="9" fill="var(--sch-equip-fill)" stroke="var(--violet)" stroke-width="1.6"/>
            <line x1="56" y1="7" x2="56" y2="1" stroke="var(--sch-equip-stroke)" stroke-width="1.2"/>
            <circle cx="56" cy="-2" r="4.5" fill="var(--sch-node-bg)" stroke="var(--violet)" stroke-width="1.2"/>
            <line x1="56" y1="-2" x2="58.5" y2="-4" stroke="var(--crimson)" stroke-width="1.1"/>
            <text x="56" y="47" text-anchor="middle" fill="var(--sch-ink-muted)" font-family="var(--font-mono)" font-size="7">PULMÓN</text>
          </g>

          <!-- Live Telemetry & Crimson Leak Callout -->
          <text x="162" y="102" fill="var(--sch-ink)" font-family="var(--font-mono)" font-size="9.8" font-weight="700">${fmtNum(mU1.mj)} MJ/mes (${fmtPct(mU1.pct, 1)})</text>
          <text x="162" y="115" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="8.3" font-weight="600">⚡ ${fmtNum(mU1.elecKwh)} kWh/mes · Útil ${fmtPct(mU1.usefulPct, 0)}</text>

          <!-- Mini Bar -->
          <rect x="162" y="120" width="150" height="5" rx="2.5" fill="var(--sch-bar-track)"/>
          <rect x="162" y="120" width="${u1UsefulW}" height="5" rx="2.5" fill="var(--emerald)"/>
          <rect x="${162 + u1UsefulW}" y="120" width="${150 - u1UsefulW}" height="5" rx="1.5" fill="var(--crimson)"/>

          <!-- Crimson Loss Pill -->
          <rect x="162" y="132" width="156" height="19" rx="3.5" fill="var(--crimson-soft)" stroke="var(--crimson)" stroke-width="1"/>
          <text x="240" y="144.5" text-anchor="middle" fill="var(--crimson)" font-family="var(--font-mono)" font-size="8.2" font-weight="700">⚠ Fugas 28% / Sobrepresión</text>
        </g>

        <!-- VIOLET DASHED PNEUMATIC DISTRIBUTION HEADER (90-110 PSI) -->
        <path d="M 116 160 L 116 223" fill="none" stroke="var(--violet)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arr-violet)"/>
        <line x1="116" y1="186" x2="574" y2="186" stroke="var(--violet)" stroke-width="2.1" stroke-dasharray="6 3.5"/>
        <circle cx="116" cy="186" r="2.8" fill="var(--violet)"/>
        <circle cx="290" cy="186" r="2.8" fill="var(--violet)"/>
        <circle cx="574" cy="186" r="2.8" fill="var(--violet)"/>
        <path d="M 290 186 L 290 223" fill="none" stroke="var(--violet)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arr-violet)"/>
        <path d="M 574 186 L 574 223" fill="none" stroke="var(--violet)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arr-violet)"/>

        <!-- Pneumatic Header Tag Pill -->
        <rect x="131" y="176" width="146" height="19" rx="9.5" fill="var(--sch-bg)" stroke="var(--violet)" stroke-width="1.2"/>
        <text x="204" y="188.5" text-anchor="middle" fill="var(--violet)" font-family="var(--font-mono)" font-size="7.9" font-weight="700">💨 RED NEUMÁTICA 90–110 PSI</text>

        <!-- LIVE PLANT BALANCE SUMMARY TELEMETRY BOX (Upper Right) -->
        <g transform="translate(480, 66)">
          <rect x="0" y="0" width="148" height="94" rx="6" fill="var(--sch-node-bg)" stroke="var(--sch-frame)" stroke-width="1" stroke-dasharray="3 2"/>
          <text x="10" y="16" fill="var(--sch-ink-muted)" font-family="var(--font-mono)" font-size="7.8" font-weight="700">BALANCE PLANTA (LIVE)</text>
          <line x1="10" y1="22" x2="138" y2="22" stroke="var(--sch-frame)" stroke-width="0.8"/>
          <text x="10" y="36" fill="var(--sch-ink-sub)" font-family="var(--font-mono)" font-size="8.2">Entrada:</text>
          <text x="138" y="36" text-anchor="end" fill="var(--sch-ink)" font-family="var(--font-mono)" font-size="8.4" font-weight="700">${fmtNum(totalMJ)} MJ</text>
          <text x="10" y="51" fill="var(--sch-ink-sub)" font-family="var(--font-mono)" font-size="8.2">Efic. útil:</text>
          <text x="138" y="51" text-anchor="end" fill="var(--emerald)" font-family="var(--font-mono)" font-size="8.4" font-weight="700">${fmtPct(effPct, 1)}</text>
          <text x="10" y="66" fill="var(--sch-ink-sub)" font-family="var(--font-mono)" font-size="8.2">Pérdidas:</text>
          <text x="138" y="66" text-anchor="end" fill="var(--crimson)" font-family="var(--font-mono)" font-size="8.4" font-weight="700">${fmtPct(100 - effPct, 1)}</text>
          <text x="10" y="81" fill="var(--sch-ink-sub)" font-family="var(--font-mono)" font-size="8.2">Peso 4 USE:</text>
          <text x="138" y="81" text-anchor="end" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="8.4" font-weight="700">${fmtPct(ranking.useTotalPct, 1)}</text>
        </g>

        <!-- MAIN MATERIAL & PROCESS CHAIN (P1 -> P2 -> P3 -> P4) -->
        ${drawProcessCard({
          id: 'corte_prensado',
          x: 18,
          code: 'P1',
          title: 'Corte y Prensado',
          inputStr: '⚡ Eléc + 💨 Aire',
          m: mP1,
          cls: clsP1,
          headerFill: 'var(--cobalt-soft)',
          accentStroke: 'var(--cobalt)',
          iconSvg: iconPress
        })}
        ${drawProcessCard({
          id: 'soldadura',
          x: 184,
          code: 'P2',
          title: 'Soldadura Autom.',
          inputStr: '⚡ Eléc + 💨 Aire',
          m: mP2,
          cls: clsP2,
          headerFill: 'var(--cobalt-soft)',
          accentStroke: 'var(--cobalt)',
          iconSvg: iconWeld
        })}
        ${drawProcessCard({
          id: 'tratamiento_termico',
          x: 350,
          code: 'P3',
          title: 'Tratamiento Térmico',
          inputStr: '🔥 Gas + ⚡ Aux',
          m: mP3,
          cls: clsP3,
          headerFill: 'var(--amber-soft)',
          accentStroke: 'var(--amber)',
          iconSvg: iconFurnace
        })}
        ${drawProcessCard({
          id: 'ensamble_embalaje',
          x: 516,
          code: 'P4',
          title: 'Ensamble y Embalaje',
          inputStr: '⚡ Eléc + 💨 Aire',
          m: mP4,
          cls: clsP4,
          headerFill: 'var(--emerald-soft)',
          accentStroke: 'var(--emerald)',
          iconSvg: iconAssembly
        })}

        <!-- EMERALD INTER-PROCESS MATERIAL FLOW ARROWS -->
        <line x1="163" y1="296" x2="180" y2="296" stroke="var(--emerald)" stroke-width="2.4" marker-end="url(#arr-emerald)"/>
        <line x1="329" y1="296" x2="346" y2="296" stroke="var(--emerald)" stroke-width="2.4" marker-end="url(#arr-emerald)"/>
        <line x1="495" y1="296" x2="512" y2="296" stroke="var(--emerald)" stroke-width="2.4" marker-end="url(#arr-emerald)"/>

        <!-- BOTTOM MATERIAL FLOW RAIL -->
        <rect x="18" y="372" width="644" height="16" rx="4" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-opacity="0.35" stroke-width="0.9"/>
        <text x="340" y="383" text-anchor="middle" fill="var(--emerald)" font-family="var(--font-mono)" font-size="8.2" font-weight="700">
          FLUJO MATERIAL:  Lámina MP ──▶ [P1] Estampado ──▶ [P2] Soldadura ──▶ [P3] Templado ──▶ [P4] Empaque ──▶ Autoparte
        </text>
      </svg>
    `;

    bindInteractiveProcessNodes(container, ranking, true);
  };

  const renderUseEquipmentSchematic = (ranking) => {
    const container = document.getElementById('use-equipment-schematic');
    if (!container) return;

    const metaChip = document.getElementById('schematic-b-meta');
    if (metaChip) metaChip.textContent = `USE = ${fmtPct(ranking.useTotalPct, 1)}`;

    const mQ1 = ranking.metrics.tratamiento_termico;
    const mQ2 = ranking.metrics.soldadura;
    const mQ3 = ranking.metrics.aire_comprimido;
    const mQ4 = ranking.metrics.corte_prensado;

    const cQ1 = getUseClassification('tratamiento_termico', ranking.rankMap);
    const cQ2 = getUseClassification('soldadura', ranking.rankMap);
    const cQ3 = getUseClassification('aire_comprimido', ranking.rankMap);
    const cQ4 = getUseClassification('corte_prensado', ranking.rankMap);

    const drawQuadrant = ({ id, x, y, title, m, cls, accentColor, headerBg, instrTag, diagramSvg }) => {
      const w = 324;
      const h = 184;
      const barW = 304;
      const usefulW = Math.max(12, Math.round((m.usefulPct / 100) * barW));
      const lossW = Math.max(0, barW - usefulW);
      const badgeFill = cls.rank <= 3 ? 'var(--crimson-soft)' : 'var(--amber-soft)';
      const badgeColor = cls.rank <= 3 ? 'var(--crimson)' : 'var(--amber)';

      return `
        <g class="sch-interactive" data-proc-id="${id}" transform="translate(${x}, ${y})" tabindex="0" role="button" aria-label="${esc(`${cls.shortBadge} ${title}: ${fmtNum(m.mj)} MJ/mes (${fmtPct(m.pct, 1)}). Abrir ficha energética.`)}">
          <rect class="sch-card-frame" x="0" y="0" width="${w}" height="${h}" rx="8"/>
          <!-- Quadrant Header -->
          <path d="M 8 0 H ${w - 8} Q ${w} 0 ${w} 8 V 27 H 0 V 8 Q 0 0 8 0 Z" fill="${headerBg}"/>
          <line x1="0" y1="27" x2="${w}" y2="27" stroke="${accentColor}" stroke-opacity="0.42" stroke-width="1"/>

          <!-- USE Pill + Title + Live Readout -->
          <rect x="8" y="6" width="44" height="15" rx="7.5" fill="${badgeFill}" stroke="${badgeColor}" stroke-width="0.9"/>
          <text x="30" y="16.2" text-anchor="middle" fill="${badgeColor}" font-family="var(--font-mono)" font-size="7.8" font-weight="700">${esc(cls.shortBadge)}</text>
          <text x="58" y="17" fill="var(--sch-ink)" font-family="var(--font-display)" font-size="9.8" font-weight="700">${esc(title)}</text>
          <text x="${w - 8}" y="16.8" text-anchor="end" fill="${accentColor}" font-family="var(--font-mono)" font-size="8.6" font-weight="700">${fmtNum(m.mj)} MJ (${fmtPct(m.pct, 1)})</text>

          <!-- Central Equipment Schematic -->
          <g transform="translate(0, 28)">${diagramSvg}</g>

          <!-- Diagnostic Instrumentation Tag -->
          <rect x="10" y="136" width="304" height="17" rx="3.5" fill="var(--sch-tag-bg)" stroke="var(--sch-frame)" stroke-width="0.9"/>
          <text x="16" y="147.5" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="7.6" font-weight="700">INSTR:</text>
          <text x="51" y="147.5" fill="var(--sch-ink-sub)" font-family="var(--font-mono)" font-size="7.6" font-weight="600">${esc(instrTag)}</text>

          <!-- Useful vs. Losses Energy Split Bar + Clean Labels -->
          <rect x="10" y="158" width="${barW}" height="7" rx="3.5" fill="var(--sch-bar-track)"/>
          <rect x="10" y="158" width="${usefulW}" height="7" rx="3.5" fill="var(--emerald)"/>
          ${lossW > 0 ? `<rect x="${10 + usefulW}" y="158" width="${lossW}" height="7" rx="2" fill="var(--crimson)"/>` : ''}
          <text x="10" y="176" fill="var(--emerald)" font-family="var(--font-mono)" font-size="7.7" font-weight="700">● Útil ${fmtPct(m.usefulPct, 0)} · ${fmtNum(m.useful)} MJ</text>
          <text x="${w - 10}" y="176" text-anchor="end" fill="var(--crimson)" font-family="var(--font-mono)" font-size="7.7" font-weight="700">● Pérd. ${fmtPct(m.lossPct, 0)} · ${fmtNum(m.losses)} MJ</text>
        </g>
      `;
    };

    // Q1: Hornos de Tratamiento Térmico
    const q1Diagram = `
      <!-- Gas Supply Pipe & Burner Nozzle -->
      <path d="M 10 60 L 76 60" fill="none" stroke="var(--amber)" stroke-width="2.4" marker-end="url(#arrB-amber)"/>
      <text x="10" y="45" fill="var(--amber)" font-family="var(--font-mono)" font-size="7.6" font-weight="700">🔥 ${fmtNum(mQ1.gasM3)} m³</text>
      <text x="10" y="54" fill="var(--sch-ink-muted)" font-family="var(--font-mono)" font-size="6.8">Gas / mes</text>
      <text x="10" y="76" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="7.2">⚡ ${fmtNum(mQ1.elecKwh)} kWh</text>

      <!-- Refractory Furnace Cross-Section -->
      <rect x="82" y="22" width="110" height="72" rx="4" fill="url(#schB-hatch)" stroke="var(--amber)" stroke-width="1.7"/>
      <rect x="91" y="31" width="92" height="54" rx="2.5" fill="var(--sch-node-bg)" stroke="var(--sch-equip-stroke)" stroke-width="1.2"/>

      <!-- Burner Flame Inside Chamber -->
      <polygon points="82,54 93,56 93,64 82,66" fill="var(--sch-equip-stroke)"/>
      <path d="M 93 60 C 101 52 113 54 120 60 C 113 66 101 68 93 60 Z" fill="var(--amber)" fill-opacity="0.9"/>
      <path d="M 95 60 C 100 56 107 57 111 60 C 107 63 100 64 95 60 Z" fill="#fef3c7"/>

      <!-- Steel Automotive Charge + Useful Thermal Transfer -->
      <rect x="125" y="49" width="48" height="9" rx="1.5" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="1.3"/>
      <rect x="125" y="61" width="48" height="9" rx="1.5" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="1.3"/>
      <line x1="121" y1="74" x2="177" y2="74" stroke="var(--sch-equip-stroke)" stroke-width="1.8"/>
      <text x="148" y="43" text-anchor="middle" fill="var(--emerald)" font-family="var(--font-mono)" font-size="7.3" font-weight="700">Carga · Útil ${fmtPct(mQ1.usefulPct, 0)}</text>

      <!-- Flue Gas Chimney Stack -->
      <rect x="192" y="46" width="14" height="10" fill="var(--sch-node-head)" stroke="var(--sch-equip-stroke)" stroke-width="1.2"/>
      <rect x="206" y="16" width="18" height="78" rx="2" fill="var(--sch-node-head)" stroke="var(--sch-equip-stroke)" stroke-width="1.4"/>
      <path d="M 215 44 L 215 8" fill="none" stroke="var(--crimson)" stroke-width="2" marker-end="url(#arrB-crimson)"/>

      <!-- ISA Probe Bubble O2/T -->
      <line x1="224" y1="32" x2="240" y2="32" stroke="var(--cobalt)" stroke-width="1.2" stroke-dasharray="2 2"/>
      <circle cx="253" cy="32" r="13" fill="var(--cobalt-soft)" stroke="var(--cobalt)" stroke-width="1.3"/>
      <text x="253" y="34.5" text-anchor="middle" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="7.4" font-weight="700">O₂/T</text>

      <!-- Crimson Chimney Loss Callout -->
      <rect x="230" y="58" width="84" height="36" rx="4" fill="var(--crimson-soft)" stroke="var(--crimson)" stroke-width="1"/>
      <text x="272" y="71" text-anchor="middle" fill="var(--crimson)" font-family="var(--font-mono)" font-size="7.4" font-weight="700">⚠ Chimenea</text>
      <text x="272" y="81.5" text-anchor="middle" fill="var(--crimson)" font-family="var(--font-mono)" font-size="7.3" font-weight="700">y paredes</text>
      <text x="272" y="91" text-anchor="middle" fill="var(--crimson)" font-family="var(--font-mono)" font-size="8" font-weight="700">${fmtPct(mQ1.lossPct, 0)}</text>
    `;

    // Q2: Celdas de Soldadura MIG/MAG
    const q2Diagram = `
      <!-- 3-Phase Supply & PQ Analyzer -->
      <path d="M 10 42 L 62 42 M 10 50 L 62 50 M 10 58 L 62 58" fill="none" stroke="var(--cobalt)" stroke-width="1.5"/>
      <text x="10" y="21" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="7.6" font-weight="700">3Φ · ${fmtNum(mQ2.elecKwh)} kWh/mes</text>
      <line x1="36" y1="58" x2="36" y2="73" stroke="var(--cobalt)" stroke-width="1.2" stroke-dasharray="2 2"/>
      <circle cx="36" cy="84" r="11.5" fill="var(--cobalt-soft)" stroke="var(--cobalt)" stroke-width="1.3"/>
      <text x="36" y="86.8" text-anchor="middle" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="7.6" font-weight="700">PQ</text>

      <!-- Rectifier / Inverter Unit -->
      <rect x="64" y="32" width="54" height="44" rx="4" fill="var(--cobalt-soft)" stroke="var(--cobalt)" stroke-width="1.6"/>
      <text x="91" y="48" text-anchor="middle" fill="var(--sch-ink)" font-family="var(--font-mono)" font-size="8" font-weight="700">INV MIG</text>
      <text x="91" y="60" text-anchor="middle" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="7.3">AC → DC</text>
      <line x1="72" y1="67" x2="110" y2="67" stroke="var(--cobalt)" stroke-width="1.1" stroke-dasharray="3 2"/>

      <!-- Robotic Arm + Welding Arc -->
      <path d="M 118 54 L 136 54 L 154 30 L 182 34 L 188 52" fill="none" stroke="var(--sch-equip-stroke)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="154" cy="30" r="3.4" fill="var(--sch-node-bg)" stroke="var(--cobalt)" stroke-width="1.5"/>
      <circle cx="182" cy="34" r="3.2" fill="var(--sch-node-bg)" stroke="var(--cobalt)" stroke-width="1.5"/>
      <!-- Welding Arc Flash -->
      <polygon points="189,55 193,62 186,61 190,69 182,62 187,60" fill="var(--amber)" stroke="var(--amber)" stroke-width="0.7"/>
      <circle cx="188" cy="61" r="9" fill="var(--amber)" fill-opacity="0.22"/>
      <!-- Workpiece & Fixture Table -->
      <rect x="150" y="70" width="64" height="10" rx="1.5" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="1.4"/>
      <line x1="142" y1="81" x2="220" y2="81" stroke="var(--sch-equip-stroke)" stroke-width="1.8"/>
      <text x="182" y="95" text-anchor="middle" fill="var(--emerald)" font-family="var(--font-mono)" font-size="7.8" font-weight="700">Arco Útil ${fmtPct(mQ2.usefulPct, 0)}</text>

      <!-- Distorted Harmonic Scope + Crimson Loss Box -->
      <rect x="224" y="10" width="90" height="42" rx="4" fill="var(--sch-node-bg)" stroke="var(--crimson)" stroke-width="1"/>
      <text x="269" y="20" text-anchor="middle" fill="var(--crimson)" font-family="var(--font-mono)" font-size="7" font-weight="700">THD 18% · FP 0,48</text>
      <line x1="230" y1="37" x2="308" y2="37" stroke="var(--sch-frame)" stroke-width="0.8"/>
      <path d="M 231 37 L 236 29 L 240 34 L 244 28 L 250 45 L 254 41 L 258 46 L 264 37 L 269 29 L 273 34 L 277 28 L 283 45 L 287 41 L 291 46 L 297 37 L 302 30 L 306 37" fill="none" stroke="var(--crimson)" stroke-width="1.5" stroke-linejoin="round"/>

      <rect x="224" y="58" width="90" height="36" rx="4" fill="var(--crimson-soft)" stroke="var(--crimson)" stroke-width="1"/>
      <text x="269" y="72" text-anchor="middle" fill="var(--crimson)" font-family="var(--font-mono)" font-size="7.4" font-weight="700">⚠ Reactiva / THD</text>
      <text x="269" y="85" text-anchor="middle" fill="var(--crimson)" font-family="var(--font-mono)" font-size="8.2" font-weight="700">Pérdida ${fmtPct(mQ2.lossPct, 0)}</text>
    `;

    // Q3: Compresor de Tornillo 40 HP y Red
    const q3Diagram = `
      <!-- Electric Feeder + VFD Block -->
      <path d="M 10 54 L 30 54" fill="none" stroke="var(--cobalt)" stroke-width="2" marker-end="url(#arrB-cobalt)"/>
      <text x="10" y="24" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="7.4" font-weight="700">⚡ ${fmtNum(mQ3.elecKwh)}</text>
      <text x="10" y="33" fill="var(--sch-ink-muted)" font-family="var(--font-mono)" font-size="6.8">kWh/mes</text>
      <rect x="34" y="38" width="32" height="32" rx="3.5" fill="var(--cobalt-soft)" stroke="var(--cobalt)" stroke-width="1.4"/>
      <text x="50" y="53" text-anchor="middle" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="7.6" font-weight="700">VFD</text>
      <text x="50" y="63" text-anchor="middle" fill="var(--sch-ink-muted)" font-family="var(--font-mono)" font-size="6.4">40 HP</text>

      <!-- Air Intake Filter -> Rotary Screw Stage -->
      <rect x="84" y="10" width="28" height="14" rx="2" fill="var(--sch-node-head)" stroke="var(--sch-equip-stroke)" stroke-width="1.2"/>
      <text x="98" y="19.5" text-anchor="middle" fill="var(--sch-ink-muted)" font-family="var(--font-mono)" font-size="6.2" font-weight="700">FILTRO</text>
      <line x1="98" y1="24" x2="98" y2="37" stroke="var(--sch-equip-stroke)" stroke-width="1.3"/>
      <line x1="66" y1="54" x2="80" y2="54" stroke="var(--sch-equip-stroke)" stroke-width="2"/>
      <circle cx="98" cy="54" r="17" fill="var(--violet-soft)" stroke="var(--violet)" stroke-width="1.6"/>
      <path d="M 88 46 L 109 50 M 88 62 L 109 58" stroke="var(--sch-equip-stroke)" stroke-width="1.5" stroke-linecap="round"/>
      <text x="98" y="83" text-anchor="middle" fill="var(--sch-ink-muted)" font-family="var(--font-mono)" font-size="7">TORNILLO</text>

      <!-- Dryer + Receiver Tank + PT Sensor -->
      <line x1="115" y1="54" x2="132" y2="54" stroke="var(--violet)" stroke-width="1.8"/>
      <rect x="132" y="39" width="32" height="30" rx="3" fill="var(--sch-equip-fill)" stroke="var(--violet)" stroke-width="1.4"/>
      <text x="148" y="56.5" text-anchor="middle" fill="var(--sch-ink)" font-family="var(--font-mono)" font-size="6.7" font-weight="700">SECAD.</text>
      <line x1="164" y1="54" x2="178" y2="54" stroke="var(--violet)" stroke-width="1.8"/>

      <rect x="178" y="28" width="28" height="52" rx="12" fill="var(--violet-soft)" stroke="var(--violet)" stroke-width="1.7"/>
      <text x="192" y="53" text-anchor="middle" fill="var(--sch-ink)" font-family="var(--font-mono)" font-size="6.6" font-weight="700">110→90</text>
      <text x="192" y="63" text-anchor="middle" fill="var(--violet)" font-family="var(--font-mono)" font-size="6.5" font-weight="700">PSI</text>
      <!-- ISA PT Sensor -->
      <line x1="192" y1="28" x2="192" y2="20" stroke="var(--cobalt)" stroke-width="1.2"/>
      <circle cx="192" cy="13" r="8.5" fill="var(--cobalt-soft)" stroke="var(--cobalt)" stroke-width="1.2"/>
      <text x="192" y="15.8" text-anchor="middle" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="7" font-weight="700">PT</text>

      <!-- Distribution Line: Useful Work vs Ultrasonic Leak Callout -->
      <path d="M 206 42 L 246 42" fill="none" stroke="var(--emerald)" stroke-width="2" stroke-dasharray="5 2.5" marker-end="url(#arrB-emerald)"/>
      <rect x="250" y="27" width="64" height="28" rx="4" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="1"/>
      <text x="282" y="39" text-anchor="middle" fill="var(--emerald)" font-family="var(--font-mono)" font-size="7.3" font-weight="700">Red Útil</text>
      <text x="282" y="49.5" text-anchor="middle" fill="var(--emerald)" font-family="var(--font-mono)" font-size="8" font-weight="700">${fmtPct(mQ3.usefulPct, 0)}</text>

      <!-- Ultrasonic Leak Branch -->
      <path d="M 222 42 L 222 76 L 236 76" fill="none" stroke="var(--crimson)" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#arrB-crimson)"/>
      <rect x="240" y="61" width="74" height="35" rx="4" fill="var(--crimson-soft)" stroke="var(--crimson)" stroke-width="1"/>
      <text x="277" y="74" text-anchor="middle" fill="var(--crimson)" font-family="var(--font-mono)" font-size="7.4" font-weight="700">⚠ Fugas 28%</text>
      <text x="277" y="86.5" text-anchor="middle" fill="var(--crimson)" font-family="var(--font-mono)" font-size="7.8" font-weight="700">Pérd. ${fmtPct(mQ3.lossPct, 0)}</text>
    `;

    // Q4: Prensas Mecánicas/Hidráulicas CNC
    const q4Diagram = `
      <!-- Electric Feeder + CT Sensor + IE Motor -->
      <path d="M 10 48 L 44 48" fill="none" stroke="var(--cobalt)" stroke-width="2" marker-end="url(#arrB-cobalt)"/>
      <text x="10" y="21" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="7.6" font-weight="700">⚡ ${fmtNum(mQ4.elecKwh)} kWh/mes</text>
      <line x1="26" y1="48" x2="26" y2="66" stroke="var(--cobalt)" stroke-width="1.2" stroke-dasharray="2 2"/>
      <circle cx="26" cy="78" r="11" fill="var(--cobalt-soft)" stroke="var(--cobalt)" stroke-width="1.3"/>
      <text x="26" y="80.8" text-anchor="middle" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="7.4" font-weight="700">CT</text>

      <!-- Induction Motor + Flywheel -->
      <rect x="48" y="30" width="44" height="36" rx="4" fill="var(--cobalt-soft)" stroke="var(--cobalt)" stroke-width="1.6"/>
      <text x="70" y="46" text-anchor="middle" fill="var(--sch-ink)" font-family="var(--font-mono)" font-size="8.2" font-weight="700">M 3Φ</text>
      <text x="70" y="57" text-anchor="middle" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="6.8" font-weight="700">IE1→IE3</text>
      <line x1="92" y1="48" x2="108" y2="48" stroke="var(--sch-equip-stroke)" stroke-width="2.2"/>
      <ellipse cx="111" cy="48" rx="4.5" ry="18" fill="var(--sch-node-head)" stroke="var(--sch-equip-stroke)" stroke-width="1.4"/>
      <line x1="116" y1="48" x2="130" y2="48" stroke="var(--sch-equip-stroke)" stroke-width="1.8"/>

      <!-- CNC Stamping Press Frame + Hydraulic Ram + Dies -->
      <rect x="130" y="16" width="76" height="12" rx="2" fill="var(--sch-equip-fill)" stroke="var(--cobalt)" stroke-width="1.6"/>
      <line x1="138" y1="28" x2="138" y2="84" stroke="var(--sch-equip-stroke)" stroke-width="2.4"/>
      <line x1="198" y1="28" x2="198" y2="84" stroke="var(--sch-equip-stroke)" stroke-width="2.4"/>
      <!-- Ram & Die -->
      <rect x="159" y="28" width="18" height="16" fill="var(--cobalt-soft)" stroke="var(--cobalt)" stroke-width="1.3"/>
      <polygon points="148,44 188,44 181,56 155,56" fill="var(--sch-equip-fill)" stroke="var(--sch-equip-stroke)" stroke-width="1.4"/>
      <!-- Sheet Metal Blank -->
      <line x1="126" y1="63" x2="210" y2="63" stroke="var(--emerald)" stroke-width="2.6"/>
      <rect x="148" y="66" width="40" height="11" rx="1.5" fill="var(--sch-node-head)" stroke="var(--sch-equip-stroke)" stroke-width="1.4"/>
      <line x1="126" y1="84" x2="210" y2="84" stroke="var(--sch-equip-stroke)" stroke-width="2"/>
      <text x="168" y="96" text-anchor="middle" fill="var(--emerald)" font-family="var(--font-mono)" font-size="7.4" font-weight="700">Troquel · Útil ${fmtPct(mQ4.usefulPct, 0)}</text>

      <!-- Load Factor & Idle Loss Indicator -->
      <rect x="220" y="14" width="94" height="36" rx="4" fill="var(--sch-node-bg)" stroke="var(--sch-frame)" stroke-width="1"/>
      <text x="267" y="26" text-anchor="middle" fill="var(--sch-ink-muted)" font-family="var(--font-mono)" font-size="7" font-weight="700">CICLO CARGA</text>
      <rect x="228" y="32" width="50" height="10" rx="2" fill="var(--emerald)" fill-opacity="0.85"/>
      <rect x="278" y="32" width="28" height="10" rx="2" fill="var(--crimson)" fill-opacity="0.85"/>
      <text x="253" y="39.5" text-anchor="middle" fill="#fff" font-family="var(--font-mono)" font-size="6.5" font-weight="700">65%</text>
      <text x="292" y="39.5" text-anchor="middle" fill="#fff" font-family="var(--font-mono)" font-size="6.5" font-weight="700">35%</text>

      <rect x="220" y="56" width="94" height="38" rx="4" fill="var(--crimson-soft)" stroke="var(--crimson)" stroke-width="1"/>
      <text x="267" y="70" text-anchor="middle" fill="var(--crimson)" font-family="var(--font-mono)" font-size="7.3" font-weight="700">⚠ Marcha vacío 35%</text>
      <text x="267" y="83" text-anchor="middle" fill="var(--crimson)" font-family="var(--font-mono)" font-size="8" font-weight="700">Pérdida ${fmtPct(mQ4.lossPct, 0)}</text>
    `;

    container.innerHTML = `
      <svg class="schematic-svg" viewBox="0 0 680 400" role="img" aria-label="Figura 1.2: Esquema técnico e instrumentación de los 4 equipos críticos (USE)">
        <defs>
          <pattern id="schB-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--sch-grid)" stroke-width="0.6"/>
          </pattern>
          <pattern id="schB-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="var(--amber)" stroke-opacity="0.32" stroke-width="2"/>
          </pattern>
          <marker id="arrB-cobalt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.8" markerHeight="5.8" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 Z" fill="var(--cobalt)"/>
          </marker>
          <marker id="arrB-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 Z" fill="var(--amber)"/>
          </marker>
          <marker id="arrB-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.8" markerHeight="5.8" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 Z" fill="var(--emerald)"/>
          </marker>
          <marker id="arrB-crimson" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.8" markerHeight="5.8" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 Z" fill="var(--crimson)"/>
          </marker>
        </defs>

        <!-- Blueprint Canvas -->
        <rect x="0" y="0" width="680" height="400" fill="var(--sch-bg)"/>
        <rect x="0" y="0" width="680" height="400" fill="url(#schB-grid)"/>

        ${drawQuadrant({
          id: 'tratamiento_termico',
          x: 12,
          y: 12,
          title: 'Hornos Trat. Térmico',
          m: mQ1,
          cls: cQ1,
          accentColor: 'var(--amber)',
          headerBg: 'var(--amber-soft)',
          instrTag: 'Analizador %O₂ · Tiro · Ajuste ASNM',
          diagramSvg: q1Diagram
        })}

        ${drawQuadrant({
          id: 'soldadura',
          x: 344,
          y: 12,
          title: 'Celdas Soldadura MIG/MAG',
          m: mQ2,
          cls: cQ2,
          accentColor: 'var(--cobalt)',
          headerBg: 'var(--cobalt-soft)',
          instrTag: 'Analizador True-RMS: FP 0,48 · THD 18%',
          diagramSvg: q2Diagram
        })}

        ${drawQuadrant({
          id: 'aire_comprimido',
          x: 12,
          y: 204,
          title: 'Compresor 40 HP y Red',
          m: mQ3,
          cls: cQ3,
          accentColor: 'var(--violet)',
          headerBg: 'var(--violet-soft)',
          instrTag: 'Control VFD · 110→90 PSI · Ultrasonido',
          diagramSvg: q3Diagram
        })}

        ${drawQuadrant({
          id: 'corte_prensado',
          x: 344,
          y: 204,
          title: 'Prensas Mec./Hidr. CNC',
          m: mQ4,
          cls: cQ4,
          accentColor: 'var(--cobalt)',
          headerBg: 'var(--cobalt-soft)',
          instrTag: 'Sensor carga · 35% vacío · Carga <80%',
          diagramSvg: q4Diagram
        })}
      </svg>
    `;

    bindInteractiveProcessNodes(container, ranking, true);
  };

  const renderPlantSchematics = () => {
    const ranking = getUseRanking();
    renderPlantLayoutSchematic(ranking);
    renderUseEquipmentSchematic(ranking);
  };

  const renderProcessesGrid = () => {
    const el = document.getElementById('processes-grid');
    if (!el) return;
    const ranking = getUseRanking();

    el.innerHTML = DATA.caseStudy.processes.map((proc) => {
      const meta = PROCESS_META[proc.id] || {
        code: 'P',
        icon: '⚙️',
        accent: 'cobalt',
        vectors: [{ cls: 'pill-cobalt', label: '⚡ Eléc' }]
      };
      const m = ranking.metrics[proc.id] || getProcessDetailedMetrics(proc.id);
      const cls = getUseClassification(proc.id, ranking.rankMap);
      const chipAccent = meta.accent === 'cobalt' ? '' : ` is-${meta.accent}`;
      const usefulPct = Math.round(m.usefulPct);
      const lossPct = Math.max(0, 100 - usefulPct);

      return `
        <button type="button" class="process-card" data-proc-id="${esc(proc.id)}" data-open-process="${esc(proc.id)}">
          <div class="process-card-top">
            <span class="process-code-chip${chipAccent}">
              <span>${esc(meta.code)}</span>
              <span aria-hidden="true">${meta.icon}</span>
            </span>
            <span class="pill ${cls.pillClass} mono">${esc(cls.cardBadge)}</span>
          </div>

          <div class="process-vector-row">
            ${meta.vectors.map((v) => `<span class="pill ${v.cls}">${v.label}</span>`).join('')}
          </div>

          <h4 class="process-name">${esc(proc.name)}</h4>

          <div class="process-energy-readout mono">
            <span class="process-energy-val">${fmtNum(m.mj)} MJ/mes</span>
            <span class="process-energy-pct">${fmtPct(m.pct, 1)}</span>
          </div>

          <div class="proc-eff-wrap" aria-label="Energía útil ${usefulPct}% frente a pérdidas ${lossPct}%">
            <div class="proc-eff-bar">
              <div class="proc-eff-useful" style="width:${usefulPct}%"></div>
              <div class="proc-eff-loss" style="width:${lossPct}%"></div>
            </div>
            <div class="proc-eff-labels mono">
              <span class="text-emerald">Útil ${usefulPct}%</span>
              <span class="text-crimson">Pérd. ${lossPct}%</span>
            </div>
          </div>

          <div class="process-issue-tags">
            ${proc.keyIssues.slice(0, 3).map((iss) => `<div class="issue-micro">${esc(capFirst(iss))}</div>`).join('')}
          </div>

          <div class="process-foot">
            <span>Abrir ficha energética</span>
            <span aria-hidden="true">→</span>
          </div>
        </button>
      `;
    }).join('');

    bindInteractiveProcessNodes(el, ranking, false);
  };


  const buildDonutSvg = (slices, centerTop, centerBottom) => {
    const r = 60;
    const cx = 86;
    const cy = 86;
    const circ = 2 * Math.PI * r;
    let offset = 0;

    const paths = slices.map((s) => {
      const len = (s.pct / 100) * circ;
      const strokeDasharray = `${len.toFixed(2)} ${(circ - len).toFixed(2)}`;
      const strokeDashoffset = (-offset).toFixed(2);
      offset += len;
      return `
        <circle
          cx="${cx}" cy="${cy}" r="${r}"
          fill="none" stroke="${s.color}" stroke-width="22"
          stroke-dasharray="${strokeDasharray}" stroke-dashoffset="${strokeDashoffset}"
          transform="rotate(-90 ${cx} ${cy})"
          class="donut-seg"
          data-tip-title="${esc(s.label)}"
          data-tip-body="${esc(s.tip)}"
        />
      `;
    }).join('');

    return `
      <svg viewBox="0 0 172 172" width="160" height="160" role="img" aria-label="${esc(centerTop)}">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--bg-surface)" stroke-width="22" />
        ${paths}
        <text x="${cx}" y="${cy - 3}" text-anchor="middle" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="13.5" font-weight="700">${esc(centerTop)}</text>
        <text x="${cx}" y="${cy + 13}" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-sans)" font-size="9.8">${esc(centerBottom)}</text>
      </svg>
    `;
  };

  const renderEnergyMatrix = () => {
    const el = document.getElementById('energy-matrix-container');
    if (!el) return;
    const rows = DATA.energyMatrix;
    const totalMJ = rows.reduce((s, r) => s + r.energyMJ, 0);
    const totalCOP = rows.reduce((s, r) => s + r.costCOP, 0);
    const totalCO2 = rows.reduce((s, r) => s + r.co2TonsMonth, 0);

    const elec = rows[0];
    const gas = rows[1];
    const costPerMJElec = elec.energyMJ ? elec.costCOP / elec.energyMJ : 189;
    const costPerMJGas = gas.energyMJ ? gas.costCOP / gas.energyMJ : 58;
    const ratio = costPerMJGas ? costPerMJElec / costPerMJGas : 3.2;

    const physSlices = rows.map((r) => ({ label: `${r.name} (Físico)`, pct: r.energyPct, color: r.color, tip: `${fmtNum(r.energyMJ)} MJ/mes · ${fmtPct(r.energyPct)}` }));
    const econSlices = rows.map((r) => ({ label: `${r.name} (Económico)`, pct: r.costPct, color: r.color, tip: `${fmtCOP(r.costCOP)}/mes · ${fmtPct(r.costPct)}` }));

    el.innerHTML = `
      <div class="matrix-layout mb-md">
        <div class="donut-box">
          <h4 class="donut-title">Balance Físico (MJ/mes)</h4>
          ${buildDonutSvg(physSlices, fmtNum(totalMJ), 'MJ / mes')}
          <div class="mono" style="font-size:0.75rem;color:var(--text-muted)">⚡ ${fmtPct(elec.energyPct)} · 🔥 ${fmtPct(gas.energyPct)}</div>
        </div>

        <div class="donut-box">
          <h4 class="donut-title">Impacto Económico (COP)</h4>
          ${buildDonutSvg(econSlices, fmtCOP(totalCOP, true), 'Gasto / mes')}
          <div class="mono" style="font-size:0.75rem;color:var(--text-muted)">⚡ ${fmtPct(elec.costPct)} · 🔥 ${fmtPct(gas.costPct)}</div>
        </div>

        <div class="matrix-bars-panel">
          <div class="stacked-bar-row">
            <div class="stacked-bar-meta">
              <span>Participación Física</span>
              <span class="mono">${fmtNum(totalMJ)} MJ/mes</span>
            </div>
            <div class="stacked-bar-track">
              ${rows.map((r) => `<div class="stacked-seg" style="width:${r.energyPct.toFixed(1)}%;background:${r.color}">${fmtPct(r.energyPct, 1)}</div>`).join('')}
            </div>
          </div>

          <div class="stacked-bar-row">
            <div class="stacked-bar-meta">
              <span>Participación Económica</span>
              <span class="mono">${fmtCOP(totalCOP)}</span>
            </div>
            <div class="stacked-bar-track">
              ${rows.map((r) => `<div class="stacked-seg" style="width:${r.costPct.toFixed(1)}%;background:${r.color}">${fmtPct(r.costPct, 1)}</div>`).join('')}
            </div>
          </div>

          <div class="matrix-insight-box">
            <strong>Asimetría MJ vs. COP:</strong>
            1 MJ eléctrico (<span class="mono">$${fmtNum(costPerMJElec, 0)}/MJ</span>) cuesta
            <span class="mono"><strong>${fmtNum(ratio, 1)}×</strong></span> más que 1 MJ de gas (<span class="mono">$${fmtNum(costPerMJGas, 0)}/MJ</span>).
          </div>
        </div>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Energético</th>
              <th class="num-col">Consumo</th>
              <th class="num-col">Factor</th>
              <th class="num-col">MJ/mes</th>
              <th class="num-col">% Físico</th>
              <th class="num-col">Costo (COP)</th>
              <th class="num-col">% Costo</th>
              <th class="num-col">tCO₂/mes</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((r) => `
              <tr>
                <td><strong>${esc(r.icon)} ${esc(r.name)}</strong></td>
                <td class="num-col">${fmtNum(r.quantity)} ${esc(r.unit)}</td>
                <td class="num-col">${esc(r.conversionFactor)}</td>
                <td class="num-col">${fmtNum(r.energyMJ)}</td>
                <td class="num-col">${fmtPct(r.energyPct)}</td>
                <td class="num-col">${fmtCOP(r.costCOP)}</td>
                <td class="num-col">${fmtPct(r.costPct)}</td>
                <td class="num-col">${fmtNum(r.co2TonsMonth, 2)}</td>
              </tr>
            `).join('')}
            <tr style="background:var(--bg-elevated);font-weight:700">
              <td>TOTAL PLANTA</td>
              <td class="num-col">${fmtNum(DATA.caseStudy.totalMonthlyEnergyKwhEq)} kWh-eq</td>
              <td class="num-col">—</td>
              <td class="num-col">${fmtNum(totalMJ)}</td>
              <td class="num-col">100,0%</td>
              <td class="num-col">${fmtCOP(totalCOP)}</td>
              <td class="num-col">100,0%</td>
              <td class="num-col">${fmtNum(totalCO2, 2)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;

    el.querySelectorAll('.donut-seg').forEach((seg) => {
      seg.addEventListener('mouseenter', (e) => showTooltip(e, seg.dataset.tipTitle, seg.dataset.tipBody));
      seg.addEventListener('mousemove', moveTooltip);
      seg.addEventListener('mouseleave', hideTooltip);
    });
  };

  const renderSankey = () => {
    const stage = document.getElementById('sankey-diagram-stage');
    if (!stage || !DATA.sankeyModel) return;

    const model = DATA.sankeyModel;
    const width = 1040;
    const height = 455;
    const topPad = 40;
    const bottomPad = 22;
    const colXs = [24, 375, 730];
    const nodeW = 16;
    const usableH = height - topPad - bottomPad;
    const scale = (usableH - 95) / Math.max(1, model.totalMJ);

    const nodeMap = {};
    for (let c = 0; c < model.colCount; c++) {
      const colNodes = model.nodes.filter((n) => n.col === c);
      const totalH = colNodes.reduce((s, n) => s + Math.max(18, n.value * scale), 0);
      const gap = colNodes.length > 1 ? Math.min(22, Math.max(10, (usableH - totalH) / (colNodes.length - 1))) : 0;
      let y = topPad + Math.max(0, (usableH - totalH - gap * (colNodes.length - 1)) / 2);

      colNodes.forEach((n) => {
        const h = Math.max(18, n.value * scale);
        nodeMap[n.id] = { ...n, x: colXs[c], y, w: nodeW, h, outOffset: 0, inOffset: 0 };
        y += h + gap;
      });
    }

    const renderedLinks = model.links.map((lk, idx) => {
      const src = nodeMap[lk.source];
      const tgt = nodeMap[lk.target];
      if (!src || !tgt) return null;
      const thickness = Math.max(3, lk.value * scale);
      const y0 = Math.min(src.y + src.h - 2, src.y + src.outOffset + thickness / 2);
      const y1 = Math.min(tgt.y + tgt.h - 2, tgt.y + tgt.inOffset + thickness / 2);
      src.outOffset += thickness;
      tgt.inOffset += thickness;

      const x0 = src.x + src.w;
      const x1 = tgt.x;
      const cx = (x0 + x1) / 2;
      const d = `M ${x0} ${y0} C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
      const strokeColor = lk.isLoss ? '#f43f5e' : (lk.carrier === 'gas' ? '#f59e0b' : '#38bdf8');
      const matches =
        STATE.sankeyFilter === 'all' ||
        (STATE.sankeyFilter === 'electricity' && lk.carrier === 'electricity') ||
        (STATE.sankeyFilter === 'gas' && lk.carrier === 'gas') ||
        (STATE.sankeyFilter === 'losses' && lk.isLoss);

      const hl = STATE.sankeyHighlight;
      const connected = !hl || lk.source === hl || lk.target === hl;

      return {
        ...lk,
        idx,
        d,
        thickness,
        strokeColor,
        srcLabel: src.label,
        tgtLabel: tgt.label,
        opacity: matches
          ? (hl
              ? (connected ? (lk.isLoss ? 0.82 : 0.7) : 0.05)
              : (lk.isLoss ? 0.56 : 0.44))
          : 0.08
      };
    }).filter(Boolean);

    const effNote = model.totals ? ` · Eficiencia ${fmtNum(model.totals.overallEfficiencyPct, 1)}%` : '';
    const colTitles = [
      { x: colXs[0], anchor: 'start', text: `1. ENTRADA (${fmtNum(model.totalMJ)} MJ/MES)` },
      { x: colXs[1] + nodeW / 2, anchor: 'middle', text: '2. PROCESOS Y CONVERSIÓN' },
      { x: width - 14, anchor: 'end', text: `3. ÚTIL VS. PÉRDIDAS${effNote}` }
    ];

    stage.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Diagrama Sankey Energético-Productivo">
        ${colTitles.map((ct) => `
          <text x="${ct.x}" y="22" text-anchor="${ct.anchor}" fill="var(--text-dim)" font-family="var(--font-mono)" font-size="10.2" font-weight="700" letter-spacing="0.05em">${esc(ct.text)}</text>
        `).join('')}

        <g class="sankey-links">
          ${renderedLinks.map((lk) => `
            <path class="sankey-link" data-link-idx="${lk.idx}" d="${lk.d}" fill="none" stroke="${lk.strokeColor}" stroke-width="${lk.thickness.toFixed(1)}" stroke-opacity="${lk.opacity}" />
          `).join('')}
        </g>

        <g class="sankey-nodes">
          ${Object.values(nodeMap).map((n) => {
            const lx = n.x + n.w + 8;
            const pct = fmtPct((n.value / Math.max(1, model.totalMJ)) * 100, 1);
            const shortLbl = n.label.length > 34 ? `${n.label.slice(0, 32)}…` : n.label;
            // Etapa 2 (procesos y conversión): se omiten las etiquetas de texto para no
            // superponerlas sobre las bandas; el nombre y el valor siguen en el tooltip.
            const hideLabel = n.col === 1;
            return `
              <g class="sankey-node ${STATE.sankeyHighlight === n.id ? 'is-highlighted' : ''}" data-node-id="${esc(n.id)}">
                <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="3" fill="${n.color}" stroke="${STATE.sankeyHighlight === n.id ? '#f8fafc' : 'transparent'}" stroke-width="2" />
                ${hideLabel ? '' : `<text x="${lx}" y="${n.y + Math.min(n.h / 2 - 1, 13)}" text-anchor="start" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="10.8" font-weight="700">${esc(shortLbl)}</text>
                <text x="${lx}" y="${n.y + Math.min(n.h / 2 + 12, 26)}" text-anchor="start" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="9.6">${fmtNum(n.value)} MJ (${pct})</text>`}
              </g>
            `;
          }).join('')}
        </g>
      </svg>
    `;

    const inspector = document.getElementById('sankey-inspector');
    const linkEls = stage.querySelectorAll('.sankey-link');

    linkEls.forEach((pathEl) => {
      const lk = renderedLinks.find((x) => x.idx === Number(pathEl.dataset.linkIdx));
      if (!lk) return;
      const pctNum = (lk.value / Math.max(1, model.totalMJ)) * 100;
      const pct = `${fmtNum(pctNum, 1)} %`;
      const kwhEq = Math.round(lk.value / 3.6);
      const eqPct = `${fmtNum(lk.value)} ÷ ${fmtNum(model.totalMJ)} = ${pct}`;
      const eqKwh = `${fmtNum(lk.value)} ÷ 3,6 = ${fmtNum(kwhEq)} kWh-eq`;

      pathEl.addEventListener('mouseenter', (e) => {
        linkEls.forEach((p) => p.setAttribute('stroke-opacity', p === pathEl ? '0.9' : '0.12'));
        showTooltip(
          e,
          `${lk.srcLabel} → ${lk.tgtLabel}`,
          `<div class="mono"><strong>${fmtNum(lk.value)} MJ/mes</strong> · ${pct} del balance</div>
           <div class="mono" style="color:var(--text-muted)">${eqPct}</div>
           <div class="mono" style="color:var(--text-muted)">${eqKwh}</div>
           <div>${esc(lk.note)}</div>`
        );
      });
      pathEl.addEventListener('mousemove', moveTooltip);
      pathEl.addEventListener('mouseleave', () => {
        linkEls.forEach((p) => {
          const item = renderedLinks.find((x) => x.idx === Number(p.dataset.linkIdx));
          if (item) p.setAttribute('stroke-opacity', String(item.opacity));
        });
        hideTooltip();
      });
      pathEl.addEventListener('click', () => {
        if (!inspector) return;
        const pctCompact = `${fmtNum(pctNum, 1)}%`;
        inspector.innerHTML = `
          <span class="mono inspector-tag">${lk.isLoss ? '⚠️ PÉRDIDA' : '⚡ FLUJO ÚTIL'}</span>
          <p class="inspector-text"><strong>${esc(lk.srcLabel)} → ${esc(lk.tgtLabel)}:</strong> <span class="mono">${fmtNum(lk.value)} MJ/mes</span> (<span class="mono">${pctCompact}</span> · <span class="mono">${fmtNum(kwhEq)} kWh-eq</span>) · ${esc(lk.note)}</p>
        `;
      });
    });

    stage.querySelectorAll('.sankey-node').forEach((nodeEl) => {
      const n = nodeMap[nodeEl.dataset.nodeId];
      if (!n) return;
      const pct = `${fmtNum((n.value / Math.max(1, model.totalMJ)) * 100, 1)} %`;
      nodeEl.addEventListener('mouseenter', (e) => showTooltip(
        e,
        n.label,
        `<div class="mono"><strong>${fmtNum(n.value)} MJ/mes</strong> · ${pct} del balance</div>
         <div class="mono" style="color:var(--text-muted)">${fmtNum(n.value)} ÷ ${fmtNum(model.totalMJ)} = ${pct}</div>
         <div>${esc(n.sub)}</div>`
      ));
      nodeEl.addEventListener('mousemove', moveTooltip);
      nodeEl.addEventListener('mouseleave', hideTooltip);
    });
  };

  const bindSankeyFilters = () => {
    document.querySelectorAll('[data-sankey-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        STATE.sankeyFilter = btn.dataset.sankeyFilter;
        // El filtro y el resaltado de proceso no deben combinarse: al filtrar se limpia el resaltado
        STATE.sankeyHighlight = null;
        document.querySelectorAll('[data-sankey-filter]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderSankey();
        const inspector = document.getElementById('sankey-inspector');
        if (inspector) {
          const labels = { all: 'Todos los flujos', electricity: 'Solo electricidad', gas: 'Solo gas natural', losses: 'Solo pérdidas' };
          inspector.innerHTML = `
            <span class="mono inspector-tag">FILTRO ACTIVO</span>
            <p class="inspector-text">${esc(labels[btn.dataset.sankeyFilter] || 'Todos los flujos')} · pasa el cursor sobre una banda para ver su caudal energético.</p>
          `;
        }
      });
    });
  };

  /* ------------------------------------------------------------------------
     8. VISTA 2: ULTRA-COMPACT VISUAL TERM TILES + SLIDE-OVER DRAWER + MAP
  ------------------------------------------------------------------------ */
  const renderVista2 = () => {
    populateTermFilterOptions();
    renderCategoryCards();
    renderTermsExplorer();
    renderConceptMap();
    renderEpistemologicalPillars();
    bindTermControls();
    bindTermDrawerBackdrop();
  };

  const populateTermFilterOptions = () => {
    const terms = DATA.terms;
    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setTxt('count-std-all', terms.length);
    setTxt('count-std-50001', terms.filter((t) => t.standard.includes('50001')).length);
    setTxt('count-std-50002', terms.filter((t) => t.standard.includes('50002')).length);
    setTxt('terms-total-pill', `${terms.length} Términos · ${DATA.categories.length} Categorías`);

    const catSel = document.getElementById('filter-term-category');
    if (catSel) {
      catSel.innerHTML = `<option value="all">Todas (${DATA.categories.length})</option>` +
        DATA.categories.map((c) => `<option value="${esc(c.id)}">${esc(c.code)} ${esc(c.shortName)}</option>`).join('');
    }
    const relSel = document.getElementById('filter-term-relation');
    if (relSel) {
      const relations = [...new Set(terms.map((t) => t.relationType).filter(Boolean))].sort();
      relSel.innerHTML = `<option value="all">Todas</option>` + relations.map((r) => `<option value="${esc(r)}">${esc(r)}</option>`).join('');
    }
    const procSel = document.getElementById('filter-term-process');
    if (procSel) {
      const procs = [...new Set(terms.flatMap((t) => t.relatedProcesses).filter(Boolean))].sort();
      procSel.innerHTML = `<option value="all">Todos</option>` + procs.map((p) => `<option value="${esc(p)}">${esc(p)}</option>`).join('');
    }
  };

  const renderCategoryCards = () => {
    const grid = document.getElementById('category-cards-grid');
    if (!grid) return;

    grid.innerHTML = DATA.categories.map((cat) => `
      <button type="button" class="cat-card ${STATE.termCategory === cat.id ? 'is-selected' : ''}" data-cat-id="${esc(cat.id)}" style="--cat-accent:${esc(cat.color)}" data-info-title="${esc(cat.code)} ${esc(cat.shortName)}" data-info-tip="${esc(cat.summary)}">
        <div class="cat-card-top">
          <span class="cat-code">${esc(cat.code)}</span>
          <span class="pill pill-neutral mono">${cat.count50001 + cat.count50002}</span>
        </div>
        <h3 class="cat-name">${esc(cat.shortName)}</h3>
        <div class="cat-counts">
          <span>50001: <strong>${cat.count50001}</strong></span>
          <span>·</span>
          <span>50002: <strong>${cat.count50002}</strong></span>
        </div>
      </button>
    `).join('');

    grid.querySelectorAll('.cat-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.dataset.catId;
        STATE.termCategory = STATE.termCategory === id ? 'all' : id;
        const sel = document.getElementById('filter-term-category');
        if (sel) sel.value = STATE.termCategory;
        renderCategoryCards();
        renderTermsExplorer();
      });
    });
  };

  const getFilteredTerms = () => {
    const q = STATE.termSearch.trim().toLowerCase();
    return DATA.terms.filter((t) => {
      if (STATE.termStandard !== 'all' && t.standard !== STATE.termStandard) return false;
      if (STATE.termCategory !== 'all' && t.category !== STATE.termCategory) return false;
      if (STATE.termRelation !== 'all' && t.relationType !== STATE.termRelation) return false;
      if (STATE.termProcess !== 'all' && !t.relatedProcesses.includes(STATE.termProcess)) return false;
      if (q) {
        const hay = [
          t.code, t.term, t.englishTerm, t.quick.concept, t.quick.citedRef,
          ...(t.quick.keywords || []), t.ownWords, t.caseApplication, t.relationType, ...t.relatedProcesses
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  };

  const relationPillClass = (rel) => {
    const s = String(rel || '').toLowerCase();
    if (s.includes('idéntic') || s.includes('identic')) return 'pill-emerald';
    if (s.includes('evoluci')) return 'pill-cobalt';
    if (s.includes('contraste') || s.includes('falso')) return 'pill-crimson';
    if (s.includes('complement')) return 'pill-violet';
    return 'pill-amber';
  };

  const getCategoryObj = (catId) => DATA.categories.find((c) => c.id === catId) || { code: '', shortName: catId, color: '#38bdf8' };

  const renderTermsExplorer = () => {
    const container = document.getElementById('terms-explorer-container');
    const status = document.getElementById('terms-count-status');
    const chipsEl = document.getElementById('terms-active-filters');
    if (!container) return;

    const filtered = getFilteredTerms();
    if (status) status.textContent = `Mostrando ${filtered.length} de ${DATA.terms.length} términos`;

    if (chipsEl) {
      const chips = [];
      if (STATE.termStandard !== 'all') chips.push(STATE.termStandard);
      if (STATE.termCategory !== 'all') chips.push(getCategoryObj(STATE.termCategory).shortName);
      if (STATE.termRelation !== 'all') chips.push(STATE.termRelation);
      if (STATE.termProcess !== 'all') chips.push(STATE.termProcess);
      if (STATE.termSearch.trim()) chips.push(`"${STATE.termSearch.trim()}"`);
      chipsEl.innerHTML = chips.map((c) => `<span class="pill pill-cobalt">${esc(c)}</span>`).join('');
    }

    if (STATE.termViewMode === 'map') {
      container.innerHTML = '';
      document.getElementById('concept-map-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (!filtered.length) {
      container.innerHTML = `<div class="empty-state"><strong>Sin resultados con los filtros actuales.</strong></div>`;
      return;
    }

    if (STATE.termViewMode === 'table') {
      renderTermsComparisonTable(container, filtered);
    } else {
      renderVisualTermTiles(container, filtered);
    }
  };

  /* Ultra-Compact Visual Term Tiles */
  const renderVisualTermTiles = (container, list) => {
    container.innerHTML = `
      <div class="term-tiles-grid">
        ${list.map((t) => {
          const cat = getCategoryObj(t.category);
          const is50001 = t.standard.includes('50001');
          return `
            <button type="button" class="term-tile" data-open-term="${esc(t.id)}" style="--tile-accent:${esc(cat.color)}">
              <div class="term-tile-top">
                <span class="term-tile-icon" aria-hidden="true">${esc(t.quick.visualIcon)}</span>
                <div class="term-tile-badges">
                  <span class="pill ${is50001 ? 'pill-cobalt' : 'pill-violet'} mono">${is50001 ? '50001' : '50002'}</span>
                  <span class="pill ${relationPillClass(t.relationType)}">${esc(t.relationType)}</span>
                </div>
              </div>
              <div class="term-tile-heading">
                <span class="term-code">${esc(t.code)}</span>
                <h3 class="term-tile-title">${esc(t.term)}</h3>
              </div>
              <p class="term-tile-concept clamp-3">${esc(t.quick.concept)}</p>
              <div class="term-tile-foot">
                <span class="cited-ref-chip">${esc(t.quick.citedRef)}</span>
                <span class="tile-open-cta">Ficha →</span>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `;

    container.querySelectorAll('[data-open-term]').forEach((tile) => {
      tile.addEventListener('click', () => openTermDrawer(tile.dataset.openTerm));
    });
  };

  const renderTermsComparisonTable = (container, list) => {
    container.innerHTML = `
      <div class="card" style="padding:0">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Norma</th>
                <th>Término</th>
                <th>Concepto Rápido</th>
                <th>Relación / Par</th>
                <th>Referencia</th>
              </tr>
            </thead>
            <tbody>
              ${list.map((t) => `
                <tr class="is-clickable" data-open-term="${esc(t.id)}">
                  <td style="white-space:nowrap">
                    <span class="pill ${t.standard.includes('50001') ? 'pill-cobalt' : 'pill-violet'} mono">${t.standard.includes('50001') ? '50001' : '50002'}</span>
                    <span class="mono" style="font-weight:700;margin-left:5px;color:var(--text-primary)">${esc(t.code)}</span>
                  </td>
                  <td>
                    <strong style="color:var(--text-primary)">${esc(t.quick.visualIcon)} ${esc(t.term)}</strong>
                    ${t.englishTerm ? `<div style="font-size:0.74rem;color:var(--text-muted);font-style:italic">${esc(t.englishTerm)}</div>` : ''}
                  </td>
                  <td>${esc(t.quick.concept)}</td>
                  <td style="white-space:nowrap">
                    <span class="pill ${relationPillClass(t.relationType)}">${esc(t.relationType)}</span>
                    ${t.pairedTermCode ? `<div class="mono" style="font-size:0.71rem;margin-top:3px;color:var(--violet)">↔ ${esc(t.pairedTermCode)}</div>` : ''}
                  </td>
                  <td class="mono" style="font-size:0.73rem;white-space:nowrap">${esc(t.quick.citedRef)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-open-term]').forEach((tr) => {
      tr.addEventListener('click', () => openTermDrawer(tr.dataset.openTerm));
    });
  };

  /* Slide-Over Term Detail Drawer */
  const findPairedTerm = (pairedCode, fromStd) => {
    if (!pairedCode || /sin equivalente/i.test(pairedCode)) return null;
    const clean = String(pairedCode).replace(/^ISO\s*5000[12]:?\s*/i, '').trim();
    const numOnly = clean.match(/\d+\.\d+(?:\.\d+)?/)?.[0] || clean;
    return (
      DATA.terms.find((t) => (t.code === clean || t.code === numOnly) && t.standard !== fromStd) ||
      DATA.terms.find((t) => t.code === clean || t.code === numOnly) ||
      null
    );
  };

  const openTermDrawer = (termId) => {
    const t = DATA.terms.find((x) => x.id === termId);
    if (!t) return;
    STATE.activeDrawerTermId = t.id;

    const backdrop = document.getElementById('term-drawer-backdrop');
    const head = document.getElementById('term-drawer-header');
    const body = document.getElementById('term-drawer-body');
    const foot = document.getElementById('term-drawer-footer');
    if (!backdrop || !head || !body || !foot) return;

    const cat = getCategoryObj(t.category);
    const is50001 = t.standard.includes('50001');
    const paired = findPairedTerm(t.pairedTermCode, t.standard);
    const list = getFilteredTerms();
    const curIdx = list.findIndex((x) => x.id === t.id);
    const prevTerm = curIdx > 0 ? list[curIdx - 1] : null;
    const nextTerm = curIdx >= 0 && curIdx < list.length - 1 ? list[curIdx + 1] : null;

    head.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.8rem">
        <div style="display:flex;gap:0.75rem;align-items:flex-start">
          <span class="term-tile-icon" style="width:48px;height:48px;font-size:1.65rem">${esc(t.quick.visualIcon)}</span>
          <div>
            <div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-bottom:0.35rem">
              <span class="pill ${is50001 ? 'pill-cobalt' : 'pill-violet'} mono">${esc(t.standard)}</span>
              <span class="pill pill-neutral">${esc(cat.code)} ${esc(cat.shortName)}</span>
              <span class="pill ${relationPillClass(t.relationType)}">${esc(t.relationType)}</span>
            </div>
            <h3 id="term-drawer-title" style="margin:0;font-family:var(--font-display);font-size:1.22rem;line-height:1.2">
              <span class="term-code" style="margin-right:0.35rem">${esc(t.code)}</span>${esc(t.term)}
            </h3>
            ${t.englishTerm ? `<div style="font-size:0.82rem;color:var(--text-muted);font-style:italic;margin-top:2px">${esc(t.englishTerm)} · ${esc(t.quick.citedRef)}</div>` : ''}
          </div>
        </div>
        <button type="button" class="btn-icon-close" id="btn-close-term-drawer" aria-label="Cerrar ficha">×</button>
      </div>
      <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;margin-top:0.65rem">
        ${(t.quick.keywords || []).map((kw) => `<span class="cited-ref-chip">#${esc(kw)}</span>`).join('')}
        ${paired ? `
          <button type="button" class="paired-chip" id="btn-drawer-jump-paired" style="margin-left:auto">
            ↔ Ir al par: ${esc(paired.standard.includes('50001') ? '50001' : '50002')} · ${esc(paired.code)} ${esc(paired.term)}
          </button>
        ` : (t.pairedTermCode ? `<span class="cited-ref-chip" style="margin-left:auto">${esc(t.pairedTermCode)}</span>` : '')}
      </div>
    `;

    body.innerHTML = `
      <div class="drawer-block drawer-block-highlight">
        <span class="term-section-label">Concepto Clave &amp; Reescritura Propia</span>
        <p>${esc(t.ownWords || t.quick.concept)}</p>
      </div>

      <div class="drawer-block">
        <span class="term-section-label">Definición Normativa Referenciada</span>
        <p>${esc(t.normativeReference)}</p>
      </div>

      <div class="drawer-block">
        <span class="term-section-label">Aplicación a la Planta Automotriz</span>
        <p>${esc(t.caseApplication)}</p>
        ${t.relatedProcesses.length ? `
          <div class="process-tags">
            ${t.relatedProcesses.map((p) => `<span class="pill pill-cobalt">${esc(p)}</span>`).join('')}
          </div>
        ` : ''}
      </div>

      <div class="drawer-block">
        <span class="term-section-label">Comparación ISO 50001 ↔ ISO 50002</span>
        <p>${esc(t.isoComparison)}</p>
      </div>

      <div class="drawer-block drawer-block-debate">
        <span class="term-section-label">Pregunta de Debate Doctoral</span>
        <p style="font-weight:600;color:var(--text-primary);margin-bottom:0.55rem">${esc(t.discussionQuestion)}</p>
        ${t.discussionKeyPoints.length ? `
          <button type="button" class="btn btn-sm btn-ghost" id="btn-drawer-toggle-guide" aria-expanded="false">
            Ver puntos clave de debate ↓
          </button>
          <div class="discussion-guide is-hidden" id="drawer-discussion-guide">
            <ul>${t.discussionKeyPoints.map((kp) => `<li>${esc(kp)}</li>`).join('')}</ul>
          </div>
        ` : ''}
      </div>
    `;

    foot.innerHTML = `
      <button type="button" class="btn btn-sm btn-ghost" id="btn-drawer-prev" ${!prevTerm ? 'disabled' : ''}>← Anterior</button>
      <span class="mono" style="font-size:0.74rem;color:var(--text-muted)">${curIdx >= 0 ? `${curIdx + 1} / ${list.length}` : t.code}</span>
      <button type="button" class="btn btn-sm btn-ghost" id="btn-drawer-next" ${!nextTerm ? 'disabled' : ''}>Siguiente →</button>
    `;

    backdrop.classList.remove('is-hidden');
    backdrop.setAttribute('aria-hidden', 'false');
    body.scrollTop = 0;
    syncOverlayLock();

    document.getElementById('btn-close-term-drawer')?.addEventListener('click', closeTermDrawer);
    document.getElementById('btn-drawer-jump-paired')?.addEventListener('click', () => {
      if (paired) {
        openTermDrawer(paired.id);
        showToast(`Navegado a par normativo: ${paired.code} ${paired.term}`);
      }
    });
    document.getElementById('btn-drawer-toggle-guide')?.addEventListener('click', (e) => {
      const g = document.getElementById('drawer-discussion-guide');
      if (!g) return;
      const hidden = g.classList.toggle('is-hidden');
      e.currentTarget.setAttribute('aria-expanded', String(!hidden));
      e.currentTarget.textContent = hidden ? 'Ver puntos clave de debate ↓' : 'Ocultar puntos clave ↑';
    });
    document.getElementById('btn-drawer-prev')?.addEventListener('click', () => prevTerm && openTermDrawer(prevTerm.id));
    document.getElementById('btn-drawer-next')?.addEventListener('click', () => nextTerm && openTermDrawer(nextTerm.id));
  };

  const closeTermDrawer = () => {
    STATE.activeDrawerTermId = null;
    const backdrop = document.getElementById('term-drawer-backdrop');
    if (backdrop) {
      backdrop.classList.add('is-hidden');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    syncOverlayLock();
  };

  const bindTermDrawerBackdrop = () => {
    document.getElementById('term-drawer-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'term-drawer-backdrop') closeTermDrawer();
    });
  };

  const setTermViewMode = (mode) => {
    STATE.termViewMode = mode;
    document.querySelectorAll('[data-term-mode]').forEach((b) => b.classList.toggle('is-active', b.dataset.termMode === mode));
    renderTermsExplorer();
  };

  const resetTermFilters = (rerender = true) => {
    STATE.termSearch = '';
    STATE.termStandard = 'all';
    STATE.termCategory = 'all';
    STATE.termRelation = 'all';
    STATE.termProcess = 'all';
    ['terms-search'].forEach((id) => { const el = document.getElementById(id); if (el) el.value = ''; });
    ['filter-term-category', 'filter-term-relation', 'filter-term-process'].forEach((id) => { const el = document.getElementById(id); if (el) el.value = 'all'; });
    document.getElementById('btn-clear-terms-search')?.classList.add('is-hidden');
    document.querySelectorAll('#standard-filter-pills .seg-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.standard === 'all'));
    if (rerender) {
      renderCategoryCards();
      renderTermsExplorer();
    }
  };

  const bindTermControls = () => {
    const searchInput = document.getElementById('terms-search');
    const clearBtn = document.getElementById('btn-clear-terms-search');
    searchInput?.addEventListener('input', () => {
      STATE.termSearch = searchInput.value;
      clearBtn?.classList.toggle('is-hidden', !STATE.termSearch);
      if (STATE.termViewMode === 'map') setTermViewMode('cards');
      else renderTermsExplorer();
    });
    clearBtn?.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      STATE.termSearch = '';
      clearBtn.classList.add('is-hidden');
      renderTermsExplorer();
    });
    document.querySelectorAll('#standard-filter-pills .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        STATE.termStandard = btn.dataset.standard;
        document.querySelectorAll('#standard-filter-pills .seg-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        if (STATE.termViewMode === 'map') setTermViewMode('cards');
        else renderTermsExplorer();
      });
    });
    document.getElementById('filter-term-category')?.addEventListener('change', (e) => {
      STATE.termCategory = e.target.value;
      renderCategoryCards();
      if (STATE.termViewMode === 'map') setTermViewMode('cards');
      else renderTermsExplorer();
    });
    document.getElementById('filter-term-relation')?.addEventListener('change', (e) => {
      STATE.termRelation = e.target.value;
      if (STATE.termViewMode === 'map') setTermViewMode('cards');
      else renderTermsExplorer();
    });
    document.getElementById('filter-term-process')?.addEventListener('change', (e) => {
      STATE.termProcess = e.target.value;
      if (STATE.termViewMode === 'map') setTermViewMode('cards');
      else renderTermsExplorer();
    });
    document.getElementById('btn-reset-term-filters')?.addEventListener('click', () => resetTermFilters(true));
    document.querySelectorAll('[data-term-mode]').forEach((btn) => {
      btn.addEventListener('click', () => setTermViewMode(btn.dataset.termMode));
    });
  };

  /* Interactive Concept Map with Quick-Concept Hover Tooltips */
  const findTermForConceptNode = (node) => {
    const code = node.label.match(/\d+\.\d+(?:\.\d+)?/)?.[0];
    if (code) {
      const stdMatch = DATA.terms.find((t) => t.code === code && ((node.group === 'iso50002') === t.standard.includes('50002')));
      if (stdMatch) return stdMatch;
    }
    const clean = node.label.toLowerCase().split('(')[0].trim();
    return DATA.terms.find((t) => t.term.toLowerCase().includes(clean) || clean.includes(t.term.toLowerCase())) || null;
  };

  const renderConceptMap = () => {
    const svgBox = document.getElementById('concept-map-svg-container');
    const sidebar = document.getElementById('concept-map-inspector');
    if (!svgBox || !sidebar) return;

    const { nodes, links } = DATA.conceptMap;
    if (!nodes.length) return;
    const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));
    const selectedId = STATE.selectedConceptNode || nodes[0].id;

    const connectedIds = new Set([selectedId]);
    const connectedLinks = [];
    links.forEach((lk) => {
      if (lk.source === selectedId || lk.target === selectedId) {
        connectedIds.add(lk.source);
        connectedIds.add(lk.target);
        connectedLinks.push(lk);
      }
    });

    const groupColor = (g) => {
      if (g === 'pdca') return '#10b981';
      if (g === 'iso50001') return '#38bdf8';
      if (g === 'iso50002') return '#a78bfa';
      if (g === 'familia') return '#f59e0b';
      return '#38bdf8';
    };

    svgBox.innerHTML = `
      <svg viewBox="0 0 940 505" role="img" aria-label="Mapa Conceptual Interactivo">
        <defs>
          <marker id="cm-arrow" viewBox="0 0 10 10" refX="21" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-dim)" />
          </marker>
          <marker id="cm-arrow-active" viewBox="0 0 10 10" refX="21" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--cobalt)" />
          </marker>
        </defs>

        <rect x="16" y="18" width="318" height="398" rx="10" fill="var(--cobalt)" fill-opacity="0.04" stroke="var(--cobalt-border)" stroke-dasharray="4 4" />
        <text x="30" y="36" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="10" font-weight="700">ISO 50001:2018 (SGEn)</text>

        <circle cx="470" cy="215" r="118" fill="var(--emerald)" fill-opacity="0.04" stroke="var(--emerald-border)" stroke-dasharray="5 5" />
        <text x="470" y="74" text-anchor="middle" fill="var(--emerald-bright)" font-family="var(--font-mono)" font-size="10" font-weight="700">CICLO PHVA</text>

        <rect x="612" y="18" width="312" height="398" rx="10" fill="var(--violet)" fill-opacity="0.04" stroke="var(--violet-border)" stroke-dasharray="4 4" />
        <text x="626" y="36" fill="var(--violet)" font-family="var(--font-mono)" font-size="10" font-weight="700">ISO 50002:2014 (AUDITORÍA)</text>

        <rect x="110" y="424" width="720" height="68" rx="10" fill="var(--amber)" fill-opacity="0.04" stroke="var(--amber-border)" stroke-dasharray="4 4" />
        <text x="126" y="440" fill="var(--amber-bright)" font-family="var(--font-mono)" font-size="9.5" font-weight="700">FAMILIA ISO 50000 &amp; RECIEE</text>

        <g>
          ${links.map((lk) => {
            const s = nodeMap[lk.source];
            const t = nodeMap[lk.target];
            if (!s || !t) return '';
            const active = lk.source === selectedId || lk.target === selectedId;
            const stroke = active ? (lk.type === 'contraste' ? 'var(--crimson)' : 'var(--cobalt)') : 'var(--border-strong)';
            return `<line class="cm-link" x1="${s.x}" y1="${s.y}" x2="${t.x}" y2="${t.y}" stroke="${stroke}" stroke-width="${active ? 2.4 : 1.1}" stroke-dasharray="${lk.type === 'contraste' ? '5 4' : ''}" opacity="${active ? 0.96 : 0.22}" marker-end="${active ? 'url(#cm-arrow-active)' : 'url(#cm-arrow)'}" />`;
          }).join('')}
        </g>

        <g>
          ${nodes.map((n) => {
            const isSel = n.id === selectedId;
            const isConn = connectedIds.has(n.id);
            const col = groupColor(n.group);
            const shortLbl = n.label.length > 22 ? `${n.label.slice(0, 20)}…` : n.label;
            const boxW = Math.max(106, Math.min(154, shortLbl.length * 6.4 + 14));
            return `
              <g class="cm-node-group" data-cm-id="${esc(n.id)}" opacity="${isConn ? 1 : 0.28}">
                ${isSel ? `<circle cx="${n.x}" cy="${n.y}" r="21" fill="${col}" opacity="0.22" />` : ''}
                <circle cx="${n.x}" cy="${n.y}" r="${isSel ? 14 : 10.5}" fill="var(--bg-surface)" stroke="${col}" stroke-width="${isSel ? 3 : 2}" />
                <circle cx="${n.x}" cy="${n.y}" r="4" fill="${col}" />
                <rect x="${n.x - boxW / 2}" y="${n.y + 15}" width="${boxW}" height="19" rx="4" fill="var(--bg-surface)" stroke="${isSel ? col : 'var(--border-hairline)'}" opacity="0.96" />
                <text x="${n.x}" y="${n.y + 27.5}" text-anchor="middle" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="9.5" font-weight="${isSel ? 700 : 600}">${esc(shortLbl)}</text>
              </g>
            `;
          }).join('')}
        </g>
      </svg>
    `;

    const selNode = nodeMap[selectedId] || nodes[0];
    const matchedTerm = findTermForConceptNode(selNode);
    const quickConcept = matchedTerm ? matchedTerm.quick.concept : selNode.description;

    sidebar.innerHTML = `
      <span class="eyebrow mono">NODO ACTIVO</span>
      <h4 style="margin:0;font-family:var(--font-display);font-size:1.05rem">${matchedTerm ? `${esc(matchedTerm.quick.visualIcon)} ` : ''}${esc(selNode.label)}</h4>
      <span class="pill pill-cobalt mono" style="align-self:flex-start">${esc(selNode.standard)}</span>
      <p style="margin:0;font-size:0.84rem;color:var(--text-secondary)">${esc(quickConcept)}</p>
      <div style="border-top:1px solid var(--border-hairline);padding-top:0.6rem">
        <span class="term-section-label">Vínculos (${connectedLinks.length})</span>
        <ul style="margin:0.3rem 0 0;padding-left:1.05rem;font-size:0.79rem;color:var(--text-secondary);display:flex;flex-direction:column;gap:0.28rem">
          ${connectedLinks.map((lk) => {
            const otherId = lk.source === selectedId ? lk.target : lk.source;
            const dir = lk.source === selectedId ? '→' : '←';
            const other = nodeMap[otherId];
            return `<li><strong>${dir} ${esc(other ? other.label : otherId)}</strong>${lk.label ? ` · ${esc(lk.label)}` : ''}</li>`;
          }).join('')}
        </ul>
      </div>
      ${matchedTerm ? `
        <button type="button" class="btn btn-sm btn-primary" id="btn-cm-open-drawer" style="margin-top:auto">Abrir ficha completa →</button>
      ` : ''}
    `;

    document.getElementById('btn-cm-open-drawer')?.addEventListener('click', () => matchedTerm && openTermDrawer(matchedTerm.id));

    svgBox.querySelectorAll('.cm-node-group').forEach((g) => {
      const node = nodeMap[g.dataset.cmId];
      const mt = node ? findTermForConceptNode(node) : null;
      const tipText = mt ? mt.quick.concept : (node?.description || '');
      g.addEventListener('mouseenter', (e) => {
        showTooltip(e, `${mt ? `${mt.quick.visualIcon} ` : ''}${node.label}`, esc(tipText));
      });
      g.addEventListener('mousemove', moveTooltip);
      g.addEventListener('mouseleave', hideTooltip);
      g.addEventListener('click', () => {
        STATE.selectedConceptNode = g.dataset.cmId;
        renderConceptMap();
      });
    });
  };

  const renderEpistemologicalPillars = () => {
    const grid = document.getElementById('epistemological-grid');
    if (!grid) return;

    grid.innerHTML = DATA.epistemologicalPillars.map((p, idx) => {
      const codes = Array.isArray(p.codes) ? p.codes : [];
      const bodyId = `pillar-detail-${idx}`;
      return `
        <article class="pillar-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.45rem;flex-wrap:wrap">
            <span class="pillar-num">HALLAZGO 0${idx + 1}</span>
            <div style="display:flex;gap:0.3rem;flex-wrap:wrap">
              ${codes.slice(0, 2).map((c, ci) => `<span class="pill ${ci === 0 ? 'pill-cobalt' : 'pill-violet'} mono">${esc(c)}</span>`).join('')}
            </div>
          </div>
          <h4 class="pillar-title">${esc(p.title)}</h4>
          <div class="pillar-impact"><strong>Tesis:</strong> ${esc(p.thesis || p.theme)}</div>
          <button type="button" class="btn btn-sm btn-ghost btn-pillar-expand" aria-expanded="false" aria-controls="${bodyId}" style="align-self:flex-start">
            Ver análisis y pregunta ↓
          </button>
          <div class="is-hidden" id="${bodyId}" style="display:flex;flex-direction:column;gap:0.5rem;font-size:0.82rem;color:var(--text-secondary)">
            <p style="margin:0">${esc(p.analysis)}</p>
            ${p.seminarPrompt ? `<div style="padding:0.55rem 0.75rem;border-radius:6px;background:var(--cobalt-soft);border:1px solid var(--cobalt-border);color:var(--text-primary)"><strong>Debate:</strong> ${esc(p.seminarPrompt)}</div>` : ''}
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.btn-pillar-expand').forEach((btn) => {
      btn.addEventListener('click', () => {
        const panel = document.getElementById(btn.getAttribute('aria-controls'));
        if (!panel) return;
        const hidden = panel.classList.toggle('is-hidden');
        btn.setAttribute('aria-expanded', String(!hidden));
        btn.textContent = hidden ? 'Ver análisis y pregunta ↓' : 'Ocultar detalle ↑';
      });
    });
  };

  /* ------------------------------------------------------------------------
     9. VISTA 3: QUANTITATIVE LAB (PARETO + LBEn + MONTE CARLO + IB100/CUSUM)
  ------------------------------------------------------------------------ */
  const renderVista3 = () => {
    renderPareto();
    syncSimulatorInputsToCarrier();
    bindSimulatorControls();
    renderSimulator(false);
    updateContextPills();
  };

  const renderPareto = () => {
    const svgBox = document.getElementById('pareto-svg-container');
    const tblBox = document.getElementById('pareto-table-container');
    if (!svgBox || !tblBox) return;

    const { items, totalMJ } = DATA.pareto;
    const width = 640;
    const height = 330;
    const pad = { top: 28, right: 52, bottom: 82, left: 60 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const maxMJ = Math.max(...items.map((i) => i.energyMJ), 1) * 1.12;
    const barSlot = plotW / Math.max(1, items.length);
    const barW = Math.min(48, barSlot * 0.62);
    const yMJ = (v) => pad.top + plotH - (v / maxMJ) * plotH;
    const yPct = (p) => pad.top + plotH - (p / 100) * plotH;

    const linePts = items.map((it, i) => `${(pad.left + i * barSlot + barSlot / 2).toFixed(1)},${yPct(it.cumulativePct).toFixed(1)}`).join(' ');
    const yTicks = [0, 0.25, 0.5, 0.75, 1];

    svgBox.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Diagrama de Pareto 80/20">
        ${yTicks.map((t) => {
          const val = maxMJ * t;
          const yy = yMJ(val);
          return `
            <line x1="${pad.left}" y1="${yy}" x2="${width - pad.right}" y2="${yy}" stroke="var(--border-hairline)" stroke-dasharray="${t === 0 ? '' : '3 4'}" />
            <text x="${pad.left - 8}" y="${yy + 4}" text-anchor="end" fill="var(--text-dim)" font-family="var(--font-mono)" font-size="10">${fmtNum(val / 1000, 0)}k</text>
            <text x="${width - pad.right + 8}" y="${yy + 4}" text-anchor="start" fill="var(--text-dim)" font-family="var(--font-mono)" font-size="10">${Math.round(t * 100)}%</text>
          `;
        }).join('')}

        <line x1="${pad.left}" y1="${yPct(80)}" x2="${width - pad.right}" y2="${yPct(80)}" stroke="var(--amber)" stroke-width="1.6" stroke-dasharray="6 4" />
        <text x="${width - pad.right - 6}" y="${yPct(80) - 6}" text-anchor="end" fill="var(--amber-bright)" font-family="var(--font-mono)" font-size="10.2" font-weight="700">Umbral USE 80%</text>

        ${items.map((it, i) => {
          const cx = pad.left + i * barSlot + barSlot / 2;
          const x = cx - barW / 2;
          const y = yMJ(it.energyMJ);
          const h = pad.top + plotH - y;
          const fill = it.isUSE ? 'var(--emerald)' : 'var(--text-dim)';
          const shortLbl = it.name.length > 15 ? `${it.name.slice(0, 14)}…` : it.name;
          return `
            <g class="pareto-bar-g" data-pareto-id="${esc(it.id)}" style="cursor:pointer">
              <rect x="${x}" y="${y}" width="${barW}" height="${Math.max(2, h)}" rx="4" fill="${fill}" opacity="0.88" />
              <text x="${cx}" y="${y - 6}" text-anchor="middle" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="9.5" font-weight="700">${fmtPct(it.sharePct, 0)}</text>
              <text x="${cx}" y="${height - pad.bottom + 14}" text-anchor="end" transform="rotate(-24 ${cx} ${height - pad.bottom + 14})" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="10.2">${esc(shortLbl)}</text>
            </g>
          `;
        }).join('')}

        <polyline points="${linePts}" fill="none" stroke="var(--amber)" stroke-width="2.5" />
        ${items.map((it, i) => `<circle cx="${pad.left + i * barSlot + barSlot / 2}" cy="${yPct(it.cumulativePct)}" r="4.2" fill="var(--bg-surface)" stroke="var(--amber)" stroke-width="2.2" />`).join('')}
      </svg>
    `;
    triggerChartAnim(svgBox);

    tblBox.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>Sistema</th>
            <th>Portador</th>
            <th class="num-col">MJ/mes</th>
            <th class="num-col">%</th>
            <th class="num-col">Acum.</th>
            <th>USE</th>
          </tr>
        </thead>
        <tbody>
          ${items.map((it) => `
            <tr data-pareto-row="${esc(it.id)}">
              <td><strong style="color:var(--text-primary)">${esc(it.name)}</strong></td>
              <td><span class="pill ${/gas/i.test(it.energySource) ? 'pill-amber' : 'pill-cobalt'}">${/gas/i.test(it.energySource) ? '🔥 Gas+Aux' : '⚡ Eléctrico'}</span></td>
              <td class="num-col">${fmtNum(it.energyMJ)}</td>
              <td class="num-col">${fmtPct(it.sharePct)}</td>
              <td class="num-col">${fmtPct(it.cumulativePct)}</td>
              <td>${it.isUSE ? '<span class="pill pill-emerald mono">USE</span>' : '<span class="pill pill-neutral">No</span>'}</td>
            </tr>
          `).join('')}
          <tr style="background:var(--bg-elevated);font-weight:700">
            <td colspan="2">TOTAL (${items.filter((i) => i.isUSE).length} USE)</td>
            <td class="num-col">${fmtNum(totalMJ)}</td>
            <td class="num-col">100,0%</td>
            <td class="num-col">—</td>
            <td><span class="mono text-emerald">${fmtPct(items.filter((i) => i.isUSE).reduce((s, i) => s + i.sharePct, 0))}</span></td>
          </tr>
        </tbody>
      </table>
    `;

    svgBox.querySelectorAll('.pareto-bar-g').forEach((g) => {
      const it = items.find((x) => x.id === g.dataset.paretoId);
      if (!it) return;
      g.addEventListener('mouseenter', (e) => {
        tblBox.querySelectorAll('tbody tr[data-pareto-row]').forEach((tr) => tr.classList.toggle('is-highlighted', tr.dataset.paretoRow === it.id));
        showTooltip(e, it.name, `<div class="mono">${fmtNum(it.energyMJ)} MJ/mes (${fmtPct(it.sharePct)} · Acum. ${fmtPct(it.cumulativePct)})</div><div>${it.isUSE ? '<strong>Uso Significativo (USE)</strong>' : 'Uso No Significativo'}</div>`);
      });
      g.addEventListener('mousemove', moveTooltip);
      g.addEventListener('mouseleave', () => {
        tblBox.querySelectorAll('tbody tr').forEach((tr) => tr.classList.remove('is-highlighted'));
        hideTooltip();
      });
    });
  };

  const syncSimulatorInputsToCarrier = () => {
    const cfg = DATA.regression[STATE.carrier];
    const slProd = document.getElementById('slider-prod');
    const slE0 = document.getElementById('slider-e0');
    const slM = document.getElementById('slider-m');
    if (slProd) {
      slProd.min = cfg.minProd;
      slProd.max = cfg.maxProd;
      slProd.step = cfg.maxProd > 120 ? 2 : 1;
      slProd.value = STATE.simProd;
    }
    if (slE0) slE0.value = STATE.simDeltaE0;
    if (slM) slM.value = STATE.simDeltaM;
    const lblVar = document.getElementById('lbl-prod-var');
    if (lblVar) lblVar.textContent = cfg.prodVar;
  };

  const generateMonteCarloSeries = () => {
    const c = STATE.carrier;
    const cfg = DATA.regression[c];
    const pts = cfg.monthlyData.map((pt) => {
      const lb = cfg.m * pt.production + cfg.e0;
      const sign = Math.random() < 0.5 ? -1 : 1;
      const pctVariance = 0.10 + Math.random() * 0.08; // ±10% to ±18%
      return {
        month: pt.month,
        production: pt.production,
        actual: Math.max(10, Math.round(lb * (1 + sign * pctVariance)))
      };
    });

    // Compute empirical R² against LBEn
    const meanY = pts.reduce((s, d) => s + d.actual, 0) / pts.length;
    const ssTot = pts.reduce((s, d) => s + Math.pow(d.actual - meanY, 2), 0) || 1;
    const ssRes = pts.reduce((s, d) => s + Math.pow(d.actual - (cfg.m * d.production + cfg.e0), 2), 0);
    const empR2 = Math.max(0.15, Math.min(0.99, 1 - ssRes / ssTot));

    STATE.monteCarloActive[c] = true;
    STATE.monteCarloPoints[c] = pts;
    STATE.monteCarloR2[c] = empR2;
    document.getElementById('btn-reset-monte-carlo')?.classList.remove('is-hidden');
    renderSimulator(true);
    showToast(`🎲 Monte Carlo generado para ${cfg.label} (±10–18% · R² = ${fmtNum(empR2, 2)})`);
  };

  const bindSimulatorControls = () => {
    document.querySelectorAll('#carrier-toggle .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        STATE.carrier = btn.dataset.carrier;
        const cfg = DATA.regression[STATE.carrier];
        STATE.simProd = cfg.defaultProd;
        STATE.simDeltaE0 = cfg.recommendedDeltaE0;
        STATE.simDeltaM = cfg.recommendedDeltaM;
        document.querySelectorAll('#carrier-toggle .seg-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        document.getElementById('btn-reset-monte-carlo')?.classList.toggle('is-hidden', !STATE.monteCarloActive[STATE.carrier]);
        syncSimulatorInputsToCarrier();
        renderSimulator(true);
      });
    });

    document.getElementById('slider-prod')?.addEventListener('input', (e) => {
      STATE.simProd = toNum(e.target.value, 125);
      renderSimulator(false);
    });
    document.getElementById('slider-e0')?.addEventListener('input', (e) => {
      STATE.simDeltaE0 = toNum(e.target.value, 0);
      renderSimulator(false);
    });
    document.getElementById('slider-m')?.addEventListener('input', (e) => {
      STATE.simDeltaM = toNum(e.target.value, 0);
      renderSimulator(false);
    });
    document.getElementById('btn-sim-baseline')?.addEventListener('click', () => {
      STATE.simDeltaE0 = 0;
      STATE.simDeltaM = 0;
      syncSimulatorInputsToCarrier();
      renderSimulator(true);
    });
    document.getElementById('btn-sim-target')?.addEventListener('click', () => {
      const cfg = DATA.regression[STATE.carrier];
      STATE.simDeltaE0 = cfg.recommendedDeltaE0;
      STATE.simDeltaM = cfg.recommendedDeltaM;
      syncSimulatorInputsToCarrier();
      renderSimulator(true);
    });
    document.getElementById('btn-monte-carlo')?.addEventListener('click', generateMonteCarloSeries);
    document.getElementById('btn-reset-monte-carlo')?.addEventListener('click', () => {
      STATE.monteCarloActive[STATE.carrier] = false;
      STATE.monteCarloPoints[STATE.carrier] = null;
      STATE.monteCarloR2[STATE.carrier] = null;
      document.getElementById('btn-reset-monte-carlo')?.classList.add('is-hidden');
      renderSimulator(true);
      showToast('↺ Serie histórica base restaurada');
    });
  };

  const renderSimulator = (animate = false) => {
    const cfg = DATA.regression[STATE.carrier];
    const isElec = STATE.carrier === 'electricity';
    const carrierIcon = isElec ? (CASE_CONFIG.kwhMonth.icon || '⚡') : (CASE_CONFIG.gasM3Month.icon || '🔥');
    const carrierColor = isElec ? 'var(--cobalt)' : 'var(--amber)';

    const isMC = STATE.monteCarloActive[STATE.carrier];
    const activePoints = isMC && STATE.monteCarloPoints[STATE.carrier] ? STATE.monteCarloPoints[STATE.carrier] : cfg.monthlyData;
    const activeR2 = isMC && STATE.monteCarloR2[STATE.carrier] !== null ? STATE.monteCarloR2[STATE.carrier] : cfg.r2;

    const mBase = cfg.m;
    const e0Base = cfg.e0;
    const mSim = mBase * (1 - STATE.simDeltaM / 100);
    const e0Sim = e0Base * (1 - STATE.simDeltaE0 / 100);

    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt('val-prod', `${fmtNum(STATE.simProd)} ${cfg.prodUnit.split('/')[0]}`);
    setTxt('val-e0', STATE.simDeltaE0 === 0 ? '0%' : `-${STATE.simDeltaE0}%`);
    setTxt('val-m', STATE.simDeltaM === 0 ? '0%' : `-${STATE.simDeltaM}%`);
    setTxt('scatter-chart-title', `${carrierIcon} Dispersión ${cfg.label}: LBEn vs. Línea Meta${isMC ? ' (Monte Carlo)' : ''}`);

    const eLB = mBase * STATE.simProd + e0Base;
    const eSim = mSim * STATE.simProd + e0Sim;
    const savingUnit = eLB - eSim;
    const savingPct = eLB > 0 ? (savingUnit / eLB) * 100 : 0;
    const savingCOPMonth = savingUnit * cfg.tariffCOP;
    const ib100Op = eSim > 0 ? (eLB / eSim) * 100 : 100;

    let cum = 0;
    const series = activePoints.map((pt) => {
      const lb = mBase * pt.production + e0Base;
      const residual = pt.actual - lb;
      const simulatedReal = Math.max(10, (mSim * pt.production + e0Sim) + residual * (isMC ? 1.0 : 0.72));
      const ib100 = (lb / simulatedReal) * 100;
      const diff = simulatedReal - lb;
      cum += diff;
      return { month: pt.month, production: pt.production, actualHist: pt.actual, lb, simulatedReal, ib100, diff, cusum: cum };
    });

    const totalCusumUnits = cum;
    const annualSavedCOP = Math.max(0, -totalCusumUnits) * cfg.tariffCOP;

    const kpiStrip = document.getElementById('sim-kpi-strip');
    if (kpiStrip) {
      kpiStrip.innerHTML = `
        <div class="sim-kpi">
          <span class="sim-kpi-label">${carrierIcon} LBEn (R² = ${fmtNum(activeR2, 3)})</span>
          <span class="sim-kpi-val">E = ${fmtNum(mBase, 1)}·P + ${fmtNum(e0Base, 0)}</span>
          <span class="sim-kpi-sub">${esc(cfg.unit)}</span>
        </div>
        <div class="sim-kpi">
          <span class="sim-kpi-label">Línea Meta Simulada</span>
          <span class="sim-kpi-val text-emerald">E' = ${fmtNum(mSim, 1)}·P + ${fmtNum(e0Sim, 0)}</span>
          <span class="sim-kpi-sub">E₀': ${fmtNum(e0Sim, 0)} ${esc(cfg.unit.split('/')[0])}</span>
        </div>
        <div class="sim-kpi">
          <span class="sim-kpi-label">Ahorro en P = ${fmtNum(STATE.simProd)}</span>
          <span class="sim-kpi-val text-cobalt">${fmtNum(savingUnit, 0)} ${esc(cfg.unit.split('/')[0])}/mes</span>
          <span class="sim-kpi-sub">${fmtPct(savingPct)} · ${fmtCOP(savingCOPMonth, true)}/mes</span>
        </div>
        <div class="sim-kpi">
          <span class="sim-kpi-label">IB₁₀₀ Operativo</span>
          <span class="sim-kpi-val ${ib100Op >= 100 ? 'text-emerald' : 'text-crimson'}">${fmtNum(ib100Op, 1)}%</span>
          <span class="sim-kpi-sub">${ib100Op >= 100.5 ? 'Desempeño mejorado' : 'En línea base'}</span>
        </div>
        <div class="sim-kpi">
          <span class="sim-kpi-label">CUSUM Anual</span>
          <span class="sim-kpi-val ${totalCusumUnits <= 0 ? 'text-emerald' : 'text-crimson'}">${totalCusumUnits <= 0 ? '' : '+'}${fmtNum(totalCusumUnits, 0)} ${esc(cfg.unit.split('/')[0])}</span>
          <span class="sim-kpi-sub">Ahorro: ${fmtCOP(annualSavedCOP, true)}</span>
        </div>
      `;
    }

    const eqSub = document.getElementById('scatter-equation-sub');
    if (eqSub) {
      eqSub.innerHTML = `<span class="mono">LBEn: ${fmtNum(mBase, 1)}·P + ${fmtNum(e0Base, 0)}</span> · <span class="mono text-emerald">Meta: ${fmtNum(mSim, 1)}·P + ${fmtNum(e0Sim, 0)}</span> · <span class="mono">Tarifa: $${fmtNum(cfg.tariffCOP)}</span>`;
    }

    renderScatterChart(cfg, activePoints, carrierColor, mBase, e0Base, mSim, e0Sim, eLB, eSim, animate);
    renderIB100Chart(cfg, series, animate);
    renderCusumChart(cfg, series, animate);
  };

  const renderScatterChart = (cfg, pts, carrierColor, mBase, e0Base, mSim, e0Sim, eLB, eSim, animate) => {
    const box = document.getElementById('chart-lben-scatter');
    if (!box) return;
    const width = 920, height = 295;
    const pad = { top: 22, right: 32, bottom: 42, left: 66 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const xMax = cfg.maxProd * 1.05;
    const yMax = Math.max(...pts.map((d) => d.actual), mBase * xMax + e0Base, e0Base) * 1.1;
    const sx = (x) => pad.left + (x / xMax) * plotW;
    const sy = (y) => pad.top + plotH - (y / yMax) * plotH;
    const ticks = [0, 0.25, 0.5, 0.75, 1];

    box.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Dispersión LBEn">
        ${ticks.map((t) => {
          const yy = sy(yMax * t);
          return `<line x1="${pad.left}" y1="${yy}" x2="${width - pad.right}" y2="${yy}" stroke="var(--border-hairline)" stroke-dasharray="${t === 0 ? '' : '3 4'}" />
                  <text x="${pad.left - 8}" y="${yy + 4}" text-anchor="end" fill="var(--text-dim)" font-family="var(--font-mono)" font-size="10">${fmtNum(yMax * t, 0)}</text>`;
        }).join('')}
        ${ticks.map((t) => {
          const xx = sx(xMax * t);
          return `<line x1="${xx}" y1="${pad.top}" x2="${xx}" y2="${pad.top + plotH}" stroke="var(--border-hairline)" stroke-dasharray="3 4" />
                  <text x="${xx}" y="${height - 15}" text-anchor="middle" fill="var(--text-dim)" font-family="var(--font-mono)" font-size="10">${fmtNum(xMax * t, 0)}</text>`;
        }).join('')}

        <polygon points="${sx(0)},${sy(e0Base)} ${sx(xMax)},${sy(mBase * xMax + e0Base)} ${sx(xMax)},${sy(mSim * xMax + e0Sim)} ${sx(0)},${sy(e0Sim)}" fill="var(--emerald)" opacity="0.12" />
        <line x1="${sx(0)}" y1="${sy(e0Base)}" x2="${sx(xMax)}" y2="${sy(mBase * xMax + e0Base)}" stroke="${carrierColor}" stroke-width="2.6" />
        <line x1="${sx(0)}" y1="${sy(e0Sim)}" x2="${sx(xMax)}" y2="${sy(mSim * xMax + e0Sim)}" stroke="var(--emerald-bright)" stroke-width="2.5" stroke-dasharray="7 5" />

        <circle cx="${sx(0)}" cy="${sy(e0Base)}" r="4.5" fill="${carrierColor}" />
        <text x="${sx(0) + 8}" y="${sy(e0Base) - 5}" fill="${carrierColor}" font-family="var(--font-mono)" font-size="10" font-weight="700">E₀ = ${fmtNum(e0Base, 0)}</text>
        ${STATE.simDeltaE0 > 0 ? `<circle cx="${sx(0)}" cy="${sy(e0Sim)}" r="4.2" fill="var(--emerald-bright)" /><text x="${sx(0) + 8}" y="${sy(e0Sim) + 12}" fill="var(--emerald-bright)" font-family="var(--font-mono)" font-size="10" font-weight="700">E₀' = ${fmtNum(e0Sim, 0)}</text>` : ''}

        <line x1="${sx(STATE.simProd)}" y1="${sy(0)}" x2="${sx(STATE.simProd)}" y2="${sy(eLB)}" stroke="var(--amber)" stroke-width="1.4" stroke-dasharray="4 3" />
        <line x1="${sx(STATE.simProd)}" y1="${sy(eLB)}" x2="${sx(STATE.simProd)}" y2="${sy(eSim)}" stroke="var(--emerald-bright)" stroke-width="4" />
        <circle cx="${sx(STATE.simProd)}" cy="${sy(eLB)}" r="5.5" fill="${carrierColor}" stroke="var(--bg-surface)" stroke-width="2" />
        <circle cx="${sx(STATE.simProd)}" cy="${sy(eSim)}" r="6" fill="var(--amber)" stroke="var(--bg-surface)" stroke-width="2" />

        ${pts.map((pt, i) => `
          <circle class="scatter-pt" data-pt-idx="${i}" cx="${sx(pt.production)}" cy="${sy(pt.actual)}" r="5" fill="var(--bg-surface)" stroke="${carrierColor}" stroke-width="2.2" style="cursor:pointer" />
        `).join('')}

        <text x="${pad.left + plotW / 2}" y="${height - 2}" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">${esc(cfg.prodLabel)} (${esc(cfg.prodUnit)})</text>
        <text x="16" y="${pad.top + plotH / 2}" transform="rotate(-90 16 ${pad.top + plotH / 2})" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">${esc(cfg.unit)}</text>
      </svg>
    `;
    if (animate) triggerChartAnim(box);

    box.querySelectorAll('.scatter-pt').forEach((ptEl) => {
      const pt = pts[Number(ptEl.dataset.ptIdx)];
      if (!pt) return;
      const expected = mBase * pt.production + e0Base;
      const delta = pt.actual - expected;
      ptEl.addEventListener('mouseenter', (e) => {
        showTooltip(e, `${pt.month}`, `<div class="mono">P: ${fmtNum(pt.production, 0)} · Real: ${fmtNum(pt.actual, 0)}</div><div class="mono">LBEn: ${fmtNum(expected, 0)} (Δ ${delta >= 0 ? '+' : ''}${fmtNum(delta, 0)})</div>`);
      });
      ptEl.addEventListener('mousemove', moveTooltip);
      ptEl.addEventListener('mouseleave', hideTooltip);
    });
  };

  const renderIB100Chart = (cfg, series, animate) => {
    const box = document.getElementById('chart-ib100');
    if (!box) return;
    const width = 460, height = 240;
    const pad = { top: 20, right: 16, bottom: 34, left: 46 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const vals = series.map((s) => s.ib100);
    const yMin = Math.min(84, Math.floor(Math.min(...vals) - 4));
    const yMax = Math.max(118, Math.ceil(Math.max(...vals) + 4));
    const sy = (v) => pad.top + plotH - ((v - yMin) / Math.max(1, yMax - yMin)) * plotH;
    const slot = plotW / series.length;
    const barW = Math.min(24, slot * 0.6);
    const y100 = sy(100);

    box.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="IB100">
        <rect x="${pad.left}" y="${pad.top}" width="${plotW}" height="${Math.max(0, y100 - pad.top)}" fill="var(--emerald)" opacity="0.09" />
        <rect x="${pad.left}" y="${y100}" width="${plotW}" height="${Math.max(0, pad.top + plotH - y100)}" fill="var(--crimson)" opacity="0.07" />
        <line x1="${pad.left}" y1="${y100}" x2="${width - pad.right}" y2="${y100}" stroke="var(--text-primary)" stroke-width="1.5" stroke-dasharray="5 4" />
        <text x="${pad.left - 6}" y="${y100 + 4}" text-anchor="end" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="10" font-weight="700">100%</text>
        <text x="${pad.left - 6}" y="${pad.top + 8}" text-anchor="end" fill="var(--text-dim)" font-family="var(--font-mono)" font-size="9.5">${yMax}%</text>
        <text x="${pad.left - 6}" y="${pad.top + plotH}" text-anchor="end" fill="var(--text-dim)" font-family="var(--font-mono)" font-size="9.5">${yMin}%</text>

        ${series.map((s, i) => {
          const cx = pad.left + i * slot + slot / 2;
          const yVal = sy(s.ib100);
          const topY = Math.min(yVal, y100);
          const h = Math.max(2, Math.abs(y100 - yVal));
          const good = s.ib100 >= 100;
          return `
            <g class="ib-bar" data-ib-idx="${i}" style="cursor:pointer">
              <rect x="${cx - barW / 2}" y="${topY}" width="${barW}" height="${h}" rx="3" fill="${good ? 'var(--emerald)' : 'var(--crimson)'}" opacity="0.88" />
              <text x="${cx}" y="${height - 10}" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="9.5">${esc(s.month)}</text>
            </g>
          `;
        }).join('')}
      </svg>
    `;
    if (animate) triggerChartAnim(box);

    box.querySelectorAll('.ib-bar').forEach((el) => {
      const s = series[Number(el.dataset.ibIdx)];
      el.addEventListener('mouseenter', (e) => showTooltip(e, `IB₁₀₀ · ${s.month}`, `<div class="mono"><strong>${fmtNum(s.ib100, 1)}%</strong> · LBEn ${fmtNum(s.lb, 0)} vs ${fmtNum(s.simulatedReal, 0)}</div>`));
      el.addEventListener('mousemove', moveTooltip);
      el.addEventListener('mouseleave', hideTooltip);
    });
  };

  const renderCusumChart = (cfg, series, animate) => {
    const box = document.getElementById('chart-cusum');
    if (!box) return;
    const width = 460, height = 240;
    const pad = { top: 20, right: 16, bottom: 34, left: 56 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const vals = [0, ...series.map((s) => s.cusum)];
    const minV = Math.min(...vals);
    const maxV = Math.max(...vals);
    const span = Math.max(100, maxV - minV);
    const yMin = minV - span * 0.15;
    const yMax = maxV + span * 0.15;

    const sy = (v) => pad.top + plotH - ((v - yMin) / (yMax - yMin)) * plotH;
    const sx = (i) => pad.left + (i / Math.max(1, series.length - 1)) * plotW;
    const yZero = sy(0);

    const pts = series.map((s, i) => `${sx(i).toFixed(1)},${sy(s.cusum).toFixed(1)}`).join(' ');
    const areaPts = `${sx(0).toFixed(1)},${yZero.toFixed(1)} ${pts} ${sx(series.length - 1).toFixed(1)},${yZero.toFixed(1)}`;
    const strokeCol = series[series.length - 1].cusum <= 0 ? 'var(--emerald-bright)' : 'var(--crimson)';

    box.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="CUSUM">
        <line x1="${pad.left}" y1="${yZero}" x2="${width - pad.right}" y2="${yZero}" stroke="var(--text-primary)" stroke-width="1.4" stroke-dasharray="5 4" />
        <text x="${pad.left - 6}" y="${yZero + 4}" text-anchor="end" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="10" font-weight="700">0</text>
        <text x="${pad.left - 6}" y="${pad.top + 8}" text-anchor="end" fill="var(--text-dim)" font-family="var(--font-mono)" font-size="9.5">${fmtNum(yMax, 0)}</text>
        <text x="${pad.left - 6}" y="${pad.top + plotH}" text-anchor="end" fill="var(--text-dim)" font-family="var(--font-mono)" font-size="9.5">${fmtNum(yMin, 0)}</text>

        <polygon points="${areaPts}" fill="${strokeCol}" opacity="0.16" />
        <polyline points="${pts}" fill="none" stroke="${strokeCol}" stroke-width="2.5" />

        ${series.map((s, i) => `
          <g class="cusum-pt" data-c-idx="${i}" style="cursor:pointer">
            <circle cx="${sx(i)}" cy="${sy(s.cusum)}" r="4.3" fill="var(--bg-surface)" stroke="${strokeCol}" stroke-width="2.2" />
            <text x="${sx(i)}" y="${height - 10}" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="9.5">${esc(s.month)}</text>
          </g>
        `).join('')}
      </svg>
    `;
    if (animate) triggerChartAnim(box);

    box.querySelectorAll('.cusum-pt').forEach((el) => {
      const s = series[Number(el.dataset.cIdx)];
      el.addEventListener('mouseenter', (e) => showTooltip(e, `CUSUM · ${s.month}`, `<div class="mono">Δ mes: ${s.diff >= 0 ? '+' : ''}${fmtNum(s.diff, 0)}</div><div class="mono"><strong>Acum.: ${s.cusum >= 0 ? '+' : ''}${fmtNum(s.cusum, 0)} ${esc(cfg.unit.split('/')[0])}</strong></div>`));
      el.addEventListener('mousemove', moveTooltip);
      el.addEventListener('mouseleave', hideTooltip);
    });
  };

  /* ------------------------------------------------------------------------
     10. VISTA 4: INTERACTIVE GAP CHECKLIST RE-EVALUATION & PDCA DASHBOARD
  ------------------------------------------------------------------------ */
  const recomputeGapMetrics = () => {
    const list = DATA.gapChecklist;
    const total = list.length || 27;
    const full = list.filter((g) => g.complianceScore >= 90).length;
    const part = list.filter((g) => g.complianceScore > 0 && g.complianceScore < 90).length;
    const none = list.filter((g) => g.complianceScore <= 0).length;
    const overallPct = total > 0 ? Number((list.reduce((s, g) => s + toNum(g.complianceScore, 0), 0) / total).toFixed(1)) : 0;

    DATA.summaryMetrics.totalClausesEvaluated = total;
    DATA.summaryMetrics.cumpleTotalmente = full;
    DATA.summaryMetrics.cumpleParcialmente = part;
    DATA.summaryMetrics.noCumple = none;
    DATA.summaryMetrics.overallReadinessPct = overallPct;

    DATA.chapterMaturity.forEach((ch) => {
      const chGaps = list.filter((g) => g.chapterNum === ch.chapter);
      if (chGaps.length) {
        ch.currentScore = Number((chGaps.reduce((s, g) => s + toNum(g.complianceScore, 0), 0) / chGaps.length).toFixed(1));
      }
    });

    // Count how many clauses differ from initial evaluation
    let edits = 0;
    list.forEach((g) => {
      const orig = BASE_GAPS.find((b) => b.id === g.id);
      if (orig && (orig.complianceLevel !== g.complianceLevel || orig.applicationLevel !== g.applicationLevel)) edits += 1;
    });
    STATE.gapEditsCount = edits;
  };

  const toggleGapRowState = (gapId, field) => {
    const g = DATA.gapChecklist.find((x) => x.id === gapId);
    if (!g) return;

    if (field === 'application') {
      const order = ['No', 'Parcial', 'Sí'];
      const nextIdx = (order.indexOf(g.applicationLevel) + 1) % order.length;
      g.applicationLevel = order[nextIdx];
      // Sync compliance cleanly
      if (g.applicationLevel === 'Sí') { g.complianceLevel = 'Cumple totalmente'; g.complianceScore = 100; }
      else if (g.applicationLevel === 'Parcial') { g.complianceLevel = 'Cumple parcialmente'; g.complianceScore = 50; }
      else { g.complianceLevel = 'No cumple'; g.complianceScore = 0; }
    } else {
      const order = [
        { comp: 'No cumple', app: 'No', score: 0 },
        { comp: 'Cumple parcialmente', app: 'Parcial', score: 50 },
        { comp: 'Cumple totalmente', app: 'Sí', score: 100 }
      ];
      const curIdx = order.findIndex((o) => o.comp === g.complianceLevel);
      const next = order[(curIdx + 1) % order.length];
      g.complianceLevel = next.comp;
      g.applicationLevel = next.app;
      g.complianceScore = next.score;
    }

    recomputeGapMetrics();
    renderGapsSummaryKpis();
    renderMaturityRadar();
    renderMaturityBars();
    renderGapChecklist();
    renderTelemetryRibbon();
    renderCaseProfile();
    updateGapEditStatus();
  };

  const restoreInitialGaps = () => {
    DATA.gapChecklist = BASE_GAPS.map((g) => ({ ...g }));
    recomputeGapMetrics();
    renderGapsSummaryKpis();
    renderMaturityRadar();
    renderMaturityBars();
    renderGapChecklist();
    renderTelemetryRibbon();
    renderCaseProfile();
    updateGapEditStatus();
    showToast('↺ Evaluación inicial (Ficha Técnica) restaurada');
  };

  const updateGapEditStatus = () => {
    const status = document.getElementById('gaps-edit-status');
    if (!status) return;
    if (STATE.gapEditsCount > 0) {
      status.innerHTML = `<span class="pill pill-amber mono">✏️ ${STATE.gapEditsCount} cambio${STATE.gapEditsCount > 1 ? 's' : ''} en vivo</span>`;
    } else {
      status.textContent = 'Modo interactivo activo · Clic en estado para alternar';
    }
  };

  const renderVista4 = () => {
    recomputeGapMetrics();
    populateGapFilters();
    renderGapsSummaryKpis();
    renderMaturityRadar();
    renderMaturityBars();
    renderGapChecklist();
    bindGapControls();
    updateGapEditStatus();
  };

  const renderGapsSummaryKpis = () => {
    const el = document.getElementById('gaps-kpi-row');
    if (!el) return;
    const sm = DATA.summaryMetrics;
    const total = toNum(sm.totalClausesEvaluated, 27);
    const full = toNum(sm.cumpleTotalmente, 0);
    const part = toNum(sm.cumpleParcialmente, 3);
    const none = toNum(sm.noCumple, 24);
    const readiness = toNum(sm.overallReadinessPct, 6.5);

    const tiles = [
      { label: 'Cláusulas', val: String(total), sub: 'ISO 50001 (4.1–10.2)', cls: 'text-cobalt' },
      { label: 'Cumple Total', val: String(full), sub: `${fmtPct((full / total) * 100, 0)}`, cls: 'text-emerald' },
      { label: 'Parcial', val: String(part), sub: `${fmtPct((part / total) * 100, 0)}`, cls: 'text-amber' },
      { label: 'No Cumple', val: String(none), sub: `${fmtPct((none / total) * 100, 0)} brecha`, cls: 'text-crimson' },
      { label: 'Madurez SGEn', val: `${fmtNum(readiness, 1)}%`, sub: STATE.gapEditsCount > 0 ? 'Simulación activa' : 'Línea base', cls: 'text-cobalt' },
      { label: 'Ahorro Anual', val: fmtCOP(sm.estimatedAnnualSavingsCOP, true), sub: `${fmtNum(sm.estimatedCO2AvoidedTonsYr, 1)} tCO₂/año`, cls: 'text-emerald' }
    ];

    el.innerHTML = tiles.map((t) => `
      <div class="kpi-tile">
        <span class="kpi-tile-label">${esc(t.label)}</span>
        <span class="kpi-tile-value ${t.cls}">${esc(t.val)}</span>
        <span class="kpi-tile-sub">${esc(t.sub)}</span>
      </div>
    `).join('');
  };

  const renderMaturityRadar = () => {
    const box = document.getElementById('maturity-radar-svg');
    if (!box) return;
    const chaps = DATA.chapterMaturity;
    if (!chaps.length) return;

    const width = 390, height = 350, cx = 195, cy = 178, maxR = 108, n = chaps.length;
    const pt = (idx, pct) => {
      const ang = (idx / n) * Math.PI * 2 - Math.PI / 2;
      const r = (Math.max(0, Math.min(140, pct)) / 100) * maxR;
      return { x: cx + Math.cos(ang) * r, y: cy + Math.sin(ang) * r, ang };
    };

    const currentPoly = chaps.map((c, i) => { const p = pt(i, toNum(c.currentScore, 0)); return `${p.x.toFixed(1)},${p.y.toFixed(1)}`; }).join(' ');
    const targetPoly = chaps.map((c, i) => { const p = pt(i, 100); return `${p.x.toFixed(1)},${p.y.toFixed(1)}`; }).join(' ');

    box.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" style="max-width:390px;margin:0 auto;display:block" role="img" aria-label="Radar de madurez SGEn">
        ${[25, 50, 75, 100].map((rPct) => {
          const pts = chaps.map((_, i) => { const p = pt(i, rPct); return `${p.x.toFixed(1)},${p.y.toFixed(1)}`; }).join(' ');
          return `<polygon points="${pts}" fill="none" stroke="var(--border-hairline)" stroke-dasharray="${rPct === 100 ? '' : '3 3'}" />`;
        }).join('')}

        ${chaps.map((c, i) => {
          const pOut = pt(i, 100);
          const pLbl = pt(i, 128);
          const cosA = Math.cos(pLbl.ang);
          const anchor = Math.abs(cosA) < 0.2 ? 'middle' : (cosA > 0 ? 'start' : 'end');
          const dx = Math.abs(cosA) < 0.2 ? 0 : (cosA > 0 ? 4 : -4);
          return `<line x1="${cx}" y1="${cy}" x2="${pOut.x}" y2="${pOut.y}" stroke="var(--border-hairline)" />
                  <text x="${(pLbl.x + dx).toFixed(1)}" y="${pLbl.y.toFixed(1)}" text-anchor="${anchor}" dominant-baseline="middle" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="11" font-weight="700">Cap. ${esc(c.chapter)}</text>`;
        }).join('')}

        <polygon points="${targetPoly}" fill="var(--emerald)" fill-opacity="0.08" stroke="var(--emerald)" stroke-width="1.5" stroke-dasharray="5 4" />
        <polygon points="${currentPoly}" fill="var(--cobalt)" fill-opacity="0.3" stroke="var(--cobalt)" stroke-width="2.4" />

        ${chaps.map((c, i) => {
          const p = pt(i, toNum(c.currentScore, 0));
          return `<circle class="radar-pt" data-chap-idx="${i}" cx="${p.x}" cy="${p.y}" r="5" fill="var(--cobalt)" stroke="var(--bg-surface)" stroke-width="2" style="cursor:pointer" />`;
        }).join('')}
      </svg>
    `;

    box.querySelectorAll('.radar-pt').forEach((ptEl) => {
      const c = chaps[Number(ptEl.dataset.chapIdx)];
      ptEl.addEventListener('mouseenter', (e) => showTooltip(e, `Cap. ${c.chapter}: ${c.title}`, `<div class="mono">Madurez: <strong>${fmtNum(c.currentScore, 1)}%</strong> · ${esc(c.pdca)}</div>`));
      ptEl.addEventListener('mousemove', moveTooltip);
      ptEl.addEventListener('mouseleave', hideTooltip);
    });
  };

  const renderMaturityBars = () => {
    const barsEl = document.getElementById('maturity-bars-container');
    const pdcaEl = document.getElementById('pdca-summary-strip');
    if (!barsEl) return;

    barsEl.innerHTML = DATA.chapterMaturity.map((c) => {
      const score = toNum(c.currentScore, 0);
      const col = score >= 60 ? 'var(--emerald)' : (score >= 25 ? 'var(--amber)' : 'var(--crimson)');
      const active = String(STATE.gapChapter) === String(c.chapter);
      return `
        <div class="chapter-bar-row ${active ? 'is-active' : ''}" data-filter-chap="${esc(c.chapter)}" title="Clic para filtrar por Capítulo ${esc(c.chapter)}">
          <div class="chapter-bar-label"><span class="mono" style="color:var(--cobalt)">Cap. ${esc(c.chapter)}</span> · ${esc(c.title)}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.max(3, score)}%;background:${col}"></div></div>
          <div class="mono" style="text-align:right;font-size:0.8rem;font-weight:700;color:${col}">${fmtNum(score, 0)}%</div>
        </div>
      `;
    }).join('');

    barsEl.querySelectorAll('[data-filter-chap]').forEach((row) => {
      row.addEventListener('click', () => {
        const ch = row.dataset.filterChap;
        STATE.gapChapter = String(STATE.gapChapter) === String(ch) ? 'all' : ch;
        const sel = document.getElementById('filter-gap-chapter');
        if (sel) sel.value = STATE.gapChapter;
        renderMaturityBars();
        renderGapChecklist();
      });
    });

    if (pdcaEl) {
      const phases = ['Planear', 'Hacer', 'Verificar', 'Actuar'];
      pdcaEl.innerHTML = phases.map((ph) => {
        const items = DATA.gapChecklist.filter((g) => String(g.pdca || '').toLowerCase().includes(ph.toLowerCase().slice(0, 4)));
        const avg = items.length ? Math.round(items.reduce((s, x) => s + toNum(x.complianceScore, 0), 0) / items.length) : 0;
        const col = avg >= 60 ? 'var(--emerald-bright)' : (avg >= 25 ? 'var(--amber-bright)' : 'var(--crimson)');
        return `
          <div class="pdca-pill-box">
            <span class="pdca-phase">${esc(ph)}</span>
            <span class="pdca-score" style="color:${col}">${avg}%</span>
            <div style="font-size:0.68rem;color:#94a3b8">${items.length} cláus.</div>
          </div>
        `;
      }).join('');
    }
  };

  const populateGapFilters = () => {
    const chapSel = document.getElementById('filter-gap-chapter');
    if (chapSel) {
      chapSel.innerHTML = `<option value="all">Todos (4–10)</option>` +
        DATA.chapterMaturity.map((m) => `<option value="${esc(m.chapter)}">Cap. ${esc(m.chapter)} · ${esc(m.title)}</option>`).join('');
    }
    const fill = (id, lbl, vals) => {
      const s = document.getElementById(id);
      if (s) s.innerHTML = `<option value="all">${lbl}</option>` + vals.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join('');
    };
    fill('filter-gap-pdca', 'Todas', ['Planear', 'Hacer', 'Verificar', 'Actuar']);
    fill('filter-gap-compliance', 'Todos', ['Cumple totalmente', 'Cumple parcialmente', 'No cumple']);
    fill('filter-gap-application', 'Todos', ['Sí', 'Parcial', 'No']);
    fill('filter-gap-priority', 'Todas', [...new Set(DATA.gapChecklist.map((g) => g.priority).filter(Boolean))]);
  };

  const getFilteredGaps = () => {
    const q = STATE.gapSearch.trim().toLowerCase();
    return DATA.gapChecklist.filter((g) => {
      if (STATE.gapChapter !== 'all' && g.chapterNum !== String(STATE.gapChapter)) return false;
      if (STATE.gapPdca !== 'all' && !String(g.pdca).toLowerCase().includes(STATE.gapPdca.toLowerCase().slice(0, 4))) return false;
      if (STATE.gapCompliance !== 'all' && g.complianceLevel !== STATE.gapCompliance) return false;
      if (STATE.gapApplication !== 'all' && g.applicationLevel !== STATE.gapApplication) return false;
      if (STATE.gapPriority !== 'all' && g.priority !== STATE.gapPriority) return false;
      if (q) {
        const hay = [g.clause, g.clauseTitle, g.groupRequirement, g.finding, g.actionProposal, g.iso50002Relation, g.documentedEvidence].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  };

  const compliancePill = (lvl) => {
    const s = String(lvl || '').toLowerCase();
    if (s.includes('total')) return 'pill-emerald';
    if (s.includes('parcial')) return 'pill-amber';
    return 'pill-crimson';
  };

  const appPill = (lvl) => {
    const s = String(lvl || '').toLowerCase();
    if (s === 'sí' || s === 'si') return 'pill-emerald';
    if (s.includes('parcial')) return 'pill-amber';
    return 'pill-neutral';
  };

  const priorityPill = (p) => {
    const s = String(p || '').toLowerCase();
    if (s.includes('crít') || s.includes('crit') || s.includes('alta')) return 'pill-crimson';
    if (s.includes('media')) return 'pill-amber';
    return 'pill-neutral';
  };

  const renderGapChecklist = () => {
    const container = document.getElementById('gaps-checklist-container');
    const status = document.getElementById('gaps-count-status');
    if (!container) return;

    const list = getFilteredGaps();
    if (status) status.textContent = `Mostrando ${list.length} de ${DATA.gapChecklist.length} cláusulas`;

    if (!list.length) {
      container.innerHTML = `<div class="empty-state"><strong>Sin cláusulas para los filtros actuales.</strong></div>`;
      return;
    }

    if (STATE.gapViewMode === 'cards') {
      container.innerHTML = `
        <div class="gap-cards-list">
          ${list.map((g) => `
            <article class="gap-card">
              <div class="gap-card-head">
                <div>
                  <span class="term-code">${esc(g.clause)}</span>
                  <strong style="margin-left:0.35rem;font-family:var(--font-display);font-size:0.95rem">${esc(g.clauseTitle)}</strong>
                </div>
                <div style="display:flex;gap:0.35rem;flex-wrap:wrap">
                  <button type="button" class="pill ${appPill(g.applicationLevel)} toggle-pill" data-toggle-gap="${esc(g.id)}" data-toggle-field="application" title="Clic para alternar Sí / Parcial / No">
                    Aplica: ${esc(g.applicationLevel)}
                  </button>
                  <button type="button" class="pill ${compliancePill(g.complianceLevel)} toggle-pill" data-toggle-gap="${esc(g.id)}" data-toggle-field="compliance" title="Clic para alternar nivel de cumplimiento">
                    ${esc(g.complianceLevel)} (${g.complianceScore}%)
                  </button>
                </div>
              </div>
              <div style="display:flex;gap:0.35rem;flex-wrap:wrap">
                <span class="pill pill-neutral">${esc(g.pdca)}</span>
                ${g.priority ? `<span class="pill ${priorityPill(g.priority)}">${esc(g.priority)}</span>` : ''}
              </div>
              <div class="dossier-box"><h4 style="margin-bottom:0.2rem">Hallazgo</h4><p class="clamp-2">${esc(g.finding)}</p></div>
              <div class="dossier-box"><h4 style="margin-bottom:0.2rem">Acción Propuesta</h4><p class="clamp-2">${esc(g.actionProposal)}</p></div>
            </article>
          `).join('')}
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="card" style="padding:0">
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="min-width:210px">Cláusula</th>
                  <th style="min-width:95px">Aplicación</th>
                  <th style="min-width:155px">Cumplimiento</th>
                  <th style="min-width:220px">Hallazgo (Resumen)</th>
                  <th style="min-width:220px">Acción Propuesta</th>
                  <th style="min-width:155px">ISO 50002 / Evidencia</th>
                </tr>
              </thead>
              <tbody>
                ${list.map((g) => {
                  const expanded = STATE.expandedGapIds.has(g.id);
                  return `
                    <tr class="is-clickable ${expanded ? 'is-highlighted' : ''}" data-expand-gap="${esc(g.id)}">
                      <td>
                        <div style="display:flex;align-items:center;gap:0.35rem;flex-wrap:wrap;margin-bottom:3px">
                          <span class="term-code">${esc(g.clause)}</span>
                          <span class="pill pill-neutral" style="font-size:0.66rem">${esc(g.pdca)}</span>
                          ${g.priority ? `<span class="pill ${priorityPill(g.priority)}" style="font-size:0.66rem">${esc(g.priority)}</span>` : ''}
                        </div>
                        <strong style="color:var(--text-primary);font-size:0.84rem">${esc(g.clauseTitle)}</strong>
                      </td>
                      <td>
                        <button type="button" class="pill ${appPill(g.applicationLevel)} toggle-pill" data-toggle-gap="${esc(g.id)}" data-toggle-field="application" title="Clic para alternar Sí / Parcial / No">
                          ${esc(g.applicationLevel)}
                        </button>
                      </td>
                      <td>
                        <button type="button" class="pill ${compliancePill(g.complianceLevel)} toggle-pill" data-toggle-gap="${esc(g.id)}" data-toggle-field="compliance" title="Clic para cambiar cumplimiento">
                          ${esc(g.complianceLevel)}
                        </button>
                        <div class="mono" style="font-size:0.71rem;margin-top:3px;color:var(--text-muted)">${fmtNum(g.complianceScore, 0)}%</div>
                      </td>
                      <td><div class="clamp-2">${esc(g.finding)}</div></td>
                      <td><div class="clamp-2">${esc(g.actionProposal)}</div></td>
                      <td><div class="clamp-2">${esc(g.documentedEvidence)}</div></td>
                    </tr>
                    ${expanded ? `
                      <tr class="detail-expand-row">
                        <td colspan="6">
                          <div class="detail-expand-grid">
                            <div>
                              <span class="term-section-label">Requisito · ${esc(g.clause)} ${esc(g.clauseTitle)}</span>
                              <p style="margin:0 0 0.5rem;color:var(--text-primary)">${esc(g.groupRequirement)}</p>
                              <span class="term-section-label">Hallazgo Completo</span>
                              <p style="margin:0">${esc(g.finding)}</p>
                            </div>
                            <div>
                              <span class="term-section-label">Propuesta de Acción</span>
                              <p style="margin:0 0 0.5rem;color:var(--text-primary)">${esc(g.actionProposal)}</p>
                              <span class="term-section-label">ISO 50002 &amp; Evidencia RECIEE</span>
                              <p style="margin:0"><strong>ISO 50002:</strong> ${esc(g.iso50002Relation)}<br/><strong>Evidencia:</strong> ${esc(g.documentedEvidence)}</p>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ` : ''}
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    container.querySelectorAll('[data-toggle-gap]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleGapRowState(btn.dataset.toggleGap, btn.dataset.toggleField);
      });
    });

    container.querySelectorAll('[data-expand-gap]').forEach((tr) => {
      tr.addEventListener('click', () => {
        const id = tr.dataset.expandGap;
        if (STATE.expandedGapIds.has(id)) STATE.expandedGapIds.delete(id);
        else STATE.expandedGapIds.add(id);
        renderGapChecklist();
      });
    });
  };

  const exportChecklistCSV = () => {
    const list = getFilteredGaps();
    if (!list.length) {
      showToast('No hay filas para exportar.');
      return;
    }
    const headers = ['Clausula', 'Capitulo', 'Titulo', 'PHVA', 'Prioridad', 'Aplicacion', 'Cumplimiento', 'Score_Pct', 'Hallazgo', 'Accion', 'ISO50002', 'Evidencia'];
    const csvCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [
      headers.join(';'),
      ...list.map((g) => [g.clause, g.chapter, g.clauseTitle, g.pdca, g.priority, g.applicationLevel, g.complianceLevel, g.complianceScore, g.finding, g.actionProposal, g.iso50002Relation, g.documentedEvidence].map(csvCell).join(';'))
    ];
    const blob = new Blob(['\uFEFF' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `checklist-brechas-sgen-${STATE.gapEditsCount > 0 ? 'simulado' : 'inicial'}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`CSV exportado (${list.length} cláusulas · madurez ${DATA.summaryMetrics.overallReadinessPct}%).`);
  };

  const bindGapControls = () => {
    const search = document.getElementById('gaps-search');
    const clearBtn = document.getElementById('btn-clear-gaps-search');
    search?.addEventListener('input', () => {
      STATE.gapSearch = search.value;
      clearBtn?.classList.toggle('is-hidden', !STATE.gapSearch);
      renderGapChecklist();
    });
    clearBtn?.addEventListener('click', () => {
      if (search) search.value = '';
      STATE.gapSearch = '';
      clearBtn.classList.add('is-hidden');
      renderGapChecklist();
    });
    document.getElementById('filter-gap-chapter')?.addEventListener('change', (e) => { STATE.gapChapter = e.target.value; renderMaturityBars(); renderGapChecklist(); });
    document.getElementById('filter-gap-pdca')?.addEventListener('change', (e) => { STATE.gapPdca = e.target.value; renderGapChecklist(); });
    document.getElementById('filter-gap-compliance')?.addEventListener('change', (e) => { STATE.gapCompliance = e.target.value; renderGapChecklist(); });
    document.getElementById('filter-gap-application')?.addEventListener('change', (e) => { STATE.gapApplication = e.target.value; renderGapChecklist(); });
    document.getElementById('filter-gap-priority')?.addEventListener('change', (e) => { STATE.gapPriority = e.target.value; renderGapChecklist(); });

    document.getElementById('btn-reset-gap-filters')?.addEventListener('click', () => {
      STATE.gapSearch = ''; STATE.gapChapter = 'all'; STATE.gapPdca = 'all'; STATE.gapCompliance = 'all'; STATE.gapApplication = 'all'; STATE.gapPriority = 'all';
      if (search) search.value = '';
      ['filter-gap-chapter', 'filter-gap-pdca', 'filter-gap-compliance', 'filter-gap-application', 'filter-gap-priority'].forEach((id) => { const el = document.getElementById(id); if (el) el.value = 'all'; });
      clearBtn?.classList.add('is-hidden');
      renderMaturityBars();
      renderGapChecklist();
    });

    document.querySelectorAll('[data-gap-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        STATE.gapViewMode = btn.dataset.gapMode;
        document.querySelectorAll('[data-gap-mode]').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderGapChecklist();
      });
    });

    document.getElementById('btn-restore-gaps')?.addEventListener('click', restoreInitialGaps);
    document.getElementById('btn-export-csv')?.addEventListener('click', exportChecklistCSV);
  };

  /* ------------------------------------------------------------------------
     11. VISTA 5: TOP 3 GAPS (VISUAL 5-STEP TIMELINE), LEAK CALC & UPME
  ------------------------------------------------------------------------ */
  const renderVista5 = () => {
    renderTop3ExecutiveBanner();
    renderTop3TabsAndDossiers();
    bindTop3Toggle();
    initLeakCalculator();
    renderUpmeIncentives();
  };

  const renderTop3ExecutiveBanner = () => {
    const el = document.getElementById('top3-executive-banner');
    if (!el) return;
    const sm = DATA.summaryMetrics;
    el.innerHTML = `
      <div>
        <span class="eyebrow mono">PRIORIZACIÓN PARETO + BRECHA + ROI</span>
        <h3 class="section-title" style="margin-bottom:0.35rem">Impacto Consolidado del Plan SGEn</h3>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.5rem">
          <span class="pill pill-emerald">🎯 ≥80% Energía USE</span>
          <span class="pill pill-cobalt">📋 ISO 50001 Cap. 6·8·9</span>
          <span class="pill pill-amber">💰 Incentivos Ley 1715</span>
        </div>
      </div>
      <div class="banner-kpis">
        <div class="sim-kpi">
          <span class="sim-kpi-label">Meta Ahorro</span>
          <span class="sim-kpi-val text-emerald">-${fmtNum(sm.targetSavingsPct, 1)}%</span>
        </div>
        <div class="sim-kpi">
          <span class="sim-kpi-label">Ahorro Anual</span>
          <span class="sim-kpi-val text-cobalt">${fmtCOP(sm.estimatedAnnualSavingsCOP, true)}</span>
        </div>
        <div class="sim-kpi">
          <span class="sim-kpi-label">Energía / Año</span>
          <span class="sim-kpi-val">${fmtNum(sm.estimatedAnnualEnergySavedMJ)} MJ</span>
        </div>
        <div class="sim-kpi">
          <span class="sim-kpi-label">CO₂ Evitado</span>
          <span class="sim-kpi-val text-emerald">${fmtNum(sm.estimatedCO2AvoidedTonsYr, 1)} tCO₂/año</span>
        </div>
      </div>
    `;
  };

  const parseTimelineSpan = (str, idx) => {
    const nums = String(str || '').match(/\d+/g)?.map(Number) || [];
    const start = nums[0] ? Math.max(1, Math.min(6, nums[0])) : Math.min(6, idx + 1);
    const end = nums[1] ? Math.max(start, Math.min(6, nums[1])) : (/adelante/i.test(str) ? 6 : start);
    const leftPct = ((start - 1) / 6) * 100;
    const widthPct = Math.max(16.6, ((end - start + 1) / 6) * 100);
    return { leftPct, widthPct };
  };

  const renderSingleGapDossier = (g) => {
    const c50001 = Array.isArray(g.iso50001Clauses) ? g.iso50001Clauses.join(', ') : '';
    const c50002 = Array.isArray(g.iso50002Clauses) ? g.iso50002Clauses.join(', ') : '';
    const imp = g.expectedImpact || {};
    const acts = Array.isArray(g.activities) ? g.activities : [];
    const totalBudget = acts.reduce((s, a) => s + toNum(a.budgetCOP, 0), 0);
    const stepIcons = ['📋', '📡', '⚡', '🎯', '📈'];

    return `
      <article class="dossier-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.8rem;flex-wrap:wrap">
          <div>
            <span class="pill pill-crimson mono">PRIORIDAD #${esc(g.rank || 1)}</span>
            <h3 style="margin:0.4rem 0 0;font-family:var(--font-display);font-size:1.2rem">${esc(g.title)}</h3>
          </div>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap">
            ${c50001 ? `<span class="pill pill-cobalt mono">50001: ${esc(c50001)}</span>` : ''}
            ${c50002 ? `<span class="pill pill-violet mono">50002: ${esc(c50002)}</span>` : ''}
          </div>
        </div>

        <div class="dossier-meta-grid">
          <div class="dossier-box"><h4>Problema</h4><p class="clamp-3">${esc(g.problemStatement)}</p></div>
          <div class="dossier-box"><h4>Acción Clave</h4><p class="clamp-3">${esc(g.recommendedAction)}</p></div>
          <div class="dossier-box"><h4>Sustento Técnico</h4><p class="clamp-3">${esc(g.technicalJustification)}</p></div>
        </div>

        <div class="impact-strip">
          <div class="sim-kpi"><span class="sim-kpi-label">Ahorro Mensual</span><span class="sim-kpi-val text-emerald">${fmtNum(imp.energySavingsPerMonth, 0)} MJ/mes</span></div>
          <div class="sim-kpi"><span class="sim-kpi-label">Impacto OPEX</span><span class="sim-kpi-val text-cobalt">${esc(imp.costSavingsPctOfOpex)}% OPEX</span></div>
          <div class="sim-kpi"><span class="sim-kpi-label">Payback</span><span class="sim-kpi-val text-amber">${fmtNum(imp.paybackMonths, 0)} meses</span></div>
          <div class="sim-kpi"><span class="sim-kpi-label">VAN (5 años)</span><span class="sim-kpi-val text-emerald">${fmtCOP(imp.vanCOP, true)}</span></div>
          <div class="sim-kpi"><span class="sim-kpi-label">TIR · CAPEX Plan</span><span class="sim-kpi-val">${fmtNum(imp.tirPct, 1)}%</span><span class="sim-kpi-sub">Total: ${fmtCOP(totalBudget, true)}</span></div>
        </div>

        <div style="margin-bottom:0.75rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem">
          <h4 class="section-title" style="font-size:0.98rem">Hoja de Ruta en 5 Pasos (Tabla 12 RECIEE)</h4>
          <span class="pill pill-emerald mono">Inversión total: ${fmtCOP(totalBudget)}</span>
        </div>

        <div class="action-stepper">
          ${acts.map((a, idx) => {
            const span = parseTimelineSpan(a.timeline, idx);
            return `
              <div class="step-card">
                <div class="step-card-head">
                  <span class="step-badge-num">${stepIcons[idx % stepIcons.length]} 0${esc(a.step || idx + 1)}</span>
                  <span class="step-budget-chip">${fmtCOP(a.budgetCOP, true)}</span>
                </div>
                <h5 class="step-title">${esc(a.activity)}</h5>
                <p class="step-desc clamp-3">${esc(a.description)}</p>
                <div class="step-timeline-wrap">
                  <div class="step-timeline-meta">
                    <span>Cronograma</span>
                    <strong>${esc(a.timeline)}</strong>
                  </div>
                  <div class="step-timeline-track" title="Horizonte Mes 1–6">
                    <div class="step-timeline-bar" style="left:${span.leftPct.toFixed(1)}%;width:${span.widthPct.toFixed(1)}%"></div>
                  </div>
                </div>
                <div class="step-meta-footer">
                  <div class="step-role-badge"><span>👤</span><span>${esc(a.responsible)}</span></div>
                  ${a.evaluationEnPI ? `<div class="step-enpi-chip">IDEn: ${esc(a.evaluationEnPI)}</div>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </article>
    `;
  };

  const renderTop3TabsAndDossiers = () => {
    const tabsEl = document.getElementById('top3-tabs');
    const container = document.getElementById('top3-dossier-container');
    if (!tabsEl || !container) return;
    const gaps = DATA.topThreeGaps;
    if (!gaps.length) return;

    tabsEl.classList.toggle('is-hidden', STATE.showAllTopGaps);
    tabsEl.innerHTML = gaps.map((g, idx) => `
      <button type="button" class="top3-tab ${idx === STATE.activeTopGapIndex ? 'is-active' : ''}" role="tab" aria-selected="${idx === STATE.activeTopGapIndex}" data-top3-idx="${idx}">
        <span class="top3-rank">PRIORIDAD #${esc(g.rank || idx + 1)} · ISO ${esc((g.iso50001Clauses || []).join(', '))}</span>
        <span class="top3-tab-title">${esc(g.title)}</span>
      </button>
    `).join('');

    tabsEl.querySelectorAll('[data-top3-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        STATE.activeTopGapIndex = Number(btn.dataset.top3Idx);
        renderTop3TabsAndDossiers();
      });
    });

    const toRender = STATE.showAllTopGaps ? gaps : [gaps[STATE.activeTopGapIndex] || gaps[0]];
    container.innerHTML = toRender.map(renderSingleGapDossier).join('');
  };

  const bindTop3Toggle = () => {
    const btn = document.getElementById('btn-toggle-all-gaps');
    btn?.addEventListener('click', () => {
      STATE.showAllTopGaps = !STATE.showAllTopGaps;
      btn.setAttribute('aria-pressed', String(STATE.showAllTopGaps));
      btn.querySelector('span').textContent = STATE.showAllTopGaps ? 'Ver por Pestañas' : 'Ver las 3 Brechas Juntas';
      renderTop3TabsAndDossiers();
    });
  };

  /* Compressed Air Leak Calculator (Synced with Vista 1 Tariff & Shifts) */
  const computeLeakMetrics = (diameterMm, pressurePsi, count, hoursMonth, tariffCOP) => {
    const dIn = diameterMm / 25.4;
    const pAbs = pressurePsi + 14.7;
    const cfmOne = 13.7 * dIn * dIn * pAbs;
    const cfmTotal = cfmOne * count;
    const m3MinTotal = cfmTotal * 0.0283168;
    const kwWasted = cfmTotal * 0.20;
    const kwhMonth = kwWasted * hoursMonth;
    const mjMonth = kwhMonth * 3.6;
    const copMonth = kwhMonth * tariffCOP;
    const copYear = copMonth * 12;
    const co2TonsYear = (kwhMonth * 12 * 0.164) / 1000;
    return { cfmOne, cfmTotal, m3MinTotal, kwWasted, kwhMonth, mjMonth, copMonth, copYear, co2TonsYear };
  };

  const updateLeakCalculator = () => {
    const d = toNum(document.getElementById('leak-orifice')?.value, 3.0);
    const p = toNum(document.getElementById('leak-pressure')?.value, 100);
    const c = Math.max(1, toNum(document.getElementById('leak-count')?.value, 5));
    const h = Math.max(1, toNum(document.getElementById('leak-hours')?.value, 416));
    const t = Math.max(100, toNum(document.getElementById('leak-tariff')?.value, 680));
    const res = computeLeakMetrics(d, p, c, h, t);
    const panel = document.getElementById('leak-results-panel');
    if (!panel) return;

    const refDiameters = [0.8, 1.5, 3.0, 4.5, 6.0];
    panel.innerHTML = `
      <div class="leak-kpis-grid">
        <div class="leak-kpi"><span class="sim-kpi-label">Caudal Perdido</span><span class="sim-kpi-val">${fmtNum(res.cfmTotal, 1)} CFM</span><span class="sim-kpi-sub">${fmtNum(res.m3MinTotal, 2)} m³/min</span></div>
        <div class="leak-kpi highlight"><span class="sim-kpi-label">Desperdicio</span><span class="sim-kpi-val text-crimson">${fmtNum(res.kwhMonth, 0)} kWh/mes</span><span class="sim-kpi-sub">${fmtNum(res.kwWasted, 1)} kW · ${fmtNum(res.mjMonth, 0)} MJ</span></div>
        <div class="leak-kpi savings"><span class="sim-kpi-label">Ahorro Evitable</span><span class="sim-kpi-val text-emerald">${fmtCOP(res.copMonth, true)}/mes</span><span class="sim-kpi-sub">${fmtCOP(res.copYear, true)}/año · ${fmtNum(res.co2TonsYear, 1)} tCO₂</span></div>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Orificio (1 fuga · ${fmtNum(p)} PSI)</th><th class="num-col">CFM</th><th class="num-col">kW</th><th class="num-col">kWh/mes</th><th class="num-col">COP/mes</th></tr></thead>
          <tbody>
            ${refDiameters.map((rd) => {
              const r = computeLeakMetrics(rd, p, 1, h, t);
              const active = Math.abs(rd - d) < 0.05;
              return `<tr class="${active ? 'is-highlighted' : ''}"><td class="mono"><strong>${fmtNum(rd, 1)} mm</strong>${active ? ' ←' : ''}</td><td class="num-col">${fmtNum(r.cfmOne, 1)}</td><td class="num-col">${fmtNum(r.kwWasted, 2)}</td><td class="num-col">${fmtNum(r.kwhMonth, 0)}</td><td class="num-col">${fmtCOP(r.copMonth)}</td></tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  };

  const syncLeakCalcWithCase = () => {
    const tariffEl = document.getElementById('leak-tariff');
    const hoursEl = document.getElementById('leak-hours');
    if (tariffEl) tariffEl.value = STATE.caseParams.elecTariffCOP;
    if (hoursEl) hoursEl.value = hoursFromShifts(STATE.caseParams.shifts);
    updateLeakCalculator();
  };

  const initLeakCalculator = () => {
    ['leak-orifice', 'leak-pressure', 'leak-count', 'leak-hours', 'leak-tariff'].forEach((id) => {
      const el = document.getElementById(id);
      el?.addEventListener('input', updateLeakCalculator);
      el?.addEventListener('change', updateLeakCalculator);
    });
    syncLeakCalcWithCase();
  };

  const renderUpmeIncentives = () => {
    const el = document.getElementById('upme-incentives-container');
    if (!el) return;
    el.innerHTML = `
      <div class="upme-cards-grid">
        ${DATA.upmeIncentives.map((inc) => `
          <div class="upme-mini-card">
            <span class="pill pill-emerald mono" style="align-self:flex-start">${esc(inc.rate)}</span>
            <h4 style="margin:0;font-family:var(--font-display);font-size:0.9rem;line-height:1.25">${esc(inc.name)}</h4>
            <p style="margin:0;font-size:0.76rem;color:var(--text-secondary)">${esc(inc.benefit)}</p>
            <div class="mono" style="margin-top:auto;padding-top:0.4rem;border-top:1px dashed var(--border-hairline);font-size:0.68rem;color:var(--text-dim)">${esc(inc.legalBasis.split('(')[0].trim())}</div>
          </div>
        `).join('')}
      </div>
    `;
  };

  /* ------------------------------------------------------------------------
     12. VISTA 6: MANUAL DE USUARIO & GLOSARIO VISUAL
  ------------------------------------------------------------------------ */
  const renderVista6 = () => {
    const stepsGrid = document.getElementById('manual-steps-grid');
    const glossGrid = document.getElementById('quick-glossary-grid');

    const stepTargetViews = {
      inicio: 'vista-1',
      configurador: 'vista-1',
      terminos: 'vista-2',
      laboratorio: 'vista-3',
      checklist: 'vista-4',
      exportar: 'vista-5'
    };

    const accents = ['#38bdf8', '#a78bfa', '#10b981', '#f59e0b', '#f43f5e', '#0ea5e9'];

    if (stepsGrid) {
      stepsGrid.innerHTML = USER_MANUAL.map((m, idx) => {
        const fb = makeSvgFallbackUri(m.icon || '📘', m.title, accents[idx % accents.length], '#10b981');
        const targetView = stepTargetViews[m.id] || 'vista-1';
        return `
          <article class="manual-step-card">
            <div class="manual-visual-wrap">
              <img src="${esc(m.visualSrc)}" alt="${esc(m.title)}" loading="lazy" onerror="this.onerror=null;this.src='${fb}'" />
              <span class="manual-step-pill">PASO ${esc(m.step)}</span>
            </div>
            <div class="manual-card-body">
              <h4 class="manual-card-title"><span>${esc(m.icon)}</span><span>${esc(m.title)}</span></h4>
              <p class="manual-card-summary">${esc(m.summary)}</p>
              <ol class="manual-checklist">
                ${(m.steps || []).map((st) => `<li>${esc(st)}</li>`).join('')}
              </ol>
              ${m.tip ? `<div class="manual-tip"><strong>💡 Tip:</strong> ${esc(m.tip)}</div>` : ''}
              <div class="manual-card-foot">
                <button type="button" class="btn btn-sm btn-ghost" data-manual-jump="${esc(targetView)}" data-manual-id="${esc(m.id)}">
                  Abrir módulo →
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');

      stepsGrid.querySelectorAll('[data-manual-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetView = btn.dataset.manualJump;
          switchView(targetView, true);
          if (btn.dataset.manualId === 'configurador') {
            window.setTimeout(() => document.getElementById('case-configurator-section')?.scrollIntoView({ behavior: 'smooth' }), 80);
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      });
    }

    if (glossGrid) {
      glossGrid.innerHTML = QUICK_GLOSSARY.map((g, idx) => {
        const fb = makeSvgFallbackUri(g.icon || '⚡', g.term, accents[idx % accents.length], '#38bdf8');
        return `
          <button type="button" class="glossary-card" data-gloss-term="${esc(g.term)}" data-gloss-ref="${esc(g.ref)}">
            <div class="glossary-visual">
              <img src="${esc(g.visualSrc)}" alt="${esc(g.term)}" loading="lazy" onerror="this.onerror=null;this.src='${fb}'" />
            </div>
            <div class="glossary-body">
              <h4 class="glossary-term">${esc(g.icon)} ${esc(g.term)}</h4>
              <p class="glossary-def">${esc(g.conciseDef)}</p>
              <span class="glossary-ref">${esc(g.ref)}</span>
            </div>
          </button>
        `;
      }).join('');

      glossGrid.querySelectorAll('[data-gloss-term]').forEach((card) => {
        card.addEventListener('click', () => {
          const refCode = (card.dataset.glossRef || '').match(/\d+\.\d+(?:\.\d+)?/)?.[0];
          const termName = (card.dataset.glossTerm || '').toLowerCase();
          const match = (refCode && DATA.terms.find((t) => t.code === refCode)) ||
            DATA.terms.find((t) => t.term.toLowerCase().includes(termName) || termName.includes(t.term.toLowerCase()));
          if (match) {
            switchView('vista-2', true);
            openTermDrawer(match.id);
          } else {
            switchView('vista-3', true);
            document.getElementById('lab-simulator-section')?.scrollIntoView({ behavior: 'smooth' });
            showToast(`Visualizando ${card.dataset.glossTerm} en el Laboratorio SGEn`);
          }
        });
      });
    }
  };

  /* ------------------------------------------------------------------------
     13. BOOTSTRAP APPLICATION
  ------------------------------------------------------------------------ */
  const init = () => {
    checkDataHealth();
    attachStaticImageFallbacks();
    bindGlobalInfoTips();
    initTheme();
    initHeaderActions();
    initKeyboardShortcuts();
    bindTourControls();
    bindProcessDrawerBackdrop();

    // Compute initial models from default caseParams before rendering
    recomputeGapMetrics();
    recomputeCaseModels(false);
    renderTelemetryRibbon();
    initTabs();

    renderVista1();
    renderVista2();
    renderVista3();
    renderVista4();
    renderVista5();
    renderVista6();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
