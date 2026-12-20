/* ============================================================
   PIPING CALCULATORS - ULTIMATE EDITION (CAPACITOR 8 READY)
   Dynamic custom formulas + Import/Export + Textbook rendering
   Zero external dependencies — offline-capable architecture
   ============================================================ */

'use strict';

const APP_VERSION = '6.0';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const ICONS = {
  weight: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a4 4 0 0 0-4 4c0 .73.2 1.41.55 2H6l2 13h8l2-13h-2.55A3.97 3.97 0 0 0 16 7a4 4 0 0 0-4-4z"/></svg>',
  thickness: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.18L19.35 8 12 11.82 4.65 8 12 4.18z"/></svg>',
  hydro: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.67L6 11a6 6 0 1 0 12 0l-6-8.33z"/></svg>',
  expansion: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 12h3l-4-4-4 4h3v8h2v-8zm16-4v8h-3l4 4 4-4h-3V8h-2zM7 12v8h10v-8H7z"/></svg>',
  bend: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.78 11.24L17.56 3.6 10.33 5.93l1.18 4.06L8.3 11.5 2 22l11-5.3-2.11-2.84 2.34-1.13 1.18 4.06 7.23-2.33-2.22-7.64z"/></svg>',
  flange: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8zm0-13a5 5 0 1 0 5 5 5 5 0 0 0-5-5zm0 8a3 3 0 1 1 3-3 3 3 0 0 1-3 3z"/></svg>',
  flow: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 6.1H3v2h14v-2zm4 6H3v2h18v-2zM13 18.1H3v2h10v-2z"/></svg>',
  weld: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 12l10 10 10-10L12 2zm0 2.83L19.17 12 12 19.17 4.83 12 12 4.83z"/></svg>',
  cut: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.64 7.64c.23-.5.36-1.05.36-1.64 0-2.21-1.79-4-4-4S2 3.79 2 6s1.79 4 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4c0-.59-.13-1.14-.36-1.64L12 14l7 7h3v-1L9.64 7.64z"/></svg>',
  branch: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 11V3h-7v3H9V3H2v8h7V8h2v10h4v3h7v-8h-7v3h-2V8h2v3h7z"/></svg>',
  support: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L4 6v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V6l-8-4z"/></svg>',
  elbow: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-7 14H7v-2h5v2zm5-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>',
  reducer: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 6h16v2H4zm2 4h12v2H6zm2 4h8v2H8zm2 4h4v2h-4z"/></svg>',
  torque: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/></svg>',
  insulation: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 15.31L23.31 12 20 8.69V4h-4.69L12 .69 8.69 4H4v4.69L.69 12 4 15.31V20h4.69L12 23.31 15.31 20H20v-4.69z"/></svg>',
  custom: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>',
  formula: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 4v3h5.5v12h3V7H19V4z"/></svg>'
};

const DIAGRAMS = {
  weight: {
    svg: `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <defs><pattern id="hatch" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#0061a4" stroke-width="1"/></pattern></defs>
      <ellipse cx="60" cy="120" rx="20" ry="60" fill="url(#hatch)" stroke="#0061a4" stroke-width="2"/>
      <ellipse cx="60" cy="120" rx="10" ry="40" fill="#fff" stroke="#0061a4" stroke-width="2"/>
      <line x1="60" y1="60" x2="340" y2="60" stroke="#0061a4" stroke-width="2"/>
      <line x1="60" y1="180" x2="340" y2="180" stroke="#0061a4" stroke-width="2"/>
      <ellipse cx="340" cy="120" rx="20" ry="60" fill="url(#hatch)" stroke="#0061a4" stroke-width="2"/>
      <ellipse cx="340" cy="120" rx="10" ry="40" fill="#fff" stroke="#0061a4" stroke-width="2"/>
      <text x="200" y="30" text-anchor="middle" fill="#ba1a1a" font-size="14" font-weight="bold">L (Length)</text>
      <text x="30" y="125" text-anchor="middle" fill="#0061a4" font-size="13" font-weight="bold">OD</text>
      <text x="30" y="160" text-anchor="middle" fill="#2e7d32" font-size="12" font-weight="bold">WT</text>
    </svg>`,
    caption: 'Fig 1.1 — Pipe cross-section showing OD, WT, and length L'
  },
  thickness: {
    svg: `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <circle cx="200" cy="120" r="90" fill="none" stroke="#0061a4" stroke-width="3"/>
      <circle cx="200" cy="120" r="75" fill="none" stroke="#2e7d32" stroke-width="2" stroke-dasharray="4"/>
      <text x="200" y="20" text-anchor="middle" fill="#0061a4" font-size="13" font-weight="bold">OD</text>
      <text x="200" y="230" text-anchor="middle" fill="#2e7d32" font-size="13" font-weight="bold">ID</text>
      <line x1="290" y1="120" x2="290" y2="105" stroke="#ba1a1a" stroke-width="2"/>
      <text x="320" y="100" fill="#ba1a1a" font-size="13" font-weight="bold">t</text>
    </svg>`,
    caption: 'Fig 2.1 — Pipe under internal pressure'
  },
  hydro: {
    svg: `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="90" width="320" height="60" rx="30" fill="#d1e4ff" stroke="#0061a4" stroke-width="2"/>
      <rect x="60" y="100" width="280" height="40" rx="20" fill="#9ecaff" opacity=".5"/>
      <text x="200" y="125" text-anchor="middle" fill="#003258" font-size="14" font-weight="bold">HYDROTEST</text>
      <circle cx="40" cy="120" r="15" fill="#0061a4"/>
      <circle cx="360" cy="120" r="15" fill="#0061a4"/>
      <text x="200" y="70" text-anchor="middle" fill="#ba1a1a" font-size="14" font-weight="bold">Pt = 1.5 × P × (St/Sd)</text>
    </svg>`,
    caption: 'Fig 3.1 — Hydrostatic test setup per ASME B31.3'
  },
  expansion: {
    svg: `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <line x1="40" y1="120" x2="200" y2="120" stroke="#73777f" stroke-width="4" stroke-dasharray="6"/>
      <line x1="40" y1="120" x2="340" y2="120" stroke="#0061a4" stroke-width="6"/>
      <line x1="200" y1="155" x2="340" y2="155" stroke="#2e7d32" stroke-width="1.5"/>
      <text x="270" y="170" text-anchor="middle" fill="#2e7d32" font-size="13" font-weight="bold">ΔL</text>
      <text x="200" y="40" text-anchor="middle" fill="#0061a4" font-size="13" font-weight="bold">ΔL = L × α × ΔT</text>
    </svg>`,
    caption: 'Fig 4.1 — Thermal expansion'
  },
  bend: {
    svg: `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <path d="M 60 200 L 60 120 Q 60 60 120 60 L 200 60" fill="none" stroke="#0061a4" stroke-width="8" stroke-linecap="round"/>
      <path d="M 60 200 L 60 120 Q 60 60 120 60 L 200 60" fill="none" stroke="#d1e4ff" stroke-width="4" stroke-linecap="round"/>
      <text x="90" y="55" text-anchor="middle" fill="#ba1a1a" font-size="11" font-weight="bold">R</text>
      <text x="250" y="50" fill="#0061a4" font-size="13" font-weight="bold">BA = (π/180) × θ × (R + K×OD)</text>
    </svg>`,
    caption: 'Fig 5.1 — Pipe bend'
  },
  flange: {
    svg: `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <rect x="150" y="80" width="100" height="80" fill="#d1e4ff" stroke="#0061a4" stroke-width="2"/>
      <rect x="50" y="100" width="100" height="40" fill="#d1e4ff" stroke="#0061a4" stroke-width="2"/>
      <rect x="250" y="100" width="100" height="40" fill="#d1e4ff" stroke="#0061a4" stroke-width="2"/>
      <circle cx="170" cy="90" r="4" fill="#0061a4"/>
      <circle cx="230" cy="90" r="4" fill="#0061a4"/>
      <text x="200" y="220" text-anchor="middle" fill="#0061a4" font-size="12" font-weight="bold">T = F × d × (0.159 + 0.578μ)</text>
    </svg>`,
    caption: 'Fig 6.1 — Flanged joint'
  },
  flow: {
    svg: `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="80" width="320" height="80" rx="40" fill="#d1e4ff" stroke="#0061a4" stroke-width="2"/>
      <rect x="60" y="100" width="280" height="40" rx="20" fill="#9ecaff" opacity=".6"/>
      <path d="M 80 120 L 120 120 M 115 115 L 120 120 L 115 125" stroke="#0061a4" stroke-width="2" fill="none"/>
      <text x="200" y="70" text-anchor="middle" fill="#0061a4" font-size="13" font-weight="bold">Q</text>
      <text x="200" y="200" text-anchor="middle" fill="#2e7d32" font-size="13" font-weight="bold">V = Q / A</text>
    </svg>`,
    caption: 'Fig 7.1 — Fluid flow'
  },
  weld: {
    svg: `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="80" width="140" height="80" fill="#d1e4ff" stroke="#0061a4" stroke-width="2"/>
      <rect x="220" y="80" width="140" height="80" fill="#d1e4ff" stroke="#0061a4" stroke-width="2"/>
      <polygon points="180,80 220,80 200,120" fill="#ed6c02" stroke="#ba1a1a" stroke-width="1.5"/>
      <polygon points="180,160 220,160 200,120" fill="#ed6c02" stroke="#ba1a1a" stroke-width="1.5"/>
      <text x="200" y="220" text-anchor="middle" fill="#0061a4" font-size="12" font-weight="bold">Volume = Area × Length × ρ</text>
    </svg>`,
    caption: 'Fig 8.1 — Butt weld V-groove'
  },
  cut: {
    svg: `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <path d="M 40 120 L 120 120" stroke="#0061a4" stroke-width="6" stroke-linecap="round"/>
      <path d="M 120 120 Q 150 120 150 90 L 150 60" stroke="#0061a4" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M 150 60 L 280 60" stroke="#0061a4" stroke-width="6" stroke-linecap="round"/>
      <path d="M 310 120 L 380 120" stroke="#0061a4" stroke-width="6" stroke-linecap="round"/>
      <line x1="120" y1="140" x2="310" y2="140" stroke="#ba1a1a" stroke-width="1.5"/>
      <text x="215" y="200" text-anchor="middle" fill="#2e7d32" font-size="13" font-weight="bold">Cut = C-C − (n × Takeoff)</text>
    </svg>`,
    caption: 'Fig 9.1 — Pipe cut length'
  },
  branch: {
    svg: `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="100" width="320" height="40" fill="#d1e4ff" stroke="#0061a4" stroke-width="2"/>
      <rect x="180" y="40" width="40" height="60" fill="#d1e4ff" stroke="#0061a4" stroke-width="2"/>
      <rect x="170" y="95" width="60" height="15" fill="#ed6c02" stroke="#ba1a1a" stroke-width="1.5"/>
      <text x="200" y="200" text-anchor="middle" fill="#0061a4" font-size="12" font-weight="bold">A₁ = A₂ + A₃ + A₄</text>
    </svg>`,
    caption: 'Fig 10.1 — Branch reinforcement'
  },
  support: {
    svg: `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <line x1="40" y1="100" x2="360" y2="100" stroke="#0061a4" stroke-width="6" stroke-linecap="round"/>
      <rect x="30" y="100" width="20" height="80" fill="#73777f"/>
      <rect x="350" y="100" width="20" height="80" fill="#73777f"/>
      <text x="200" y="220" text-anchor="middle" fill="#0061a4" font-size="12" font-weight="bold">L = √(10σZ / w)</text>
    </svg>`,
    caption: 'Fig 11.1 — Pipe support span'
  },
  elbow: {
    svg: `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <path d="M 60 200 L 60 100 Q 60 60 100 60 L 200 60" fill="none" stroke="#0061a4" stroke-width="10" stroke-linecap="round"/>
      <text x="40" y="135" fill="#ba1a1a" font-size="12" font-weight="bold">CLR</text>
      <text x="250" y="180" fill="#0061a4" font-size="12" font-weight="bold">C-C = CLR × tan(θ/2)</text>
    </svg>`,
    caption: 'Fig 12.1 — 90° elbow'
  },
  reducer: {
    svg: `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <polygon points="60,80 200,100 200,140 60,160" fill="#d1e4ff" stroke="#0061a4" stroke-width="2"/>
      <polygon points="200,100 340,110 340,130 200,140" fill="#d1e4ff" stroke="#0061a4" stroke-width="2"/>
      <text x="200" y="225" text-anchor="middle" fill="#0061a4" font-size="12" font-weight="bold">L = (D₁ - D₂) / (2·tan α/2)</text>
    </svg>`,
    caption: 'Fig 13.1 — Concentric reducer'
  },
  torque: {
    svg: `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="100" width="320" height="40" fill="#d1e4ff" stroke="#0061a4" stroke-width="2"/>
      <line x1="360" y1="120" x2="360" y2="40" stroke="#ba1a1a" stroke-width="2"/>
      <text x="375" y="80" fill="#ba1a1a" font-size="12" font-weight="bold">F</text>
      <text x="200" y="200" text-anchor="middle" fill="#0061a4" font-size="13" font-weight="bold">M = F × L, σ = M·c / I</text>
    </svg>`,
    caption: 'Fig 14.1 — Bending moment'
  },
  insulation: {
    svg: `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <circle cx="200" cy="120" r="80" fill="#ed6c02" opacity=".3" stroke="#ed6c02" stroke-width="2"/>
      <circle cx="200" cy="120" r="50" fill="#d1e4ff" stroke="#0061a4" stroke-width="2"/>
      <circle cx="200" cy="120" r="40" fill="#fff" stroke="#0061a4" stroke-width="1.5" stroke-dasharray="3"/>
      <text x="200" y="210" text-anchor="middle" fill="#0061a4" font-size="12" font-weight="bold">V = π × (r₂² - r₁²) × L</text>
    </svg>`,
    caption: 'Fig 15.1 — Pipe insulation'
  }
};

