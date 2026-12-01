/* ==========================================================================
   SGEn ISO 50001 & ISO 50002 — Lógica Interactiva de la Aplicación Web
   Estructura alineada en 4 secciones según la Guía de Trabajo
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. UTILIDADES Y FORMATEADORES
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

  const capFirst = (s) => {
    const str = String(s || '');
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : str;
  };

  /* Imagen SVG de respaldo si falta algún recurso */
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
    }, 2600);
  };

  /* ------------------------------------------------------------------------
     2. TOOLTIP FLOTANTE PARA GRÁFICOS SVG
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
      showTooltip(e, target.dataset.infoTitle || 'Detalle', esc(target.dataset.infoTip));
    });
    document.addEventListener('mousemove', (e) => {
      if (e.target.closest('[data-info-tip]')) moveTooltip(e);
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest('[data-info-tip]')) hideTooltip();
    });
  };

  /* ------------------------------------------------------------------------
     3. CONFIGURACIÓN BASE Y ADAPTADORES DE DATOS
  ------------------------------------------------------------------------ */
  const FALLBACK_CASE = {
    name: 'Planta Manufacturera de Componentes Automotrices',
    location: 'Zona industrial, región urbana de Colombia',
    sector: 'Manufactura de componentes metálicos para el sector automotriz',
    employees: 60,
    areaM2: 3000,
    shifts: '2 turnos (día y noche), 6 días a la semana',
    primaryEnergy: 'Energía eléctrica (38.000 kWh/mes)',
    secondaryEnergies: 'Gas natural (2.500 m³/mes en hornos) y aire comprimido (generado internamente)',
    totalMonthlyEnergyMJ: 229950,
    totalMonthlyEnergyKwhEq: 63875,
    energyOpexPct: 15,
    processes: [
      { id: 'corte_prensado', name: 'Corte y prensado de láminas', mainEnergy: 'Energía eléctrica y aire comprimido', keyIssues: ['Tiempos de marcha en vacío entre lotes', 'Motores trabajando por debajo de su carga nominal'] },
      { id: 'soldadura', name: 'Soldadura automatizada', mainEnergy: 'Energía eléctrica y aire comprimido', keyIssues: ['Bajo factor de potencia en equipos de soldadura', 'Picos de demanda eléctrica'] },
      { id: 'tratamiento_termico', name: 'Tratamiento térmico de piezas', mainEnergy: 'Gas natural (hornos) y electricidad auxiliar', keyIssues: ['Pérdidas de calor en gases de chimenea y paredes', 'Falta de ajuste en la relación aire-combustible'] },
      { id: 'aire_comprimido', name: 'Generación y red de aire comprimido', mainEnergy: 'Energía eléctrica (generación interna)', keyIssues: ['Fugas en tuberías y acoples neumáticos', 'Operación a presión más alta de la necesaria'] },
      { id: 'ensamble_embalaje', name: 'Ensamble y embalaje', mainEnergy: 'Energía eléctrica y aire comprimido', keyIssues: ['Iluminación encendida de forma continua en 3.000 m²', 'Uso de herramientas neumáticas y bandas'] }
    ],
    currentSituation: [
      'No existe una política energética formal.',
      'No se han identificado formalmente los usos significativos de energía (USE).',
      'Los registros de consumo son mensuales y generales.',
      'No hay indicadores ni metas energéticas.',
      'El personal no ha sido capacitado en eficiencia energética.',
      'No existe monitoreo continuo ni acción correctiva documentada.',
      'Se busca reducir los costos energéticos (15% de los costos de operación).'
    ]
  };

  const rawTerms = window.SGEN_TERMS_DATA || {};
  const rawGaps = window.SGEN_GAPS_DATA || {};

  const BASE_PARAMS = {
    kwhMonth: 38000,
    gasM3Month: 2500,
    employees: 60,
    areaM2: 3000,
    shifts: '2 turnos (día y noche), 6 días a la semana',
    elecTariffCOP: 680,
    gasTariffCOP: 2160,
    energyOpexPct: 15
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
            mainEnergy: p.mainEnergy || 'Energía eléctrica',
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
      shifts: pick(cs, ['shifts'], FALLBACK_CASE.shifts),
      primaryEnergy: pick(cs, ['primaryEnergy'], FALLBACK_CASE.primaryEnergy),
      secondaryEnergies: Array.isArray(cs.secondaryEnergies) ? cs.secondaryEnergies.join(' · ') : String(cs.secondaryEnergies || FALLBACK_CASE.secondaryEnergies),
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
          keywords: Array.isArray(q.keywords) ? q.keywords : [],
          visualIcon: q.visualIcon || fallbackIcons[cat] || '⚡'
        }
      };
    });
  };

  const normalizeCategories = (terms) => {
    const defaultCats = [
      { id: 'organizacion', code: '3.1', name: 'Organización', color: '#38bdf8', summary: 'Estructura de la empresa, dirección, alcance, límites y partes interesadas.' },
      { id: 'sistema_gestion', code: '3.2', name: 'Sistema de gestión', color: '#a78bfa', summary: 'Política energética, equipo de gestión y figura del auditor energético.' },
      { id: 'requisitos', code: '3.3', name: 'Requisitos', color: '#f59e0b', summary: 'Cumplimiento, no conformidades, acciones correctivas, documentos y auditorías.' },
      { id: 'desempeno', code: '3.4', name: 'Desempeño', color: '#10b981', summary: 'Medición, indicadores, línea de base, variables relevantes, objetivos y metas.' },
      { id: 'energia', code: '3.5', name: 'Energía', color: '#f43f5e', summary: 'Consumo, eficiencia, usos significativos, revisión, balance y flujo energético.' }
    ];
    const source = Array.isArray(rawTerms.categories) && rawTerms.categories.length ? rawTerms.categories : defaultCats;
    return source.map((c, idx) => {
      const id = c.id || defaultCats[idx]?.id || `cat-${idx}`;
      return {
        id,
        code: c.code || defaultCats[idx]?.code || `3.${idx + 1}`,
        name: c.name || defaultCats[idx]?.name || id,
        shortName: defaultCats.find((d) => d.id === id)?.name || c.name || id,
        count50001: terms.filter((t) => t.category === id && t.standard.includes('50001')).length,
        count50002: terms.filter((t) => t.category === id && t.standard.includes('50002')).length,
        color: c.color || defaultCats[idx]?.color || '#38bdf8',
        summary: c.summary || defaultCats[idx]?.summary || ''
      };
    });
  };

  const normalizeConceptMap = () => {
    const raw = rawTerms.conceptMap;
    if (!raw || !Array.isArray(raw.nodes) || raw.nodes.length < 4) {
      return { nodes: [], links: [] };
    }
    const rawNodes = raw.nodes.filter((n) => n.group !== 'familia');
    const rawLinks = Array.isArray(raw.links) ? raw.links : [];
    const pdcaNodes = rawNodes.filter((n) => n.group === 'pdca');
    const i01Nodes = rawNodes.filter((n) => n.group === 'iso50001');
    const i02Nodes = rawNodes.filter((n) => n.group === 'iso50002');

    const coordMap = {};
    const pdcaCoords = [{ x: 470, y: 120 }, { x: 565, y: 215 }, { x: 470, y: 310 }, { x: 375, y: 215 }];
    pdcaNodes.forEach((n, i) => { coordMap[n.id] = pdcaCoords[i % 4]; });

    i01Nodes.forEach((n, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      coordMap[n.id] = { x: col === 0 ? 105 : 250, y: 66 + row * 78 + (col === 1 ? 24 : 0) };
    });

    i02Nodes.forEach((n, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      coordMap[n.id] = { x: col === 0 ? 695 : 835, y: 92 + row * 100 + (col === 1 ? 28 : 0) };
    });

    const groupStd = (g) => {
      if (g === 'iso50001') return 'ISO 50001';
      if (g === 'iso50002') return 'ISO 50002';
      if (g === 'pdca') return 'Ciclo PHVA';
      return 'ISO 50001';
    };

    const nodes = rawNodes.map((n, idx) => {
      const pos = (typeof n.x === 'number' && typeof n.y === 'number') ? { x: n.x, y: n.y } : (coordMap[n.id] || { x: 470, y: 215 });
      return {
        id: String(n.id || `n-${idx}`),
        label: pick(n, ['label', 'name'], `Concepto ${idx + 1}`),
        group: pick(n, ['group'], 'iso50001'),
        standard: groupStd(n.group),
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
    conceptMap: normalizeConceptMap(),
    summaryMetrics: { ...BASE_SUMMARY_METRICS },
    chapterMaturity: BASE_CHAPTER_MATURITY.map((c) => ({ ...c })),
    gapChecklist: BASE_GAPS.map((g) => ({ ...g })),
    topThreeGaps: Array.isArray(rawGaps.topThreeGaps) ? rawGaps.topThreeGaps : [],
    energyMatrix: [],
    sankeyModel: null
  };
  DATA.categories = normalizeCategories(DATA.terms);

  const STATE = {
    activeView: 'vista-1',
    caseParams: { ...BASE_PARAMS },
    sankeyFilter: 'all',
    sankeyHighlight: null,
    activeProcessId: null,

    // Sección 2: Definiciones
    termSearch: '',
    termStandard: 'all',
    termCategory: 'all',
    termViewMode: 'cards',
    activeDrawerTermId: null,
    selectedConceptNode: DATA.conceptMap.nodes[0] ? DATA.conceptMap.nodes[0].id : null,

    // Sección 3: Checklist de Brechas
    gapSearch: '',
    gapChapter: 'all',
    gapPdca: 'all',
    gapCompliance: 'all',
    gapApplication: 'all',
    gapViewMode: 'table',
    expandedGapIds: new Set(),
    gapEditsCount: 0,

    // Sección 4: Top 3 Brechas
    activeTopGapIndex: 0,
    showAllTopGaps: false,

    // Pestaña 5: Casos de Práctica
    practiceParams: { kwhMonth: 38000, gasM3Month: 2500, employees: 60, areaM2: 3000, shifts: '2 turnos (16 h)', energyOpexPct: 15 },
    practiceWeights: null,

    // Tour interactivo guiado
    tourActive: false,
    tourSteps: [],
    tourIndex: 0,
    tourFull: false
  };

  /* ------------------------------------------------------------------------
     4. CÁLCULO DEL BALANCE Y FLUJOS DEL CASO DE ESTUDIO
  ------------------------------------------------------------------------ */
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
          sub: n.type === 'useful' ? 'Energía aprovechada' : (n.type === 'loss' ? 'Pérdida energética' : (n.type === 'input' ? 'Fuente de energía' : 'Proceso de planta')),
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

  const recomputeCaseModels = () => {
    const p = STATE.caseParams;
    const kwhMonth = toNum(p.kwhMonth, 38000);
    const gasM3Month = toNum(p.gasM3Month, 2500);
    const elecTariff = toNum(p.elecTariffCOP, 680);
    const gasTariff = toNum(p.gasTariffCOP, 2160);

    const elecMJ = Math.round(kwhMonth * 3.6);
    const gasMJ = Math.round(gasM3Month * 37.26);
    const totalMJ = elecMJ + gasMJ;
    const totalKwhEq = Math.round(totalMJ / 3.6);
    const elecPct = totalMJ > 0 ? (elecMJ / totalMJ) * 100 : 59.5;
    const gasPct = 100 - elecPct;

    const elecCostCOP = Math.round(kwhMonth * elecTariff);
    const gasCostCOP = Math.round(gasM3Month * gasTariff);
    const totalCostCOP = elecCostCOP + gasCostCOP;
    const elecCostPct = totalCostCOP > 0 ? (elecCostCOP / totalCostCOP) * 100 : 82.7;
    const gasCostPct = 100 - elecCostPct;

    DATA.energyMatrix = [
      {
        id: 'electricity',
        name: 'Energía Eléctrica',
        icon: '⚡',
        unit: 'kWh/mes',
        quantity: kwhMonth,
        conversionFactor: '3,60 MJ/kWh',
        energyMJ: elecMJ,
        energyPct: elecPct,
        unitCostCOP: elecTariff,
        costCOP: elecCostCOP,
        costPct: elecCostPct,
        color: 'var(--cobalt)'
      },
      {
        id: 'naturalGas',
        name: 'Gas Natural',
        icon: '🔥',
        unit: 'm³/mes',
        quantity: gasM3Month,
        conversionFactor: '37,26 MJ/m³',
        energyMJ: gasMJ,
        energyPct: gasPct,
        unitCostCOP: gasTariff,
        costCOP: gasCostCOP,
        costPct: gasCostPct,
        color: 'var(--amber)'
      }
    ];

    DATA.caseStudy.totalMonthlyEnergyMJ = totalMJ;
    DATA.caseStudy.totalMonthlyEnergyKwhEq = totalKwhEq;
    DATA.caseStudy.totalMonthlyCostCOP = totalCostCOP;
    DATA.sankeyModel = computeScaledSankey(kwhMonth, gasM3Month);
  };

  /* ------------------------------------------------------------------------
     5. NAVEGACIÓN DE 4 SECCIONES, TEMA E IMPRESIÓN
  ------------------------------------------------------------------------ */
  const VALID_VIEWS = ['vista-1', 'vista-2', 'vista-3', 'vista-4', 'vista-5'];

  const checkDataHealth = () => {
    const banner = document.getElementById('data-status-banner');
    if (!banner) return;
    const warnings = [];
    if (!window.SGEN_TERMS_DATA || !DATA.terms.length) warnings.push('data/terms-data.js');
    if (!window.SGEN_GAPS_DATA || !DATA.gapChecklist.length) warnings.push('data/gaps-and-engineering-data.js');
    if (warnings.length) {
      banner.textContent = `Aviso: no se detectaron ${warnings.join(' y ')}.`;
      banner.classList.remove('is-hidden');
    }
  };

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    const lbl = document.getElementById('theme-label');
    if (lbl) lbl.textContent = theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro';
  };

  const toggleTheme = () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('sgen-theme', next);
  };

  const initTheme = () => {
    const saved = localStorage.getItem('sgen-theme');
    applyTheme(saved === 'light' ? 'light' : 'dark');
    document.getElementById('btn-theme-toggle')?.addEventListener('click', toggleTheme);
  };

  const initHeaderActions = () => {
    document.getElementById('btn-print')?.addEventListener('click', () => {
      buildPrintReport();
      window.print();
    });
  };

  const initKeyboardShortcuts = () => {
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName || '').toLowerCase();
      const isInput = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable;

      if (e.key === 'Escape') {
        closeTermDrawer();
        closeProcessDrawer();
        stopTour();
        return;
      }
      if (isInput || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key >= '1' && e.key <= '5') {
        e.preventDefault();
        switchView(`vista-${e.key}`, true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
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

  /* ------------------------------------------------------------------------
     6. SECCIÓN 1: CASO DE ESTUDIO (FICHA TÉCNICA, PROCESOS Y FLUJO)
  ------------------------------------------------------------------------ */
  const renderVista1 = () => {
    renderHeroLiveStats();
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
    el.innerHTML = `
      <div class="hero-stat-pill">
        <span class="hero-stat-label">⚡ Energía Principal</span>
        <span class="hero-stat-val">38.000 kWh/mes</span>
        <span class="hero-stat-sub">Electricidad (59,5% de la energía)</span>
      </div>
      <div class="hero-stat-pill">
        <span class="hero-stat-label">🔥 Energético Secundario</span>
        <span class="hero-stat-val">2.500 m³/mes</span>
        <span class="hero-stat-sub">Gas natural en hornos (40,5%)</span>
      </div>
      <div class="hero-stat-pill">
        <span class="hero-stat-label">🏭 Operación y Planta</span>
        <span class="hero-stat-val">${cs.employees} empleados</span>
        <span class="hero-stat-sub">${fmtNum(cs.areaM2)} m² · 2 turnos (6 días/sem)</span>
      </div>
      <div class="hero-stat-pill">
        <span class="hero-stat-label">🎯 Objetivo del Caso</span>
        <span class="hero-stat-val">Reducir costos</span>
        <span class="hero-stat-sub">La energía representa el 15% de los costos de operación</span>
      </div>
    `;
  };

  const renderCaseProfile = () => {
    const el = document.getElementById('case-profile-container');
    if (!el) return;
    const cs = DATA.caseStudy;

    const situationPoints = [
      {
        title: 'No existe una política energética formal',
        detail: 'La dirección aún no ha establecido ni comunicado lineamientos ni compromisos formales sobre el uso eficiente de la energía.'
      },
      {
        title: 'No se han identificado formalmente los usos significativos de energía (USE)',
        detail: 'No se ha determinado con datos cuáles procesos o equipos concentran el mayor consumo o el mayor potencial de ahorro.'
      },
      {
        title: 'Los registros de consumo son mensuales y generales',
        detail: 'Solo se conocen los totales mensuales de electricidad (38.000 kWh) y gas natural (2.500 m³), sin medición separada por proceso ni por turno.'
      },
      {
        title: 'No hay indicadores ni metas energéticas',
        detail: 'No se calcula el consumo por unidad producida ni existen metas cuantificables de reducción para las áreas de producción.'
      },
      {
        title: 'El personal no ha sido capacitado en eficiencia energética',
        detail: 'Los 60 trabajadores que operan en los turnos de día y noche no han recibido formación sobre buenas prácticas operativas.'
      },
      {
        title: 'No existe monitoreo continuo ni acción correctiva documentada',
        detail: 'Las pérdidas por fugas de aire comprimido, tiempos en vacío o desajustes en hornos no se vigilan ni se corrigen de forma sistemática.'
      },
      {
        title: 'Se busca reducir los costos energéticos (15% de los costos de operación)',
        detail: 'El gasto energético tiene un peso importante en la operación de la planta, lo que motiva implementar el sistema de gestión.'
      }
    ];

    el.innerHTML = `
      <div class="card">
        <div class="ficha-header">
          <div>
            <span class="eyebrow mono">PARTE 1 · DATOS DE LA GUÍA DE TRABAJO</span>
            <h3 class="ficha-title">Ficha Técnica de la Organización</h3>
          </div>
          <span class="pill pill-cobalt">Caso Simulado</span>
        </div>
        <div class="ficha-meta-grid">
          <div class="ficha-kv">
            <span class="ficha-k">Ubicación</span>
            <span class="ficha-v">${esc(cs.location)}</span>
          </div>
          <div class="ficha-kv">
            <span class="ficha-k">Sector económico</span>
            <span class="ficha-v">${esc(cs.sector)}</span>
          </div>
          <div class="ficha-kv">
            <span class="ficha-k">Número de empleados</span>
            <span class="ficha-v">${fmtNum(cs.employees)} trabajadores</span>
          </div>
          <div class="ficha-kv">
            <span class="ficha-k">Área construida</span>
            <span class="ficha-v mono">${fmtNum(cs.areaM2)} m²</span>
          </div>
          <div class="ficha-kv">
            <span class="ficha-k">Turnos de operación</span>
            <span class="ficha-v">2 turnos (día y noche), 6 días a la semana</span>
          </div>
          <div class="ficha-kv">
            <span class="ficha-k">Energía principal</span>
            <span class="ficha-v">Energía eléctrica (38.000 kWh/mes)</span>
          </div>
          <div class="ficha-kv">
            <span class="ficha-k">Energéticos secundarios</span>
            <span class="ficha-v">Gas natural en hornos (2.500 m³/mes) y aire comprimido (generado internamente)</span>
          </div>
          <div class="ficha-kv">
            <span class="ficha-k">Procesos principales</span>
            <span class="ficha-v">Corte y prensado de láminas · Soldadura automatizada · Tratamiento térmico · Ensamble y embalaje</span>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="ficha-header">
          <div>
            <span class="eyebrow mono">DIAGNÓSTICO DE PARTIDA</span>
            <h3 class="ficha-title">Situación Energética Actual</h3>
          </div>
          <span class="pill pill-amber">7 Condiciones Iniciales</span>
        </div>
        <div class="situation-chips">
          ${situationPoints.map((pt, idx) => `
            <div class="situation-item">
              <span class="situation-idx">0${idx + 1}</span>
              <div class="situation-body">
                <span class="situation-title">${esc(pt.title)}</span>
                <span class="situation-detail">${esc(pt.detail)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  };

  /* ------------------------------------------------------------------------
     PROCESO → PERFIL ENERGÉTICO (DRAWER) + RESALTADO EN SANKEY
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
      variables: ['Tiempo de operación en vacío entre lotes', 'Presión de trabajo en prensas', 'Cantidad de piezas procesadas por turno', 'Estado mecánico e hidráulico de los equipos'],
      opportunities: [
        { name: 'Apagado automático cuando las prensas quedan en espera', pct: 12 },
        { name: 'Adecuación de motores sobredimensionados por motores eficientes', pct: 6 },
        { name: 'Mantenimiento preventivo y ajuste de presión de trabajo', pct: 3 }
      ]
    },
    soldadura: {
      icon: '🤖',
      variables: ['Factor de potencia de las celdas de soldadura', 'Tiempo efectivo de soldadura por turno', 'Estabilidad de la red eléctrica interna', 'Presión de aire en dispositivos de sujeción'],
      opportunities: [
        { name: 'Corrección del factor de potencia en el tablero de soldadura', pct: 8 },
        { name: 'Control del consumo de aire comprimido en mordazas', pct: 3 },
        { name: 'Apagado de equipos auxiliares durante pausas de cambio de lote', pct: 2 }
      ]
    },
    tratamiento_termico: {
      icon: '🔥',
      variables: ['Relación entre aire y gas natural en los quemadores', 'Temperatura de operación y de gases de salida', 'Nivel de carga del horno por cada lote', 'Estado del aislamiento térmico y sellado de puertas'],
      opportunities: [
        { name: 'Ajuste y regulación de la combustión en los quemadores', pct: 7 },
        { name: 'Aprovechamiento del calor de salida para precalentar aire o piezas', pct: 6 },
        { name: 'Mejora del aislamiento térmico y cierre de puertas entre cargas', pct: 4 },
        { name: 'Programación de lotes completos para evitar operar a media carga', pct: 3 }
      ]
    },
    aire_comprimido: {
      icon: '💨',
      variables: ['Presión de salida del compresor', 'Horas de funcionamiento en carga y en vacío', 'Presencia de fugas en mangueras, uniones y acoples', 'Temperatura del aire en la sala de compresión'],
      opportunities: [
        { name: 'Detección y reparación periódica de fugas en la red neumática', pct: 10 },
        { name: 'Ajuste de la presión de descarga al mínimo requerido por la planta', pct: 4 },
        { name: 'Regulación automática de velocidad según la demanda real de aire', pct: 5 }
      ]
    },
    ensamble_embalaje: {
      icon: '📦',
      variables: ['Horas de operación de las líneas de ensamble', 'Encendido de iluminación por zonas de la nave (3.000 m²)', 'Uso de herramientas neumáticas', 'Operación de bandas transportadoras'],
      opportunities: [
        { name: 'Sectorización de luminarias y reemplazo por iluminación eficiente', pct: 4 },
        { name: 'Uso racional del aire comprimido en herramientas y limpieza', pct: 3 },
        { name: 'Parada automática de bandas transportadoras cuando no hay material', pct: 2 }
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

  const setSankeyHighlight = (nodeId, label, opts = {}) => {
    STATE.sankeyHighlight = nodeId || null;
    renderSankey();
    const inspector = document.getElementById('sankey-inspector');
    if (inspector) {
      if (!nodeId) {
        inspector.innerHTML = `
          <span class="mono inspector-tag">DETALLE</span>
          <p class="inspector-text">Haz clic sobre cualquier banda del diagrama para consultar la energía asociada y las oportunidades de mejora en ese proceso.</p>
        `;
      } else {
        const m = getProcessMetrics(STATE.activeProcessId);
        inspector.innerHTML = `
          <span class="mono inspector-tag">🎯 PROCESO SELECCIONADO</span>
          <p class="inspector-text"><strong>${esc(label || nodeId)}</strong> · <span class="mono">${fmtNum(m.mj)} MJ/mes</span> (<span class="mono">${fmtPct(m.pct, 1)}</span>) · Aprovechada: <span class="mono">${fmtNum(m.useful)} MJ</span> · Pérdidas: <span class="mono">${fmtNum(m.losses)} MJ</span>
            <button type="button" class="btn btn-sm btn-ghost" id="btn-clear-sankey-hl" style="margin-left:0.5rem">Quitar selección</button>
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
    const m = getProcessDetailedMetrics(proc.id);
    const isUse = m.pct >= 10;
    const useLabel = isUse ? `Uso significativo · ${fmtPct(m.pct, 1)} del total` : `Consumo menor · ${fmtPct(m.pct, 1)} del total`;
    const totalSavingPct = profile.opportunities.reduce((s, o) => s + o.pct, 0);

    // Memoria de cálculo: valores y fórmulas para que el estudiante entienda el origen de los datos
    const totalMJ = toNum(DATA.sankeyModel && DATA.sankeyModel.totalMJ, 1) || 1;
    const hasGas = toNum(m.gasMJ, 0) > 0;
    const pctUtil = fmtNum(m.usefulPct, 1);
    const pctLoss = fmtNum(m.lossPct, 1);
    const entryFormula = hasGas
      ? `<div class="formula-eq">E = (m³ de gas × 37,26) + (kWh de electricidad × 3,6)</div>
         <div class="formula-eq">E = (${fmtNum(m.gasM3)} × 37,26) + (${fmtNum(m.elecKwh)} × 3,6) = ${fmtNum(m.gasMJ)} + ${fmtNum(m.elecMJ)} = <strong>${fmtNum(m.mj)} MJ/mes</strong></div>`
      : `<div class="formula-eq">E = kWh de electricidad × 3,6</div>
         <div class="formula-eq">E = ${fmtNum(m.elecKwh)} × 3,6 = <strong>${fmtNum(m.mj)} MJ/mes</strong></div>`;

    STATE.activeProcessId = proc.id;

    const backdrop = document.getElementById('process-drawer-backdrop');
    const head = document.getElementById('process-drawer-header');
    const body = document.getElementById('process-drawer-body');
    const foot = document.getElementById('process-drawer-footer');
    if (!backdrop || !head || !body || !foot) return;

    head.innerHTML = `
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.6rem">
        <div>
          <span class="term-section-label">Detalle energético del proceso</span>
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
          <span class="proc-stat-k">Consumo mensual</span>
          <span class="proc-stat-v mono">${fmtNum(m.mj)} <small>MJ/mes</small></span>
        </div>
        <div class="proc-stat">
          <span class="proc-stat-k">Participación</span>
          <span class="proc-stat-v mono text-cobalt">${fmtPct(m.pct, 1)}</span>
        </div>
        <div class="proc-stat">
          <span class="proc-stat-k">Energía aprovechada</span>
          <span class="proc-stat-v mono text-emerald">${fmtNum(m.useful)} <small>MJ</small></span>
        </div>
        <div class="proc-stat">
          <span class="proc-stat-k">Pérdidas estimadas</span>
          <span class="proc-stat-v mono text-crimson">${fmtNum(m.losses)} <small>MJ</small></span>
        </div>
      </div>

      <div class="drawer-block">
        <span class="term-section-label">Fórmulas y operaciones · ¿de dónde salen los datos?</span>
        <div class="formula-steps">
          <div class="formula-step">
            <span class="formula-step-num">1</span>
            <div>
              <span class="formula-step-title">Factores de conversión</span>
              <div class="formula-eq">1 kWh = 3,6 MJ &nbsp;·&nbsp; 1 m³ de gas natural = 37,26 MJ</div>
            </div>
          </div>
          <div class="formula-step">
            <span class="formula-step-num">2</span>
            <div>
              <span class="formula-step-title">Energía que entra al proceso (E)</span>
              ${entryFormula}
            </div>
          </div>
          <div class="formula-step">
            <span class="formula-step-num">3</span>
            <div>
              <span class="formula-step-title">Participación en el total de la planta</span>
              <div class="formula-eq">% = (E ÷ total de la planta) × 100 = (${fmtNum(m.mj)} ÷ ${fmtNum(totalMJ)}) × 100 = <strong>${fmtPct(m.pct, 1)}</strong></div>
            </div>
          </div>
          <div class="formula-step">
            <span class="formula-step-num">4</span>
            <div>
              <span class="formula-step-title">Energía aprovechada y pérdidas</span>
              <div class="formula-eq">Aprovechada = E × ${pctUtil}% = ${fmtNum(m.mj)} × ${pctUtil}% = <strong>${fmtNum(m.useful)} MJ</strong></div>
              <div class="formula-eq">Pérdidas = E − Aprovechada = ${fmtNum(m.mj)} − ${fmtNum(m.useful)} = <strong>${fmtNum(m.losses)} MJ</strong> (${pctLoss}%)</div>
            </div>
          </div>
          <div class="formula-step">
            <span class="formula-step-num">5</span>
            <div>
              <span class="formula-step-title">Equivalencia en kilovatios-hora</span>
              <div class="formula-eq">kWh-eq = E ÷ 3,6 = ${fmtNum(m.mj)} ÷ 3,6 = <strong>${fmtNum(m.kwhEq)} kWh-eq/mes</strong></div>
            </div>
          </div>
        </div>
      </div>

      <div class="drawer-block">
        <span class="term-section-label">Variables operativas a controlar</span>
        <ul class="proc-list">${profile.variables.map((v) => `<li>${esc(v)}</li>`).join('')}</ul>
      </div>

      <div class="drawer-block">
        <span class="term-section-label">Problemas identificados en la planta</span>
        <ul class="proc-list proc-list-warn">${proc.keyIssues.map((k) => `<li>${esc(capFirst(k))}</li>`).join('')}</ul>
      </div>

      <div class="drawer-block drawer-block-highlight">
        <span class="term-section-label">Acciones de mejora propuestas</span>
        <div class="proc-opp-list">
          ${profile.opportunities.map((o) => {
            const saveMJ = m.mj * (o.pct / 100);
            return `
              <div class="proc-opp">
                <div class="proc-opp-main">
                  <span class="proc-opp-name">${esc(o.name)}</span>
                  <span class="proc-opp-tag mono">-${o.pct}%</span>
                </div>
                <div class="proc-opp-sub mono">Ahorro estimado: ~${fmtNum(saveMJ)} MJ/mes</div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="proc-opp-total mono">
          Potencial de reducción en este proceso: ~${fmtPct(totalSavingPct, 0)} (${fmtNum(m.mj * (totalSavingPct / 100))} MJ/mes)
        </div>
      </div>
    `;

    foot.innerHTML = `
      <button type="button" class="btn btn-sm btn-primary" id="btn-process-highlight">
        🎯 Ver flujo en el diagrama Sankey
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
    const ids = ['term-drawer-backdrop', 'process-drawer-backdrop'];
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
     ESQUEMA DE PLANTA Y TARJETAS DE PROCESOS
  ------------------------------------------------------------------------ */
  const PROCESS_META = {
    corte_prensado: {
      code: 'P1',
      icon: '🔧',
      shortTitle: 'Corte y Prensado',
      accent: 'cobalt',
      vectors: [
        { cls: 'pill-cobalt', label: '⚡ Electricidad' },
        { cls: 'pill-violet', label: '💨 Aire comprimido' }
      ]
    },
    soldadura: {
      code: 'P2',
      icon: '🤖',
      shortTitle: 'Soldadura Autom.',
      accent: 'cobalt',
      vectors: [
        { cls: 'pill-cobalt', label: '⚡ Electricidad' },
        { cls: 'pill-violet', label: '💨 Aire comprimido' }
      ]
    },
    tratamiento_termico: {
      code: 'P3',
      icon: '🔥',
      shortTitle: 'Tratamiento Térmico',
      accent: 'amber',
      vectors: [
        { cls: 'pill-amber', label: '🔥 Gas natural' },
        { cls: 'pill-cobalt', label: '⚡ Electricidad aux.' }
      ]
    },
    aire_comprimido: {
      code: 'U1',
      icon: '💨',
      shortTitle: 'Aire Comprimido',
      accent: 'violet',
      vectors: [
        { cls: 'pill-cobalt', label: '⚡ Electricidad' },
        { cls: 'pill-violet', label: '💨 Generación interna' }
      ]
    },
    ensamble_embalaje: {
      code: 'P4',
      icon: '📦',
      shortTitle: 'Ensamble y Embalaje',
      accent: 'emerald',
      vectors: [
        { cls: 'pill-cobalt', label: '⚡ Electricidad' },
        { cls: 'pill-violet', label: '💨 Aire comprimido' }
      ]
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
        shortBadge: 'Complementario',
        cardBadge: 'Consumo menor',
        pillClass: 'pill-neutral',
        isUse: false
      };
    }
    const isCritical = r <= 3;
    return {
      shortBadge: `USE #${r}`,
      cardBadge: `USE #${r} · Alto consumo`,
      pillClass: isCritical ? 'pill-crimson' : 'pill-amber',
      isUse: true,
      rank: r
    };
  };

  const setHoveredProcess = (procId) => {
    const containers = [
      document.getElementById('plant-layout-schematic'),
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
    const title = `${proc ? proc.name : meta.shortTitle} (${cls.shortBadge})`;
    const carrierBits = [];
    if (m.gasM3 > 0) carrierBits.push(`🔥 ${fmtNum(m.gasM3)} m³ gas`);
    if (m.elecKwh > 0) carrierBits.push(`⚡ ${fmtNum(m.elecKwh)} kWh electricidad`);
    const bodyHtml = `
      <div class="mono"><strong>${fmtNum(m.mj)} MJ/mes</strong> (${fmtPct(m.pct, 1)} del total)</div>
      ${carrierBits.length ? `<div class="mono" style="opacity:0.86">${carrierBits.join(' + ')}</div>` : ''}
      <div class="mono" style="margin-top:0.2rem">
        <span style="color:#34d399">Aprovechada: ${fmtPct(m.usefulPct, 0)}</span> ·
        <span style="color:#fb7185">Pérdidas: ${fmtPct(m.lossPct, 0)}</span>
      </div>
      <div style="margin-top:0.25rem;opacity:0.8;font-size:0.72rem">Haz clic para ver el detalle del proceso</div>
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
      node.addEventListener('click', () => {
        hideTooltip();
        openProcessDrawer(procId);
      });
    });
  };

  const renderPlantSchematics = () => {
    const ranking = getUseRanking();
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
        <g class="sch-interactive" data-proc-id="${id}" tabindex="0" role="button" aria-label="${esc(`${title}: ${fmtNum(m.mj)} MJ/mes (${fmtPct(m.pct, 1)})`)}">
          <rect class="sch-card-frame" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>
          <path d="M ${x + 7} ${y} H ${x + w - 7} Q ${x + w} ${y} ${x + w} ${y + 7} V ${y + 21} H ${x} V ${y + 7} Q ${x} ${y} ${x + 7} ${y} Z" fill="${headerFill}"/>
          <line x1="${x}" y1="${y + 21}" x2="${x + w}" y2="${y + 21}" stroke="${accentStroke}" stroke-opacity="0.45" stroke-width="1"/>
          <text x="${x + 8}" y="${y + 14.5}" fill="${accentStroke}" font-family="var(--font-mono)" font-size="9.2" font-weight="700">[${code}]</text>
          <rect x="${x + w - 58}" y="${y + 4}" width="51" height="13.5" rx="6.75" fill="${badgeFill}" stroke="${badgeStroke}" stroke-width="0.8"/>
          <text x="${x + w - 32.5}" y="${y + 13.5}" text-anchor="middle" fill="${badgeText}" font-family="var(--font-mono)" font-size="7.4" font-weight="700">${esc(cls.shortBadge)}</text>

          <g transform="translate(${x + 32}, ${y + 27})">${iconSvg}</g>

          <text x="${x + w / 2}" y="${y + 84}" text-anchor="middle" fill="var(--sch-ink)" font-family="var(--font-display)" font-size="10.2" font-weight="700">${esc(title)}</text>
          <text x="${x + w / 2}" y="${y + 98}" text-anchor="middle" fill="var(--sch-ink-muted)" font-family="var(--font-mono)" font-size="8.2" font-weight="600">${esc(inputStr)}</text>
          <text x="${x + w / 2}" y="${y + 114}" text-anchor="middle" fill="var(--sch-ink)" font-family="var(--font-mono)" font-size="9.2" font-weight="700">${fmtNum(m.mj)} MJ · ${fmtPct(m.pct, 1)}</text>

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
    `;

    const iconAssembly = `
      <line x1="10" y1="28" x2="70" y2="28" stroke="var(--sch-equip-stroke)" stroke-width="2"/>
      <line x1="10" y1="36" x2="70" y2="36" stroke="var(--sch-equip-stroke)" stroke-width="1.6"/>
      <circle cx="18" cy="32" r="3.4" fill="var(--sch-node-bg)" stroke="var(--emerald)" stroke-width="1.4"/>
      <circle cx="40" cy="32" r="3.4" fill="var(--sch-node-bg)" stroke="var(--emerald)" stroke-width="1.4"/>
      <circle cx="62" cy="32" r="3.4" fill="var(--sch-node-bg)" stroke="var(--emerald)" stroke-width="1.4"/>
      <rect x="18" y="13" width="18" height="14" rx="1.5" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="1.4"/>
      <rect x="44" y="15" width="16" height="12" rx="1.5" fill="var(--cobalt-soft)" stroke="var(--cobalt)" stroke-width="1.4"/>
    `;

    const u1UsefulW = Math.max(6, Math.round((mU1.usefulPct / 100) * 150));

    container.innerHTML = `
      <svg class="schematic-svg" viewBox="0 0 680 400" role="img" aria-label="Esquema de flujos energéticos y procesos de la planta">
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
        </defs>

        <rect x="0" y="0" width="680" height="400" fill="var(--sch-bg)"/>
        <rect x="0" y="0" width="680" height="400" fill="url(#schA-grid)"/>
        <rect x="0" y="0" width="680" height="400" fill="url(#schA-grid-major)"/>
        <rect x="8" y="8" width="664" height="384" rx="6" fill="none" stroke="var(--sch-frame)" stroke-width="1" stroke-dasharray="6 4"/>

        <!-- ENTRADAS DE ENERGÍA -->
        <g>
          <rect x="18" y="14" width="318" height="23" rx="4" fill="var(--sch-node-bg)" stroke="var(--cobalt)" stroke-width="1.3"/>
          <rect x="18" y="14" width="4.5" height="23" rx="2" fill="var(--cobalt)"/>
          <text x="29" y="29" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="8.8" font-weight="700">⚡ ENERGÍA ELÉCTRICA · ${fmtNum(kwhMonth)} kWh/mes (${fmtNum(elecMJ)} MJ)</text>
        </g>

        <g>
          <rect x="344" y="14" width="318" height="23" rx="4" fill="var(--sch-node-bg)" stroke="var(--amber)" stroke-width="1.3"/>
          <rect x="344" y="14" width="4.5" height="23" rx="2" fill="var(--amber)"/>
          <text x="355" y="29" fill="var(--amber)" font-family="var(--font-mono)" font-size="8.8" font-weight="700">🔥 GAS NATURAL (HORNOS) · ${fmtNum(gasM3Month)} m³/mes (${fmtNum(gasMJ)} MJ)</text>
        </g>

        <!-- LÍNEAS ELÉCTRICAS -->
        <line x1="176" y1="37" x2="176" y2="48" stroke="var(--cobalt)" stroke-width="2.2"/>
        <line x1="52" y1="48" x2="644" y2="48" stroke="var(--cobalt)" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="52" cy="48" r="2.8" fill="var(--cobalt)"/>
        <circle cx="152" cy="48" r="2.8" fill="var(--cobalt)"/>
        <circle cx="340" cy="48" r="2.8" fill="var(--cobalt)"/>
        <circle cx="386" cy="48" r="2.8" fill="var(--cobalt)"/>
        <circle cx="644" cy="48" r="2.8" fill="var(--cobalt)"/>

        <path d="M 52 48 L 52 223" fill="none" stroke="var(--cobalt)" stroke-width="1.8" marker-end="url(#arr-cobalt)"/>
        <path d="M 152 48 L 152 63" fill="none" stroke="var(--cobalt)" stroke-width="1.8" marker-end="url(#arr-cobalt)"/>
        <path d="M 340 48 L 340 207 L 236 207 L 236 223" fill="none" stroke="var(--cobalt)" stroke-width="1.8" stroke-linejoin="round" marker-end="url(#arr-cobalt)"/>
        <path d="M 386 48 L 386 223" fill="none" stroke="var(--cobalt)" stroke-width="1.5" stroke-dasharray="4 2" marker-end="url(#arr-cobalt)"/>
        <path d="M 644 48 L 644 223" fill="none" stroke="var(--cobalt)" stroke-width="1.8" marker-end="url(#arr-cobalt)"/>

        <!-- LÍNEA DE GAS NATURAL A HORNOS -->
        <path d="M 456 37 L 456 223" fill="none" stroke="var(--amber)" stroke-width="2.5" marker-end="url(#arr-amber)"/>

        <!-- GENERACIÓN INTERNA DE AIRE COMPRIMIDO -->
        <g class="sch-interactive" data-proc-id="aire_comprimido" tabindex="0" role="button" aria-label="Generación de aire comprimido">
          <rect class="sch-card-frame" x="72" y="66" width="256" height="94" rx="7"/>
          <path d="M 79 66 H 321 Q 328 66 328 73 V 86 H 72 V 73 Q 72 66 79 66 Z" fill="var(--violet-soft)"/>
          <line x1="72" y1="86" x2="328" y2="86" stroke="var(--violet)" stroke-opacity="0.45" stroke-width="1"/>
          <text x="80" y="79.5" fill="var(--violet)" font-family="var(--font-mono)" font-size="8.6" font-weight="700">[U1] AIRE COMPRIMIDO (GENERADO EN PLANTA)</text>

          <g transform="translate(80, 93)">
            <circle cx="19" cy="24" r="14" fill="var(--violet-soft)" stroke="var(--violet)" stroke-width="1.6"/>
            <path d="M 12 18 L 28 21 M 12 30 L 28 27" stroke="var(--sch-equip-stroke)" stroke-width="1.4" stroke-linecap="round"/>
            <line x1="33" y1="24" x2="46" y2="24" stroke="var(--violet)" stroke-width="1.8"/>
            <rect x="46" y="7" width="20" height="33" rx="9" fill="var(--sch-equip-fill)" stroke="var(--violet)" stroke-width="1.6"/>
          </g>

          <text x="162" y="103" fill="var(--sch-ink)" font-family="var(--font-mono)" font-size="9.6" font-weight="700">${fmtNum(mU1.mj)} MJ/mes (${fmtPct(mU1.pct, 1)})</text>
          <text x="162" y="116" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="8.2" font-weight="600">⚡ ${fmtNum(mU1.elecKwh)} kWh/mes · Aprovechado ${fmtPct(mU1.usefulPct, 0)}</text>

          <rect x="162" y="122" width="150" height="5" rx="2.5" fill="var(--sch-bar-track)"/>
          <rect x="162" y="122" width="${u1UsefulW}" height="5" rx="2.5" fill="var(--emerald)"/>
          <rect x="${162 + u1UsefulW}" y="122" width="${150 - u1UsefulW}" height="5" rx="1.5" fill="var(--crimson)"/>

          <rect x="162" y="133" width="156" height="18" rx="3.5" fill="var(--crimson-soft)" stroke="var(--crimson)" stroke-width="1"/>
          <text x="240" y="145" text-anchor="middle" fill="var(--crimson)" font-family="var(--font-mono)" font-size="8" font-weight="700">⚠ Fugas en red y sobrepresión</text>
        </g>

        <!-- DISTRIBUCIÓN DE AIRE COMPRIMIDO -->
        <path d="M 116 160 L 116 223" fill="none" stroke="var(--violet)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arr-violet)"/>
        <line x1="116" y1="186" x2="574" y2="186" stroke="var(--violet)" stroke-width="2.1" stroke-dasharray="6 3.5"/>
        <circle cx="116" cy="186" r="2.8" fill="var(--violet)"/>
        <circle cx="290" cy="186" r="2.8" fill="var(--violet)"/>
        <circle cx="574" cy="186" r="2.8" fill="var(--violet)"/>
        <path d="M 290 186 L 290 223" fill="none" stroke="var(--violet)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arr-violet)"/>
        <path d="M 574 186 L 574 223" fill="none" stroke="var(--violet)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arr-violet)"/>

        <rect x="131" y="176" width="146" height="19" rx="9.5" fill="var(--sch-bg)" stroke="var(--violet)" stroke-width="1.2"/>
        <text x="204" y="188.5" text-anchor="middle" fill="var(--violet)" font-family="var(--font-mono)" font-size="7.9" font-weight="700">💨 RED DE AIRE COMPRIMIDO</text>

        <!-- RESUMEN DE BALANCE EN PLANTA -->
        <g transform="translate(480, 66)">
          <rect x="0" y="0" width="156" height="94" rx="6" fill="var(--sch-node-bg)" stroke="var(--sch-frame)" stroke-width="1" stroke-dasharray="3 2"/>
          <text x="10" y="16" fill="var(--sch-ink-muted)" font-family="var(--font-mono)" font-size="7.8" font-weight="700">RESUMEN DE LA PLANTA</text>
          <line x1="10" y1="22" x2="146" y2="22" stroke="var(--sch-frame)" stroke-width="0.8"/>
          <text x="10" y="36" fill="var(--sch-ink-sub)" font-family="var(--font-mono)" font-size="8.2">Energía total:</text>
          <text x="146" y="36" text-anchor="end" fill="var(--sch-ink)" font-family="var(--font-mono)" font-size="8.4" font-weight="700">${fmtNum(totalMJ)} MJ</text>
          <text x="10" y="51" fill="var(--sch-ink-sub)" font-family="var(--font-mono)" font-size="8.2">Aprovechada:</text>
          <text x="146" y="51" text-anchor="end" fill="var(--emerald)" font-family="var(--font-mono)" font-size="8.4" font-weight="700">${fmtPct(effPct, 1)}</text>
          <text x="10" y="66" fill="var(--sch-ink-sub)" font-family="var(--font-mono)" font-size="8.2">Pérdidas:</text>
          <text x="146" y="66" text-anchor="end" fill="var(--crimson)" font-family="var(--font-mono)" font-size="8.4" font-weight="700">${fmtPct(100 - effPct, 1)}</text>
          <text x="10" y="81" fill="var(--sch-ink-sub)" font-family="var(--font-mono)" font-size="8.2">Procesos USE:</text>
          <text x="146" y="81" text-anchor="end" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="8.4" font-weight="700">${fmtPct(ranking.useTotalPct, 1)}</text>
        </g>

        <!-- 4 PROCESOS PRINCIPALES DE MANUFACTURA -->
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

        <line x1="163" y1="296" x2="180" y2="296" stroke="var(--emerald)" stroke-width="2.4" marker-end="url(#arr-emerald)"/>
        <line x1="329" y1="296" x2="346" y2="296" stroke="var(--emerald)" stroke-width="2.4" marker-end="url(#arr-emerald)"/>
        <line x1="495" y1="296" x2="512" y2="296" stroke="var(--emerald)" stroke-width="2.4" marker-end="url(#arr-emerald)"/>

        <rect x="18" y="372" width="644" height="16" rx="4" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-opacity="0.35" stroke-width="0.9"/>
        <text x="340" y="383" text-anchor="middle" fill="var(--emerald)" font-family="var(--font-mono)" font-size="8.2" font-weight="700">
          SECUENCIA DE PRODUCCIÓN:  Lámina metálica ──▶ Corte y prensado ──▶ Soldadura ──▶ Tratamiento térmico ──▶ Ensamble y embalaje
        </text>
      </svg>
    `;

    bindInteractiveProcessNodes(container, ranking, true);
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
        vectors: [{ cls: 'pill-cobalt', label: '⚡ Electricidad' }]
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

          <div class="proc-eff-wrap" aria-label="Energía aprovechada ${usefulPct}% frente a pérdidas ${lossPct}%">
            <div class="proc-eff-bar">
              <div class="proc-eff-useful" style="width:${usefulPct}%"></div>
              <div class="proc-eff-loss" style="width:${lossPct}%"></div>
            </div>
            <div class="proc-eff-labels mono">
              <span class="text-emerald">Aprovechada ${usefulPct}%</span>
              <span class="text-crimson">Pérdidas ${lossPct}%</span>
            </div>
          </div>

          <div class="process-issue-tags">
            ${proc.keyIssues.slice(0, 3).map((iss) => `<div class="issue-micro">${esc(capFirst(iss))}</div>`).join('')}
          </div>

          <div class="process-foot">
            <span>Ver detalle del proceso</span>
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

    const elec = rows[0];
    const gas = rows[1];

    const physSlices = rows.map((r) => ({ label: `${r.name} (Energía física)`, pct: r.energyPct, color: r.color, tip: `${fmtNum(r.energyMJ)} MJ/mes · ${fmtPct(r.energyPct)}` }));
    const econSlices = rows.map((r) => ({ label: `${r.name} (Costo operativo)`, pct: r.costPct, color: r.color, tip: `${fmtPct(r.costPct)} del gasto energético mensual` }));

    el.innerHTML = `
      <div class="matrix-layout mb-md">
        <div class="donut-box">
          <h4 class="donut-title">Participación en Energía (MJ)</h4>
          ${buildDonutSvg(physSlices, fmtNum(totalMJ), 'MJ / mes')}
          <div class="mono" style="font-size:0.75rem;color:var(--text-muted)">⚡ ${fmtPct(elec.energyPct)} · 🔥 ${fmtPct(gas.energyPct)}</div>
        </div>

        <div class="donut-box">
          <h4 class="donut-title">Participación en Costos (%)</h4>
          ${buildDonutSvg(econSlices, '15% OPEX', 'Costo energía')}
          <div class="mono" style="font-size:0.75rem;color:var(--text-muted)">⚡ ${fmtPct(elec.costPct)} · 🔥 ${fmtPct(gas.costPct)}</div>
        </div>

        <div class="matrix-bars-panel">
          <div class="stacked-bar-row">
            <div class="stacked-bar-meta">
              <span>Distribución de Energía Física</span>
              <span class="mono">${fmtNum(totalMJ)} MJ/mes</span>
            </div>
            <div class="stacked-bar-track">
              ${rows.map((r) => `<div class="stacked-seg" style="width:${r.energyPct.toFixed(1)}%;background:${r.color}">${fmtPct(r.energyPct, 1)}</div>`).join('')}
            </div>
          </div>

          <div class="stacked-bar-row">
            <div class="stacked-bar-meta">
              <span>Distribución del Costo Energético</span>
              <span class="mono">15% de los costos de operación</span>
            </div>
            <div class="stacked-bar-track">
              ${rows.map((r) => `<div class="stacked-seg" style="width:${r.costPct.toFixed(1)}%;background:${r.color}">${fmtPct(r.costPct, 1)}</div>`).join('')}
            </div>
          </div>

          <div class="matrix-insight-box">
            <strong>Lectura para la gestión de la planta:</strong>
            El gas natural aporta el <strong>${fmtPct(gas.energyPct, 1)}</strong> de la energía física (concentrada en los hornos de tratamiento térmico), mientras que la electricidad representa cerca del <strong>${fmtPct(elec.costPct, 1)}</strong> de la factura mensual (distribuida en soldadura, aire comprimido, prensado y ensamble).
          </div>
        </div>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Fuente de Energía</th>
              <th class="num-col">Consumo Mensual</th>
              <th class="num-col">Energía Equivalente (MJ/mes)</th>
              <th class="num-col">% de Energía Total</th>
              <th class="num-col">% del Costo Energético</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((r) => `
              <tr>
                <td><strong>${esc(r.icon)} ${esc(r.name)}</strong></td>
                <td class="num-col">${fmtNum(r.quantity)} ${esc(r.unit)}</td>
                <td class="num-col">${fmtNum(r.energyMJ)} MJ</td>
                <td class="num-col">${fmtPct(r.energyPct)}</td>
                <td class="num-col">${fmtPct(r.costPct)}</td>
              </tr>
            `).join('')}
            <tr style="background:var(--bg-elevated);font-weight:700">
              <td>TOTAL PLANTA</td>
              <td class="num-col">${fmtNum(DATA.caseStudy.totalMonthlyEnergyKwhEq)} kWh-eq/mes</td>
              <td class="num-col">${fmtNum(totalMJ)} MJ</td>
              <td class="num-col">100,0%</td>
              <td class="num-col">100,0% (15% costos de operación)</td>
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

    const effNote = model.totals ? ` · Aprovechamiento ${fmtNum(model.totals.overallEfficiencyPct, 1)}%` : '';
    const colTitles = [
      { x: colXs[0], anchor: 'start', text: `1. FUENTES (${fmtNum(model.totalMJ)} MJ/MES)` },
      { x: colXs[1] + nodeW / 2, anchor: 'middle', text: '2. PROCESOS DE LA PLANTA' },
      { x: width - 14, anchor: 'end', text: `3. ENERGÍA APROVECHADA VS. PÉRDIDAS${effNote}` }
    ];

    stage.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Diagrama Sankey de flujos de energía">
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
      const pct = `${fmtNum(pctNum, 1)}%`;

      pathEl.addEventListener('mouseenter', (e) => {
        linkEls.forEach((p) => p.setAttribute('stroke-opacity', p === pathEl ? '0.9' : '0.12'));
        showTooltip(
          e,
          `${lk.srcLabel} → ${lk.tgtLabel}`,
          `<div class="mono"><strong>${fmtNum(lk.value)} MJ/mes</strong> (${pct} del total)</div>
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
        inspector.innerHTML = `
          <span class="mono inspector-tag">${lk.isLoss ? '⚠️ PÉRDIDA' : '⚡ FLUJO'}</span>
          <p class="inspector-text"><strong>${esc(lk.srcLabel)} → ${esc(lk.tgtLabel)}:</strong> <span class="mono">${fmtNum(lk.value)} MJ/mes</span> (<span class="mono">${pct}</span>) · ${esc(lk.note)}</p>
        `;
      });
    });

    stage.querySelectorAll('.sankey-node').forEach((nodeEl) => {
      const n = nodeMap[nodeEl.dataset.nodeId];
      if (!n) return;
      const pct = `${fmtNum((n.value / Math.max(1, model.totalMJ)) * 100, 1)}%`;
      nodeEl.addEventListener('mouseenter', (e) => showTooltip(
        e,
        n.label,
        `<div class="mono"><strong>${fmtNum(n.value)} MJ/mes</strong> (${pct} del total)</div>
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
        STATE.sankeyHighlight = null;
        document.querySelectorAll('[data-sankey-filter]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderSankey();
        const inspector = document.getElementById('sankey-inspector');
        if (inspector) {
          const labels = { all: 'Mostrando todos los flujos', electricity: 'Mostrando flujos de electricidad', gas: 'Mostrando flujos de gas natural', losses: 'Mostrando pérdidas energéticas' };
          inspector.innerHTML = `
            <span class="mono inspector-tag">FILTRO</span>
            <p class="inspector-text">${esc(labels[btn.dataset.sankeyFilter] || 'Mostrando todos los flujos')} · pasa el cursor sobre cualquier banda para ver el detalle.</p>
          `;
        }
      });
    });
  };

  /* ------------------------------------------------------------------------
     7. SECCIÓN 2: DEFINICIONES CLAVE (ISO 50001 E ISO 50002) Y MAPA
  ------------------------------------------------------------------------ */
  const renderVista2 = () => {
    populateTermFilterOptions();
    renderCategoryCards();
    renderTermsExplorer();
    renderConceptMap();
    bindTermControls();
    bindTermDrawerBackdrop();
  };

  const populateTermFilterOptions = () => {
    const terms = DATA.terms;
    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setTxt('count-std-all', terms.length);
    setTxt('count-std-50001', terms.filter((t) => t.standard.includes('50001')).length);
    setTxt('count-std-50002', terms.filter((t) => t.standard.includes('50002')).length);
    setTxt('terms-total-pill', `${terms.length} Términos · ${DATA.categories.length} Conjuntos`);

    const catSel = document.getElementById('filter-term-category');
    if (catSel) {
      catSel.innerHTML = `<option value="all">Todos los conjuntos (${DATA.categories.length})</option>` +
        DATA.categories.map((c) => `<option value="${esc(c.id)}">${esc(c.shortName)}</option>`).join('');
    }
  };

  const renderCategoryCards = () => {
    const grid = document.getElementById('category-cards-grid');
    if (!grid) return;

    grid.innerHTML = DATA.categories.map((cat) => `
      <button type="button" class="cat-card ${STATE.termCategory === cat.id ? 'is-selected' : ''}" data-cat-id="${esc(cat.id)}" style="--cat-accent:${esc(cat.color)}" data-info-title="${esc(cat.shortName)}" data-info-tip="${esc(cat.summary)}">
        <div class="cat-card-top">
          <span class="cat-code">Conjunto</span>
          <span class="pill pill-neutral mono">${cat.count50001 + cat.count50002} términos</span>
        </div>
        <h3 class="cat-name">${esc(cat.shortName)}</h3>
        <div class="cat-counts">
          <span>ISO 50001: <strong>${cat.count50001}</strong></span>
          <span>·</span>
          <span>ISO 50002: <strong>${cat.count50002}</strong></span>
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
      if (q) {
        const hay = [
          t.code, t.term, t.englishTerm, t.quick.concept,
          ...(t.quick.keywords || []), t.ownWords, t.caseApplication, t.isoComparison
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  };

  const relationPillClass = (rel) => {
    const s = String(rel || '').toLowerCase();
    if (s.includes('equival') || s.includes('idéntic') || s.includes('identic')) return 'pill-emerald';
    if (s.includes('evoluci')) return 'pill-cobalt';
    if (s.includes('diferenc') || s.includes('contraste') || s.includes('falso')) return 'pill-crimson';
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
      if (STATE.termStandard !== 'all') chips.push(STATE.termStandard.includes('50001') ? 'ISO 50001' : 'ISO 50002');
      if (STATE.termCategory !== 'all') chips.push(getCategoryObj(STATE.termCategory).shortName);
      if (STATE.termSearch.trim()) chips.push(`"${STATE.termSearch.trim()}"`);
      chipsEl.innerHTML = chips.map((c) => `<span class="pill pill-cobalt">${esc(c)}</span>`).join('');
    }

    if (STATE.termViewMode === 'map') {
      container.innerHTML = '';
      document.getElementById('concept-map-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (!filtered.length) {
      container.innerHTML = `<div class="empty-state"><strong>No se encontraron términos con los filtros actuales.</strong></div>`;
      return;
    }

    if (STATE.termViewMode === 'table') {
      renderTermsComparisonTable(container, filtered);
    } else {
      renderVisualTermTiles(container, filtered);
    }
  };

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
                  <span class="pill ${is50001 ? 'pill-cobalt' : 'pill-violet'} mono">${is50001 ? 'ISO 50001' : 'ISO 50002'}</span>
                  <span class="pill pill-neutral">${esc(cat.shortName)}</span>
                </div>
              </div>
              <div class="term-tile-heading">
                <h3 class="term-tile-title">${esc(capFirst(t.term))}</h3>
              </div>
              <p class="term-tile-concept clamp-3">${esc(t.quick.concept)}</p>
              <div class="term-tile-foot">
                <span class="pill ${relationPillClass(t.relationType)}">${esc(t.relationType)}</span>
                <span class="tile-open-cta">Ver análisis →</span>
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
                <th>Conjunto</th>
                <th>Término</th>
                <th>Interpretación con palabras propias</th>
                <th>Relación entre normas</th>
              </tr>
            </thead>
            <tbody>
              ${list.map((t) => {
                const cat = getCategoryObj(t.category);
                return `
                  <tr class="is-clickable" data-open-term="${esc(t.id)}">
                    <td style="white-space:nowrap">
                      <span class="pill ${t.standard.includes('50001') ? 'pill-cobalt' : 'pill-violet'} mono">${t.standard.includes('50001') ? 'ISO 50001' : 'ISO 50002'}</span>
                    </td>
                    <td style="white-space:nowrap">
                      <span class="pill pill-neutral">${esc(cat.shortName)}</span>
                    </td>
                    <td>
                      <strong style="color:var(--text-primary)">${esc(t.quick.visualIcon)} ${esc(capFirst(t.term))}</strong>
                    </td>
                    <td>${esc(t.quick.concept)}</td>
                    <td style="white-space:nowrap">
                      <span class="pill ${relationPillClass(t.relationType)}">${esc(t.relationType)}</span>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-open-term]').forEach((tr) => {
      tr.addEventListener('click', () => openTermDrawer(tr.dataset.openTerm));
    });
  };

  const findPairedTerm = (pairedCode, fromStd) => {
    if (!pairedCode || /sin equivalente/i.test(pairedCode)) return null;
    const clean = String(pairedCode).replace(/^ISO\s*5000[12][\s·:]*/i, '').trim();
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
              <span class="pill ${is50001 ? 'pill-cobalt' : 'pill-violet'} mono">${is50001 ? 'ISO 50001' : 'ISO 50002'}</span>
              <span class="pill pill-neutral">${esc(cat.shortName)}</span>
              <span class="pill ${relationPillClass(t.relationType)}">${esc(t.relationType)}</span>
            </div>
            <h3 id="term-drawer-title" style="margin:0;font-family:var(--font-display);font-size:1.22rem;line-height:1.2">
              ${esc(capFirst(t.term))}
            </h3>
          </div>
        </div>
        <button type="button" class="btn-icon-close" id="btn-close-term-drawer" aria-label="Cerrar ficha">×</button>
      </div>
      ${paired ? `
        <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;margin-top:0.65rem">
          <button type="button" class="paired-chip" id="btn-drawer-jump-paired">
            ↔ Ver término relacionado en ${esc(paired.standard.includes('50001') ? 'ISO 50001' : 'ISO 50002')}: ${esc(paired.term)}
          </button>
        </div>
      ` : ''}
    `;

    body.innerHTML = `
      <div class="drawer-block drawer-block-highlight">
        <span class="term-section-label">1. Definición con nuestras propias palabras</span>
        <p>${esc(t.ownWords || t.quick.concept)}</p>
      </div>

      <div class="drawer-block">
        <span class="term-section-label">2. Aplicación al caso de estudio</span>
        <p>${esc(t.caseApplication)}</p>
      </div>

      <div class="drawer-block">
        <span class="term-section-label">3. Relación o comparación entre ISO 50001 e ISO 50002</span>
        <p>${esc(t.isoComparison)}</p>
      </div>

      <div class="drawer-block drawer-block-debate">
        <span class="term-section-label">4. Pregunta de análisis para discusión</span>
        <p style="font-weight:600;color:var(--text-primary);margin-bottom:0.55rem">${esc(t.discussionQuestion)}</p>
        ${t.discussionKeyPoints.length ? `
          <button type="button" class="btn btn-sm btn-ghost" id="btn-drawer-toggle-guide" aria-expanded="false">
            Ver ideas clave para la discusión ↓
          </button>
          <div class="discussion-guide is-hidden" id="drawer-discussion-guide">
            <ul>${t.discussionKeyPoints.map((kp) => `<li>${esc(kp)}</li>`).join('')}</ul>
          </div>
        ` : ''}
      </div>
    `;

    foot.innerHTML = `
      <button type="button" class="btn btn-sm btn-ghost" id="btn-drawer-prev" ${!prevTerm ? 'disabled' : ''}>← Anterior</button>
      <span class="mono" style="font-size:0.74rem;color:var(--text-muted)">${curIdx >= 0 ? `${curIdx + 1} de ${list.length}` : ''}</span>
      <button type="button" class="btn btn-sm btn-ghost" id="btn-drawer-next" ${!nextTerm ? 'disabled' : ''}>Siguiente →</button>
    `;

    backdrop.classList.remove('is-hidden');
    backdrop.setAttribute('aria-hidden', 'false');
    body.scrollTop = 0;
    syncOverlayLock();

    document.getElementById('btn-close-term-drawer')?.addEventListener('click', closeTermDrawer);
    document.getElementById('btn-drawer-jump-paired')?.addEventListener('click', () => {
      if (paired) openTermDrawer(paired.id);
    });
    document.getElementById('btn-drawer-toggle-guide')?.addEventListener('click', (e) => {
      const g = document.getElementById('drawer-discussion-guide');
      if (!g) return;
      const hidden = g.classList.toggle('is-hidden');
      e.currentTarget.setAttribute('aria-expanded', String(!hidden));
      e.currentTarget.textContent = hidden ? 'Ver ideas clave para la discusión ↓' : 'Ocultar ideas clave ↑';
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
    const searchEl = document.getElementById('terms-search');
    if (searchEl) searchEl.value = '';
    const catEl = document.getElementById('filter-term-category');
    if (catEl) catEl.value = 'all';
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
    document.getElementById('btn-reset-term-filters')?.addEventListener('click', () => resetTermFilters(true));
    document.querySelectorAll('[data-term-mode]').forEach((btn) => {
      btn.addEventListener('click', () => setTermViewMode(btn.dataset.termMode));
    });
  };

  /* Mapa Conceptual Interactivo (ISO 50001 · Ciclo PHVA · ISO 50002) */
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
      return '#38bdf8';
    };

    svgBox.innerHTML = `
      <svg viewBox="0 0 940 430" role="img" aria-label="Mapa Conceptual ISO 50001 e ISO 50002">
        <defs>
          <marker id="cm-arrow" viewBox="0 0 10 10" refX="21" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-dim)" />
          </marker>
          <marker id="cm-arrow-active" viewBox="0 0 10 10" refX="21" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--cobalt)" />
          </marker>
        </defs>

        <rect x="16" y="18" width="318" height="394" rx="10" fill="var(--cobalt)" fill-opacity="0.04" stroke="var(--cobalt-border)" stroke-dasharray="4 4" />
        <text x="30" y="36" fill="var(--cobalt)" font-family="var(--font-mono)" font-size="10.5" font-weight="700">ISO 50001 · GESTIÓN DE LA ENERGÍA</text>

        <circle cx="470" cy="215" r="118" fill="var(--emerald)" fill-opacity="0.04" stroke="var(--emerald-border)" stroke-dasharray="5 5" />
        <text x="470" y="74" text-anchor="middle" fill="var(--emerald-bright)" font-family="var(--font-mono)" font-size="10.5" font-weight="700">CICLO PHVA</text>

        <rect x="612" y="18" width="312" height="394" rx="10" fill="var(--violet)" fill-opacity="0.04" stroke="var(--violet-border)" stroke-dasharray="4 4" />
        <text x="626" y="36" fill="var(--violet)" font-family="var(--font-mono)" font-size="10.5" font-weight="700">ISO 50002 · AUDITORÍA ENERGÉTICA</text>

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
            const cleanLbl = n.label.replace(/\s*\(\d[\d./,\s]*\)/g, '');
            const shortLbl = cleanLbl.length > 23 ? `${cleanLbl.slice(0, 21)}…` : cleanLbl;
            const boxW = Math.max(106, Math.min(156, shortLbl.length * 6.4 + 14));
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
    const cleanTitle = selNode.label.replace(/\s*\(\d[\d./,\s]*\)/g, '');

    sidebar.innerHTML = `
      <span class="eyebrow mono">CONCEPTO SELECCIONADO</span>
      <h4 style="margin:0;font-family:var(--font-display);font-size:1.05rem">${matchedTerm ? `${esc(matchedTerm.quick.visualIcon)} ` : ''}${esc(cleanTitle)}</h4>
      <span class="pill pill-cobalt mono" style="align-self:flex-start">${esc(selNode.standard)}</span>
      <p style="margin:0;font-size:0.84rem;color:var(--text-secondary)">${esc(quickConcept)}</p>
      <div style="border-top:1px solid var(--border-hairline);padding-top:0.6rem">
        <span class="term-section-label">Relaciones con otros conceptos (${connectedLinks.length})</span>
        <ul style="margin:0.3rem 0 0;padding-left:1.05rem;font-size:0.79rem;color:var(--text-secondary);display:flex;flex-direction:column;gap:0.28rem">
          ${connectedLinks.map((lk) => {
            const otherId = lk.source === selectedId ? lk.target : lk.source;
            const dir = lk.source === selectedId ? '→' : '←';
            const other = nodeMap[otherId];
            const otherLbl = other ? other.label.replace(/\s*\(\d[\d./,\s]*\)/g, '') : otherId;
            return `<li><strong>${dir} ${esc(otherLbl)}</strong>${lk.label ? ` · ${esc(lk.label)}` : ''}</li>`;
          }).join('')}
        </ul>
      </div>
      ${matchedTerm ? `
        <button type="button" class="btn btn-sm btn-primary" id="btn-cm-open-drawer" style="margin-top:auto">Ver análisis del término →</button>
      ` : ''}
    `;

    document.getElementById('btn-cm-open-drawer')?.addEventListener('click', () => matchedTerm && openTermDrawer(matchedTerm.id));

    svgBox.querySelectorAll('.cm-node-group').forEach((g) => {
      const node = nodeMap[g.dataset.cmId];
      const mt = node ? findTermForConceptNode(node) : null;
      const tipText = mt ? mt.quick.concept : (node?.description || '');
      const cleanNodeLbl = node.label.replace(/\s*\(\d[\d./,\s]*\)/g, '');
      g.addEventListener('mouseenter', (e) => {
        showTooltip(e, `${mt ? `${mt.quick.visualIcon} ` : ''}${cleanNodeLbl}`, esc(tipText));
      });
      g.addEventListener('mousemove', moveTooltip);
      g.addEventListener('mouseleave', hideTooltip);
      g.addEventListener('click', () => {
        STATE.selectedConceptNode = g.dataset.cmId;
        renderConceptMap();
      });
    });
  };

  /* ------------------------------------------------------------------------
     8. SECCIÓN 3: CHECKLIST DE ANÁLISIS DE BRECHAS (ACTIVIDAD 2)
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
      if (g.applicationLevel === 'Sí') { g.complianceLevel = 'Cumple totalmente'; g.complianceScore = 100; }
      else if (g.applicationLevel === 'Parcial') { g.complianceLevel = 'Cumple parcialmente'; g.complianceScore = 50; }
      else { g.complianceLevel = 'No cumple'; g.complianceScore = 0; }
    } else {
      const order = [
        { comp: 'No cumple', app: 'No', score: 0 },
        { comp: 'Cumple parcialmente', app: 'Parcial', score: 50 },
        { comp: 'Cumple totalmente', app: 'Sí', score: 100 }
      ];
      const curIdx = order.findIndex((o) => o.comp.toLowerCase() === String(g.complianceLevel || '').toLowerCase());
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
    updateGapEditStatus();
  };

  const restoreInitialGaps = () => {
    DATA.gapChecklist = BASE_GAPS.map((g) => ({ ...g }));
    recomputeGapMetrics();
    renderGapsSummaryKpis();
    renderMaturityRadar();
    renderMaturityBars();
    renderGapChecklist();
    updateGapEditStatus();
    showToast('↺ Diagnóstico inicial restaurado');
  };

  const updateGapEditStatus = () => {
    const status = document.getElementById('gaps-edit-status');
    if (!status) return;
    if (STATE.gapEditsCount > 0) {
      status.innerHTML = `<span class="pill pill-amber mono">✏️ ${STATE.gapEditsCount} cambio${STATE.gapEditsCount > 1 ? 's' : ''} simulado${STATE.gapEditsCount > 1 ? 's' : ''}</span>`;
    } else {
      status.textContent = 'Haz clic en cualquier fila para ver el detalle completo o en el estado para simular avances';
    }
  };

  const renderVista3 = () => {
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
    const readiness = toNum(sm.overallReadinessPct, 5.6);

    const tiles = [
      { label: 'Requisitos Evaluados', val: String(total), sub: 'Capítulos 4 al 10 de ISO 50001', cls: 'text-cobalt' },
      { label: 'Cumple Totalmente', val: String(full), sub: `${fmtPct((full / total) * 100, 0)} del total`, cls: 'text-emerald' },
      { label: 'Cumple Parcialmente', val: String(part), sub: `${fmtPct((part / total) * 100, 0)} del total`, cls: 'text-amber' },
      { label: 'No Cumple', val: String(none), sub: `${fmtPct((none / total) * 100, 0)} por implementar`, cls: 'text-crimson' },
      { label: 'Nivel de Cumplimiento', val: `${fmtNum(readiness, 1)}%`, sub: STATE.gapEditsCount > 0 ? 'Escenario modificado' : 'Diagnóstico inicial', cls: 'text-cobalt' }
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
      <svg viewBox="0 0 ${width} ${height}" style="max-width:390px;margin:0 auto;display:block" role="img" aria-label="Gráfico radar de cumplimiento por capítulo">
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
      ptEl.addEventListener('mouseenter', (e) => showTooltip(e, `Capítulo ${c.chapter}: ${c.title}`, `<div>Cumplimiento: <strong>${fmtNum(c.currentScore, 1)}%</strong> · Fase: ${esc(c.pdca)}</div>`));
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
        <div class="chapter-bar-row ${active ? 'is-active' : ''}" data-filter-chap="${esc(c.chapter)}" title="Haz clic para filtrar por Capítulo ${esc(c.chapter)}">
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
            <div style="font-size:0.68rem;color:var(--text-muted)">${items.length} requisitos</div>
          </div>
        `;
      }).join('');
    }
  };

  const populateGapFilters = () => {
    const chapSel = document.getElementById('filter-gap-chapter');
    if (chapSel) {
      chapSel.innerHTML = `<option value="all">Todos (4 al 10)</option>` +
        DATA.chapterMaturity.map((m) => `<option value="${esc(m.chapter)}">Cap. ${esc(m.chapter)} · ${esc(m.title)}</option>`).join('');
    }
    const fill = (id, lbl, vals) => {
      const s = document.getElementById(id);
      if (s) s.innerHTML = `<option value="all">${lbl}</option>` + vals.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join('');
    };
    fill('filter-gap-pdca', 'Todas', ['Planear', 'Hacer', 'Verificar', 'Actuar']);
    fill('filter-gap-compliance', 'Todos', ['Cumple totalmente', 'Cumple parcialmente', 'No cumple']);
    fill('filter-gap-application', 'Todos', ['Sí', 'Parcial', 'No']);
  };

  const getFilteredGaps = () => {
    const q = STATE.gapSearch.trim().toLowerCase();
    return DATA.gapChecklist.filter((g) => {
      if (STATE.gapChapter !== 'all' && g.chapterNum !== String(STATE.gapChapter)) return false;
      if (STATE.gapPdca !== 'all' && !String(g.pdca).toLowerCase().includes(STATE.gapPdca.toLowerCase().slice(0, 4))) return false;
      if (STATE.gapCompliance !== 'all' && String(g.complianceLevel).toLowerCase() !== STATE.gapCompliance.toLowerCase()) return false;
      if (STATE.gapApplication !== 'all' && g.applicationLevel !== STATE.gapApplication) return false;
      if (q) {
        const hay = [g.clause, g.clauseTitle, g.groupRequirement, g.finding, g.actionProposal, g.iso50002Relation].join(' ').toLowerCase();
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

  const renderGapChecklist = () => {
    const container = document.getElementById('gaps-checklist-container');
    const status = document.getElementById('gaps-count-status');
    if (!container) return;

    const list = getFilteredGaps();
    if (status) status.textContent = `Mostrando ${list.length} de ${DATA.gapChecklist.length} requisitos`;

    if (!list.length) {
      container.innerHTML = `<div class="empty-state"><strong>No hay requisitos para los filtros seleccionados.</strong></div>`;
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
                  <button type="button" class="pill ${appPill(g.applicationLevel)} toggle-pill" data-toggle-gap="${esc(g.id)}" data-toggle-field="application" title="Haz clic para cambiar Sí / Parcial / No">
                    Aplicación: ${esc(g.applicationLevel)}
                  </button>
                  <button type="button" class="pill ${compliancePill(g.complianceLevel)} toggle-pill" data-toggle-gap="${esc(g.id)}" data-toggle-field="compliance" title="Haz clic para cambiar nivel de cumplimiento">
                    ${esc(g.complianceLevel)}
                  </button>
                </div>
              </div>
              <div class="dossier-box"><h4 style="margin-bottom:0.2rem">Requisito redactado por el grupo</h4><p>${esc(g.groupRequirement)}</p></div>
              <div class="dossier-box"><h4 style="margin-bottom:0.2rem">Justificación o hallazgo</h4><p>${esc(g.finding)}</p></div>
              <div class="dossier-box"><h4 style="margin-bottom:0.2rem">Propuesta de acción</h4><p>${esc(g.actionProposal)}</p></div>
              <div class="dossier-box"><h4 style="margin-bottom:0.2rem">Relación con ISO 50002</h4><p>${esc(g.iso50002Relation)}</p></div>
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
                  <th style="min-width:210px">Requisito (redactado por el grupo)</th>
                  <th style="min-width:95px">Nivel de aplicación</th>
                  <th style="min-width:145px">Nivel de cumplimiento</th>
                  <th style="min-width:220px">Justificación o hallazgo</th>
                  <th style="min-width:220px">Propuesta de acción</th>
                  <th style="min-width:190px">Relación con ISO 50002</th>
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
                        </div>
                        <strong style="color:var(--text-primary);font-size:0.84rem;display:block;margin-bottom:3px">${esc(g.clauseTitle)}</strong>
                        <div class="clamp-2" style="font-size:0.78rem;color:var(--text-secondary)">${esc(g.groupRequirement)}</div>
                      </td>
                      <td>
                        <button type="button" class="pill ${appPill(g.applicationLevel)} toggle-pill" data-toggle-gap="${esc(g.id)}" data-toggle-field="application" title="Haz clic para alternar Sí / Parcial / No">
                          ${esc(g.applicationLevel)}
                        </button>
                      </td>
                      <td>
                        <button type="button" class="pill ${compliancePill(g.complianceLevel)} toggle-pill" data-toggle-gap="${esc(g.id)}" data-toggle-field="compliance" title="Haz clic para cambiar cumplimiento">
                          ${esc(g.complianceLevel)}
                        </button>
                      </td>
                      <td><div class="clamp-2">${esc(g.finding)}</div></td>
                      <td><div class="clamp-2">${esc(g.actionProposal)}</div></td>
                      <td><div class="clamp-2">${esc(g.iso50002Relation)}</div></td>
                    </tr>
                    ${expanded ? `
                      <tr class="detail-expand-row">
                        <td colspan="6">
                          <div class="detail-expand-grid">
                            <div>
                              <span class="term-section-label">Requisito redactado por el grupo (${esc(g.clause)} · ${esc(g.clauseTitle)})</span>
                              <p style="margin:0 0 0.6rem;color:var(--text-primary)">${esc(g.groupRequirement)}</p>
                              <span class="term-section-label">Justificación o hallazgo (según Ficha Técnica)</span>
                              <p style="margin:0">${esc(g.finding)}</p>
                            </div>
                            <div>
                              <span class="term-section-label">Propuesta de acción</span>
                              <p style="margin:0 0 0.6rem;color:var(--text-primary)">${esc(g.actionProposal)}</p>
                              <span class="term-section-label">Relación con ISO 50002</span>
                              <p style="margin:0">${esc(g.iso50002Relation)}</p>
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
    const headers = ['Clausula', 'Capitulo', 'Titulo', 'Requisito_Grupo', 'Nivel_Aplicacion', 'Nivel_Cumplimiento', 'Justificacion_Hallazgo', 'Propuesta_Accion', 'Relacion_ISO50002'];
    const csvCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [
      headers.join(';'),
      ...list.map((g) => [g.clause, g.chapter, g.clauseTitle, g.groupRequirement, g.applicationLevel, g.complianceLevel, g.finding, g.actionProposal, g.iso50002Relation].map(csvCell).join(';'))
    ];
    const blob = new Blob(['\uFEFF' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tabla-brechas-sgen.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Tabla de brechas exportada (${list.length} requisitos).`);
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

    document.getElementById('btn-reset-gap-filters')?.addEventListener('click', () => {
      STATE.gapSearch = ''; STATE.gapChapter = 'all'; STATE.gapPdca = 'all'; STATE.gapCompliance = 'all'; STATE.gapApplication = 'all';
      if (search) search.value = '';
      ['filter-gap-chapter', 'filter-gap-pdca', 'filter-gap-compliance', 'filter-gap-application'].forEach((id) => { const el = document.getElementById(id); if (el) el.value = 'all'; });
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
     9. SECCIÓN 4: INFORME BREVE — LAS 3 PRINCIPALES BRECHAS Y PLAN DE ACCIÓN
  ------------------------------------------------------------------------ */
  const renderVista4 = () => {
    renderTop3ExecutiveBanner();
    renderTop3TabsAndDossiers();
    bindTop3Toggle();
  };

  const renderTop3ExecutiveBanner = () => {
    const el = document.getElementById('top3-executive-banner');
    if (!el) return;
    el.innerHTML = `
      <div>
        <span class="eyebrow mono">SÍNTESIS DEL INFORME DE BRECHAS</span>
        <h3 class="section-title" style="margin-bottom:0.35rem">Priorización de las 3 Brechas Principales</h3>
        <p style="margin:0;font-size:0.88rem;color:var(--text-secondary);max-width:740px">
          A partir del análisis de los 27 requisitos de ISO 50001 y su relación con ISO 50002, agrupamos las deficiencias más urgentes de la planta en tres brechas fundamentales que impiden controlar los 38.000 kWh/mes de electricidad y 2.500 m³/mes de gas natural.
        </p>
      </div>
      <div class="banner-kpis">
        <div class="sim-kpi">
          <span class="sim-kpi-label">Brechas Priorizadas</span>
          <span class="sim-kpi-val text-cobalt">3 Principales</span>
        </div>
        <div class="sim-kpi">
          <span class="sim-kpi-label">Actividades del Plan</span>
          <span class="sim-kpi-val text-emerald">15 Actividades</span>
        </div>
        <div class="sim-kpi">
          <span class="sim-kpi-label">Procesos Cubiertos</span>
          <span class="sim-kpi-val">4 Procesos + Aire</span>
        </div>
        <div class="sim-kpi">
          <span class="sim-kpi-label">Meta de la Planta</span>
          <span class="sim-kpi-val text-amber">Reducir 15% OPEX</span>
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
    const acts = Array.isArray(g.activities) ? g.activities : [];
    const stepIcons = ['📋', '📡', '⚡', '🎯', '📈'];

    return `
      <article class="dossier-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.8rem;flex-wrap:wrap">
          <div>
            <span class="pill pill-crimson mono">BRECHA PRINCIPAL #${esc(g.rank || 1)}</span>
            <h3 style="margin:0.4rem 0 0;font-family:var(--font-display);font-size:1.2rem">${esc(g.title)}</h3>
          </div>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap">
            ${c50001 ? `<span class="pill pill-cobalt mono">ISO 50001: ${esc(c50001)}</span>` : ''}
            ${c50002 ? `<span class="pill pill-violet mono">ISO 50002: ${esc(c50002)}</span>` : ''}
          </div>
        </div>

        <div class="dossier-meta-grid">
          <div class="dossier-box"><h4>Hallazgo y problema en la planta</h4><p>${esc(g.problemStatement)}</p></div>
          <div class="dossier-box"><h4>Acción recomendada</h4><p>${esc(g.recommendedAction)}</p></div>
          <div class="dossier-box"><h4>Por qué es prioritaria</h4><p>${esc(g.technicalJustification)}</p></div>
        </div>

        <div style="margin-bottom:0.75rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem">
          <h4 class="section-title" style="font-size:0.98rem">Actividades para llevar a cabo la acción</h4>
          <span class="pill pill-emerald mono">${acts.length} actividades secuenciales</span>
        </div>

        <div class="action-stepper">
          ${acts.map((a, idx) => {
            const span = parseTimelineSpan(a.timeline, idx);
            return `
              <div class="step-card">
                <div class="step-card-head">
                  <span class="step-badge-num">${stepIcons[idx % stepIcons.length]} Paso 0${esc(a.step || idx + 1)}</span>
                  <span class="step-budget-chip">${esc(a.timeline)}</span>
                </div>
                <h5 class="step-title">${esc(a.activity)}</h5>
                <p class="step-desc">${esc(a.description)}</p>
                <div class="step-timeline-wrap">
                  <div class="step-timeline-meta">
                    <span>Verificación</span>
                    <strong>${esc(a.verificationMethod || 'Registro de cumplimiento')}</strong>
                  </div>
                  <div class="step-timeline-track" title="Avance en el plan">
                    <div class="step-timeline-bar" style="left:${span.leftPct.toFixed(1)}%;width:${span.widthPct.toFixed(1)}%"></div>
                  </div>
                </div>
                <div class="step-meta-footer">
                  <div class="step-role-badge"><span>👤</span><span>${esc(a.responsible)}</span></div>
                  ${a.evaluationEnPI ? `<div class="step-enpi-chip">Resultado esperado: ${esc(a.evaluationEnPI)}</div>` : ''}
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
        <span class="top3-rank">BRECHA PRINCIPAL #${esc(g.rank || idx + 1)} · ISO 50001 (${esc((g.iso50001Clauses || []).join(', '))})</span>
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

  /* ------------------------------------------------------------------------
     9.5 SECCIÓN 5: GENERADOR DE CASOS DE PRÁCTICA ALEATORIOS
  ------------------------------------------------------------------------ */
  const PRACTICE_CONFIG = {
    kwhMonth: { label: 'Consumo de Electricidad', unit: 'kWh/mes', icon: '⚡', min: 15000, max: 60000, step: 500, default: 38000 },
    gasM3Month: { label: 'Consumo de Gas Natural', unit: 'm³/mes', icon: '🔥', min: 800, max: 4500, step: 50, default: 2500 },
    employees: { label: 'Número de Empleados', unit: 'trabajadores', icon: '👥', min: 20, max: 150, step: 5, default: 60 },
    areaM2: { label: 'Área Construida', unit: 'm²', icon: '🏭', min: 1500, max: 6000, step: 100, default: 3000 },
    shifts: { label: 'Régimen de Turnos', type: 'select', options: ['1 turno (8 h)', '2 turnos (16 h)', '3 turnos (24 h)'], default: '2 turnos (16 h)' },
    energyOpexPct: { label: 'Peso de la Energía en Costos', unit: '%', icon: '📊', min: 5, max: 25, step: 1, default: 15 }
  };

  const PRACTICE_PRESETS = [
    { id: 'original', label: 'Caso Original', icon: '📋', params: { kwhMonth: 38000, gasM3Month: 2500, employees: 60, areaM2: 3000, shifts: '2 turnos (16 h)', energyOpexPct: 15 } },
    { id: 'planta-pequena', label: 'Planta Pequeña', icon: '🏭', params: { kwhMonth: 22000, gasM3Month: 1500, employees: 30, areaM2: 1800, shifts: '1 turno (8 h)', energyOpexPct: 10 } },
    { id: 'alta-produccion', label: 'Alta Producción', icon: '🔥', params: { kwhMonth: 52000, gasM3Month: 4200, employees: 120, areaM2: 5500, shifts: '3 turnos (24 h)', energyOpexPct: 20 } },
    { id: 'operacion-eficiente', label: 'Operación Eficiente', icon: '📉', params: { kwhMonth: 26000, gasM3Month: 1800, employees: 45, areaM2: 2500, shifts: '2 turnos (16 h)', energyOpexPct: 11 } }
  ];

  const PRACTICE_PROCESSES = [
    { id: 'hornos', icon: '🔥', name: 'Tratamiento térmico (hornos)', carrier: 'Gas natural', indicator: 'm³ de gas por tonelada tratada', action: 'Ajustar la combustión y recuperar calor de los gases de salida', issue: 'Pérdidas de calor por la chimenea y las paredes del horno' },
    { id: 'soldadura', icon: '🤖', name: 'Soldadura automatizada', carrier: 'Electricidad', indicator: 'kWh por pieza soldada', action: 'Corregir el factor de potencia y controlar la demanda eléctrica', issue: 'Bajo factor de potencia y picos de demanda' },
    { id: 'aire', icon: '💨', name: 'Aire comprimido', carrier: 'Electricidad', indicator: 'kWh por m³ de aire comprimido útil', action: 'Detectar y reparar fugas y ajustar la presión de descarga', issue: 'Fugas en la red y operación a sobrepresión' },
    { id: 'prensas', icon: '🔧', name: 'Corte y prensado', carrier: 'Electricidad', indicator: 'kWh por pieza procesada', action: 'Apagar en vacío y adecuar motores sobredimensionados', issue: 'Tiempos de marcha en vacío entre lotes' },
    { id: 'iluminacion', icon: '💡', name: 'Iluminación y servicios', carrier: 'Electricidad', indicator: 'kWh por m² iluminado', action: 'Sectorizar luminarias y usar iluminación eficiente', issue: 'Iluminación continua de la nave' },
    { id: 'ensamble', icon: '📦', name: 'Ensamble y embalaje', carrier: 'Electricidad', indicator: 'kWh por unidad ensamblada', action: 'Parar bandas y herramientas durante las pausas', issue: 'Operación continua de bandas y herramientas' }
  ];

  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const regeneratePracticeWeights = () => {
    const baseW = { hornos: 0.05, soldadura: 0.30, aire: 0.27, prensas: 0.24, iluminacion: 0.07, ensamble: 0.07 };
    let sum = 0;
    const w = {};
    for (const [id, bw] of Object.entries(baseW)) {
      const v = bw * (0.55 + Math.random() * 0.9);
      w[id] = v;
      sum += v;
    }
    for (const id in w) w[id] = w[id] / sum;
    STATE.practiceWeights = w;
  };

  const computePracticeDistribution = () => {
    if (!STATE.practiceWeights) regeneratePracticeWeights();
    const params = STATE.practiceParams;
    const elecMJ = toNum(params.kwhMonth, 38000) * 3.6;
    const gasMJ = toNum(params.gasM3Month, 2500) * 37.26;
    const totalMJ = elecMJ + gasMJ;

    const processes = PRACTICE_PROCESSES.map((p) => {
      const elecShare = STATE.practiceWeights[p.id] || 0;
      const elecProcMJ = elecMJ * elecShare;
      const gasProcMJ = p.id === 'hornos' ? gasMJ : 0;
      const mj = Math.round(elecProcMJ + gasProcMJ);
      return { ...p, mj, elecMJ: Math.round(elecProcMJ), gasMJ: Math.round(gasProcMJ) };
    });

    const sorted = [...processes].sort((a, b) => b.mj - a.mj);
    let cum = 0;
    sorted.forEach((p) => {
      p.pct = (p.mj / totalMJ) * 100;
      const prev = cum;
      cum += p.pct;
      p.cumulativePct = Math.min(100, cum);
      p.isUSE = prev < 80;
    });

    return {
      processes: sorted,
      totalMJ,
      elecMJ: Math.round(elecMJ),
      gasMJ: Math.round(gasMJ),
      elecPct: (elecMJ / totalMJ) * 100,
      gasPct: (gasMJ / totalMJ) * 100,
      dominant: sorted[0]
    };
  };

  const renderPracticePresets = () => {
    const bar = document.getElementById('practice-presets-bar');
    if (!bar) return;
    const params = STATE.practiceParams;
    const activeId = PRACTICE_PRESETS.find((pr) => Object.entries(pr.params).every(([k, v]) => String(params[k]) === String(v)))?.id || null;

    bar.innerHTML = `
      <span class="presets-label">Escenarios:</span>
      ${PRACTICE_PRESETS.map((pr) => `
        <button type="button" class="preset-chip ${activeId === pr.id ? 'is-active' : ''}" data-practice-preset="${esc(pr.id)}">
          <span>${esc(pr.icon)}</span>
          <span>${esc(pr.label)}</span>
        </button>
      `).join('')}
    `;

    bar.querySelectorAll('[data-practice-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pr = PRACTICE_PRESETS.find((x) => x.id === btn.dataset.practicePreset);
        if (!pr) return;
        applyPracticeParams({ ...pr.params });
        showToast(`Escenario cargado: ${pr.label}`);
      });
    });
  };

  const renderPracticeSliders = () => {
    const grid = document.getElementById('practice-sliders-grid');
    if (!grid) return;

    grid.innerHTML = Object.entries(PRACTICE_CONFIG).map(([key, cfg]) => {
      const val = STATE.practiceParams[key];
      const isSelect = cfg.type === 'select';
      return `
        <div class="param-card">
          <div class="param-card-top">
            <div class="param-title-wrap">
              <span class="param-icon">${esc(cfg.icon || '⚙️')}</span>
              <label class="param-label" for="practice-${esc(key)}">${esc(cfg.label)}</label>
            </div>
          </div>
          ${isSelect ? `
            <select id="practice-${esc(key)}" class="select-input mono" data-practice-key="${esc(key)}">
              ${(cfg.options || []).map((opt) => `<option value="${esc(opt)}" ${String(val) === String(opt) ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
            </select>
          ` : `
            <div class="param-value-row">
              <span class="param-value" id="practice-val-${esc(key)}">${esc(fmtNum(val, 0))}</span>
              <span class="param-unit">${esc(cfg.unit || '')}</span>
            </div>
            <input
              type="range"
              id="practice-${esc(key)}"
              class="range-slider"
              data-practice-key="${esc(key)}"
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

    grid.querySelectorAll('[data-practice-key]').forEach((input) => {
      const key = input.dataset.practiceKey;
      const cfg = PRACTICE_CONFIG[key];
      const onChange = () => {
        STATE.practiceParams[key] = cfg.type === 'select' ? input.value : toNum(input.value, cfg.default);
        const readout = document.getElementById(`practice-val-${key}`);
        if (readout) readout.textContent = fmtNum(STATE.practiceParams[key], 0);
        renderPracticePresets();
        renderPracticeComparison();
        renderPracticeAnalysis();
      };
      input.addEventListener('input', onChange);
      input.addEventListener('change', onChange);
    });
  };

  const renderPracticeComparison = () => {
    const el = document.getElementById('practice-comparison-container');
    if (!el) return;
    const params = STATE.practiceParams;
    const dist = computePracticeDistribution();
    const base = { kwhMonth: 38000, gasM3Month: 2500, employees: 60, areaM2: 3000 };
    const delta = (key) => {
      const d = ((toNum(params[key]) - base[key]) / base[key]) * 100;
      return `${d >= 0 ? '+' : ''}${fmtNum(d, 0)}%`;
    };
    const elecCost = Math.round(toNum(params.kwhMonth, 38000) * 680);
    const gasCost = Math.round(toNum(params.gasM3Month, 2500) * 2160);

    el.innerHTML = `
      <div class="card">
        <div class="ficha-header">
          <div>
            <span class="eyebrow mono">FICHA DEL CASO GENERADO</span>
            <h3 class="ficha-title">Escenario de Práctica</h3>
          </div>
          <span class="pill mono" style="background:var(--violet-soft);color:var(--violet)">Variación frente al caso original</span>
        </div>
        <p class="ficha-narrative">Planta con <strong>${fmtNum(params.employees)} empleados</strong> y <strong>${fmtNum(params.areaM2)} m²</strong> operando en <strong>${esc(params.shifts)}</strong>. Consumo mensual de <strong>${fmtNum(params.kwhMonth)} kWh</strong> de electricidad y <strong>${fmtNum(params.gasM3Month)} m³</strong> de gas natural (${fmtNum(dist.totalMJ)} MJ/mes), con la energía representando el <strong>${fmtNum(params.energyOpexPct)}%</strong> de los costos de operación.</p>
        <div class="ficha-meta-grid">
          <div class="ficha-kv"><span class="ficha-k">⚡ Electricidad</span><span class="ficha-v mono">${fmtNum(params.kwhMonth)} kWh/mes <span class="text-cobalt">(${delta('kwhMonth')})</span></span></div>
          <div class="ficha-kv"><span class="ficha-k">🔥 Gas Natural</span><span class="ficha-v mono">${fmtNum(params.gasM3Month)} m³/mes <span class="text-amber">(${delta('gasM3Month')})</span></span></div>
          <div class="ficha-kv"><span class="ficha-k">👥 Empleados</span><span class="ficha-v mono">${fmtNum(params.employees)} <span class="text-cobalt">(${delta('employees')})</span></span></div>
          <div class="ficha-kv"><span class="ficha-k">🏭 Área</span><span class="ficha-v mono">${fmtNum(params.areaM2)} m² <span class="text-cobalt">(${delta('areaM2')})</span></span></div>
          <div class="ficha-kv"><span class="ficha-k">🕒 Turnos</span><span class="ficha-v">${esc(params.shifts)}</span></div>
          <div class="ficha-kv"><span class="ficha-k">💰 Costo estimado</span><span class="ficha-v mono">${fmtCOP(elecCost + gasCost, true)}/mes</span></div>
        </div>
      </div>

      <div class="card">
        <div class="ficha-header">
          <div>
            <span class="eyebrow mono">DISTRIBUCIÓN POR PROCESOS · REGLA 80/20</span>
            <h3 class="ficha-title">Consumo y Usos Significativos (USE)</h3>
          </div>
          <span class="pill pill-crimson mono">USE = hasta el 80% acumulado</span>
        </div>
        <div class="practice-pareto-list">
          ${dist.processes.map((p) => `
            <div class="practice-pareto-row ${p.isUSE ? 'is-use' : ''}">
              <div class="practice-pareto-label">
                <span><strong>${esc(p.icon)} ${esc(p.name)}</strong></span>
                <span class="mono">${fmtNum(p.mj)} MJ/mes · ${fmtPct(p.pct, 1)}</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${Math.max(2, p.pct)}%;background:${p.isUSE ? 'var(--crimson)' : '#64748b'}"></div></div>
              <span class="pill ${p.isUSE ? 'pill-crimson' : 'pill-neutral'} mono">${p.isUSE ? 'USE' : 'No USE'}</span>
            </div>
          `).join('')}
        </div>
        <div class="mono" style="font-size:0.72rem;color:var(--text-muted)">Los procesos marcados como <strong class="text-crimson">USE</strong> acumulan el 80% del consumo y son el foco del diagnóstico y las acciones de mejora.</div>
      </div>
    `;
  };

  const renderPracticeAnalysis = () => {
    const el = document.getElementById('practice-analysis-container');
    if (!el) return;
    const dist = computePracticeDistribution();
    const processes = dist.processes;
    const dominant = dist.dominant;
    const useIds = processes.filter((p) => p.isUSE).map((p) => p.id);

    // Opciones para reto 2 (indicador) y reto 3 (acción)
    const indicatorOptions = shuffle(PRACTICE_PROCESSES.map((p) => p.indicator)).slice(0, 4);
    if (!indicatorOptions.includes(dominant.indicator)) indicatorOptions[0] = dominant.indicator;
    const actionOptions = shuffle(PRACTICE_PROCESSES.map((p) => p.action)).slice(0, 4);
    if (!actionOptions.includes(dominant.action)) actionOptions[0] = dominant.action;

    el.innerHTML = `
      <div class="section-head">
        <div>
          <span class="eyebrow mono">TALLER DE ANÁLISIS PARA EL ESTUDIANTE</span>
          <h3 class="section-title">Retos de Diagnóstico del Escenario Generado</h3>
        </div>
        <span class="section-hint">Resuelve cada reto y comprueba tus respuestas</span>
      </div>

      <div class="practice-challenge-grid">
        <article class="card practice-challenge-card">
          <span class="pill pill-crimson mono">RETO 1 · Identificar los USE</span>
          <h4 class="practice-challenge-title">¿Cuáles son los usos significativos de energía (USE) de este escenario?</h4>
          <p class="practice-challenge-hint">Marca los procesos que consideres USE. Recuerda la regla del 80% acumulado.</p>
          <div class="practice-check-list">
            ${processes.map((p) => `
              <label class="practice-check-item">
                <input type="checkbox" class="practice-use-check" data-proc-id="${esc(p.id)}" />
                <span>${esc(p.icon)} ${esc(p.name)} <span class="mono">(${fmtPct(p.pct, 1)})</span></span>
              </label>
            `).join('')}
          </div>
          <button type="button" class="btn btn-sm btn-primary" id="btn-check-use">Comprobar mis USE</button>
          <div class="practice-feedback is-hidden" id="use-feedback"></div>
        </article>

        <article class="card practice-challenge-card">
          <span class="pill pill-cobalt mono">RETO 2 · Elegir el indicador</span>
          <h4 class="practice-challenge-title">¿Qué indicador conviene vigilar para el proceso dominante (${esc(dominant.icon)} ${esc(dominant.name)})?</h4>
          <p class="practice-challenge-hint">Un buen indicador relaciona la energía con una unidad útil de producción.</p>
          <select id="practice-indicator-select" class="select-input">
            <option value="">Selecciona una opción...</option>
            ${shuffle(indicatorOptions).map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join('')}
          </select>
          <button type="button" class="btn btn-sm btn-primary" id="btn-check-indicator">Comprobar indicador</button>
          <div class="practice-feedback is-hidden" id="indicator-feedback"></div>
        </article>

        <article class="card practice-challenge-card">
          <span class="pill pill-emerald mono">RETO 3 · Proponer la primera acción</span>
          <h4 class="practice-challenge-title">¿Cuál sería una primera acción de mejora para reducir el consumo del proceso dominante?</h4>
          <p class="practice-challenge-hint">Piensa en la causa principal de pérdida de ese proceso.</p>
          <select id="practice-action-select" class="select-input">
            <option value="">Selecciona una opción...</option>
            ${shuffle(actionOptions).map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join('')}
          </select>
          <button type="button" class="btn btn-sm btn-primary" id="btn-check-action">Comprobar acción</button>
          <div class="practice-feedback is-hidden" id="action-feedback"></div>
        </article>
      </div>
    `;

    document.getElementById('btn-check-use')?.addEventListener('click', () => {
      const checked = [...el.querySelectorAll('.practice-use-check')].filter((c) => c.checked).map((c) => c.dataset.procId);
      const correct = useIds;
      const hits = checked.filter((id) => correct.includes(id)).length;
      const allCorrect = checked.length === correct.length && hits === correct.length;
      const fb = document.getElementById('use-feedback');
      fb.classList.remove('is-hidden');
      const names = correct.map((id) => PROCESS_META[id]?.shortTitle || PRACTICE_PROCESSES.find((p) => p.id === id)?.name || id);
      fb.innerHTML = allCorrect
        ? `<div class="practice-feedback-ok">✓ ¡Correcto! Identificaste los ${correct.length} usos significativos.</div>`
        : `<div class="practice-feedback-miss">Marcaste ${checked.length} proceso(s); acertaste ${hits} de ${correct.length}.</div>
           <p>Los USE de este escenario son: <strong>${correct.map((id) => PRACTICE_PROCESSES.find((p) => p.id === id)?.name).join('; ')}</strong>.</p>`;
    });

    document.getElementById('btn-check-indicator')?.addEventListener('click', () => {
      const sel = document.getElementById('practice-indicator-select');
      const fb = document.getElementById('indicator-feedback');
      fb.classList.remove('is-hidden');
      if (!sel.value) {
        fb.innerHTML = `<div class="practice-feedback-miss">Selecciona una opción antes de comprobar.</div>`;
      } else if (sel.value === dominant.indicator) {
        fb.innerHTML = `<div class="practice-feedback-ok">✓ ¡Correcto! El indicador más apropiado para ${esc(dominant.name.toLowerCase())} es "${esc(dominant.indicator)}".</div>`;
      } else {
        fb.innerHTML = `<div class="practice-feedback-miss">Casi. El indicador recomendado es "<strong>${esc(dominant.indicator)}</strong>", porque relaciona la energía con la producción útil de este proceso.</div>`;
      }
    });

    document.getElementById('btn-check-action')?.addEventListener('click', () => {
      const sel = document.getElementById('practice-action-select');
      const fb = document.getElementById('action-feedback');
      fb.classList.remove('is-hidden');
      if (!sel.value) {
        fb.innerHTML = `<div class="practice-feedback-miss">Selecciona una opción antes de comprobar.</div>`;
      } else if (sel.value === dominant.action) {
        fb.innerHTML = `<div class="practice-feedback-ok">✓ ¡Correcto! La primera acción recomendada es "${esc(dominant.action)}".</div>`;
      } else {
        fb.innerHTML = `<div class="practice-feedback-miss">Revisa la causa de pérdida del proceso. La acción recomendada es "<strong>${esc(dominant.action)}</strong>" (el problema típico es: ${esc(dominant.issue.toLowerCase())}).</div>`;
      }
    });
  };

  const renderVista5 = () => {
    renderPracticePresets();
    renderPracticeSliders();
    renderPracticeComparison();
    renderPracticeAnalysis();
  };

  const applyPracticeParams = (next) => {
    STATE.practiceParams = { ...STATE.practiceParams, ...next };
    renderPracticePresets();
    renderPracticeSliders();
    renderPracticeComparison();
    renderPracticeAnalysis();
  };

  const generateRandomPractice = () => {
    regeneratePracticeWeights();
    const next = {};
    Object.entries(PRACTICE_CONFIG).forEach(([key, cfg]) => {
      if (cfg.type === 'select' && Array.isArray(cfg.options)) {
        next[key] = cfg.options[Math.floor(Math.random() * cfg.options.length)];
      } else {
        const steps = Math.max(1, Math.floor((cfg.max - cfg.min) / (cfg.step || 1)));
        next[key] = cfg.min + Math.floor(Math.random() * (steps + 1)) * (cfg.step || 1);
      }
    });
    applyPracticeParams(next);
    showToast('🎲 Nuevo caso de práctica generado');
  };

  const resetPracticeOriginal = () => {
    regeneratePracticeWeights();
    applyPracticeParams({ kwhMonth: 38000, gasM3Month: 2500, employees: 60, areaM2: 3000, shifts: '2 turnos (16 h)', energyOpexPct: 15 });
    showToast('↺ Valores originales del caso cargados');
  };

  const bindPracticeControls = () => {
    document.getElementById('btn-generate-random-practice')?.addEventListener('click', generateRandomPractice);
    document.getElementById('btn-reset-practice-original')?.addEventListener('click', resetPracticeOriginal);
    document.getElementById('btn-hero-go-practice')?.addEventListener('click', () => {
      switchView('vista-5', true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  /* ------------------------------------------------------------------------
     9.6 TOUR INTERACTIVO GUIADO (CONTEXTO POR PESTAÑA Y TOUR GLOBAL)
  ------------------------------------------------------------------------ */
  const TOUR_STEPS = [
    {
      view: 'vista-1', tabLabel: 'Pestaña 01 · Caso Original',
      title: 'El contexto de la organización',
      context: 'Esta es una planta que fabrica componentes metálicos para la industria automotriz, ubicada en una zona industrial urbana de Colombia. Trabajan 60 personas en 3.000 m², en dos turnos (día y noche), seis días a la semana. Cada mes consume unos 38.000 kWh de electricidad y 2.500 m³ de gas natural para sus hornos, además de aire comprimido que genera internamente. El punto de partida del ejercicio es que la energía representa el 15% de sus costos de operación y se busca reducirlos.',
      desc: 'Aquí verás la ficha técnica completa de la organización y las 7 condiciones iniciales: no hay política energética, no se han identificado los usos significativos, los registros son solo mensuales y generales, y no hay indicadores, metas, capacitación ni monitoreo.',
      selector: '#case-profile-container'
    },
    {
      view: 'vista-1', tabLabel: 'Pestaña 01 · Caso Original',
      title: 'El esquema de procesos de la planta',
      context: 'La planta transforma lámina metálica en componentes automotrices a través de cuatro procesos encadenados: corte y prensado de láminas, soldadura automatizada, tratamiento térmico de piezas y ensamble y embalaje. A ellos se suma la generación interna de aire comprimido, que alimenta herramientas, mordazas y actuadores neumáticos. Cada proceso consume electricidad y, en el caso de los hornos, gas natural.',
      desc: 'Recorre el esquema y las tarjetas de procesos: haz clic en cualquier proceso para abrir su ficha energética y ver su participación, su energía aprovechada y sus pérdidas.',
      selector: '#section-plant-schematics'
    },
    {
      view: 'vista-1', tabLabel: 'Pestaña 01 · Caso Original',
      title: 'Por qué la energía pesa tanto en los costos',
      context: 'Un dato clave para entender el caso: el gas natural aporta cerca del 40% de la energía física, concentrado en los hornos de tratamiento térmico, pero la electricidad representa alrededor del 83% de la factura mensual, repartida entre soldadura, aire comprimido, prensado y ensamble. Por eso, reducir costos exige actuar al mismo tiempo sobre el sistema eléctrico y sobre los hornos de gas.',
      desc: 'Observa la comparación entre energía física y costo operativo: fíjate en que el porcentaje en energía no coincide con el porcentaje en dinero.',
      selector: '#section-energy-matrix'
    },
    {
      view: 'vista-1', tabLabel: 'Pestaña 01 · Caso Original',
      title: 'El diagrama Sankey: entradas, procesos y pérdidas',
      context: 'El diagrama Sankey muestra el recorrido de la energía desde las fuentes (electricidad y gas natural) hasta la energía aprovechada y las pérdidas. Permite ver de forma visual cómo se transforma la energía dentro de la planta y dónde se concentran las pérdidas: calor por la chimenea y las paredes de los hornos, fugas de aire comprimido y tiempos en vacío de las prensas entre un lote y otro.',
      desc: 'Haz clic sobre cualquier banda del diagrama para ver cuánta energía transporta, cuánta se aprovecha y cuánta se pierde. Usa los filtros para aislar electricidad, gas o pérdidas.',
      selector: '#section-sankey-block'
    },
    {
      view: 'vista-2', tabLabel: 'Pestaña 02 · Definiciones Clave',
      title: 'Qué pide la Actividad 1',
      context: 'La primera actividad consiste en interpretar las definiciones clave de las dos normas. Los términos se agrupan en cinco conjuntos: organización, sistema de gestión, requisitos, desempeño y energía. Para cada término debes: reescribirlo con tus propias palabras, aplicarlo al caso de la planta, compararlo entre ISO 50001 e ISO 50002 y formular una pregunta de discusión.',
      desc: 'Explora los cinco conjuntos de términos. Usa la búsqueda y los filtros para acotar el listado.',
      selector: '#category-cards-grid'
    },
    {
      view: 'vista-2', tabLabel: 'Pestaña 02 · Definiciones Clave',
      title: 'Cómo leer una ficha de término',
      context: 'Cada tarjeta muestra la idea rápida de un término. Al abrirla, encontrarás cuatro apartados: (1) la definición con nuestras propias palabras, (2) su aplicación al caso de la planta, (3) la relación o comparación entre ISO 50001 e ISO 50002, y (4) una pregunta de análisis para discutir, con ideas clave de apoyo.',
      desc: 'Abre cualquier tarjeta para ver el análisis completo de ese término y navegar entre el anterior y el siguiente.',
      selector: '#terms-explorer-container'
    },
    {
      view: 'vista-2', tabLabel: 'Pestaña 02 · Definiciones Clave',
      title: 'El mapa conceptual: dos normas que se complementan',
      context: 'ISO 50001 es una norma de gestión continua: la planta debe planificar, hacer, verificar y actuar para mejorar su energía en el tiempo (ciclo PHVA). ISO 50002 es una auditoría energética puntual: un diagnóstico técnico que identifica y cuantifica las oportunidades de ahorro. La clave es que el diagnóstico de ISO 50002 alimenta la planificación de ISO 50001.',
      desc: 'Haz clic sobre los nodos del mapa para ver cómo se conectan la gestión (ISO 50001), el ciclo PHVA y la auditoría energética (ISO 50002).',
      selector: '#concept-map-section'
    },
    {
      view: 'vista-3', tabLabel: 'Pestaña 03 · Checklist de Brechas',
      title: 'Qué es una brecha y qué evalúa la Actividad 2',
      context: 'Una brecha es la distancia entre lo que exige la norma y lo que la planta hace hoy. Aquí se evalúan 27 requisitos de ISO 50001, de la cláusula 4.1 a la 10.2, contrastándolos con la ficha técnica y relacionándolos con ISO 50002. El punto de partida es claro: de 27 requisitos, ninguno se cumple del todo, 3 se cumplen parcialmente y 24 no se cumplen, con un nivel global del 5,6%.',
      desc: 'Observa el resumen del diagnóstico: cuántos requisitos se evalúan y su estado de cumplimiento.',
      selector: '#gaps-kpi-row'
    },
    {
      view: 'vista-3', tabLabel: 'Pestaña 03 · Checklist de Brechas',
      title: 'Leer el radar y las barras por capítulo',
      context: 'Los capítulos 4 al 10 de ISO 50001 siguen el ciclo PHVA: planear (contexto, liderazgo y planificación), hacer (apoyo y operación), verificar (evaluación del desempeño) y actuar (mejora). El gráfico de radar y las barras muestran qué tan lejos está cada capítulo de la meta del 100%.',
      desc: 'Haz clic sobre un capítulo en las barras para filtrar la tabla y centrarte en sus requisitos.',
      selector: '#maturity-dashboard-section'
    },
    {
      view: 'vista-3', tabLabel: 'Pestaña 03 · Checklist de Brechas',
      title: 'Cómo se lee y se completa la tabla',
      context: 'Cada fila de la tabla contiene el requisito redactado por el grupo, el nivel de aplicación (Sí, Parcial o No), el nivel de cumplimiento (Cumple totalmente, parcialmente o No cumple), la justificación o hallazgo respaldado en la ficha técnica, la propuesta de acción y su relación con ISO 50002. Puedes hacer clic en el estado de un requisito para simular avances y ver cómo cambia el diagnóstico.',
      desc: 'Abre el detalle de algunas filas, sobre todo las de los capítulos 5, 6 y 7, que concentran la mayoría de brechas.',
      selector: '#gaps-checklist-container'
    },
    {
      view: 'vista-4', tabLabel: 'Pestaña 04 · Plan de Mejora',
      title: 'El informe breve y las 3 brechas principales',
      context: 'Al priorizar el diagnóstico, se identifican tres brechas fundamentales: (1) falta una revisión energética y no se conocen los usos significativos de energía; (2) los registros de consumo son mensuales y generales, sin medición por proceso, línea base ni indicadores; y (3) no hay política energética, capacitación del personal en los dos turnos ni control operativo. Cada una se presenta con su hallazgo, la acción recomendada y el porqué de su prioridad.',
      desc: 'Lee el resumen ejecutivo y luego explora cada una de las tres brechas.',
      selector: '#top3-executive-banner'
    },
    {
      view: 'vista-4', tabLabel: 'Pestaña 04 · Plan de Mejora',
      title: 'De la brecha a la acción',
      context: 'Para cada brecha se responde a tres preguntas: ¿cuál es el problema en la planta?, ¿qué acción concreta se recomienda? y ¿por qué es prioritaria? Las respuestas se apoyan siempre en los datos del caso: los 38.000 kWh de electricidad, los 2.500 m³ de gas, los dos turnos y la meta de reducir el 15% de los costos.',
      desc: 'Cambia entre las tres brechas con el selector y lee sus tres apartados (hallazgo, acción recomendada y justificación).',
      selector: '#top3-dossier-container'
    },
    {
      view: 'vista-4', tabLabel: 'Pestaña 04 · Plan de Mejora',
      title: 'Las actividades paso a paso',
      context: 'La acción recomendada se despliega en un plan de cinco actividades secuenciales. Cada una indica su descripción, el responsable, el plazo, la forma de verificar que se cumplió y el resultado esperado. Es la manera de pasar de «qué hay que hacer» a «cómo y cuándo hacerlo».',
      desc: 'Recorre la línea de tiempo de actividades de cada brecha y fíjate en el orden lógico de los pasos.',
      selector: '#top3-dossier-container'
    },
    {
      view: 'vista-5', tabLabel: 'Pestaña 05 · Casos de Práctica',
      title: 'Para qué sirve esta pestaña',
      context: 'Esta pestaña está pensada para practicar. Después de revisar el caso original en las pestañas 01 a 04, aquí puedes generar escenarios aleatorios basados en la misma planta manufacturera. Cada escenario nuevo cambia el tamaño, los turnos y el reparto del consumo, de modo que puedas hacer tu propio diagnóstico: identificar usos significativos, detectar brechas y proponer acciones. El caso original de la guía nunca se modifica.',
      desc: 'Antes de generar, asegúrate de haber revisado el caso original en las pestañas 01 a 04.',
      selector: '#practice-generator-card'
    },
    {
      view: 'vista-5', tabLabel: 'Pestaña 05 · Casos de Práctica',
      title: 'Cómo se genera un caso',
      context: 'Puedes ajustar cada parámetro con los controles —electricidad, gas natural, empleados, área, turnos y peso de la energía en los costos—, elegir un escenario predefinido, pulsar «Generar Nuevo Caso Aleatorio» para crear uno al azar dentro de rangos realistas, o volver a los valores originales. El reparto del consumo entre procesos también se sortea para que cambien las prioridades.',
      desc: 'Pulsa «Generar Nuevo Caso Aleatorio» o elige un preajuste para crear tu primer escenario de práctica.',
      selector: '#practice-generator-card'
    },
    {
      view: 'vista-5', tabLabel: 'Pestaña 05 · Casos de Práctica',
      title: 'Leer el caso generado',
      context: 'Una vez generado, verás dos paneles: la ficha con los datos del nuevo caso y la distribución del consumo entre los seis sistemas (hornos, soldadura, aire comprimido, prensado, iluminación y ensamble). Los procesos que acumulan el 80% del consumo se marcan como usos significativos de energía (USE).',
      desc: 'Analiza qué procesos concentran el consumo en tu escenario y compáralos con el caso original.',
      selector: '#practice-comparison-container'
    },
    {
      view: 'vista-5', tabLabel: 'Pestaña 05 · Casos de Práctica',
      title: 'Los retos de análisis y la autoevaluación',
      context: 'Para cerrar el ejercicio, cada escenario plantea tres retos: (1) identificar los usos significativos, (2) elegir el indicador más adecuado para el proceso dominante, y (3) proponer la primera acción de mejora. Puedes comprobar tus respuestas y leer la justificación.',
      desc: 'Completa los tres retos y comprueba tus respuestas para afianzar el método de análisis.',
      selector: '#practice-analysis-container'
    }
  ];

  const clearTourHighlights = () => {
    document.querySelectorAll('.tour-highlight-target').forEach((el) => el.classList.remove('tour-highlight-target'));
  };

  const renderTourStep = () => {
    const pop = document.getElementById('tour-popover');
    if (!pop || !STATE.tourActive) return;

    const step = STATE.tourSteps[STATE.tourIndex];
    if (!step) {
      stopTour();
      return;
    }

    if (STATE.activeView !== step.view) switchView(step.view, true);

    document.getElementById('tour-step-badge').textContent = `PASO ${STATE.tourIndex + 1} / ${STATE.tourSteps.length}`;
    document.getElementById('tour-tab-badge').textContent = step.tabLabel;
    document.getElementById('tour-title').textContent = step.title;
    document.getElementById('tour-context-box').innerHTML = `<span class="tour-context-label">Contexto y trasfondo</span><p>${esc(step.context)}</p>`;
    document.getElementById('tour-desc').textContent = step.desc;
    document.getElementById('tour-progress-fill').style.width = `${((STATE.tourIndex + 1) / STATE.tourSteps.length) * 100}%`;

    const prevBtn = document.getElementById('btn-tour-prev');
    const nextBtn = document.getElementById('btn-tour-next');
    const switchBtn = document.getElementById('btn-tour-switch-full');
    if (prevBtn) prevBtn.disabled = STATE.tourIndex === 0;
    if (nextBtn) nextBtn.textContent = STATE.tourIndex === STATE.tourSteps.length - 1 ? 'Finalizar ✓' : 'Siguiente →';
    if (switchBtn) switchBtn.classList.toggle('is-hidden', STATE.tourFull);

    pop.classList.remove('is-hidden');

    clearTourHighlights();
    window.setTimeout(() => {
      const target = document.querySelector(step.selector);
      if (target) {
        target.classList.add('tour-highlight-target');
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 90);
  };

  const startTour = (steps, index, full) => {
    STATE.tourSteps = steps;
    STATE.tourIndex = index;
    STATE.tourFull = full;
    STATE.tourActive = true;
    renderTourStep();
  };

  const startFullTour = () => startTour(TOUR_STEPS, 0, true);

  const startTabTour = (view) => {
    const steps = TOUR_STEPS.filter((s) => s.view === view);
    if (!steps.length) {
      showToast('No hay guía disponible para esta pestaña.');
      return;
    }
    startTour(steps, 0, false);
  };

  const stopTour = () => {
    STATE.tourActive = false;
    clearTourHighlights();
    document.getElementById('tour-popover')?.classList.add('is-hidden');
  };

  const bindTourControls = () => {
    document.getElementById('btn-tour-close')?.addEventListener('click', stopTour);
    document.getElementById('btn-tour-prev')?.addEventListener('click', () => {
      if (STATE.tourIndex > 0) {
        STATE.tourIndex -= 1;
        renderTourStep();
      }
    });
    document.getElementById('btn-tour-next')?.addEventListener('click', () => {
      if (STATE.tourIndex < STATE.tourSteps.length - 1) {
        STATE.tourIndex += 1;
        renderTourStep();
      } else {
        stopTour();
        showToast('🎓 Recorrido guiado completado. ¡Explora libremente la aplicación!');
      }
    });
    document.getElementById('btn-tour-switch-full')?.addEventListener('click', () => startFullTour());
    document.getElementById('btn-start-tour-header')?.addEventListener('click', startFullTour);
    document.getElementById('btn-tour-current-tab')?.addEventListener('click', () => startTabTour(STATE.activeView));
    document.querySelectorAll('[data-start-tab-tour]').forEach((btn) => {
      btn.addEventListener('click', () => startTabTour(btn.dataset.startTabTour));
    });
  };

  /* ------------------------------------------------------------------------
     9.7 REPORTE IMPRIMIBLE (PDF) — CASO ORIGINAL, BRECHAS, MEJORA Y PRÁCTICA
  ------------------------------------------------------------------------ */
  const sanitizeSvg = (svg) => String(svg || '')
    .replace(/\bid="(schA-[^"]*|arr-[^"]*)"/g, 'id="rp-$1"')
    .replace(/\burl\(#(schA-[^)]*|arr-[^)]*)\)/g, 'url(#rp-$1)');

  const buildPrintReport = () => {
    const cs = DATA.caseStudy;
    const ranking = getUseRanking();
    const sm = DATA.summaryMetrics;
    const practice = computePracticeDistribution();

    const processRows = (DATA.caseStudy.processes || []).map((proc) => {
      const m = ranking.metrics[proc.id] || { mj: 0, pct: 0 };
      const cls = getUseClassification(proc.id, ranking.rankMap);
      return `<tr>
        <td><strong>${esc(proc.name)}</strong></td>
        <td>${esc(proc.mainEnergy)}</td>
        <td class="num">${fmtNum(m.mj)}</td>
        <td class="num">${fmtPct(m.pct, 1)}</td>
        <td class="center">${cls.isUse ? 'Sí (USE)' : 'No'}</td>
      </tr>`;
    }).join('');

    const energyRows = DATA.energyMatrix.map((r) => `<tr>
      <td>${esc(r.icon)} ${esc(r.name)}</td>
      <td class="num">${fmtNum(r.quantity)} ${esc(r.unit)}</td>
      <td class="num">${fmtNum(r.energyMJ)} MJ</td>
      <td class="num">${fmtPct(r.energyPct)}</td>
      <td class="num">${fmtPct(r.costPct)}</td>
    </tr>`).join('');

    const chapterRows = DATA.chapterMaturity.map((c) => `<tr>
      <td class="num"><strong>${esc(c.chapter)}</strong></td>
      <td>${esc(c.title)}</td>
      <td>${esc(c.pdca)}</td>
      <td class="num">${fmtNum(c.currentScore, 0)}%</td>
    </tr>`).join('');

    const gapBlocks = DATA.gapChecklist.map((g) => `<div class="report-gap">
      <div class="report-gap-head">
        <strong>${esc(g.clause)} · ${esc(g.clauseTitle)}</strong>
        <span class="report-tags">${esc(g.chapter)} · ${esc(g.pdca)}</span>
      </div>
      <p class="report-gap-states">
        <span class="report-badge">Aplicación: ${esc(g.applicationLevel)}</span>
        <span class="report-badge">${esc(g.complianceLevel)}</span>
      </p>
      <p><strong>Requisito redactado por el grupo:</strong> ${esc(g.groupRequirement)}</p>
      <p><strong>Justificación o hallazgo:</strong> ${esc(g.finding)}</p>
      <p><strong>Propuesta de acción:</strong> ${esc(g.actionProposal)}</p>
      <p><strong>Relación con ISO 50002:</strong> ${esc(g.iso50002Relation)}</p>
    </div>`).join('');

    const breachSections = DATA.topThreeGaps.map((g) => {
      const actRows = (g.activities || []).map((a, i) => `<tr>
        <td class="num">${i + 1}</td>
        <td><strong>${esc(a.activity)}</strong><br><span class="muted">${esc(a.description)}</span></td>
        <td>${esc(a.responsible)}</td>
        <td class="num">${esc(a.timeline)}</td>
        <td>${esc(a.verificationMethod)}</td>
        <td>${esc(a.evaluationEnPI || '—')}</td>
      </tr>`).join('');
      return `<div class="report-breach">
        <h4>Brecha principal ${esc(g.rank || '')} · ${esc(g.title)}</h4>
        <p class="report-tags">ISO 50001: ${esc((g.iso50001Clauses || []).join(', '))} · ISO 50002: ${esc((g.iso50002Clauses || []).join(', '))}</p>
        <p><strong>Hallazgo / problema en la planta:</strong> ${esc(g.problemStatement)}</p>
        <p><strong>Acción recomendada:</strong> ${esc(g.recommendedAction)}</p>
        <p><strong>Por qué es prioritaria:</strong> ${esc(g.technicalJustification)}</p>
        <table class="report-table report-table--sm">
          <thead><tr><th>#</th><th>Actividad</th><th>Responsable</th><th>Plazo</th><th>Verificación</th><th>Resultado esperado</th></tr></thead>
          <tbody>${actRows}</tbody>
        </table>
      </div>`;
    }).join('');

    const practiceParams = STATE.practiceParams;
    const practiceDistRows = practice.processes.map((p) => `<tr>
      <td>${esc(p.icon)} ${esc(p.name)}</td>
      <td class="num">${fmtNum(p.mj)}</td>
      <td class="num">${fmtPct(p.pct, 1)}</td>
      <td class="center">${p.isUSE ? 'Sí (USE)' : 'No'}</td>
    </tr>`).join('');

    const useNames = practice.processes.filter((p) => p.isUSE).map((p) => p.name);
    const dominant = practice.dominant;

    const sankeySvg = sanitizeSvg(document.getElementById('sankey-diagram-stage')?.innerHTML || '');
    const radarSvg = sanitizeSvg(document.getElementById('maturity-radar-svg')?.innerHTML || '');
    const schematicSvg = sanitizeSvg(document.getElementById('plant-layout-schematic')?.innerHTML || '');

    const html = `
      <header class="report-cover">
        <h1>Informe del Caso de Estudio</h1>
        <p class="report-subtitle">Implementación del Sistema de Gestión de la Energía (SGEn) · ISO 50001 e ISO 50002</p>
        <p class="report-meta">${esc(cs.name)} · ${esc(cs.location)}</p>
      </header>

      <section class="report-section">
        <h2><span class="report-section-num">1</span> Caso Original</h2>

        <h3>1.1 Ficha Técnica de la Organización</h3>
        <table class="report-table">
          <tbody>
            <tr><th>Ubicación</th><td>${esc(cs.location)}</td></tr>
            <tr><th>Sector económico</th><td>${esc(cs.sector)}</td></tr>
            <tr><th>Número de empleados</th><td>${fmtNum(cs.employees)} trabajadores</td></tr>
            <tr><th>Área construida</th><td>${fmtNum(cs.areaM2)} m²</td></tr>
            <tr><th>Turnos de operación</th><td>${esc(cs.shifts)}</td></tr>
            <tr><th>Energía principal</th><td>${esc(cs.primaryEnergy)}</td></tr>
            <tr><th>Energéticos secundarios</th><td>${esc(cs.secondaryEnergies)}</td></tr>
          </tbody>
        </table>

        <h3>1.2 Situación Energética Actual</h3>
        <ol class="report-list">
          ${(cs.currentSituation || []).map((s) => `<li>${esc(s)}</li>`).join('')}
        </ol>

        <h3>1.3 Esquema de Procesos y Distribución del Consumo</h3>
        ${schematicSvg ? `<figure class="report-figure">${schematicSvg}<figcaption>Esquema de los procesos productivos y flujos energéticos de la planta.</figcaption></figure>` : ''}
        <table class="report-table">
          <thead><tr><th>Proceso</th><th>Energético</th><th>Consumo (MJ/mes)</th><th>% del total</th><th>Uso significativo</th></tr></thead>
          <tbody>${processRows}</tbody>
        </table>

        <h3>1.4 Energía Física vs. Costo Operativo</h3>
        <table class="report-table">
          <thead><tr><th>Fuente de energía</th><th>Consumo mensual</th><th>Energía (MJ/mes)</th><th>% Energía</th><th>% Costo</th></tr></thead>
          <tbody>${energyRows}</tbody>
        </table>

        <h3>1.5 Diagrama Sankey de Flujos y Pérdidas</h3>
        ${sankeySvg ? `<figure class="report-figure">${sankeySvg}<figcaption>Flujos de energía desde las fuentes hasta la energía aprovechada y las pérdidas.</figcaption></figure>` : ''}
      </section>

      <section class="report-section report-page-break">
        <h2><span class="report-section-num">2</span> Checklist de Brechas</h2>
        <p class="report-lead">Diagnóstico del nivel de cumplimiento de los requisitos de ISO 50001, relacionado con ISO 50002, a partir de la ficha técnica de la planta.</p>

        <h3>2.1 Resumen del Diagnóstico</h3>
        <table class="report-table">
          <tbody>
            <tr><th>Requisitos evaluados</th><td>${fmtNum(sm.totalClausesEvaluated)}</td></tr>
            <tr><th>Cumple totalmente</th><td>${fmtNum(sm.cumpleTotalmente)}</td></tr>
            <tr><th>Cumple parcialmente</th><td>${fmtNum(sm.cumpleParcialmente)}</td></tr>
            <tr><th>No cumple</th><td>${fmtNum(sm.noCumple)}</td></tr>
            <tr><th>Nivel de cumplimiento global</th><td>${fmtPct(sm.overallReadinessPct, 1)}</td></tr>
          </tbody>
        </table>

        <h3>2.2 Cumplimiento por Capítulo</h3>
        ${radarSvg ? `<figure class="report-figure report-figure--small">${radarSvg}<figcaption>Grado de cumplimiento por capítulo de la norma (4 al 10).</figcaption></figure>` : ''}
        <table class="report-table">
          <thead><tr><th>Capítulo</th><th>Descripción</th><th>Fase PHVA</th><th>Cumplimiento</th></tr></thead>
          <tbody>${chapterRows}</tbody>
        </table>

        <h3>2.3 Detalle del Análisis de Brechas</h3>
        ${gapBlocks}
      </section>

      <section class="report-section report-page-break">
        <h2><span class="report-section-num">3</span> Plan de Mejora</h2>
        <p class="report-lead">Las tres brechas más importantes identificadas en el diagnóstico, con sus acciones recomendadas y las actividades para llevarlas a cabo.</p>
        ${breachSections}
      </section>

      <section class="report-section report-page-break">
        <h2><span class="report-section-num">4</span> Casos de Práctica</h2>
        <p class="report-lead">Escenario generado a partir del caso original para practicar el diagnóstico de usos significativos, indicadores y acciones de mejora.</p>

        <h3>4.1 Ficha del Caso Generado</h3>
        <table class="report-table">
          <tbody>
            <tr><th>Electricidad</th><td>${fmtNum(practiceParams.kwhMonth)} kWh/mes</td></tr>
            <tr><th>Gas natural</th><td>${fmtNum(practiceParams.gasM3Month)} m³/mes</td></tr>
            <tr><th>Empleados</th><td>${fmtNum(practiceParams.employees)} trabajadores</td></tr>
            <tr><th>Área construida</th><td>${fmtNum(practiceParams.areaM2)} m²</td></tr>
            <tr><th>Régimen de turnos</th><td>${esc(practiceParams.shifts)}</td></tr>
            <tr><th>Peso de la energía en costos</th><td>${fmtNum(practiceParams.energyOpexPct)}%</td></tr>
          </tbody>
        </table>

        <h3>4.2 Distribución del Consumo y Usos Significativos (USE)</h3>
        <table class="report-table">
          <thead><tr><th>Proceso</th><th>Consumo (MJ/mes)</th><th>% del total</th><th>Uso significativo</th></tr></thead>
          <tbody>${practiceDistRows}</tbody>
        </table>

        <h3>4.3 Taller de Análisis — Clave de Respuestas</h3>
        <div class="report-breach">
          <p><strong>Reto 1 · Usos significativos de energía (USE):</strong> ${esc(useNames.join(' · '))}.</p>
          <p><strong>Reto 2 · Indicador para el proceso dominante (${esc(dominant.icon)} ${esc(dominant.name)}):</strong> ${esc(dominant.indicator)}.</p>
          <p><strong>Reto 3 · Primera acción de mejora:</strong> ${esc(dominant.action)}.</p>
        </div>
      </section>

      <p class="report-footer">Documento generado automáticamente desde la aplicación web SGEn.</p>
    `;

    const reportEl = document.getElementById('print-report');
    if (reportEl) reportEl.innerHTML = html;
  };

  /* ------------------------------------------------------------------------
     10. INICIALIZACIÓN DE LA APLICACIÓN
  ------------------------------------------------------------------------ */
  const init = () => {
    checkDataHealth();
    attachStaticImageFallbacks();
    bindGlobalInfoTips();
    initTheme();
    initHeaderActions();
    initKeyboardShortcuts();
    bindProcessDrawerBackdrop();
    bindTourControls();
    bindPracticeControls();

    recomputeGapMetrics();
    recomputeCaseModels();
    initTabs();

    renderVista1();
    renderVista2();
    renderVista3();
    renderVista4();
    renderVista5();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