const FORMULAS = {
  weight: {
    main: `<div class="formula-main">W = <span class="frac"><span class="num">π</span><span class="den">4</span></span> × (OD<sup>2</sup> − ID<sup>2</sup>) × L × ρ</div>`,
    label: `<strong>Where:</strong><br>
      <span class="var">W</span> = Weight (kg)<br>
      <span class="var">OD</span> = Outside diameter (m)<br>
      <span class="var">ID</span> = Inside diameter (m)<br>
      <span class="var">L</span> = Length (m)<br>
      <span class="var">ρ</span> = Density (kg/m³)`
  },
  thickness: {
    main: `<div class="formula-main">t = <span class="frac"><span class="num">P × D</span><span class="den">2(SE + PY)</span></span> + CA</div>`,
    label: `<strong>ASME B31.3:</strong><br>
      <span class="var">t</span> = Wall thickness (mm)<br>
      <span class="var">P</span> = Design pressure (MPa)<br>
      <span class="var">D</span> = Outside diameter (mm)<br>
      <span class="var">S</span> = Allowable stress (MPa)<br>
      <span class="var">E</span> = Quality factor<br>
      <span class="var">Y</span> = 0.4 (ferritic steel)<br>
      <span class="var">CA</span> = Corrosion allowance`
  },
  hydro: {
    main: `<div class="formula-main">P<sub>t</sub> = 1.5 × P × <span class="frac"><span class="num">S<sub>t</sub></span><span class="den">S<sub>d</sub></span></span></div>`,
    label: `<strong>ASME B31.3:</strong><br>
      <span class="var">P<sub>t</sub></span> = Hydrotest pressure<br>
      <span class="var">P</span> = Design pressure<br>
      <span class="var">S<sub>t</sub></span> = Stress at test temp<br>
      <span class="var">S<sub>d</sub></span> = Stress at design temp`
  },
  expansion: {
    main: `<div class="formula-main">ΔL = L × α × ΔT</div>`,
    label: `<strong>Where:</strong><br>
      <span class="var">ΔL</span> = Expansion (mm)<br>
      <span class="var">L</span> = Length (m)<br>
      <span class="var">α</span> = Thermal coeff (/°C)<br>
      <span class="var">ΔT</span> = Temperature change (°C)`
  },
  bend: {
    main: `<div class="formula-main">BA = <span class="frac"><span class="num">π</span><span class="den">180</span></span> × θ × (R + K × OD)</div>`,
    label: `<strong>Where:</strong><br>
      <span class="var">BA</span> = Bend allowance<br>
      <span class="var">θ</span> = Angle (degrees)<br>
      <span class="var">R</span> = CLR (mm)<br>
      <span class="var">K</span> = K-factor (0.33-0.5)<br>
      <span class="var">OD</span> = Outside diameter`
  },
  flange: {
    main: `<div class="formula-main">T = <span class="frac"><span class="num">F × d</span><span class="den">1000</span></span> × (0.159 + 0.578μ)</div>`,
    label: `<strong>Where:</strong><br>
      <span class="var">T</span> = Torque (N·m)<br>
      <span class="var">F</span> = Bolt load (N)<br>
      <span class="var">d</span> = Bolt diameter (mm)<br>
      <span class="var">μ</span> = Friction coeff`
  },
  flow: {
    main: `<div class="formula-main">V = <span class="frac"><span class="num">Q</span><span class="den">A</span></span> &nbsp; ; &nbsp; Re = <span class="frac"><span class="num">V × D</span><span class="den">ν</span></span></div>`,
    label: `<strong>Where (water ν ≈ 10⁻⁶ m²/s):</strong><br>
      <span class="var">V</span> = Velocity (m/s)<br>
      <span class="var">Q</span> = Flow rate (m³/s)<br>
      <span class="var">A</span> = Area (m²)<br>
      <span class="var">Re</span> = Reynolds number`
  },
  weld: {
    main: `<div class="formula-main">W = A × L × ρ × (1 + waste%)</div>`,
    label: `<strong>Where:</strong><br>
      <span class="var">W</span> = Weight (kg)<br>
      <span class="var">A</span> = Cross-section area (mm²)<br>
      <span class="var">L</span> = Length (mm)<br>
      <span class="var">ρ</span> = Density (steel ≈ 7.85 g/cm³)`
  },
  cut: {
    main: `<div class="formula-main">Cut = C−C − (n × Takeoff)</div>`,
    label: `<strong>Where:</strong><br>
      <span class="var">C−C</span> = Center-to-center<br>
      <span class="var">n</span> = Number of fittings<br>
      <span class="var">Takeoff</span> = Factor × OD`
  },
  branch: {
    main: `<div class="formula-main">A<sub>1</sub> = A<sub>2</sub> + A<sub>3</sub> + A<sub>4</sub></div>`,
    label: `<strong>ASME B31.3 (simplified):</strong><br>
      <span class="var">A<sub>1</sub></span> = Required area<br>
      <span class="var">A<sub>2</sub></span> = Run excess<br>
      <span class="var">A<sub>3</sub></span> = Branch excess<br>
      <span class="var">A<sub>4</sub></span> = Pad area`
  },
  support: {
    main: `<div class="formula-main">L = <span class="sqrt"><span class="frac"><span class="num">10 × σ × Z</span><span class="den">w<sub>N</sub></span></span></span></div>`,
    label: `<strong>Where:</strong><br>
      <span class="var">L</span> = Max span (m)<br>
      <span class="var">σ</span> = Allowable bending stress (Pa)<br>
      <span class="var">Z</span> = Section modulus (m³)<br>
      <span class="var">w<sub>N</sub></span> = Weight per meter (N/m = kg/m × 9.81)`
  },
  elbow: {
    main: `<div class="formula-main">C−C = CLR × tan<span class="frac"><span class="num">θ</span><span class="den">2</span></span></div>`,
    label: `<strong>Where:</strong><br>
      <span class="var">C−C</span> = Center-to-center<br>
      <span class="var">CLR</span> = Center line radius<br>
      <span class="var">θ</span> = Angle`
  },
  reducer: {
    main: `<div class="formula-main">L = <span class="frac"><span class="num">D<sub>1</sub> − D<sub>2</sub></span><span class="den">2 × tan(α/2)</span></span></div>`,
    label: `<strong>Where:</strong><br>
      <span class="var">L</span> = Length (mm)<br>
      <span class="var">D<sub>1</sub></span> = Large end OD<br>
      <span class="var">D<sub>2</sub></span> = Small end OD<br>
      <span class="var">α</span> = Cone angle`
  },
  torque: {
    main: `<div class="formula-main">M = F × L &nbsp; ; &nbsp; σ = <span class="frac"><span class="num">M × c</span><span class="den">I</span></span></div>`,
    label: `<strong>Where:</strong><br>
      <span class="var">M</span> = Bending moment (N·m)<br>
      <span class="var">F</span> = Force (N)<br>
      <span class="var">L</span> = Lever arm (m)<br>
      <span class="var">σ</span> = Stress (MPa)`
  },
  insulation: {
    main: `<div class="formula-main">V = π × (r<sub>2</sub><sup>2</sup> − r<sub>1</sub><sup>2</sup>) × L</div>`,
    label: `<strong>Where:</strong><br>
      <span class="var">V</span> = Volume (m³)<br>
      <span class="var">r<sub>1</sub></span> = Pipe radius<br>
      <span class="var">r<sub>2</sub></span> = Insulation radius<br>
      <span class="var">L</span> = Length (m)`
  }
};

const CALCULATORS = [
  {
    id: 'weight', name: 'Pipe Weight', icon: ICONS.weight, badge: 'Essential',
    desc: 'Calculate weight of pipe per meter/foot',
    fields: [
      { id: 'od', label: 'Outside Diameter (OD)', unit: 'mm', type: 'number', placeholder: 'e.g. 114.3', required: true },
      { id: 'wt', label: 'Wall Thickness (WT)', unit: 'mm', type: 'number', placeholder: 'e.g. 6.02', required: true },
      { id: 'length', label: 'Length', unit: 'm', type: 'number', placeholder: 'e.g. 6', value: '6', required: true },
      { id: 'material', label: 'Material (Requirement)', type: 'select', options: [
        { v: '7850', t: 'Carbon Steel (7850 kg/m³)' },
        { v: '7930', t: 'Stainless Steel 304 (7930 kg/m³)' },
        { v: '8000', t: 'Stainless Steel 316 (8000 kg/m³)' },
        { v: '8940', t: 'Copper (8940 kg/m³)' },
        { v: '2710', t: 'Aluminum (2710 kg/m³)' }
      ], value: '7850' }
    ],
    calc: (v) => {
      const od = v.od / 1000, wt = v.wt / 1000;
      const id = od - 2 * wt;
      if (id < 0) throw new Error('Wall thickness exceeds half of OD');
      const area = (Math.PI / 4) * (od * od - id * id);
      const vol = area * v.length;
      const weight = vol * v.material;
      const perMeter = weight / v.length;
      return {
        main: weight.toFixed(2), unit: 'kg',
        sub: `${perMeter.toFixed(3)} kg/m • ${v.length} m length`,
        items: [
          { label: 'Per Meter', value: perMeter.toFixed(3) + ' kg/m' },
          { label: 'Per Foot', value: (perMeter * 0.3048).toFixed(3) + ' kg/ft' },
          { label: 'ID', value: (id * 1000).toFixed(2) + ' mm' },
          { label: 'Volume', value: vol.toFixed(6) + ' m³' }
        ],
        steps: [
          { title: 'Convert to meters', formula: `OD = ${v.od} mm = ${od.toFixed(4)} m\nWT = ${v.wt} mm = ${wt.toFixed(4)} m` },
          { title: 'Inside diameter', formula: `ID = OD − 2×WT = ${id.toFixed(4)} m` },
          { title: 'Cross-section area', formula: `A = (π/4) × (OD² − ID²) = ${area.toFixed(6)} m²` },
          { title: 'Volume', formula: `V = A × L = ${vol.toFixed(6)} m³` },
          { title: 'Weight', formula: `W = V × ρ = ${weight.toFixed(2)} kg` }
        ]
      };
    }
  },
  {
    id: 'thickness', name: 'Pipe Thickness', icon: ICONS.thickness, badge: 'ASME',
    desc: "Minimum wall thickness per Barlow's formula",
    fields: [
      { id: 'pressure', label: 'Design Pressure', unit: 'bar', type: 'number', placeholder: 'e.g. 50', required: true },
      { id: 'od', label: 'Outside Diameter', unit: 'mm', type: 'number', placeholder: 'e.g. 114.3', required: true },
      { id: 'stress', label: 'Allowable Stress (S)', unit: 'MPa', type: 'number', placeholder: 'e.g. 137', value: '137', required: true },
      { id: 'quality', label: 'Quality Factor (E)', unit: '', type: 'number', placeholder: '0.85 - 1.0', value: '1.0', required: true },
      { id: 'corrosion', label: 'Corrosion Allowance', unit: 'mm', type: 'number', placeholder: 'e.g. 1.5', value: '1.5' }
    ],
    calc: (v) => {
      const P = v.pressure * 0.1, D = v.od, S = v.stress, E = v.quality, CA = v.corrosion || 0, Y = 0.4;
      const t = (P * D) / (2 * (S * E + P * Y));
      const tDesign = t + CA;
      return {
        main: tDesign.toFixed(3), unit: 'mm',
        sub: `Pressure thickness: ${t.toFixed(3)} mm + CA: ${CA} mm`,
        items: [
          { label: 'Pressure t', value: t.toFixed(3) + ' mm' },
          { label: 'Design t', value: tDesign.toFixed(3) + ' mm' },
          { label: 'Pressure (MPa)', value: P.toFixed(3) + ' MPa' },
          { label: 'ID', value: (v.od - 2 * tDesign).toFixed(2) + ' mm' }
        ],
        steps: [
          { title: 'Convert pressure', formula: `P = ${v.pressure} bar × 0.1 = ${P.toFixed(3)} MPa` },
          { title: "Apply Barlow's formula", formula: 't = (P×D) / (2×(S×E + P×Y))' },
          { title: 'Calculate', formula: `t = ${t.toFixed(4)} mm` },
          { title: 'Add corrosion allowance', formula: `t_design = ${tDesign.toFixed(3)} mm` }
        ]
      };
    }
  },
  {
    id: 'hydro', name: 'Hydrotest Pressure', icon: ICONS.hydro, badge: 'B31.3',
    desc: 'ASME B31.3 hydrostatic test pressure',
    fields: [
      { id: 'designP', label: 'Design Pressure', unit: 'bar', type: 'number', placeholder: 'e.g. 50', required: true },
      { id: 'stressT', label: 'Stress at Test Temp', unit: 'MPa', type: 'number', placeholder: 'e.g. 137', value: '137', required: true },
      { id: 'stressD', label: 'Stress at Design Temp', unit: 'MPa', type: 'number', placeholder: 'e.g. 118', required: true },
      { id: 'factor', label: 'Factor (f)', unit: '', type: 'number', placeholder: '1.5', value: '1.5', required: true }
    ],
    calc: (v) => {
      if (v.stressD === 0) throw new Error('Stress at design temp cannot be 0');
      const Pt = v.designP * v.factor * (v.stressT / v.stressD);
      return {
        main: Pt.toFixed(2), unit: 'bar',
        sub: `${(Pt * 0.1).toFixed(3)} MPa • Factor ${v.factor}×`,
        items: [
          { label: 'Pressure (MPa)', value: (Pt * 0.1).toFixed(3) + ' MPa' },
          { label: 'Pressure (psi)', value: (Pt * 14.5038).toFixed(1) + ' psi' },
          { label: 'Stress Ratio', value: (v.stressT / v.stressD).toFixed(4) }
        ],
        steps: [
          { title: 'Formula', formula: 'Pt = f × P × (St / Sd)' },
          { title: 'Substitute', formula: `Pt = ${v.factor} × ${v.designP} × (${v.stressT} / ${v.stressD})` },
          { title: 'Result', formula: `Pt = ${Pt.toFixed(2)} bar` }
        ]
      };
    }
  },
  {
    id: 'expansion', name: 'Thermal Expansion', icon: ICONS.expansion,
    desc: 'Pipe expansion due to temperature change',
    fields: [
      { id: 'length', label: 'Pipe Length', unit: 'm', type: 'number', placeholder: 'e.g. 100', required: true },
      { id: 't1', label: 'Installation Temp', unit: '°C', type: 'number', placeholder: 'e.g. 25', value: '25', required: true },
      { id: 't2', label: 'Operating Temp', unit: '°C', type: 'number', placeholder: 'e.g. 200', required: true },
      { id: 'material', label: 'Material (Requirement)', type: 'select', options: [
        { v: '0.000012', t: 'Carbon Steel (12×10⁻⁶ /°C)' },
        { v: '0.000016', t: 'Stainless Steel 304 (16×10⁻⁶ /°C)' },
        { v: '0.000017', t: 'Stainless Steel 316 (17×10⁻⁶ /°C)' },
        { v: '0.000023', t: 'Aluminum (23×10⁻⁶ /°C)' }
      ], value: '0.000012' }
    ],
    calc: (v) => {
      const dT = v.t2 - v.t1;
      const exp = v.length * v.material * dT;
      const expMM = exp * 1000;
      return {
        main: expMM.toFixed(2), unit: 'mm',
        sub: `ΔT = ${dT}°C • ${exp.toFixed(4)} m total`,
        items: [
          { label: 'ΔT', value: dT + ' °C' },
          { label: 'Expansion (m)', value: exp.toFixed(4) + ' m' },
          { label: 'Expansion (in)', value: (expMM * 0.03937).toFixed(3) + ' in' },
          { label: 'mm per 10m', value: (v.length !== 0 ? (expMM / v.length * 10).toFixed(2) : '0.00') + ' mm' }
        ],
        steps: [
          { title: 'Temperature difference', formula: `ΔT = ${v.t2} − ${v.t1} = ${dT}°C` },
          { title: 'Formula', formula: 'ΔL = L × α × ΔT' },
          { title: 'Calculate', formula: `ΔL = ${expMM.toFixed(2)} mm` }
        ]
      };
    }
  },
  {
    id: 'bend', name: 'Bend Allowance', icon: ICONS.bend, badge: 'Pro',
    desc: 'Pipe bend length & setback calculation',
    fields: [
      { id: 'angle', label: 'Bend Angle', unit: '°', type: 'number', placeholder: 'e.g. 90', required: true },
      { id: 'radius', label: 'Bend Radius (CLR)', unit: 'mm', type: 'number', placeholder: 'e.g. 152.4', required: true },
      { id: 'od', label: 'Pipe OD', unit: 'mm', type: 'number', placeholder: 'e.g. 114.3', required: true },
      { id: 'kfactor', label: 'K-Factor', unit: '', type: 'number', placeholder: '0.33 - 0.5', value: '0.44', required: true }
    ],
    calc: (v) => {
      const BA = (Math.PI / 180) * v.angle * (v.radius + v.kfactor * v.od);
      const setback = v.radius * Math.tan((v.angle / 2) * Math.PI / 180);
      return {
        main: BA.toFixed(2), unit: 'mm',
        sub: `Setback: ${setback.toFixed(2)} mm`,
        items: [
          { label: 'Bend Allowance', value: BA.toFixed(2) + ' mm' },
          { label: 'Setback', value: setback.toFixed(2) + ' mm' },
          { label: 'OSS', value: (v.radius + v.od).toFixed(2) + ' mm' }
        ],
        steps: [
          { title: 'Formula', formula: 'BA = (π/180) × θ × (R + K×OD)' },
          { title: 'Calculate', formula: `BA = ${BA.toFixed(2)} mm` },
          { title: 'Setback', formula: `Setback = R × tan(θ/2) = ${setback.toFixed(2)} mm` }
        ]
      };
    }
  },
  {
    id: 'flange', name: 'Flange Bolt Torque', icon: ICONS.flange,
    desc: 'Gasket seating & bolt torque',
    fields: [
      { id: 'gasketStress', label: 'Gasket Seating Stress', unit: 'MPa', type: 'number', placeholder: 'e.g. 60', required: true },
      { id: 'gasketArea', label: 'Gasket Area', unit: 'mm²', type: 'number', placeholder: 'e.g. 10000', required: true },
      { id: 'nBolts', label: 'Number of Bolts', unit: '', type: 'number', placeholder: 'e.g. 8', required: true },
      { id: 'boltDia', label: 'Bolt Diameter', unit: 'mm', type: 'number', placeholder: 'e.g. 20', required: true },
      { id: 'friction', label: 'Friction Coefficient (μ)', unit: '', type: 'number', placeholder: '0.15 - 0.20', value: '0.15', required: true }
    ],
    calc: (v) => {
      if (v.nBolts <= 0 || v.boltDia <= 0) throw new Error('Bolts and diameter must be greater than 0');
      const W = v.gasketStress * v.gasketArea;
      const WperBolt = W / v.nBolts;
      const T = (WperBolt * v.boltDia / 1000) * (0.159 + 0.578 * v.friction);
      const stress = WperBolt / ((Math.PI / 4) * Math.pow(v.boltDia, 2));
      return {
        main: T.toFixed(1), unit: 'N·m',
        sub: `Bolt load: ${(WperBolt / 1000).toFixed(2)} kN`,
        items: [
          { label: 'Total Load', value: (W / 1000).toFixed(2) + ' kN' },
          { label: 'Per Bolt', value: (WperBolt / 1000).toFixed(2) + ' kN' },
          { label: 'Bolt Stress', value: stress.toFixed(1) + ' MPa' },
          { label: 'Torque (ft-lb)', value: (T * 0.7376).toFixed(1) + ' ft·lb' }
        ],
        steps: [
          { title: 'Total gasket load', formula: `W = y × Ag = ${W.toFixed(0)} N` },
          { title: 'Load per bolt', formula: `W_bolt = ${WperBolt.toFixed(2)} N` },
          { title: 'Torque', formula: `T = ${T.toFixed(2)} N·m` }
        ]
      };
    }
  },
  {
    id: 'flow', name: 'Flow Velocity', icon: ICONS.flow,
    desc: 'Fluid velocity & flow rate in pipe',
    fields: [
      { id: 'id', label: 'Inside Diameter', unit: 'mm', type: 'number', placeholder: 'e.g. 102.26', required: true },
      { id: 'flowRate', label: 'Flow Rate', unit: 'm³/h', type: 'number', placeholder: 'e.g. 50', required: true }
    ],
    calc: (v) => {
      if (v.id <= 0) throw new Error('Inside diameter must be greater than 0');
      const id_m = v.id / 1000;
      const A = (Math.PI / 4) * id_m * id_m;
      const Q = v.flowRate / 3600;
      const V = Q / A;
      const re = (V * id_m) / 0.000001;
      const regime = re < 2300 ? 'LAMINAR' : re < 4000 ? 'TRANSITIONAL' : 'TURBULENT';
      return {
        main: V.toFixed(2), unit: 'm/s',
        sub: `Q: ${v.flowRate} m³/h • Re: ${re.toFixed(0)} (${regime})`,
        items: [
          { label: 'Velocity', value: V.toFixed(3) + ' m/s' },
          { label: 'Area', value: (A * 10000).toFixed(2) + ' cm²' },
          { label: 'Reynolds', value: re.toFixed(0) },
          { label: 'Regime', value: regime }
        ],
        steps: [
          { title: 'Convert', formula: `ID = ${id_m.toFixed(4)} m\nQ = ${Q.toFixed(5)} m³/s` },
          { title: 'Area', formula: `A = ${A.toFixed(6)} m²` },
          { title: 'Velocity', formula: `V = ${V.toFixed(3)} m/s` },
          { title: 'Reynolds', formula: `Re = ${re.toFixed(0)} → ${regime}` }
        ]
      };
    }
  },
  {
    id: 'weld', name: 'Weld Volume', icon: ICONS.weld,
    desc: 'Butt/fillet weld filler metal',
    fields: [
      { id: 'type', label: 'Weld Type (Requirement)', type: 'select', options: [
        { v: 'butt', t: 'Butt Weld (V-groove)' },
        { v: 'fillet', t: 'Fillet Weld' },
        { v: 'socket', t: 'Socket Weld' }
      ], value: 'butt' },
      { id: 'wt', label: 'Wall Thickness / Leg', unit: 'mm', type: 'number', placeholder: 'e.g. 10', required: true },
      { id: 'length', label: 'Weld Length', unit: 'mm', type: 'number', placeholder: 'e.g. 350', required: true },
      { id: 'rootGap', label: 'Root Gap', unit: 'mm', type: 'number', placeholder: 'e.g. 2', value: '2' },
      { id: 'waste', label: 'Waste Factor', unit: '%', type: 'number', placeholder: '10-20', value: '15' }
    ],
    calc: (v) => {
      let area;
      if (v.type === 'butt') area = (v.wt * (v.rootGap || 0)) + (v.wt * v.wt * Math.tan(30 * Math.PI / 180));
      else if (v.type === 'fillet') area = 0.5 * v.wt * v.wt;
      else area = v.wt * v.wt * 0.75;
      const vol = area * v.length / 1000;
      const withWaste = vol * (1 + (v.waste || 0) / 100);
      const weight = withWaste * 0.00785;
      return {
        main: weight.toFixed(3), unit: 'kg',
        sub: `Volume: ${withWaste.toFixed(1)} cm³`,
        items: [
          { label: 'Area', value: area.toFixed(2) + ' mm²' },
          { label: 'Volume', value: withWaste.toFixed(2) + ' cm³' },
          { label: 'Weight', value: weight.toFixed(3) + ' kg' }
        ],
        steps: [
          { title: 'Cross-section area', formula: `A = ${area.toFixed(2)} mm²` },
          { title: 'Volume', formula: `V = ${vol.toFixed(2)} cm³` },
          { title: 'With waste', formula: `V_total = ${withWaste.toFixed(2)} cm³` },
          { title: 'Weight', formula: `W = ${weight.toFixed(3)} kg` }
        ]
      };
    }
  },
  {
    id: 'cut', name: 'Pipe Cutting Length', icon: ICONS.cut, badge: 'Pro',
    desc: 'Fabrication takeoff with fittings',
    fields: [
      { id: 'centerToCenter', label: 'Center-to-Center', unit: 'mm', type: 'number', placeholder: 'e.g. 1000', required: true },
      { id: 'fittingType', label: 'Fitting Type (Requirement)', type: 'select', options: [
        { v: 'elbow90', t: '90° Elbow (LR)' },
        { v: 'elbow45', t: '45° Elbow' },
        { v: 'tee', t: 'Tee' },
        { v: 'flange', t: 'Flange' }
      ], value: 'elbow90' },
      { id: 'od', label: 'Pipe OD', unit: 'mm', type: 'number', placeholder: 'e.g. 114.3', required: true },
      { id: 'nFittings', label: 'Number of Fittings', unit: '', type: 'number', placeholder: 'e.g. 2', value: '2', required: true }
    ],
    calc: (v) => {
      const factors = { elbow90: 1.5, elbow45: 1.0, tee: 1.0, flange: 0.7 };
      const names = { elbow90: '90° LR Elbow', elbow45: '45° Elbow', tee: 'Tee', flange: 'Flange' };
      const ft = factors[v.fittingType] * v.od;
      const total = ft * v.nFittings;
      const cut = v.centerToCenter - total;
      return {
        main: cut.toFixed(1), unit: 'mm',
        sub: `${names[v.fittingType]} takeoff: ${ft.toFixed(1)} mm × ${v.nFittings}`,
        items: [
          { label: 'C-C', value: v.centerToCenter + ' mm' },
          { label: 'Takeoff/fitting', value: ft.toFixed(2) + ' mm' },
          { label: 'Total takeoff', value: total.toFixed(2) + ' mm' },
          { label: 'Cut Length', value: cut.toFixed(2) + ' mm' }
        ],
        steps: [
          { title: 'Fitting factor', formula: `${names[v.fittingType]}: ${factors[v.fittingType]}` },
          { title: 'Single takeoff', formula: `Takeoff = ${ft.toFixed(2)} mm` },
          { title: 'Total takeoff', formula: `Total = ${total.toFixed(2)} mm` },
          { title: 'Cut length', formula: `Cut = ${cut.toFixed(2)} mm` }
        ]
      };
    }
  },
  {
    id: 'branch', name: 'Branch Reinforcement', icon: ICONS.branch, badge: 'ASME',
    desc: 'ASME B31.3 area replacement',
    fields: [
      { id: 'runOD', label: 'Run (Header) OD', unit: 'mm', type: 'number', placeholder: 'e.g. 219.1', required: true },
      { id: 'runWT', label: 'Run Wall Thickness', unit: 'mm', type: 'number', placeholder: 'e.g. 12.7', required: true },
      { id: 'branchOD', label: 'Branch OD', unit: 'mm', type: 'number', placeholder: 'e.g. 114.3', required: true },
      { id: 'branchWT', label: 'Branch Wall Thickness', unit: 'mm', type: 'number', placeholder: 'e.g. 6.02', required: true },
      { id: 'pressure', label: 'Design Pressure', unit: 'bar', type: 'number', placeholder: 'e.g. 50', required: true },
      { id: 'stress', label: 'Allowable Stress', unit: 'MPa', type: 'number', placeholder: 'e.g. 137', value: '137', required: true }
    ],
    calc: (v) => {
      const P = v.pressure * 0.1;
      const th_run = (P * v.runOD) / (2 * v.stress + P);
      const th_branch = (P * v.branchOD) / (2 * v.stress + P);
      const d = v.branchOD - 2 * v.branchWT;
      const L = Math.min(2.5 * v.runWT, 2.5 * v.branchWT);
      const A1 = d * th_run;
      const A2 = (v.runWT - th_run) * d;
      const A3 = 2 * L * (v.branchWT - th_branch);
      const A4 = A1 - A2 - A3;
      const needPad = A4 > 0;
      return {
        main: needPad ? A4.toFixed(1) : '0',
        unit: needPad ? 'mm²' : 'No pad needed',
        sub: `A1: ${A1.toFixed(1)} • A2: ${A2.toFixed(1)} • A3: ${A3.toFixed(1)}`,
        items: [
          { label: 'A1 (required)', value: A1.toFixed(1) + ' mm²' },
          { label: 'A2 (run excess)', value: A2.toFixed(1) + ' mm²' },
          { label: 'A3 (branch excess)', value: A3.toFixed(1) + ' mm²' },
          { label: 'Result', value: needPad ? 'PAD REQUIRED' : 'OK' }
        ],
        steps: [
          { title: 'Required thickness (run)', formula: `th_run = ${th_run.toFixed(3)} mm` },
          { title: 'Required thickness (branch)', formula: `th_branch = ${th_branch.toFixed(3)} mm` },
          { title: 'Reinforcement zone L', formula: `L = ${L.toFixed(2)} mm` },
          { title: 'Areas', formula: `A1=${A1.toFixed(1)}, A2=${A2.toFixed(1)}, A3=${A3.toFixed(1)}\nA4 = ${A4.toFixed(1)} mm²` }
        ]
      };
    }
  },
  {
    id: 'support', name: 'Pipe Support Span', icon: ICONS.support,
    desc: 'Maximum span between supports',
    fields: [
      { id: 'od', label: 'Pipe OD', unit: 'mm', type: 'number', placeholder: 'e.g. 114.3', required: true },
      { id: 'wt', label: 'Wall Thickness', unit: 'mm', type: 'number', placeholder: 'e.g. 6.02', required: true },
      { id: 'density', label: 'Fluid Density', unit: 'kg/m³', type: 'number', placeholder: 'e.g. 1000', value: '1000', required: true },
      { id: 'allowStress', label: 'Allowable Bending Stress', unit: 'MPa', type: 'number', placeholder: 'e.g. 70', value: '70', required: true }
    ],
    calc: (v) => {
      const Do = v.od / 1000, Di = (v.od - 2 * v.wt) / 1000;
      if (Di < 0) throw new Error('Wall thickness exceeds half of OD');
      const I = (Math.PI / 64) * (Math.pow(Do, 4) - Math.pow(Di, 4));
      const Z = I / (Do / 2);
      const wPipe = 7850 * (Math.PI / 4) * (Do * Do - Di * Di);
      const wFluid = v.density * (Math.PI / 4) * Di * Di;
      const wTotalKg = wPipe + wFluid;
      const wTotalN = wTotalKg * 9.80665;
      const Lmax = Math.sqrt((10 * v.allowStress * 1e6 * Z) / wTotalN);
      return {
        main: Lmax.toFixed(2), unit: 'm',
        sub: `Weight: ${wTotalKg.toFixed(2)} kg/m (${wTotalN.toFixed(1)} N/m)`,
        items: [
          { label: 'Max Span', value: Lmax.toFixed(2) + ' m' },
          { label: 'Pipe weight', value: wPipe.toFixed(2) + ' kg/m' },
          { label: 'Fluid weight', value: wFluid.toFixed(2) + ' kg/m' },
          { label: 'Section Z', value: (Z * 1e6).toFixed(1) + ' cm³' }
        ],
        steps: [
          { title: 'Moment of inertia', formula: `I = ${I.toExponential(4)} m⁴` },
          { title: 'Section modulus', formula: `Z = ${Z.toExponential(4)} m³ (${(Z * 1e6).toFixed(1)} cm³)` },
          { title: 'Total weight', formula: `w = ${wTotalKg.toFixed(2)} kg/m = ${wTotalN.toFixed(2)} N/m` },
          { title: 'Max span', formula: `L = √(10 × σ × Z / w_N) = ${Lmax.toFixed(3)} m` }
        ]
      };
    }
  },
  {
    id: 'elbow', name: 'Elbow Center-to-Face', icon: ICONS.elbow,
    desc: 'Elbow dimensions & center distance',
    fields: [
      { id: 'od', label: 'Pipe OD', unit: 'mm', type: 'number', placeholder: 'e.g. 114.3', required: true },
      { id: 'angle', label: 'Elbow Angle', unit: '°', type: 'number', placeholder: 'e.g. 90', value: '90', required: true },
      { id: 'type', label: 'Elbow Type (Requirement)', type: 'select', options: [
        { v: '1.5', t: 'Long Radius (1.5D)' },
        { v: '1.0', t: 'Short Radius (1.0D)' },
        { v: '3.0', t: '3D Bend' },
        { v: '5.0', t: '5D Bend' }
      ], value: '1.5' }
    ],
    calc: (v) => {
      const CLR = v.type * v.od;
      const ctf = CLR;
      const cc = CLR * Math.tan((v.angle / 2) * Math.PI / 180);
      return {
        main: cc.toFixed(1), unit: 'mm',
        sub: `CLR: ${CLR.toFixed(1)} mm • C-T-F: ${ctf.toFixed(1)} mm`,
        items: [
          { label: 'CLR', value: CLR.toFixed(2) + ' mm' },
          { label: 'C-T-F (90°)', value: ctf.toFixed(2) + ' mm' },
          { label: 'C-C', value: cc.toFixed(2) + ' mm' }
        ],
        steps: [
          { title: 'CLR', formula: `CLR = ${CLR.toFixed(2)} mm` },
          { title: 'C-T-F (90°)', formula: `C-T-F = ${ctf.toFixed(2)} mm` },
          { title: 'C-C', formula: `C-C = ${cc.toFixed(2)} mm` }
        ]
      };
    }
  },
  {
    id: 'reducer', name: 'Reducer Dimensions', icon: ICONS.reducer,
    desc: 'Concentric reducer length',
    fields: [
      { id: 'od1', label: 'Large End OD', unit: 'mm', type: 'number', placeholder: 'e.g. 219.1', required: true },
      { id: 'od2', label: 'Small End OD', unit: 'mm', type: 'number', placeholder: 'e.g. 114.3', required: true },
      { id: 'angle', label: 'Cone Angle', unit: '°', type: 'number', placeholder: 'e.g. 15', value: '15', required: true }
    ],
    calc: (v) => {
      const L = (v.od1 - v.od2) / (2 * Math.tan((v.angle / 2) * Math.PI / 180));
      return {
        main: L.toFixed(1), unit: 'mm',
        sub: `Diameter diff: ${(v.od1 - v.od2).toFixed(1)} mm`,
        items: [
          { label: 'Length', value: L.toFixed(2) + ' mm' },
          { label: 'D1 − D2', value: (v.od1 - v.od2).toFixed(2) + ' mm' }
        ],
        steps: [
          { title: 'Formula', formula: 'L = (D1 − D2) / (2 × tan(α/2))' },
          { title: 'Calculate', formula: `L = ${L.toFixed(2)} mm` }
        ]
      };
    }
  },
  {
    id: 'torque', name: 'Bending Moment', icon: ICONS.torque,
    desc: 'Bending stress in pipe',
    fields: [
      { id: 'force', label: 'Applied Force', unit: 'N', type: 'number', placeholder: 'e.g. 5000', required: true },
      { id: 'length', label: 'Lever Arm', unit: 'mm', type: 'number', placeholder: 'e.g. 500', required: true },
      { id: 'od', label: 'Pipe OD', unit: 'mm', type: 'number', placeholder: 'e.g. 114.3', required: true },
      { id: 'wt', label: 'Wall Thickness', unit: 'mm', type: 'number', placeholder: 'e.g. 6.02', required: true }
    ],
    calc: (v) => {
      const M = v.force * v.length / 1000;
      const Do = v.od / 1000, Di = (v.od - 2 * v.wt) / 1000;
      if (Di < 0) throw new Error('Wall thickness exceeds half of OD');
      const I = (Math.PI / 64) * (Math.pow(Do, 4) - Math.pow(Di, 4));
      const c = Do / 2;
      const sigma = ((M * c) / I) / 1e6;
      return {
        main: sigma.toFixed(2), unit: 'MPa',
        sub: `Moment: ${M.toFixed(1)} N·m`,
        items: [
          { label: 'Moment M', value: M.toFixed(2) + ' N·m' },
          { label: 'Stress σ', value: sigma.toFixed(2) + ' MPa' },
          { label: 'I', value: I.toExponential(3) + ' m⁴' }
        ],
        steps: [
          { title: 'Bending moment', formula: `M = ${M.toFixed(2)} N·m` },
          { title: 'Moment of inertia', formula: `I = ${I.toExponential(4)} m⁴` },
          { title: 'Bending stress', formula: `σ = (M × c / I) / 10⁶ = ${sigma.toFixed(2)} MPa` }
        ]
      };
    }
  },
  {
    id: 'insulation', name: 'Insulation Volume', icon: ICONS.insulation,
    desc: 'Pipe insulation volume',
    fields: [
      { id: 'od', label: 'Pipe OD', unit: 'mm', type: 'number', placeholder: 'e.g. 114.3', required: true },
      { id: 'insThick', label: 'Insulation Thickness', unit: 'mm', type: 'number', placeholder: 'e.g. 50', required: true },
      { id: 'length', label: 'Pipe Length', unit: 'm', type: 'number', placeholder: 'e.g. 100', required: true }
    ],
    calc: (v) => {
      const r1 = v.od / 2000;
      const r2 = (v.od / 2 + v.insThick) / 1000;
      const area = Math.PI * (r2 * r2 - r1 * r1);
      const volume = area * v.length;
      return {
        main: volume.toFixed(3), unit: 'm³',
        sub: `Area: ${(area * 10000).toFixed(2)} cm²`,
        items: [
          { label: 'Volume', value: volume.toFixed(4) + ' m³' },
          { label: 'Volume (ft³)', value: (volume * 35.3147).toFixed(3) + ' ft³' },
          { label: 'Outer surface', value: (2 * Math.PI * r2 * v.length).toFixed(2) + ' m²' }
        ],
        steps: [
          { title: 'Radii', formula: `r1 = ${r1.toFixed(4)} m, r2 = ${r2.toFixed(4)} m` },
          { title: 'Area', formula: `A = ${area.toFixed(6)} m²` },
          { title: 'Volume', formula: `V = ${volume.toFixed(4)} m³` }
        ]
      };
    }
  }
];

/* ============ STORAGE & STATE ============ */
const STORAGE_KEYS = {
  customFormulas: 'pe_custom_formulas_v6',
  theme: 'pe_theme_v6',
  history: 'pe_history_v6'
};

let customFormulas = [];
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.customFormulas) || '[]');
  customFormulas = Array.isArray(saved) ? saved : [];
} catch (e) {
  customFormulas = [];
}

let currentCalc = null;
let theme = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
let calcDebounce = null;
let editingCustomId = null;

function saveCustomFormulas() {
  localStorage.setItem(STORAGE_KEYS.customFormulas, JSON.stringify(customFormulas));
}

function generateCustomId() {
  return 'custom_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
}

/* ============ TEXTBOOK FORMULA RENDERER ============ */
function renderTextbookFormula(markup) {
  if (!markup) return '<p style="color:var(--md-on-surface-variant)">No formula defined</p>';
  let html = markup
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/on\w+\s*=\s*"[^"]*"/gi, '')
    .replace(/on\w+\s*=\s*'[^']*'/gi, '');

  html = html.replace(
    /<frac>\s*<num>([\s\S]*?)<\/num>\s*<den>([\s\S]*?)<\/den>\s*<\/frac>/gi,
    '<span class="frac"><span class="num">$1</span><span class="den">$2</span></span>'
  );
  html = html.replace(/<sqrt>([\s\S]*?)<\/sqrt>/gi, '<span class="sqrt">$1</span>');
  html = html.replace(/<(sum|int|prod)\s+top="([^"]*)"\s+bot="([^"]*)"\s*\/?>/gi, (m, op, top, bot) => {
    const symbol = op === 'sum' ? '∑' : op === 'int' ? '∫' : '∏';
    return `<span class="${op}">${symbol}</span><span class="op-limits"><span class="top">${top}</span><span class="bot">${bot}</span></span>`;
  });
  return `<div class="formula-main">${html}</div>`;
}

/* ============ SAFE FORMULA EVALUATOR ============ */
function evaluateFormula(expr, vars) {
  if (!expr || typeof expr !== 'string') throw new Error('Empty formula');
  const allowedFuncs = [
    'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'atan2',
    'sqrt', 'cbrt', 'pow', 'abs', 'log', 'log2', 'log10', 'exp',
    'floor', 'ceil', 'round', 'min', 'max', 'sign', 'hypot'
  ];

  const scope = {};
  allowedFuncs.forEach(k => { scope[k] = Math[k].bind(Math); });
  scope.PI = Math.PI;
  scope.E = Math.E;
  scope.LN2 = Math.LN2;
  scope.LN10 = Math.LN10;
  scope.SQRT2 = Math.SQRT2;

  Object.keys(vars).forEach(k => {
    const v = vars[k];
    if (typeof v === 'number' && !isNaN(v)) scope[k] = v;
  });

  const safePattern = /^[0-9a-zA-Z_\s\+\-\*\/\%\.\(\)\,\^\&\|\!\?\:]+$/;
  if (!safePattern.test(expr)) {
    throw new Error('Invalid characters in formula');
  }

  const safeExpr = expr.replace(/\^/g, '**');
  const paramNames = Object.keys(scope);
  const paramValues = paramNames.map(k => scope[k]);

  try {
    const fn = new Function(...paramNames, `"use strict"; return (${safeExpr});`);
    const result = fn(...paramValues);
    if (typeof result !== 'number' || !isFinite(result)) {
      throw new Error('Result is not a finite number');
    }
    return result;
  } catch (e) {
    throw new Error('Formula error: ' + e.message);
  }
}

/* ============ AUTO GENERATE STEPS FOR CUSTOM ============ */
function generateCustomSteps(calc, values, result) {
  const steps = [];
  let inputList = '';
  calc.fields.forEach(f => {
    if (f.type === 'number') {
      inputList += `${f.label} = ${values[f.id]}${f.unit ? ' ' + f.unit : ''}\n`;
    } else if (f.type === 'select') {
      const opt = (f.options || []).find(o => o.v == values[f.id]);
      inputList += `${f.label} = ${opt ? opt.t : values[f.id]}\n`;
    }
  });
  steps.push({ title: 'Input values', formula: inputList.trim() });
  steps.push({ title: 'Formula', formula: calc.formula });

  let substituted = calc.formula;
  calc.fields.forEach(f => {
    if (f.type === 'number' && values[f.id] !== null) {
      const regex = new RegExp('\\b' + f.id + '\\b', 'g');
      substituted = substituted.replace(regex, String(values[f.id]));
    }
  });
  steps.push({ title: 'Substitute values', formula: substituted });
  steps.push({
    title: 'Final result',
    formula: `${calc.resultLabel || 'Result'} = ${result.toFixed(6)} ${calc.resultUnit || ''}`.trim()
  });
  return steps;
}

function buildCustomCalcRunner(customCalc) {
  return (values) => {
    const result = evaluateFormula(customCalc.formula, values);
    const steps = generateCustomSteps(customCalc, values, result);
    const items = [
      { label: 'Result', value: result.toFixed(4) + ' ' + (customCalc.resultUnit || '') },
      { label: 'Formula', value: customCalc.formula }
    ];
    if (Array.isArray(customCalc.extraResults)) {
      customCalc.extraResults.forEach(er => {
        try {
          const v = evaluateFormula(er.formula, { ...values, result });
          items.push({ label: er.label, value: v.toFixed(4) + ' ' + (er.unit || '') });
        } catch (e) {}
      });
    }
    return {
      main: result.toFixed(4),
      unit: customCalc.resultUnit || '',
      sub: customCalc.desc || 'Custom formula',
      items,
      steps
    };
  };
}

/* ============ EXPORT / IMPORT ============ */
function downloadJsonFile(dataObj, filename) {
  const blob = new Blob([JSON.stringify(dataObj, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportData(customOnly = false) {
  const data = {
    version: APP_VERSION,
    format: 'piping-calc-json',
    exportedAt: new Date().toISOString(),
    appName: 'Piping Engineering Calculator',
    customFormulas,
    settings: { theme }
  };
  if (!customOnly) {
    try {
      data.history = JSON.parse(localStorage.getItem(STORAGE_KEYS.history) || '[]');
    } catch (e) {
      data.history = [];
    }
    data.builtinCalculators = CALCULATORS.length;
  }
  const date = new Date().toISOString().split('T')[0];
  downloadJsonFile(data, `piping-calc-${customOnly ? 'custom' : 'full'}-${date}.json`);
  showSnackbar(`Exported ${customOnly ? 'custom formulas' : 'all data'}`);
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (!data || typeof data !== 'object') throw new Error('Invalid file format');

      let importedCount = 0;
      if (Array.isArray(data.customFormulas)) {
        data.customFormulas.forEach(cf => {
          if (!cf || !cf.id || !cf.name || !cf.formula || !Array.isArray(cf.fields)) return;
          const idx = customFormulas.findIndex(f => f.id === cf.id);
          if (idx >= 0) {
            customFormulas[idx] = { ...customFormulas[idx], ...cf };
          } else {
            customFormulas.push(cf);
          }
          importedCount++;
        });
        saveCustomFormulas();
      }

      if (data.settings && (data.settings.theme === 'light' || data.settings.theme === 'dark')) {
        theme = data.settings.theme;
        applyTheme();
      }

      if (Array.isArray(data.history)) {
        let existing = [];
        try {
          existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.history) || '[]');
        } catch (err) { existing = []; }
        const merged = [...data.history, ...existing].slice(0, 100);
        localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(merged));
      }

      renderHome();
      showSnackbar(`Imported ${importedCount} custom formula(s)`);
    } catch (err) {
      showSnackbar('Import failed: ' + err.message);
    }
  };
  reader.onerror = () => showSnackbar('Could not read file');
  reader.readAsText(file);
}

function deleteCustomFormula(id) {
  if (!confirm('Delete this custom formula? This cannot be undone.')) return;
  customFormulas = customFormulas.filter(f => f.id !== id);
  saveCustomFormulas();
  renderHome();
  showSnackbar('Custom formula deleted');
}

function exportSingleFormula(id) {
  const cf = customFormulas.find(f => f.id === id);
  if (!cf) return;
  const data = {
    version: APP_VERSION,
    format: 'piping-calc-json',
    exportedAt: new Date().toISOString(),
    customFormulas: [cf]
  };
  const safeName = cf.name.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
  downloadJsonFile(data, `formula-${safeName || 'custom'}.json`);
  showSnackbar('Formula exported');
}

/* ============ CUSTOM FORMULA MODAL ============ */
function openCustomModal(editId = null) {
  editingCustomId = editId;
  const existing = editId ? customFormulas.find(f => f.id === editId) : null;

  document.getElementById('customModalTitle').innerHTML = existing
    ? 'Edit Custom Formula <small>Modify your calculator</small>'
    : 'Create Custom Formula <small>Build your own calculator</small>';

  const body = document.getElementById('customModalBody');
  body.innerHTML = `
    <div class="info-box">
      <strong>Tips:</strong><br>
      • Use field IDs as variables in formula (e.g., <code>od</code>, <code>wt</code>)<br>
      • Supported: <code>+ - * / ^ ( )</code>, functions: <code>sin cos tan sqrt pow abs log</code><br>
      • Constants: <code>PI</code>, <code>E</code><br>
      • Textbook tags: <code>&lt;frac&gt;&lt;num&gt;a&lt;/num&gt;&lt;den&gt;b&lt;/den&gt;&lt;/frac&gt;</code>, <code>&lt;sqrt&gt;x&lt;/sqrt&gt;</code>
    </div>

    <div class="form-group">
      <label class="form-label">Formula Name <span class="req">*</span></label>
      <input type="text" class="form-input" id="cf_name" placeholder="e.g., Circle Area" value="${escapeHtml(existing?.name || '')}" required>
    </div>

    <div class="form-group">
      <label class="form-label">Description</label>
      <input type="text" class="form-input" id="cf_desc" placeholder="Short description" value="${escapeHtml(existing?.desc || '')}">
    </div>

    <div class="form-group">
      <label class="form-label">Icon</label>
      <select class="form-select" id="cf_icon">
        ${Object.keys(ICONS).map(k => `<option value="${k}" ${existing?.icon === ICONS[k] ? 'selected' : ''}>${k}</option>`).join('')}
      </select>
    </div>

    <div class="form-group">
      <label class="form-label">Mathematical Formula <span class="req">*</span></label>
      <textarea class="form-textarea" id="cf_formula" placeholder="e.g., PI * r^2" required>${escapeHtml(existing?.formula || '')}</textarea>
      <div class="form-hint">Use field IDs as variables. Example: <code>PI * r^2</code>, <code>(a+b)/c</code></div>
    </div>

    <div class="cf-row-2">
      <div class="form-group">
        <label class="form-label">Result Label</label>
        <input type="text" class="form-input" id="cf_resultLabel" placeholder="e.g., Area" value="${escapeHtml(existing?.resultLabel || '')}">
      </div>
      <div class="form-group">
        <label class="form-label">Result Unit</label>
        <input type="text" class="form-input" id="cf_resultUnit" placeholder="e.g., mm², kg" value="${escapeHtml(existing?.resultUnit || '')}">
      </div>
    </div>

    <div class="form-group">
      <label class="form-label">Textbook Formula (optional)</label>
      <textarea class="form-textarea" id="cf_textbook" placeholder="A = <frac><num>π × r<sup>2</sup></num><den>1</den></frac>">${escapeHtml(existing?.textbookFormula || '')}</textarea>
    </div>

    <div class="form-group">
      <label class="form-label">Diagram SVG (optional)</label>
      <textarea class="form-textarea" id="cf_diagram" placeholder="<svg viewBox='0 0 400 240'>...</svg>">${escapeHtml(existing?.diagramSvg || '')}</textarea>
    </div>

    <div class="form-group">
      <label class="form-label">Diagram Caption</label>
      <input type="text" class="form-input" id="cf_diagramCaption" placeholder="Fig 1.1 — Description" value="${escapeHtml(existing?.diagramCaption || '')}">
    </div>

    <div class="section" style="margin-top:20px">
      <div class="section-title"><span class="num">+</span> Input Fields</div>
      <div id="cf_fieldsList"></div>
      <button type="button" class="btn btn-tonal btn-sm" id="cf_addField" style="margin-top:12px">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
        Add Field
      </button>
    </div>
  `;

  const fields = existing?.fields || [];
  fields.forEach(f => addFieldRow(f));
  if (fields.length === 0) addFieldRow();

  document.getElementById('cf_addField').addEventListener('click', () => addFieldRow());
  document.getElementById('customModal').classList.add('active');
}

function addFieldRow(field = null) {
  const list = document.getElementById('cf_fieldsList');
  const idx = list.children.length;
  const row = document.createElement('div');
  row.className = 'section';
  row.style.marginBottom = '12px';
  row.style.padding = '12px';
  row.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <strong style="font-size:13px">Field ${idx + 1}</strong>
      <button type="button" class="btn btn-text btn-sm cf_removeField" style="color:var(--md-error);padding:4px 8px">Remove</button>
    </div>
    <div class="cf-row-2">
      <div class="form-group">
        <label class="form-label">ID (variable) <span class="req">*</span></label>
        <input type="text" class="form-input cf_field_id" placeholder="e.g., radius" value="${escapeHtml(field?.id || '')}">
      </div>
      <div class="form-group">
        <label class="form-label">Label <span class="req">*</span></label>
        <input type="text" class="form-input cf_field_label" placeholder="e.g., Radius" value="${escapeHtml(field?.label || '')}">
      </div>
    </div>
    <div class="cf-row-3">
      <div class="form-group">
        <label class="form-label">Unit</label>
        <input type="text" class="form-input cf_field_unit" placeholder="mm" value="${escapeHtml(field?.unit || '')}">
      </div>
      <div class="form-group">
        <label class="form-label">Type</label>
        <select class="form-select cf_field_type">
          <option value="number" ${field?.type !== 'select' ? 'selected' : ''}>Number</option>
          <option value="select" ${field?.type === 'select' ? 'selected' : ''}>Dropdown</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Default</label>
        <input type="text" class="form-input cf_field_value" placeholder="0" value="${escapeHtml(field?.value || '')}">
      </div>
    </div>
    <div class="form-group cf_options_wrap" style="display:${field?.type === 'select' ? 'block' : 'none'}">
      <label class="form-label">Options (one per line: value|label)</label>
      <textarea class="form-textarea cf_field_options" placeholder="10|Small&#10;20|Medium">${escapeHtml(field?.options?.map(o => o.v + '|' + o.t).join('\n') || '')}</textarea>
    </div>
    <label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;margin-top:6px">
      <input type="checkbox" class="cf_field_required" ${field?.required !== false ? 'checked' : ''}>
      Required field
    </label>
  `;
  list.appendChild(row);

  row.querySelector('.cf_removeField').addEventListener('click', () => row.remove());
  row.querySelector('.cf_field_type').addEventListener('change', (e) => {
    row.querySelector('.cf_options_wrap').style.display = e.target.value === 'select' ? 'block' : 'none';
  });
}

function collectCustomFormData() {
  const name = document.getElementById('cf_name').value.trim();
  const formula = document.getElementById('cf_formula').value.trim();
  if (!name) throw new Error('Name is required');
  if (!formula) throw new Error('Formula is required');

  const fields = [];
  document.querySelectorAll('#cf_fieldsList > .section').forEach((row, idx) => {
    const id = row.querySelector('.cf_field_id').value.trim();
    const label = row.querySelector('.cf_field_label').value.trim();
    if (!id || !label) return;
    if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(id)) {
      throw new Error(`Field ${idx + 1}: ID must start with a letter`);
    }
    const type = row.querySelector('.cf_field_type').value;
    const field = {
      id,
      label,
      unit: row.querySelector('.cf_field_unit').value.trim(),
      type,
      value: row.querySelector('.cf_field_value').value.trim(),
      required: row.querySelector('.cf_field_required').checked
    };
    if (type === 'select') {
      const optsText = row.querySelector('.cf_field_options').value.trim();
      field.options = optsText.split('\n').filter(l => l.trim()).map(line => {
        const parts = line.split('|').map(s => s.trim());
        const v = parts[0];
        const t = parts[1];
        return { v: v || t, t: t || v };
      });
      if (field.options.length === 0) throw new Error(`Field ${idx + 1}: Add at least one option`);
    }
    fields.push(field);
  });

  if (fields.length === 0) throw new Error('Add at least one input field');

  const testVars = {};
  fields.forEach(f => {
    if (f.type === 'number') {
      testVars[f.id] = parseFloat(f.value) || 1;
    } else {
      const n = parseFloat(f.options[0].v);
      testVars[f.id] = isNaN(n) ? f.options[0].v : n;
    }
  });
  evaluateFormula(formula, testVars);

  return {
    id: editingCustomId || generateCustomId(),
    name,
    desc: document.getElementById('cf_desc').value.trim(),
    icon: ICONS[document.getElementById('cf_icon').value] || ICONS.custom,
    formula,
    resultLabel: document.getElementById('cf_resultLabel').value.trim(),
    resultUnit: document.getElementById('cf_resultUnit').value.trim(),
    textbookFormula: document.getElementById('cf_textbook').value.trim(),
    diagramSvg: document.getElementById('cf_diagram').value.trim(),
    diagramCaption: document.getElementById('cf_diagramCaption').value.trim(),
    fields,
    isCustom: true,
    createdAt: editingCustomId
      ? (customFormulas.find(f => f.id === editingCustomId)?.createdAt || Date.now())
      : Date.now()
  };
}

function saveCustomFormula() {
  try {
    const data = collectCustomFormData();
    const idx = customFormulas.findIndex(f => f.id === data.id);
    if (idx >= 0) {
      customFormulas[idx] = data;
    } else {
      customFormulas.push(data);
    }
    saveCustomFormulas();
    renderHome();
    closeCustomModal();
    if (currentCalc && currentCalc.id === data.id) {
      openCalculator(data.id, 'custom', true);
    }
    showSnackbar('Custom formula saved');
  } catch (e) {
    showSnackbar(e.message);
  }
}

function closeCustomModal() {
  document.getElementById('customModal').classList.remove('active');
  editingCustomId = null;
}

/* ============ RENDER HOME ============ */
function renderHome() {
  const builtinGrid = document.getElementById('builtinGrid');
  builtinGrid.innerHTML = CALCULATORS.map(c => `
    <div class="calc-card" data-id="${escapeHtml(c.id)}" data-type="builtin" role="button" tabindex="0">
      ${c.badge ? `<span class="badge">${escapeHtml(c.badge)}</span>` : ''}
      <div class="card-icon">${c.icon}</div>
      <h3>${escapeHtml(c.name)}</h3>
      <p>${escapeHtml(c.desc)}</p>
    </div>
  `).join('');
  builtinGrid.querySelectorAll('.calc-card').forEach(card => {
    card.addEventListener('click', () => openCalculator(card.dataset.id, 'builtin'));
  });
  document.getElementById('builtinCount').textContent = CALCULATORS.length;

  const customGrid = document.getElementById('customGrid');
  const emptyState = document.getElementById('customEmpty');
  if (customFormulas.length === 0) {
    customGrid.innerHTML = '';
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
    customGrid.innerHTML = customFormulas.map(c => `
      <div class="calc-card custom" data-id="${escapeHtml(c.id)}" data-type="custom" role="button" tabindex="0">
        <span class="badge">Custom</span>
        <div class="card-icon">${c.icon || ICONS.custom}</div>
        <h3>${escapeHtml(c.name)}</h3>
        <p>${escapeHtml(c.desc || 'Custom formula')}</p>
      </div>
    `).join('');
    customGrid.querySelectorAll('.calc-card').forEach(card => {
      card.addEventListener('click', () => openCalculator(card.dataset.id, 'custom'));
    });
  }
  document.getElementById('customCount').textContent = customFormulas.length;
}

/* ============ OPEN CALCULATOR ============ */
function openCalculator(id, type, skipPushState = false) {
  let calc;
  if (type === 'builtin') {
    calc = CALCULATORS.find(c => c.id === id);
  } else {
    const cf = customFormulas.find(c => c.id === id);
    if (!cf) return;
    calc = { ...cf, calc: buildCustomCalcRunner(cf) };
  }
  if (!calc) return;
  currentCalc = { ...calc, _type: type };

  const headerActions = type === 'custom' ? `
    <div class="header-actions">
      <button id="editCustomBtn" type="button" title="Edit">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
        Edit
      </button>
      <button id="exportSingleBtn" type="button" title="Export">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
        Export
      </button>
      <button id="deleteCustomBtn" type="button" class="danger" title="Delete">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
        Delete
      </button>
    </div>
  ` : '';

  document.getElementById('pageHeader').innerHTML = `
    <div class="card-icon">${calc.icon || ICONS.custom}</div>
    <div class="header-info">
      <h2>${escapeHtml(calc.name)}</h2>
      <p>${escapeHtml(calc.desc || '')}</p>
    </div>
    ${headerActions}
  `;

  if (type === 'custom') {
    document.getElementById('editCustomBtn').addEventListener('click', () => openCustomModal(id));
    document.getElementById('exportSingleBtn').addEventListener('click', () => exportSingleFormula(id));
    document.getElementById('deleteCustomBtn').addEventListener('click', () => {
      deleteCustomFormula(id);
      navigateHome();
    });
  }

  const diagramBox = document.getElementById('diagramBox');
  const diagramCaption = document.getElementById('diagramCaption');
  if (type === 'builtin' && DIAGRAMS[calc.id]) {
    diagramBox.innerHTML = DIAGRAMS[calc.id].svg;
    diagramCaption.textContent = DIAGRAMS[calc.id].caption;
  } else if (type === 'custom' && calc.diagramSvg) {
    diagramBox.innerHTML = calc.diagramSvg;
    diagramCaption.textContent = calc.diagramCaption || '';
  } else {
    diagramBox.innerHTML = '<div class="no-diagram">No diagram available</div>';
    diagramCaption.textContent = '';
  }

  const formulaBox = document.getElementById('formulaBox');
  if (type === 'builtin' && FORMULAS[calc.id]) {
    formulaBox.innerHTML = FORMULAS[calc.id].main + `<div class="formula-label">${FORMULAS[calc.id].label}</div>`;
  } else if (type === 'custom' && calc.textbookFormula) {
    formulaBox.innerHTML = renderTextbookFormula(calc.textbookFormula);
  } else {
    formulaBox.innerHTML = `<div class="formula-main" style="font-family:var(--md-mono);font-size:16px">${escapeHtml(calc.formula || 'No formula defined')}</div>`;
  }

  const formGrid = document.getElementById('formGrid');
  formGrid.innerHTML = calc.fields.map(f => {
    if (f.type === 'select') {
      return `
        <div class="form-group">
          <label class="form-label">${escapeHtml(f.label)}</label>
          <select class="form-select" name="${escapeHtml(f.id)}">
            ${(f.options || []).map(o => `<option value="${escapeHtml(o.v)}" ${o.v == f.value ? 'selected' : ''}>${escapeHtml(o.t)}</option>`).join('')}
          </select>
        </div>
      `;
    }
    return `
      <div class="form-group">
        <label class="form-label">${escapeHtml(f.label)} ${f.unit ? `<span class="unit">[${escapeHtml(f.unit)}]</span>` : ''} ${f.required ? '<span class="req">*</span>' : ''}</label>
        <div class="form-input-wrap">
          <input type="number" step="any" class="form-input" name="${escapeHtml(f.id)}"
            placeholder="${escapeHtml(f.placeholder || '')}" value="${escapeHtml(f.value || '')}"
            autocomplete="off" inputmode="decimal">
          ${f.unit ? `<span class="input-suffix">${escapeHtml(f.unit)}</span>` : ''}
        </div>
      </div>
    `;
  }).join('');

  const box = document.getElementById('resultBox');
  box.className = 'result-box waiting active';
  box.innerHTML = `
    <div class="result-title">Waiting for Input</div>
    <div class="result-main" style="font-size:20px;">—</div>
    <div class="result-sub">Start typing values above — results update in real-time</div>
  `;
  document.getElementById('copyBtn').style.display = 'none';

  formGrid.querySelectorAll('input, select').forEach(el => {
    el.addEventListener('input', scheduleCalc);
    el.addEventListener('change', scheduleCalc);
  });

  document.getElementById('homeView').style.display = 'none';
  document.getElementById('detailView').classList.add('active');
  document.getElementById('backBtn').style.display = 'flex';
  document.getElementById('appTitle').innerHTML = `${escapeHtml(calc.name)}<small>${type === 'custom' ? 'Custom • LIVE' : 'Real-time • LIVE'}</small>`;

  if (!skipPushState && window.history && window.history.pushState) {
    window.history.pushState({ view: 'detail', id, type }, '', '#calc');
  }

  window.scrollTo(0, 0);
  setTimeout(runRealtimeCalc, 100);
}

/* ============ COLLECT & CALCULATE ============ */
function collectValues() {
  if (!currentCalc) return null;
  const values = {};
  const missingRequired = [];

  currentCalc.fields.forEach(f => {
    const el = document.querySelector(`[name="${f.id}"]`);
    if (!el) return;
    if (f.type === 'select') {
      const v = el.value;
      const n = parseFloat(v);
      values[f.id] = isNaN(n) ? v : n;
    } else {
      const raw = el.value.trim();
      if (raw === '') {
        if (f.required) missingRequired.push(f.label);
        values[f.id] = null;
      } else {
        const n = parseFloat(raw);
        values[f.id] = isNaN(n) ? null : n;
      }
    }
  });
  return { values, missingRequired };
}

function runRealtimeCalc() {
  if (!currentCalc) return;
  const { values, missingRequired } = collectValues();
  const box = document.getElementById('resultBox');

  const requiredNumFields = currentCalc.fields.filter(f => f.required && f.type === 'number');
  const allFilled = requiredNumFields.every(f => values[f.id] !== null && values[f.id] !== undefined);

  if (!allFilled) {
    box.className = 'result-box waiting active';
    const missing = missingRequired.length > 0 ? missingRequired.slice(0, 2).join(', ') : 'required fields';
    box.innerHTML = `
      <div class="result-title">Waiting for Input</div>
      <div class="result-main" style="font-size:20px;">—</div>
      <div class="result-sub">Please fill: <strong>${escapeHtml(missing)}</strong>${missingRequired.length > 2 ? ` + ${missingRequired.length - 2} more` : ''}</div>
    `;
    document.getElementById('copyBtn').style.display = 'none';
    return;
  }

  try {
    const result = currentCalc.calc(values);
    box.className = 'result-box active';
    box.innerHTML = `
      <div class="result-title">Final Answer (Live)</div>
      <div class="result-main">${escapeHtml(result.main)} <small>${escapeHtml(result.unit)}</small></div>
      <div class="result-sub">${escapeHtml(result.sub)}</div>
      ${result.items ? `
        <div class="result-grid">
          ${result.items.map(i => `
            <div class="result-item">
              <div class="label">${escapeHtml(i.label)}</div>
              <div class="value">${escapeHtml(i.value)}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
      ${result.steps && result.steps.length > 0 ? `
        <div class="steps">
          <div class="steps-title">Step-by-Step Solution</div>
          ${result.steps.map((s, i) => `
            <div class="step">
              <div class="step-num">${i + 1}</div>
              <div class="step-content">
                <div class="step-title">${escapeHtml(s.title)}</div>
                <code class="step-formula">${escapeHtml(s.formula)}</code>
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;
    document.getElementById('copyBtn').style.display = 'inline-flex';
  } catch (err) {
    box.className = 'result-box active error';
    box.innerHTML = `
      <div class="result-title">Error</div>
      <div class="result-main" style="font-size:18px;">${escapeHtml(err.message)}</div>
      <div class="result-sub">Check your input values or formula</div>
    `;
    document.getElementById('copyBtn').style.display = 'none';
  }
}

function scheduleCalc() {
  clearTimeout(calcDebounce);
  calcDebounce = setTimeout(runRealtimeCalc, 150);
}

/* ============ NAVIGATION & ANDROID BACK BUTTON HOOK ============ */
function navigateHome() {
  document.getElementById('detailView').classList.remove('active');
  document.getElementById('homeView').style.display = 'block';
  document.getElementById('backBtn').style.display = 'none';
  document.getElementById('appTitle').innerHTML = `Piping Engineering<small>Ultimate Calculator Suite • v${APP_VERSION}</small>`;
  currentCalc = null;
  window.scrollTo(0, 0);
}

function handleAppBack() {
  if (document.getElementById('customModal').classList.contains('active')) {
    closeCustomModal();
    return true;
  }
  if (document.getElementById('ioModal').classList.contains('active')) {
    document.getElementById('ioModal').classList.remove('active');
    return true;
  }
  if (currentCalc) {
    navigateHome();
    return true;
  }
  return false;
}

window.addEventListener('popstate', () => {
  handleAppBack();
});

// Hook ready for future @capacitor/app integration:
// Capacitor.Plugins.App?.addListener('backButton', ({ canGoBack }) => {
//   if (!handleAppBack() && !canGoBack) Capacitor.Plugins.App.exitApp();
// });

document.getElementById('backBtn').addEventListener('click', () => {
  navigateHome();
});

document.getElementById('resetBtn').addEventListener('click', () => {
  if (!currentCalc) return;
  currentCalc.fields.forEach(f => {
    const el = document.querySelector(`[name="${f.id}"]`);
    if (el) el.value = f.value !== undefined ? f.value : '';
  });
  runRealtimeCalc();
});

function copyTextWithFallback(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => showSnackbar('Copied to clipboard'))
      .catch(() => legacyCopy(text));
  } else {
    legacyCopy(text);
  }
}

function legacyCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showSnackbar('Copied to clipboard');
  } catch (e) {
    showSnackbar('Copy failed — select text manually');
  }
  document.body.removeChild(ta);
}

document.getElementById('copyBtn').addEventListener('click', () => {
  const box = document.getElementById('resultBox');
  copyTextWithFallback(box.innerText);
});

/* ============ THEME ============ */
function applyTheme() {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_KEYS.theme, theme);
  const meta = document.getElementById('themeColorMeta');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#1d2024' : '#ecedf4');
  updateThemeIcon();
}

function updateThemeIcon() {
  const icon = document.getElementById('themeIcon');
  icon.innerHTML = theme === 'dark'
    ? '<path d="M12 7a5 5 0 1 0 5 5 5 5 0 0 0-5-5zm0-5V0h1v2h-1zm0 20v2h1v-2h-1zM4.22 4.22l1.42 1.42-.71.71-1.42-1.42.71-.71zM18.36 18.36l1.42 1.42-.71.71-1.42-1.42.71-.71zM1 11h2v1H1v-1zm20 0h2v1h-2v-1zM4.22 19.78l1.42-1.42.71.71-1.42 1.42-.71-.71zM18.36 5.64l1.42-1.42.71.71-1.42 1.42-.71-.71z"/>'
    : '<path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"/>';
}

document.getElementById('themeToggle').addEventListener('click', () => {
  theme = theme === 'light' ? 'dark' : 'light';
  applyTheme();
});

/* ============ MODAL & CONNECTIVITY HANDLERS ============ */
document.getElementById('importBtn').addEventListener('click', () => {
  document.getElementById('ioModal').classList.add('active');
});
document.getElementById('ioModalClose').addEventListener('click', () => {
  document.getElementById('ioModal').classList.remove('active');
});
document.getElementById('ioModal').addEventListener('click', (e) => {
  if (e.target.id === 'ioModal') document.getElementById('ioModal').classList.remove('active');
});
document.getElementById('exportAllBtn').addEventListener('click', () => exportData(false));
document.getElementById('exportCustomOnlyBtn').addEventListener('click', () => exportData(true));
document.getElementById('importFileBtn').addEventListener('click', () => {
  document.getElementById('importFile').click();
});
document.getElementById('importFile').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) importData(file);
  e.target.value = '';
});

document.getElementById('addCustomBtn').addEventListener('click', () => openCustomModal());
document.getElementById('customModalClose').addEventListener('click', closeCustomModal);
document.getElementById('customCancelBtn').addEventListener('click', closeCustomModal);
document.getElementById('customSaveBtn').addEventListener('click', saveCustomFormula);
document.getElementById('customModal').addEventListener('click', (e) => {
  if (e.target.id === 'customModal') closeCustomModal();
});

window.addEventListener('offline', () => showSnackbar('Offline mode — calculators still work'));
window.addEventListener('online', () => showSnackbar('Back online'));

let snackbarTimer = null;
function showSnackbar(msg) {
  const sb = document.getElementById('snackbar');
  sb.textContent = msg;
  sb.classList.add('show');
  clearTimeout(snackbarTimer);
  snackbarTimer = setTimeout(() => sb.classList.remove('show'), 2500);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') handleAppBack();
});

/* ============ INIT ============ */
applyTheme();
renderHome();