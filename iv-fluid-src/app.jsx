const { useState, useEffect, useMemo } = React;

// --- Native SVG Icons ---
const Search = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>);
const LayoutGrid = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>);
const ListIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>);
const TableIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="4" width="18" height="16" rx="2" /><line x1="3" y1="10" x2="21" y2="10" /><line x1="3" y1="15" x2="21" y2="15" /><line x1="9" y1="4" x2="9" y2="20" /></svg>);
const SortIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="15" y1="18" x2="15" y2="6"></line><polyline points="11 10 15 6 19 10"></polyline><line x1="9" y1="6" x2="9" y2="18"></line><polyline points="5 14 9 18 13 14"></polyline></svg>);
const ActivityIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>);
const BoxIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>);
const Check = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="20 6 9 17 4 12"></polyline></svg>);
const X = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>);
const Sparkles = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275-1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4M3 5h4M19 3v4M17 5h4"/></svg>);
const CompareIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="8" height="14" x="3" y="5" rx="2"></rect><rect width="8" height="14" x="13" y="5" rx="2"></rect><line x1="11" x2="13" y1="12" y2="12"></line></svg>);
const Stethoscope = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"></path><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"></path><circle cx="20" cy="10" r="2"></circle></svg>);
const HistoryIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M12 7v5l4 2"></path></svg>);
const BookOpen = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>);

const SunIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>);
const MoonIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>);
const AlertTriangle = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>);
const ZapIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>);
const FlameIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path></svg>);
const TrendingUpIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>);
const DownloadIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>);
const InfoIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>);
const BrainIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/>
    <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/>
    <path d="M12 5v13"/>
    <path d="M15.7 8c.7 0 1.3.4 1.6 1"/>
    <path d="M8.3 8c-.7 0-1.3.4-1.6 1"/>
    <path d="M17.5 14c.3-.4.5-.9.5-1.5"/>
    <path d="M6.5 14c-.3-.4-.5-.9-.5-1.5"/>
  </svg>
);
const DropletIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2.5c-3.5 4.5-6 8-6 11.5a6 6 0 0 0 12 0c0-3.5-2.5-7-6-11.5z" />
    <path d="M12 11v6M9 14h6" strokeWidth="1.8" />
  </svg>
);
const ShieldAlertIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    <path d="M12 8v4" />
    <path d="M12 16h.01" />
  </svg>
);

// --- Dark theme layer ---
// The UI is written in light-mode Tailwind classes. Rather than add a dark:
// variant to every class, this remaps each colour utility the app uses when
// <html> has class "dark". Anything inside .light-lock (the PNG export cards)
// is excluded so exported images stay light.
(() => {
  const tints = { // Tailwind 300 / 400 / 500 as "r,g,b"
    amber: ['252,211,77', '251,191,36', '245,158,11'], blue: ['147,197,253', '96,165,250', '59,130,246'],
    cyan: ['103,232,249', '34,211,238', '6,182,212'], emerald: ['110,231,183', '52,211,153', '16,185,129'],
    fuchsia: ['240,171,252', '232,121,249', '217,70,239'], green: ['134,239,172', '74,222,128', '34,197,94'],
    indigo: ['165,180,252', '129,140,248', '99,102,241'], lime: ['190,242,100', '163,230,53', '132,204,22'],
    orange: ['253,186,116', '251,146,60', '249,115,22'], pink: ['249,168,212', '244,114,182', '236,72,153'],
    purple: ['216,180,254', '192,132,252', '168,85,247'], red: ['252,165,165', '248,113,113', '239,68,68'],
    rose: ['253,164,175', '251,113,133', '244,63,94'], sky: ['125,211,252', '56,189,248', '14,165,233'],
    stone: ['214,211,209', '168,162,158', '120,113,108'], teal: ['94,234,212', '45,212,191', '20,184,166'],
    violet: ['196,181,253', '167,139,250', '139,92,246'],
    yellow: ['253,224,71', '250,204,21', '234,179,8'],
  };
  const neutrals = {
    'bg-white': 'background-color:#151f32', 'bg-slate-50': 'background-color:#101a2b',
    'bg-slate-50/50': 'background-color:rgba(16,26,43,.5)', 'bg-slate-100': 'background-color:#0b1220',
    'bg-slate-100/70': 'background-color:rgba(11,18,32,.7)', 'bg-slate-100/95': 'background-color:rgba(11,18,32,.95)',
    'bg-slate-200': 'background-color:#24324a', 'bg-slate-900/70': 'background-color:rgba(11,18,32,.7)',
    'text-slate-950': 'color:#f1f5f9', 'text-slate-900': 'color:#f1f5f9', 'text-slate-800': 'color:#e2e8f0', 'text-slate-700': 'color:#cbd5e1',
    'text-slate-600': 'color:#a8b4c6', 'text-slate-500': 'color:#94a3b8', 'text-slate-400': 'color:#7d8ba1',
    'text-slate-300': 'color:#4a5a73', 'text-slate-200': 'color:#33425a',
    'border-slate-100': 'border-color:#1d2940', 'border-slate-200': 'border-color:#263449',
    'border-slate-200/50': 'border-color:rgba(38,52,73,.5)', 'border-slate-300': 'border-color:#33435c',
    'border-slate-700': 'border-color:#33435c',
  };
  const hoverNeutrals = {
    'hover:bg-white': 'background-color:#1b2740', 'hover:bg-slate-50': 'background-color:#1b2740',
    'hover:bg-slate-100': 'background-color:#1f2c45', 'hover:bg-slate-300': 'background-color:#2f3e58',
    'hover:text-slate-600': 'color:#cbd5e1', 'hover:text-slate-700': 'color:#e2e8f0',
  };
  const esc = (c) => c.replace(/[:/]/g, (m) => '\\' + m);
  const rules = [];
  const add = (cls, decl, hover) => rules.push(`html.dark .${esc(cls)}${hover ? ':hover' : ''}:not(.light-lock *){${decl}}`);
  Object.entries(neutrals).forEach(([c, d]) => add(c, d));
  Object.entries(hoverNeutrals).forEach(([c, d]) => add(c, d, true));
  Object.entries(tints).forEach(([f, [c300, c400, c500]]) => {
    [['50', 0.12], ['100', 0.2], ['200', 0.28]].forEach(([shade, a]) => {
      add(`bg-${f}-${shade}`, `background-color:rgba(${c500},${a})`);
      [10, 20, 30, 40, 50, 60, 70, 80, 90].forEach((o) => add(`bg-${f}-${shade}/${o}`, `background-color:rgba(${c500},${(a * o / 100).toFixed(3)})`));
      add(`hover:bg-${f}-${shade}`, `background-color:rgba(${c500},${a + 0.06})`, true);
    });
    ['400', '500', '600'].forEach((s) => add(`text-${f}-${s}`, `color:rgb(${c400})`));
    ['700', '800', '900', '950'].forEach((s) => add(`text-${f}-${s}`, `color:rgb(${c300})`));
    ['400', '500', '600'].forEach((s) => add(`hover:text-${f}-${s}`, `color:rgb(${c300})`, true));
    ['700', '800', '900', '950'].forEach((s) => add(`hover:text-${f}-${s}`, `color:rgb(${c300})`, true));
    [['100', 0.28], ['200', 0.35], ['300', 0.45]].forEach(([s, a]) => {
      add(`border-${f}-${s}`, `border-color:rgba(${c500},${a})`);
      [40, 50, 60, 70, 80].forEach((o) => add(`border-${f}-${s}/${o}`, `border-color:rgba(${c500},${(a * o / 100).toFixed(3)})`));
      add(`hover:border-${f}-${s}`, `border-color:rgba(${c500},.6)`, true);
    });
  });
  const style = document.createElement('style');
  style.id = 'dark-theme-layer';
  style.textContent = rules.join('\n');
  document.head.appendChild(style);
})();

// =====================================================================
// Fluid data
// Every value shown comes from a label (US DailyMed / EU SmPC / Thai FDA SmPC) or is calculated from a
// formula printed in a label or in the Thai FDA register (marked "calc." in the app). Anything else is Unknown.
// Checked 14 Oct 2026.
// =====================================================================

// Salts used in the formulas: molecular weight (g/mol) and the particles each mole gives (mmol per mmol).
// Osmolarity "calc." is the sum of these particles, the same method the US labels use for their "(calc)" value.
const SALTS = {
  NaCl: { mw: 58.44, ions: { na: 1, cl: 1 }, en: 'Sodium chloride', th: 'โซเดียมคลอไรด์' },
  KCl: { mw: 74.55, ions: { k: 1, cl: 1 }, en: 'Potassium chloride', th: 'โพแทสเซียมคลอไรด์' },
  CaCl2_2H2O: { mw: 147.02, ions: { ca: 1, cl: 2 }, en: 'Calcium chloride dihydrate', th: 'แคลเซียมคลอไรด์ไดไฮเดรต' },
  MgCl2_6H2O: { mw: 203.30, ions: { mg: 1, cl: 2 }, en: 'Magnesium chloride hexahydrate', th: 'แมกนีเซียมคลอไรด์เฮกซะไฮเดรต' },
  NaAcetate_3H2O: { mw: 136.08, ions: { na: 1, acetate: 1 }, en: 'Sodium acetate trihydrate', th: 'โซเดียมอะซีเตตไตรไฮเดรต' },
  NaLactate: { mw: 112.06, ions: { na: 1, lactate: 1 }, en: 'Sodium lactate', th: 'โซเดียมแลคเตต' },
  NaGluconate: { mw: 218.14, ions: { na: 1, gluconate: 1 }, en: 'Sodium gluconate', th: 'โซเดียมกลูโคเนต' },
  DextroseH2O: { mw: 198.17, ions: { glucose: 1 }, en: 'Dextrose monohydrate (hydrous)', th: 'เดกซ์โทรสโมโนไฮเดรต' },
  DextroseAnh: { mw: 180.16, ions: { glucose: 1 }, en: 'Dextrose anhydrous', th: 'เดกซ์โทรสแอนไฮดรัส' },
  NaHCO3: { mw: 84.01, ions: { na: 1, bicarbonate: 1 }, en: 'Sodium bicarbonate', th: 'โซเดียมไบคาร์บอเนต' },
  NaOH: { mw: 40.00, ions: { na: 1 }, en: 'Sodium hydroxide', th: 'โซเดียมไฮดรอกไซด์' },
  // polymers: no ions, no osmoles in the calculation; energy is Unknown unless a label gives it
  SuccGelatin: { ions: {}, organic: true, en: 'Succinylated gelatin (modified fluid gelatin)', th: 'ซัคซินิลเจลาติน (modified fluid gelatin)' },
  HES: { ions: {}, organic: true, en: 'Hydroxyethyl starch', th: 'ไฮดรอกซีเอทิลสตาร์ช' },
  Dextran40: { ions: {}, organic: true, en: 'Dextran 40', th: 'เดกซ์แทรน 40' },
};
// mmol/L of every particle from a formula given in g/L
const ionsFromFormula = (formula) => {
  const out = {};
  formula.forEach(([salt, g]) => { const s = SALTS[salt]; Object.entries(s.ions).forEach(([ion, n]) => { out[ion] = (out[ion] || 0) + n * g * 1000 / s.mw; }); });
  out.osm = Object.values(out).reduce((a, b) => a + b, 0);
  out.dexG = formula.filter(([s]) => s.startsWith('Dextrose')).reduce((a, [, g]) => a + g, 0);
  out.dexHydrous = formula.some(([s]) => s === 'DextroseH2O');
  return out;
};
// Dextrose energy: the US labels state 3.4 kcal per gram of dextrose hydrous; no factor is given for anhydrous dextrose
const KCAL_PER_G_HYDROUS = 3.4;

// Human plasma for comparison: Myburgh & Mythen, N Engl J Med 2013, Table 1 (mmol/L; osmolarity mOsm/L)
const PLASMA = { na: [135, 145], k: [4.5, 5.0], cl: [94, 111], ca: [2.2, 2.6], mg: [0.8, 1.0], hco3: [23, 27], lactate: [1, 2], osm: [291, 291] };

// Thai FDA register: current registrations checked 14 Oct 2026. code = the register's record code (Newcode).

const HOLDERS = {
  otsuka: { en: 'Thai Otsuka Pharmaceutical Co., Ltd.', th: 'บริษัท ไทยโอซูก้า จำกัด' },
  anb: { en: 'A.N.B. Laboratories Co., Ltd.', th: 'บริษัท เอ.เอ็น.บี.ลาบอราตอรี่ จำกัด' },
  ghp: { en: 'General Hospital Products PCL', th: 'บริษัท เยเนอรัล ฮอสปิตัล โปรดัคส์ จำกัด (มหาชน)' },
  tnp: { en: 'Thai Nakorn Patana Co., Ltd.', th: 'บริษัท ไทยนครพัฒนา จำกัด' },
  able: { en: 'Able Medical Co., Ltd.', th: 'บริษัท เอเบิ้ล เมดิคอล จำกัด' },
  pharmasant: { en: 'Pharmasant Laboratories Co., Ltd.', th: 'บริษัท ฟาร์มาสันต์ แล็บบอราตอรี่ส์ จำกัด' },
  innova: { en: 'Pharma Innova Co., Ltd.', th: 'บริษัท ฟาร์ม่า อินโนวา จำกัด' },
  starlab: { en: 'Starlab Co., Ltd.', th: 'บริษัท สตาร์แล็บ จำกัด' },
  bbraun: { en: 'B. Braun (Thailand) Ltd.', th: 'บริษัท บี.บราวน์ (ประเทศไทย) จำกัด' },
  grifols: { en: 'Grifols (Thailand) Ltd.', th: 'บริษัท กริโฟลส์ (ประเทศไทย) จำกัด' },
  takeda: { en: 'Takeda (Thailand) Ltd.', th: 'บริษัท ทาเคดา (ประเทศไทย) จำกัด' },
  zuellig: { en: 'Zuellig Pharma Ltd.', th: 'บริษัท ซิลลิค ฟาร์มา จำกัด' },
  scharoen: { en: 'S. Charoen Bhaesaj Trading Co., Ltd.', th: 'บริษัท ส.เจริญเภสัชเทรดดิ้ง จำกัด' },
  trcs: { en: 'Thai Red Cross Society', th: 'สภากาชาดไทย' },
  biogenetech: { en: 'Biogenetech Co., Ltd.', th: 'บริษัท ไบโอจีนีเทค จำกัด' },
  atlantic: { en: 'Atlantic Laboratories Corporation Ltd.', th: 'บริษัทโรงงานเภสัชกรรม แอตแลนติค จำกัด' },
  fresenius: { en: 'Fresenius Kabi (Thailand) Ltd.', th: 'บริษัท เฟรเซนีอุส คาบี (ไทยแลนด์) จำกัด' },
};
const TH_REG = {
  '1A 1427/30': ['U1DR1A1022300142711C', 'NSS 0.9% Sodium Chloride Injection', 'tnp'],
  '1A 424/28': ['U1DR1A1022280042411C', 'Solution of Isotonic Sodium Chloride', 'anb'],
  '1A 28/68': ['U1DR1A1022680002811C', '0.9% Sodium Chloride Injection', 'able'],
  '1A 215/63': ['U1DR1A1022630021511C', 'NSS 0.9% Sodium Chloride Injection', 'pharmasant'],
  '1A 60/33': ['U1DR1A1022330006011C', '0.45% Sodium Chloride Injection B.P.', 'otsuka'],
  '1A 137/32': ['U1DR1A1022320013711C', 'NSS1/2 0.45% Sodium Chloride Injection', 'tnp'],
  '1A 115/27': ['U1DR1A1022270011511C', 'Sodium Chloride 0.45%', 'ghp'],
  '1A 2412/28': ['U1DR1A1022280241211C', 'Sodium Chloride 3%', 'ghp'],
  '1A 337/56': ['U1DR1A1022560033711C', '3% Sodium Chloride', 'innova'],
  '1A 1988/30': ['U1DR1A1022300198811C', '5% Dextrose Injection U.S.P. D-5-W', 'otsuka'],
  '1A 1174/29': ['U1DR1A1022290117411C', 'Dextrose 5% in Water', 'ghp'],
  '1A 1486/30': ['U1DR1A1022300148611C', 'D5W 5% Dextrose Injection', 'tnp'],
  '1A 423/28': ['U1DR1A1022280042311C', 'Solution of Dextrose 5% in Distilled Water', 'anb'],
  '1A 1102/30': ['U1DR1A1022300110211C', 'Dextrose Injection U.S.P. (D-10-W)', 'otsuka'],
  '1A 1175/29': ['U1DR1A1022290117511C', 'Dextrose 10% in Water', 'ghp'],
  '1A 1487/30': ['U1DR1A1022300148711C', 'D10W 10% Dextrose Injection', 'tnp'],
  '1A 348/28': ['U1DR1A1022280034811C', 'Solution of Dextrose 10% in Distilled Water', 'anb'],
  '2A 431/30': ['U1DR2A1022300043111C', 'Dextrose and Sodium Chloride Injection U.S.P. D-5-S', 'otsuka'],
  '2A 486/30': ['U1DR2A1022300048611C', 'D5S 5% Dextrose and 0.9% Sodium Chloride Injection', 'tnp'],
  '2A 118/29': ['U1DR2A1022290011811C', 'Dextrose 5% in Saline 0.9%', 'ghp'],
  '2A 1017/27': ['U1DR2A1022270101711C', 'Solution of Dextrose 5% in Normal-Saline 0.9%', 'anb'],
  '2C 22/51': ['U1DR2C1022510002211C', '5% Dextrose in 0.9% Sodium Chloride', 'starlab'],
  '2A 430/30': ['U1DR2A1022300043011C', 'Dextrose and Sodium Chloride Injection U.S.P. D-5-1/2S', 'otsuka'],
  '2A 485/30': ['U1DR2A1022300048511C', 'D5-1/2S 5% Dextrose and 0.45% Sodium Chloride Injection', 'tnp'],
  '2A 116/29': ['U1DR2A1022290011611C', 'Dextrose 5% in 1/2 Str. Saline', 'ghp'],
  '2A 45/26': ['U1DR2A1022260004511C', 'Dextrose 5% in 1/2 Normal Saline', 'anb'],
  '2C 20/51': ['U1DR2C1022510002011C', '5% Dextrose in 0.45% Sodium Chloride', 'starlab'],
  '2A 429/30': ['U1DR2A1022300042911C', 'Dextrose and Sodium Chloride Injection U.S.P. D-5-1/3 S', 'otsuka'],
  '2A 120/29': ['U1DR2A1022290012011C', 'Dextrose 5% in 1/3 Str. Saline', 'ghp'],
  '2A 42/26': ['U1DR2A1022260004211C', 'Dextrose 5% in 1/3 Normal Saline', 'anb'],
  '2A 428/30': ['U1DR2A1022300042811C', 'Dextrose and Sodium Chloride Injection U.S.P. D-5-1/4S', 'otsuka'],
  '2A 117/29': ['U1DR2A1022290011711C', 'Dextrose 5% in 1/4 Str. Saline', 'ghp'],
  '2A 1/26': ['U1DR2A1022260000111C', 'D5-1/5S 5% Dextrose and 0.18% Sodium Chloride Injection', 'tnp'],
  '2A 324/27': ['U1DR2A1022270032411C', 'Dextrose 5% in 1/5 Str. Saline', 'ghp'],
  '2A 41/68': ['U1DR2A1022680004111C', '20 mEq KCl in D-5-1/2S (0.15% KCl in 5% Dextrose and 0.45% NaCl)', 'otsuka'],
  '2A 42/68': ['U1DR2A1022680004211C', '40 mEq KCl in D-5-1/2S (0.3% KCl in 5% Dextrose and 0.45% NaCl)', 'otsuka'],
  '2A 646/30': ['U1DR2A1022300064611C', "Lactated Ringer's Injection U.S.P.", 'otsuka'],
  '2A 190/27': ['U1DR2A1022270019011C', "Lactated Ringer's Injection", 'anb'],
  '2A 212/27': ['U1DR2A1022270021211C', "Lactated Ringer's", 'ghp'],
  '2A 488/30': ['U1DR2A1022300048811C', "LRI Lactated Ringer's Injection", 'tnp'],
  '2A 15222/63': ['U1DR2A1022631522211C', "Lactated Ringer's Injection USP", 'able'],
  '2C 18/51': ['U1DR2C1022510001811C', "Lactated Ringer's Solution", 'starlab'],
  '2A 352/28': ['U1DR2A1022280035211C', "Acetar (Acetate Ringer's Injection)", 'otsuka'],
  '2A 304/32': ['U1DR2A1022320030411C', "Acetate Ringer's Injection", 'anb'],
  '2A 158/34': ['U1DR2A1022340015811C', "ARI (Acetate Ringer's Injection)", 'tnp'],
  '2A 15221/63': ['U1DR2A1022631522111C', "Acetate Ringer's Injection", 'able'],
  '2A 289/28': ['U1DR2A1022280028911C', "Acetar-5 (Dextrose 5% in Acetate Ringer's Injection)", 'otsuka'],
  '2A 604/31': ['U1DR2A1022310060411C', "ARI-5 5% Dextrose in Acetated Ringer's Injection", 'tnp'],
  '2C 21/51': ['U1DR2C1022510002111C', "5% Dextrose in Acetated Ringer's", 'starlab'],
  '2A 15082/66 (NG)': ['U1DR2A1052661508211C', 'TOP Balance Salt Solution (Multiple Electrolyte Injection Type 1)', 'otsuka'],
  '2C 16/53': ['U1DR2C1022530001611C', 'Sterofundin ISO', 'bbraun'],
};
// Every record listed on a card was opened on 14 Oct 2026: its formula field matches the card's formula.
// Albumin and mannitol records (searched and opened 19 Oct 2026; formula field matches the strength on each card)
Object.assign(TH_REG, {
  '1C 374/47': ['U1DR1C1042470037411C', 'Human Albumin Grifols 5%', 'grifols'],
  '1C 15/63 (B)': ['U1DR1C1042630001511C', 'Flexbumin 20%, Albumin (Human), USP, 20% Solution', 'takeda'],
  '1C 13/65 (B)': ['U1DR1C1042650001311C', 'Human Albumin 200 g/L Takeda', 'takeda'],
  '1C 375/47': ['U1DR1C1042470037511C', 'Human Albumin Grifols 20%', 'grifols'],
  '1C 10/64 (B)': ['U1DR1C1042640001011C', 'Human Albumin 20% Behring, Low Salt', 'zuellig'],
  '1C 13/55 (B)': ['U1DR1C1042550001311C', 'Albumin Inj. 20% - GCC', 'scharoen'],
  '1A 4/59 (B)': ['U1DR1A1042590000411C', 'Albumin 20 TRCS', 'trcs'],
  '1C 99/46': ['U1DR1C1042460009911C', 'Uman Albumin 200 g/L', 'biogenetech'],
  '1C 14/63 (B)': ['U1DR1C1042630001411C', 'Flexbumin 25%, Albumin (Human), USP, 25% Solution', 'takeda'],
  '1C 18/63 (B)': ['U1DR1C1042630001811C', 'Albuminar-25', 'zuellig'],
  '1C 100/46': ['U1DR1C1042460010011C', 'Uman Albumin 250 g/L', 'biogenetech'],
  '1A 309/30': ['U1DR1A1022300030911C', 'Mannitol Injection (B.P.) 20%', 'otsuka'],
  '1A 552/33': ['U1DR1A1022330055211C', 'Mannitol 20% A.N.B.', 'anb'],
});
const thRecordUrl = (code) => 'https://pertento.fda.moph.go.th/FDA_INFORMATION_DRUG/Home/Public_Information_Drug?Newcode=' + code;

// Sources for values (label = values printed on that document)
const SOURCES = {
  usNaCl09: { cite: '0.9% Sodium Chloride Injection USP (VIAFLO), Baxter, US label (DailyMed)', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=958d35f0-6834-43be-a700-fa58f38b4c19' },
  usNaCl045: { cite: '0.45% and 0.9% Sodium Chloride Injection USP (VIAFLEX), Baxter, US label (DailyMed)', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=14d1173d-d43c-4e7e-a945-35a5d612da19' },
  usNaCl3: { cite: '3% and 5% Sodium Chloride Injection USP, Baxter, US label (DailyMed)', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=181705c7-40e4-4d7d-b9ea-ada99380e7a9' },
  usDex: { cite: 'Dextrose Injection 5% and 10% USP (VIAFLEX Plus), Baxter, US label (DailyMed)', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3bb406a9-f5cb-403a-b1bb-5c4facbea3d5' },
  usDexNaCl: { cite: 'Dextrose and Sodium Chloride Injection USP, Baxter, US label (DailyMed)', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dcbf1907-1841-4afc-ab5d-a9893a2d7256' },
  usKDexNaCl: { cite: 'Potassium Chloride in 5% Dextrose and Sodium Chloride Injection USP, Baxter, US label (DailyMed)', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c553fed1-3de5-4826-8eff-633b5923bf0b' },
  usD50: { cite: '50% Dextrose Injection USP, Hospira, US label (DailyMed)', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4ed365da-4e62-4329-c1b9-c197ab4fb6e1' },
  usKNaCl: { cite: 'Potassium Chloride in Sodium Chloride Injection USP, Baxter, US label (DailyMed)', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=becc7410-0a25-49f5-b0c3-240078479dc8' },
  usD5LR: { cite: "Lactated Ringer's and Dextrose (5%) Injection USP, Baxter, US label (DailyMed)", url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6acc9f96-7088-45a7-b48f-1a861e3467ab' },
  usRinger: { cite: "Ringer's Injection USP, B. Braun, US label (DailyMed)", url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01721071-af03-4894-95c1-10b8bc64b888' },
  usHco3: { cite: 'Sodium Bicarbonate Injection USP, Civica, US label (DailyMed)', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3737e5e5-2296-4a3d-b8f1-dfea1eff1927' },
  usHco75: { cite: 'Sodium Bicarbonate Injection USP 7.5% (Abboject syringe), Hospira/Pfizer, US label', url: 'https://www.pfizermedical.com/sodium-bicarbonate-1/storage-handling' },
  ukGelo: { cite: 'Gelofusine Ecobag, B. Braun, Summary of Product Characteristics (emc, revised 20 Jan 2021)', url: 'https://www.medicines.org.uk/emc/product/15140/smpc' },
  nzVoluven: { cite: 'Voluven 6% solution for infusion, Fresenius Kabi, New Zealand Data Sheet (Medsafe, September 2021)', url: 'https://medsafe.govt.nz/profs/Datasheet/v/Voluveninf.pdf' },
  usLMD: { cite: '10% LMD in 0.9% Sodium Chloride Injection (dextran 40), Hospira, US label (Pfizer, revised 10/2018)', url: 'https://labeling.pfizer.com/ShowLabeling.aspx?id=5407' },
  usLR: { cite: "Lactated Ringer's Injection USP, Baxter, US label (DailyMed)", url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dad7735c-709b-40ea-ab7a-15577e24a966' },
  usPL: { cite: 'PLASMA-LYTE A Injection pH 7.4, Baxter, US label (DailyMed)', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6ec9e61c-2c26-402f-8604-f446b2e34058' },
  usAlb5: { cite: 'FLEXBUMIN 5% (Albumin [Human]), Takeda, US label (DailyMed)', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=79094f4e-5f5c-44d6-b563-d6078eafe83a' },
  usAlb: { cite: 'FLEXBUMIN 20% (Albumin [Human]), Takeda, US label (DailyMed)', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=98b96ee2-86d2-4056-bdda-4d75d72d891f' },
  usAlb25: { cite: 'FLEXBUMIN 25% (Albumin [Human]), Takeda, US label (DailyMed)', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bdb4e167-27a2-4b50-b245-43df9cd535cb' },
  usMan: { cite: 'OSMITROL (Mannitol Injection USP), Baxter, US label (DailyMed)', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0d914965-7001-45cb-ba51-d7c5964b05bc' },
  thTopBal: { cite: 'TOP Balance Salt Solution, Summary of Product Characteristics, Thai FDA (Thai Otsuka)', url: 'https://ndi.fda.moph.go.th/uploads/drug_detail_corporation/doc/word/1163/09c51bdacb089726f3a2afb88373528e-a1.pdf' },
  thAcetRinger: { cite: "Acetate Ringer's Injection (Able Medical, 2A 15221/63), Summary of Product Characteristic, Thai FDA", url: 'https://ndi.fda.moph.go.th/uploads/drug_detail_corporation/doc/word/1279/f3f314f0cf93470bd742dd647f331448-a1.pdf' },
  euSterofundin: { cite: 'Sterofundin ISO, Summary of Product Characteristics, B. Braun (Medicines Evaluation Board, Netherlands)', url: 'https://www.geneesmiddeleninformatiebank.nl/smpc/h27041_smpc.pdf' },
  thReg: { cite: 'Thai FDA drug register (pertento.fda.moph.go.th), searched 14 Oct 2026', url: 'https://pertento.fda.moph.go.th/FDA_SEARCH_DRUG/SEARCH_DRUG/FRM_SEARCH_DRUG.aspx' },
};

// family: saline | balanced | dextrose | dexsaline | hypertonic
// formula: g/L (from the label or the Thai register record named in formulaSrc)
// label: values printed on labelSrc (na, k, cl, ca, mg in mmol/L; osm mOsm/L; kcal per litre; ph text)
// labelMEq: calcium / magnesium as the label prints them (mEq/L), for the detail view
const FLUIDS = [
  { id: 'nss', short: 'NSS', name: { en: '0.9% NaCl (Normal saline)', th: '0.9% NaCl (นอร์มัลซาไลน์)' }, family: 'saline',
    aliases: ['normal saline', 'nss', 'ns', '0.9%', 'sodium chloride', 'น้ำเกลือ', 'นอร์มัล'],
    formula: [['NaCl', 9]], formulaSrc: 'usNaCl09',
    label: { na: 154, cl: 154, osm: 308, ph: '5.0 (4.5–7.0)' }, labelSrc: 'usNaCl09',
    thai: ['1A 1427/30', '1A 424/28', '1A 28/68', '1A 215/63'] },
  { id: 'half', short: 'NSS/2', name: { en: '0.45% NaCl (Half-normal saline)', th: '0.45% NaCl (ครึ่งนอร์มัลซาไลน์)' }, family: 'saline',
    aliases: ['n/2', 'nss/2', '1/2 nss', 'half normal', '0.45%', 'น้ำเกลือครึ่ง'],
    formula: [['NaCl', 4.5]], formulaSrc: 'usNaCl045',
    label: { na: 77, cl: 77, osm: 154, ph: '5.0 (4.5–7.0)' }, labelSrc: 'usNaCl045',
    thai: ['1A 60/33', '1A 137/32', '1A 115/27'] },
  { id: 'nacl3', short: '3% NaCl', name: { en: '3% NaCl (Hypertonic saline)', th: '3% NaCl (น้ำเกลือเข้มข้น)' }, family: 'hypertonic',
    aliases: ['3%', 'hypertonic saline', 'hts', 'น้ำเกลือเข้มข้น'],
    formula: [['NaCl', 30]], formulaSrc: 'usNaCl3',
    label: { na: 513, cl: 513, osm: 1027, ph: '5.0 (4.5–7.0)' }, labelSrc: 'usNaCl3',
    thai: ['1A 2412/28', '1A 337/56'] },
  { id: 'd5w', short: '5%D/W', name: { en: '5% Dextrose in water', th: '5% เดกซ์โทรสในน้ำ' }, family: 'dextrose',
    aliases: ['d5w', '5%dw', '5% d/w', 'dextrose', 'glucose', 'd-5-w', 'น้ำตาล'],
    formula: [['DextroseH2O', 50]], formulaSrc: 'usDex',
    label: { osm: 252, kcal: 170, ph: '4.0 (3.2–6.5)' }, labelSrc: 'usDex',
    thai: ['1A 1988/30', '1A 1174/29', '1A 1486/30', '1A 423/28'] },
  { id: 'd10w', short: '10%D/W', name: { en: '10% Dextrose in water', th: '10% เดกซ์โทรสในน้ำ' }, family: 'dextrose',
    aliases: ['d10w', '10%dw', '10% d/w', 'dextrose', 'glucose', 'd-10-w'],
    formula: [['DextroseH2O', 100]], formulaSrc: 'usDex',
    label: { osm: 505, kcal: 340, ph: '4.0 (3.2–6.5)' }, labelSrc: 'usDex',
    thai: ['1A 1102/30', '1A 1175/29', '1A 1487/30', '1A 348/28'] },
  { id: 'd5s', short: '5%D/NSS', name: { en: '5% Dextrose in 0.9% NaCl', th: '5% เดกซ์โทรสใน 0.9% NaCl' }, family: 'dexsaline',
    aliases: ['dnss', '5%dnss', 'd5ns', 'd5s', 'd-5-s', 'd/nss'],
    formula: [['DextroseH2O', 50], ['NaCl', 9]], formulaSrc: 'usDexNaCl',
    label: { na: 154, cl: 154, osm: 560, kcal: 170, ph: '4.0 (3.2–6.5)' }, labelSrc: 'usDexNaCl',
    thai: ['2A 431/30', '2A 486/30', '2A 118/29', '2A 1017/27', '2C 22/51'] },
  { id: 'd5s2', short: '5%D/N/2', name: { en: '5% Dextrose in 0.45% NaCl', th: '5% เดกซ์โทรสใน 0.45% NaCl' }, family: 'dexsaline',
    aliases: ['dn/2', '5%dn/2', 'd5n/2', 'd5 1/2ns', 'd5s/2', 'd-5-1/2s', 'd/n/2', '5%d/nss/2'],
    formula: [['DextroseH2O', 50], ['NaCl', 4.5]], formulaSrc: 'usDexNaCl',
    label: { na: 77, cl: 77, osm: 406, kcal: 170, ph: '4.0 (3.2–6.5)' }, labelSrc: 'usDexNaCl',
    thai: ['2A 430/30', '2A 485/30', '2A 116/29', '2A 45/26', '2C 20/51'] },
  { id: 'd5s2k20', short: '5%D/N/2 + KCl 20', name: { en: '5% Dextrose in 0.45% NaCl with KCl 20 mmol/L', th: '5% เดกซ์โทรสใน 0.45% NaCl + KCl 20 mmol/L' }, family: 'dexsaline',
    aliases: ['kcl', 'potassium', 'd5n/2 kcl', 'maintenance', '20 meq'],
    formula: [['DextroseH2O', 50], ['NaCl', 4.5], ['KCl', 1.5]], formulaSrc: 'usKDexNaCl',
    label: { na: 77, k: 20, cl: 97, osm: 447, kcal: 170, ph: '4.5 (3.5–6.5)' }, labelSrc: 'usKDexNaCl',
    thai: ['2A 41/68'] },
  { id: 'd5s2k40', short: '5%D/N/2 + KCl 40', name: { en: '5% Dextrose in 0.45% NaCl with KCl 40 mmol/L', th: '5% เดกซ์โทรสใน 0.45% NaCl + KCl 40 mmol/L' }, family: 'dexsaline',
    aliases: ['kcl', 'potassium', 'd5n/2 kcl', '40 meq'],
    formula: [['DextroseH2O', 50], ['NaCl', 4.5], ['KCl', 3]], formulaSrc: 'usKDexNaCl',
    label: { na: 77, k: 40, cl: 117, osm: 487, kcal: 170, ph: '4.5 (3.5–6.5)' }, labelSrc: 'usKDexNaCl',
    thai: ['2A 42/68'] },
  // Thai 1/3 saline is 0.3% NaCl (Thai Otsuka register record); the US product is 0.33%, so values are calculated
  { id: 'd5s3', short: '5%D/N/3', name: { en: '5% Dextrose in 0.3% NaCl', th: '5% เดกซ์โทรสใน 0.3% NaCl' }, family: 'dexsaline',
    aliases: ['dn/3', '5%dn/3', 'd5n/3', 'd-5-1/3s', 'd/n/3', '1/3'],
    formula: [['DextroseH2O', 50], ['NaCl', 3]], formulaSrc: 'thReg', formulaReg: '2A 429/30',
    label: {}, labelSrc: null,
    thai: ['2A 429/30', '2A 120/29', '2A 42/26'] },
  { id: 'd5s4', short: '5%D/N/4', name: { en: '5% Dextrose in 0.225% NaCl', th: '5% เดกซ์โทรสใน 0.225% NaCl' }, family: 'dexsaline',
    aliases: ['dn/4', '5%dn/4', 'd5n/4', 'd-5-1/4s', 'd/n/4', '1/4'],
    formula: [['DextroseH2O', 50], ['NaCl', 2.25]], formulaSrc: 'thReg', formulaReg: '2A 428/30',
    label: {}, labelSrc: null,
    thai: ['2A 428/30', '2A 117/29'] },
  { id: 'd5s5', short: '5%D/N/5', name: { en: '5% Dextrose in 0.18% NaCl', th: '5% เดกซ์โทรสใน 0.18% NaCl' }, family: 'dexsaline',
    aliases: ['dn/5', '5%dn/5', 'd5n/5', 'd5-1/5s', 'd/n/5', '1/5', '0.18%'],
    formula: [['DextroseH2O', 50], ['NaCl', 1.8]], formulaSrc: 'thReg', formulaReg: '2A 1/26',
    label: {}, labelSrc: null,
    thai: ['2A 1/26', '2A 324/27'] },
  { id: 'lrs', short: 'LRS', name: { en: "Lactated Ringer's (Hartmann's)", th: "แลคเตตริงเกอร์ (Hartmann's)" }, family: 'balanced',
    aliases: ['rls', 'lrs', 'rl', 'ringer lactate', "ringer's lactate", 'hartmann', 'compound sodium lactate', 'lri'],
    formula: [['NaCl', 6], ['NaLactate', 3.1], ['KCl', 0.3], ['CaCl2_2H2O', 0.2]], formulaSrc: 'usLR',
    label: { na: 130, k: 4, ca: 1.35, cl: 109, lactate: 28, osm: 273, kcal: 9, ph: '6.5 (6.0–7.5)' }, labelSrc: 'usLR', labelMEq: { ca: 2.7 },
    thai: ['2A 646/30', '2A 190/27', '2A 212/27', '2A 488/30', '2A 15222/63', '2C 18/51'] },
  { id: 'acetar', short: 'Acetar', name: { en: "Acetar (Ringer's acetate)", th: 'อะซีตาร์ (Ringer\'s acetate)' }, family: 'balanced',
    aliases: ['acetar', 'ars', 'ari', "ringer's acetate", 'acetate ringer', 'ringer acetate', 'acetated ringer'],
    formula: [['NaCl', 6], ['NaAcetate_3H2O', 3.8], ['KCl', 0.3], ['CaCl2_2H2O', 0.2]], formulaSrc: 'thReg', formulaReg: '2A 352/28',
    label: {}, labelSrc: null, phOther: { ph: '6.0–7.5', src: 'thAcetRinger' },
    thai: ['2A 352/28', '2A 304/32', '2A 158/34', '2A 15221/63'] },
  { id: 'acetar5', short: 'Acetar-5', name: { en: "Acetar-5 (5% Dextrose in Ringer's acetate)", th: 'อะซีตาร์-5 (5% เดกซ์โทรสใน Ringer\'s acetate)' }, family: 'balanced',
    aliases: ['acetar-5', 'acetar 5', 'ari-5', 'dextrose acetate ringer', 'd5 ringer acetate'],
    formula: [['NaCl', 6], ['NaAcetate_3H2O', 3.8], ['KCl', 0.3], ['CaCl2_2H2O', 0.2], ['DextroseAnh', 50]], formulaSrc: 'thReg', formulaReg: '2A 289/28',
    label: {}, labelSrc: null,
    thai: ['2A 289/28'], thNote: 'acetar5Other' },
  { id: 'topbal', short: 'Top Balance', name: { en: 'TOP Balance (Multiple electrolytes, type 1)', th: 'ท็อปบาลานซ์ (Multiple electrolytes, type 1)' }, family: 'balanced',
    aliases: ['top balance', 'topbalance', 'multiple electrolyte', 'plasmalyte', 'plasma-lyte'],
    formula: [['NaCl', 5.26], ['NaGluconate', 5.02], ['NaAcetate_3H2O', 3.68], ['KCl', 0.37], ['MgCl2_6H2O', 0.30]], formulaSrc: 'thTopBal',
    label: { na: 140, k: 5, mg: 1.5, cl: 98, acetate: 27, gluconate: 23 }, labelSrc: 'thTopBal', labelMEq: { mg: 3 },
    sameAs: 'pla',
    thai: ['2A 15082/66 (NG)'] },
  { id: 'sterofundin', short: 'Sterofundin ISO', name: { en: 'Sterofundin ISO', th: 'สเตอโรฟุนดิน ไอเอสโอ (Sterofundin ISO)' }, family: 'balanced',
    aliases: ['sterofundin', 'b. braun', 'bbraun', 'malate'],
    formula: null, formulaSrc: 'euSterofundin',
    label: { na: 145, k: 4, ca: 2.5, mg: 1, cl: 127, acetate: 24, malate: 5, osm: 309, ph: '5.1–5.9' }, labelSrc: 'euSterofundin',
    thai: ['2C 16/53'], thNote: 'sterofundinMg' },
  { id: 'pla', short: 'Plasma-Lyte A', name: { en: 'Plasma-Lyte A (pH 7.4)', th: 'พลาสมาไลท์ เอ (Plasma-Lyte A)' }, family: 'balanced',
    aliases: ['plasma-lyte', 'plasmalyte', 'pla', 'multiple electrolyte', 'baxter'],
    formula: [['NaCl', 5.26], ['NaGluconate', 5.02], ['NaAcetate_3H2O', 3.68], ['KCl', 0.37], ['MgCl2_6H2O', 0.30]], formulaSrc: 'usPL',
    label: { na: 140, k: 5, mg: 1.5, cl: 98, acetate: 27, gluconate: 23, osm: 294, kcal: 21, ph: '7.4 (6.5–8.0)' }, labelSrc: 'usPL', labelMEq: { mg: 3 },
    thai: [] },
  { id: 'alb5', short: 'Albumin 5%', name: { en: 'Human Albumin 5% (50 g/L)', th: 'ฮิวแมน อัลบูมิน 5% (50 ก./ล.)' }, family: 'colloid',
    aliases: ['albumin 5%', 'human albumin 5%', '5% albumin', 'alb5', 'has 5%', 'colloid', 'iso-oncotic', 'อัลบูมิน 5%', 'อัลบูมิน 5'],
    formula: null, formulaSrc: 'usAlb5',
    label: { na: 145 }, labelSrc: 'usAlb5', labelMEq: { na: '145 ± 15' },
    thai: ['1C 374/47'] },
  { id: 'alb20', short: 'Albumin 20%', name: { en: 'Human Albumin 20% (200 g/L)', th: 'ฮิวแมน อัลบูมิน 20% (200 ก./ล.)' }, family: 'colloid',
    aliases: ['albumin', 'human albumin', 'alb', 'colloid', '20% albumin', 'has', 'อัลบูมิน'],
    formula: null, formulaSrc: 'usAlb',
    label: { na: 145 }, labelSrc: 'usAlb', labelMEq: { na: '145 ± 15' },
    thai: ['1C 15/63 (B)', '1C 13/65 (B)', '1C 375/47', '1C 10/64 (B)', '1C 13/55 (B)', '1A 4/59 (B)', '1C 99/46'] },
  { id: 'alb25', short: 'Albumin 25%', name: { en: 'Human Albumin 25% (250 g/L)', th: 'ฮิวแมน อัลบูมิน 25% (250 ก./ล.)' }, family: 'colloid',
    aliases: ['albumin 25%', 'human albumin 25%', '25% albumin', 'alb25', 'has 25%', 'colloid', 'hyperoncotic', 'salt poor albumin', 'อัลบูมิน 25%', 'อัลบูมิน 25'],
    formula: null, formulaSrc: 'usAlb25',
    label: { na: 145 }, labelSrc: 'usAlb25', labelMEq: { na: '145 ± 15' },
    thai: ['1C 14/63 (B)', '1C 18/63 (B)', '1C 100/46'] },
  { id: 'man20', short: 'Mannitol 20%', name: { en: 'Mannitol 20% (200 g/L)', th: 'แมนนิทอล 20% (200 ก./ล.)' }, family: 'hypertonic',
    aliases: ['mannitol', 'osmitrol', 'osmotic diuretic', '20% mannitol', 'แมนนิทอล'],
    formula: null, formulaSrc: 'usMan',
    label: { na: 0, k: 0, cl: 0, osm: 1098, ph: '5.0 (4.5–7.0)' }, labelSrc: 'usMan',
    thai: ['1A 309/30', '1A 552/33'], thNote: 'man20Otsuka' },
  { id: 'd50', short: '50%D/W', name: { en: "50% Dextrose in water", th: "50% เดกซ์โทรสในน้ำ" }, family: 'dextrose',
    aliases: ['d50','d50w','50% dextrose','dextrose 50','glucose 50','hypoglycaemia','hypoglycemia','เดกซ์โทรส 50'],
    formula: [['DextroseH2O', 500]], formulaSrc: 'thReg', formulaReg: '1A 39/55',
    label: { osm: 2530, ph: '3.2–6.5' }, labelSrc: 'usD50',
    thai: ['1A 39/55', '1A 110/66', '1A 1394/29', '1C 62/51'] },
  { id: 'd20', short: '20%D/W', name: { en: "20% Dextrose in water", th: "20% เดกซ์โทรสในน้ำ" }, family: 'dextrose',
    aliases: ['d20','d20w','20% dextrose','dextrose 20','glucose 20','เดกซ์โทรส 20'],
    formula: [['DextroseAnh', 200]], formulaSrc: 'thReg', formulaReg: '1A 120/55',
    label: {}, labelSrc: null,
    thai: [], thPast: ['1A 120/55'] },
  { id: 'nsskcl20', short: 'NSS + KCl 20', name: { en: "0.9% NaCl with KCl 20 mmol/L", th: "0.9% NaCl + KCl 20 mmol/L" }, family: 'saline',
    aliases: ['nss kcl','kcl','potassium','normal saline potassium','20 meq','0.15% kcl'],
    formula: [['NaCl', 9], ['KCl', 1.5]], formulaSrc: 'thReg', formulaReg: '2A 329/41',
    label: { osm: 348, ph: '5.5 (3.5–6.5)' }, labelSrc: 'usKNaCl',
    thai: ['2A 329/41'] },
  { id: 'nsskcl40', short: 'NSS + KCl 40', name: { en: "0.9% NaCl with KCl 40 mmol/L", th: "0.9% NaCl + KCl 40 mmol/L" }, family: 'saline',
    aliases: ['nss kcl','kcl','potassium','normal saline potassium','40 meq','0.3% kcl'],
    formula: [['NaCl', 9], ['KCl', 3]], formulaSrc: 'usKNaCl',
    label: { osm: 388, ph: '5.5 (3.5–6.5)' }, labelSrc: 'usKNaCl',
    thai: [] },
  { id: 'd5nsk20', short: '5%D/NSS + KCl 20', name: { en: "5% Dextrose in 0.9% NaCl with KCl 20 mmol/L", th: "5% เดกซ์โทรสใน 0.9% NaCl + KCl 20 mmol/L" }, family: 'dexsaline',
    aliases: ['d5ns kcl','kcl','potassium','20 meq','maintenance'],
    formula: [['DextroseH2O', 50], ['NaCl', 9], ['KCl', 1.5]], formulaSrc: 'usKDexNaCl',
    label: { osm: 601, kcal: 170, ph: '4.5 (3.5–6.5)' }, labelSrc: 'usKDexNaCl',
    thai: [] },
  { id: 'd5lr', short: '5%D/LRS', name: { en: "5% Dextrose in lactated Ringer's", th: "5% เดกซ์โทรสในแลคเตตริงเกอร์" }, family: 'balanced',
    aliases: ['d5lr','d5lrs','dextrose lactated ringer','dextrose hartmann','lrs dextrose'],
    formula: [['DextroseH2O', 50], ['NaCl', 6], ['NaLactate', 3.1], ['KCl', 0.3], ['CaCl2_2H2O', 0.2]], formulaSrc: 'usD5LR',
    label: { osm: 525, kcal: 180, ph: '5.0 (4.0–6.5)' }, labelSrc: 'usD5LR',
    thai: ['2A 79/50'] },
  { id: 'ringer', short: "Ringer's", name: { en: "Ringer's solution (sodium, potassium and calcium chloride)", th: "ริงเกอร์ (Ringer's solution)" }, family: 'saline',
    aliases: ['ringer','ringers','ringer solution','no lactate'],
    formula: [['NaCl', 8.6], ['KCl', 0.3], ['CaCl2_2H2O', 0.33]], formulaSrc: 'usRinger',
    label: { osm: 310, ph: '5.8 (5.0–7.5)' }, labelSrc: 'usRinger',
    thai: [], thPast: ['2A 44/28'] },
  { id: 'd10s', short: '10%D/NSS', name: { en: "10% Dextrose in 0.9% NaCl", th: "10% เดกซ์โทรสใน 0.9% NaCl" }, family: 'dexsaline',
    aliases: ['d10ns','d10s','d10 ns','dextrose 10 saline'],
    formula: [['DextroseH2O', 100], ['NaCl', 9]], formulaSrc: 'thReg', formulaReg: '2A 487/30',
    label: {}, labelSrc: null,
    thai: ['2A 487/30'] },
  { id: 'hco84', short: 'NaHCO3 8.4%', name: { en: "Sodium bicarbonate 8.4% (1 mmol/mL)", th: "โซเดียมไบคาร์บอเนต 8.4% (1 mmol/mL)" }, family: 'alkali',
    aliases: ['bicarb','bicarbonate','nahco3','8.4','sodium bicarb','ไบคาร์บอเนต'],
    formula: [['NaHCO3', 84]], formulaSrc: 'thReg', formulaReg: '1A 169/26',
    label: { ph: '≈ 8' }, labelSrc: 'usHco3',
    thai: ['1A 169/26'] },
  { id: 'hco75', short: 'NaHCO3 7.5%', name: { en: "Sodium bicarbonate 7.5% (0.9 mmol/mL)", th: "โซเดียมไบคาร์บอเนต 7.5% (0.9 mmol/mL)" }, family: 'alkali',
    aliases: ['bicarb','bicarbonate','nahco3','7.5','sodium bicarb','ไบคาร์บอเนต'],
    formula: [['NaHCO3', 75]], formulaSrc: 'thReg', formulaReg: '1A 22/26',
    label: { ph: '8.0 (7.0–8.5)' }, labelSrc: 'usHco75',
    thai: ['1A 22/26'] },
  { id: 'hco126', short: 'NaHCO3 1.26%', name: { en: "Sodium bicarbonate 1.26% (150 mmol/L)", th: "โซเดียมไบคาร์บอเนต 1.26% (150 mmol/L)" }, family: 'alkali',
    aliases: ['bicarb','bicarbonate','nahco3','1.26','isotonic bicarbonate','ไบคาร์บอเนต'],
    formula: [['NaHCO3', 12.6]], formulaSrc: 'dmd',
    label: {}, labelSrc: null,
    thai: [] },
  { id: 'gel', short: 'Gelatin 4%', name: { en: "Succinylated gelatin 4% (Gelofusine)", th: "ซัคซินิลเจลาติน 4% (Gelofusine)" }, family: 'colloid',
    aliases: ['gelofusine','gelatin','gelatine','colloid','geloplasma','เจลาติน'],
    formula: [['SuccGelatin', 40], ['NaCl', 7.01], ['NaOH', 1.36]], formulaSrc: 'thReg', formulaReg: '2C 7/46',
    label: { ph: '7.4 ± 0.3' }, labelSrc: 'ukGelo',
    thai: ['2C 7/46'] },
  { id: 'voluven', short: 'HES 6%', name: { en: "Hydroxyethyl starch 6% in 0.9% NaCl (Voluven)", th: "ไฮดรอกซีเอทิลสตาร์ช 6% ใน 0.9% NaCl (Voluven)" }, family: 'colloid',
    aliases: ['voluven','hes','hydroxyethyl starch','starch','colloid','tetrastarch','ไฮดรอกซีเอทิล'],
    formula: [['HES', 60], ['NaCl', 9]], formulaSrc: 'thReg', formulaReg: '2C 35/44',
    label: { ph: '4.0–5.5' }, labelSrc: 'nzVoluven',
    thai: ['2C 35/44'] },
  { id: 'dex40', short: 'Dextran 40', name: { en: "10% Dextran 40 in 0.9% NaCl", th: "10% เดกซ์แทรน 40 ใน 0.9% NaCl" }, family: 'colloid',
    aliases: ['dextran','dextran 40','lmd','low molecular dextran','colloid','เดกซ์แทรน'],
    formula: [['Dextran40', 100], ['NaCl', 9]], formulaSrc: 'thReg', formulaReg: '2A 45/28',
    label: { ph: '4.9 (3.5–7.0)' }, labelSrc: 'usLMD',
    thai: ['2A 45/28'] },
];

// Value of one field: { v, calc, src } or null (Unknown). Label values win; otherwise calculated from the formula.
const CALC_FIELDS = ['na', 'k', 'cl', 'ca', 'mg', 'lactate', 'acetate', 'gluconate', 'bicarbonate', 'osm'];
const fluidCalc = (f) => (f.formula ? ionsFromFormula(f.formula) : null);
const fieldOf = (f, key) => {
  if (f.label[key] != null) return { v: f.label[key], calc: false, src: f.labelSrc };
  const c = fluidCalc(f);
  if (!c) return null;
  if (key === 'dex') return { v: c.dexG, calc: false, src: f.formulaSrc, reg: f.formulaReg, hydrous: c.dexHydrous };
  if (key === 'kcal') {
    // a buffer (lactate, acetate, gluconate) also gives energy: without a label value it is Unknown, never "none"
    if (f.formula.some(([sl]) => SALTS[sl].organic)) return null;
    if (!c.dexG) return ['lactate', 'acetate', 'gluconate'].some(k => c[k]) ? null : { v: 0, calc: true, src: f.formulaSrc, reg: f.formulaReg, none: true };
    return c.dexHydrous ? { v: Math.round(c.dexG * KCAL_PER_G_HYDROUS), calc: true, src: f.formulaSrc, reg: f.formulaReg, kcalFactor: true } : null;
  }
  if (CALC_FIELDS.includes(key)) return { v: c[key] || 0, calc: true, src: f.formulaSrc, reg: f.formulaReg };
  return null;
};
// Number used for sorting, filters and calculators (0 when the fluid has none of that ion)
const num = (f, key) => { const x = fieldOf(f, key); return x ? x.v : null; };
const dexOf = (f) => (f.formula ? fluidCalc(f).dexG : 0);
const bufferOf = (f) => ['lactate', 'acetate', 'gluconate', 'malate', 'bicarbonate'].map(k => [k, num(f, k)]).filter(([, v]) => v);
const naK = (f) => (num(f, 'na') || 0) + (num(f, 'k') || 0);
// NICE CG174 1.3.1: crystalloids for resuscitation contain sodium 130–154 mmol/L
const naBand = (f) => { const na = num(f, 'na') || 0; return na > 154 ? 'high' : na >= 130 ? 'resus' : 'low'; };
const hasIon = (f, k) => (k === 'glucose' ? dexOf(f) > 0 : k === 'buffer' ? bufferOf(f).length > 0 : (num(f, k) || 0) > 0);
Object.assign(TH_REG, {
  '1A 39/55': ['U1DR1A1022550003911C', '50% DEXTROSE INJECTION U.S.P.', 'otsuka'],
  '1A 110/66': ['U1DR1A1022660011011C', 'DEXTROSE 50%', 'able'],
  '1A 1394/29': ['U1DR1A1022290139411C', 'DEXTROSE 50% IN WATER', 'ghp'],
  '1C 62/51': ['U1DR1C1022510006211C', 'DEXTROSE 50% SOLUTION FOR IV INJECTION', 'starlab'],
  '1A 120/55': ['U1DR1A1022550012011C', '20% DEXTROSE INJECTION B.P.', 'otsuka'],
  '2A 329/41': ['U1DR2A1022410032911C', '0.15% POTASSIUM CHLORIDE AND 0.9% SODIUM CHLORIDE INTRAVENOUS INFUSION B.P.', 'otsuka'],
  '2A 79/50': ['U1DR2A1022500007911C', "DEXTROSE 5% IN LACTATED RINGER'S INJECTION", 'anb'],
  '2A 44/28': ['U1DR2A1022280004411C', "RINGER'S SOLUTION", 'otsuka'],
  '2A 487/30': ['U1DR2A1022300048711C', 'D10S 10% Dextrose and 0.9% Sodium Chloride Injection', 'tnp'],
  '1A 169/26': ['U1DR1A1022260016911C', 'SODIUM BICARBONATE INJECTION (8.4 g/100 mL)', 'atlantic'],
  '1A 22/26': ['U1DR1A1022260002211C', 'SODIUM BICARBONATE INJECTION (0.075 g/mL)', 'atlantic'],
  '2C 7/46': ['U1DR2C1042460000711C', 'GELOFUSINE', 'bbraun'],
  '2C 35/44': ['U1DR2C1022440003511C', 'VOLUVEN', 'fresenius'],
  '2A 45/28': ['U1DR2A1022280004511C', 'DEXTRAN 40 INJECTION', 'otsuka'],
});
const thProductsOf = (list) => list.map(r => ({ reg: r, code: TH_REG[r][0], name: TH_REG[r][1], holder: TH_REG[r][2] }));
const thProducts = (f) => thProductsOf(f.thai);

// =====================================================================
// Registration in five countries (checked 14 Oct 2026), shown like the bronchodilator guide.
// A fluid counts as registered in a country when that country's list has a product of the same fluid and
// strength (for example 5% dextrose with 0.45% sodium chloride). Formulas can still differ slightly between
// makers and countries, for example Hartmann's solution in the UK and Ireland.
//   th: Thai FDA register (the card's own records, TH_REG).
//   us: Drugs@FDA marketing status ("Prescription" = current, only "Discontinued" = past).
//   uk: NHS Dictionary of Medicines and Devices (dm+d), products supplied in the UK (discontinued = past).
//   eu: the Irish regulator's list (HPRA; withdrawn list = past); Sterofundin ISO from the Dutch CBG register.
//   jp: PMDA package-insert search.
// Each entry: [status, [[product name, holder, record code], ...], note key]
// =====================================================================
const REGIONS = ['th', 'us', 'uk', 'eu', 'jp'];
const REG_STATUSES = ['current', 'past', 'never'];
const COUNTRY_COLORS = {
  th: { on: 'bg-emerald-700 text-white shadow-sm', off: 'text-emerald-700 hover:bg-emerald-50', chip: 'border-emerald-200 bg-emerald-50 text-emerald-700' },
  us: { on: 'bg-blue-600 text-white shadow-sm', off: 'text-blue-700 hover:bg-blue-50', chip: 'border-blue-200 bg-blue-50 text-blue-700' },
  uk: { on: 'bg-rose-600 text-white shadow-sm', off: 'text-rose-700 hover:bg-rose-50', chip: 'border-rose-200 bg-rose-50 text-rose-700' },
  eu: { on: 'bg-amber-700 text-white shadow-sm', off: 'text-amber-700 hover:bg-amber-50', chip: 'border-amber-200 bg-amber-50 text-amber-800' },
  jp: { on: 'bg-violet-600 text-white shadow-sm', off: 'text-violet-700 hover:bg-violet-50', chip: 'border-violet-200 bg-violet-50 text-violet-700' },
};
const US_SPONSOR = { amneal: 'Amneal', baxter: 'Baxter Healthcare', bbraun: 'B. Braun', icu: 'Otsuka ICU Medical', hospira: 'Hospira', fresenius: 'Fresenius Kabi USA' };
const usApps = (...apps) => apps.map(([s, appl, name]) => [name, US_SPONSOR[s], appl]);
const ABROAD = {
  nss: {
    us: ['current', usApps(['baxter', 'NDA016677', 'Sodium Chloride 0.9%'], ['bbraun', 'NDA017464', 'Sodium Chloride 0.9%'], ['icu', 'NDA016366', 'Sodium Chloride 0.9%'], ['hospira', 'NDA019465', 'Sodium Chloride 0.9%'], ['fresenius', 'ANDA207310', 'Sodium Chloride 0.9%'])],
    uk: ['current', [['Sodium chloride 0.9% infusion', 'Baxter Healthcare', '61893'], ['Sodium chloride 0.9% infusion', 'B. Braun Medical', '172070'], ['Sodium chloride 0.9% infusion', 'Fresenius Kabi', '164961'], ['Sodium chloride 0.9% infusion', 'Aguettant', '46085']]],
    eu: ['current', [['Sodium Chloride 0.9% w/v Intravenous Infusion BP', 'Baxter Holding B.V.', 'PA2299/002/001'], ['Sodium Chloride Intravenous Infusion BP 0.9% w/v', 'B. Braun Melsungen AG', 'PA0736/003/002'], ['Sodium Chloride 0.9% w/v solution for infusion', 'Fresenius Kabi Deutschland GmbH', 'PA2059/063/003']]],
    jp: ['current', [['大塚生食注 (Otsuka saline)', 'Otsuka Pharmaceutical Factory', '3311401'], ['生理食塩液「ヒカリ」', 'Hikari Pharmaceutical', '3311401'], ['生理食塩液「フソー」', 'Fuso Pharmaceutical', '3311401']]],
  },
  half: {
    us: ['current', usApps(['baxter', 'NDA018016', 'Sodium Chloride 0.45%'], ['bbraun', 'NDA019635', 'Sodium Chloride 0.45%'], ['icu', 'NDA018090', 'Sodium Chloride 0.45%'], ['hospira', 'NDA019759', 'Sodium Chloride 0.45%'], ['fresenius', 'ANDA208122', 'Sodium Chloride 0.45%'])],
    uk: ['current', [['Sodium chloride 0.45% infusion', 'Baxter Healthcare', '61897']]],
    eu: ['current', [['Sodium Chloride 0.45% w/v Solution for Infusion', 'Baxter Holding B.V.', 'PA2299/002/002']]],
    jp: ['never', [], 'jpNoHalf'],
  },
  nacl3: {
    us: ['current', usApps(['baxter', 'NDA019022', 'Sodium Chloride 3%'], ['bbraun', 'NDA019635', 'Sodium Chloride 3%'], ['fresenius', 'ANDA209476', 'Sodium Chloride 3%'])],
    uk: ['never', [], 'uk27'],
    eu: ['past', [['Sodium Chloride 3%', 'B. Braun Medical Limited', 'PA0179/002/012']]],
    jp: ['never', [], 'jp10'],
  },
  d5w: {
    us: ['current', usApps(['baxter', 'NDA016673', 'Dextrose 5%'], ['bbraun', 'NDA016730', 'Dextrose 5%'], ['hospira', 'NDA019466', 'Dextrose 5%'])],
    uk: ['current', [['Glucose 5% infusion', 'Baxter Healthcare', '61866'], ['Glucose 5% infusion', 'Fresenius Kabi', '164975'], ['Glucose 5% infusion', 'B. Braun Medical', '160535'], ['Glucose 5% infusion', 'Aguettant', '59763']]],
    eu: ['current', [['Glucose 5% w/v Intravenous Infusion BP', 'Baxter Holding B.V.', 'PA2299/003/001'], ['Glucose Intravenous Infusion BP 5% w/v', 'B. Braun Melsungen AG', 'PA0736/045/001'], ['Glucose 5% w/v Solution for Infusion', 'Fresenius Kabi Deutschland GmbH', 'PA2059/040/004']]],
    jp: ['current', [['大塚糖液5%', 'Otsuka Pharmaceutical Factory', '3231401'], ['光糖液5%', 'Hikari Pharmaceutical', '3231401'], ['5%ブドウ糖注射液「ニッシン」', 'Nissin Pharmaceutical', '3231401']]],
  },
  d10w: {
    us: ['current', usApps(['baxter', 'NDA016694', 'Dextrose 10%'], ['bbraun', 'NDA019626', 'Dextrose 10%'], ['icu', 'NDA018080', 'Dextrose 10%'], ['fresenius', 'ANDA209448', 'Dextrose 10%'])],
    uk: ['current', [['Glucose 10% infusion', 'Baxter Healthcare', '61867'], ['Glucose 10% infusion', 'Aguettant', '45919'], ['Steriflex No.7 glucose 10% infusion', 'Fresenius Kabi', '33941']]],
    eu: ['current', [['Glucose 10% w/v Solution for Infusion', 'Baxter Holding B.V.', 'PA2299/003/002'], ['Glucose Intravenous Infusion BP 10% w/v', 'B. Braun Melsungen AG', 'PA0736/045/002'], ['Glucose 10% w/v Solution for Infusion', 'Fresenius Kabi Deutschland GmbH', 'PA2059/040/008']]],
    jp: ['current', [['大塚糖液10%', 'Otsuka Pharmaceutical Factory', '3231401'], ['光糖液10%', 'Hikari Pharmaceutical', '3231401']]],
  },
  d5s: {
    us: ['current', usApps(['baxter', 'NDA016678', 'Dextrose 5% in Sodium Chloride 0.9%'], ['bbraun', 'NDA019631', 'Dextrose 5% and Sodium Chloride 0.9%'], ['icu', 'NDA017585', 'Dextrose 5% and Sodium Chloride 0.9%'], ['fresenius', 'ANDA211211', 'Dextrose 5% and Sodium Chloride 0.9%'])],
    uk: ['current', [['Sodium chloride 0.9% / Glucose 5% infusion', 'B. Braun Medical', '167715']]],
    eu: ['current', [['Sodium Chloride 0.9% w/v and Glucose 5% w/v Solution for Infusion BP', 'Baxter Holding B.V.', 'PA2299/008/002']]],
    jp: ['never', [], 'jpNoDexSaline'],
  },
  d5s2: {
    us: ['current', usApps(['baxter', 'NDA016683', 'Dextrose 5% in Sodium Chloride 0.45%'], ['bbraun', 'NDA019631', 'Dextrose 5% and Sodium Chloride 0.45%'], ['icu', 'NDA017607', 'Dextrose 5% and Sodium Chloride 0.45%'], ['fresenius', 'ANDA211276', 'Dextrose 5% and Sodium Chloride 0.45%'])],
    uk: ['current', [['Sodium chloride 0.45% / Glucose 5% infusion', 'B. Braun Medical', '167714']]],
    eu: ['current', [['Sodium Chloride 0.45% w/v and Glucose 5.0% w/v Solution for Infusion BP', 'Baxter Holding B.V.', 'PA2299/008/001']]],
    jp: ['never', [], 'jpNoDexSaline'],
  },
  d5s2k20: {
    us: ['current', usApps(['baxter', 'NDA018008', 'Potassium Chloride 20 mEq in Dextrose 5% and Sodium Chloride 0.45%'], ['bbraun', 'NDA019630', 'Potassium Chloride 0.15% in Dextrose 5% and Sodium Chloride 0.45%'])],
    uk: ['current', [['Intraven potassium chloride 0.15% / glucose 5% / sodium chloride 0.45% infusion', 'Terumo BCT', '15888']]],
    eu: ['never', [], 'euNoKDexHalf'],
    jp: ['never', [], 'jpNoDexSaline'],
  },
  d5s2k40: {
    us: ['current', usApps(['baxter', 'NDA018008', 'Potassium Chloride 40 mEq in Dextrose 5% and Sodium Chloride 0.45%'], ['bbraun', 'NDA019630', 'Potassium Chloride 0.3% in Dextrose 5% and Sodium Chloride 0.45%'])],
    uk: ['never', [], 'ukK40'],
    eu: ['never', [], 'euNoKDexHalf'],
    jp: ['never', [], 'jpNoDexSaline'],
  },
  d5s3: {
    us: ['current', usApps(['icu', 'NDA017799', 'Dextrose 5% and Sodium Chloride 0.3%'], ['fresenius', 'ANDA211194', 'Dextrose 5% and Sodium Chloride 0.3%'])],
    uk: ['never', [], 'ukLowSaline'],
    eu: ['never', [], 'eu033'],
    jp: ['never', [], 'jpNoDexSaline'],
  },
  d5s4: {
    us: ['current', usApps(['icu', 'NDA017606', 'Dextrose 5% and Sodium Chloride 0.225%'], ['fresenius', 'ANDA211221', 'Dextrose 5% and Sodium Chloride 0.225%'])],
    uk: ['never', [], 'ukLowSaline'],
    eu: ['never', [], 'euLowSaline'],
    jp: ['never', [], 'jpNoDexSaline'],
  },
  d5s5: {
    us: ['never', [], 'us02'],
    uk: ['never', [], 'ukLowSaline'],
    eu: ['never', [], 'euLowSaline'],
    jp: ['never', [], 'jpNoDexSaline'],
  },
  lrs: {
    us: ['current', usApps(['baxter', 'NDA016682', "Lactated Ringer's"], ['bbraun', 'NDA019632', "Lactated Ringer's"], ['icu', 'NDA017641', "Lactated Ringer's"], ['fresenius', 'ANDA209338', "Lactated Ringer's"])],
    uk: ['current', [["Sodium lactate compound (Hartmann's Solution) infusion", 'Baxter Healthcare', '61895'], ["Sodium lactate compound (Hartmann's Solution) infusion", 'B. Braun Medical', '172072'], ["Sodium lactate compound (Hartmann's Solution) infusion", 'Fresenius Kabi', '165092'], ["Sodium lactate compound (Hartmann's Solution) infusion", 'Aguettant', '59812']], 'hartmann'],
    eu: ['current', [['Compound Sodium Lactate Solution for Infusion BP', 'Baxter Holding B.V.', 'PA2299/012/001'], ["Compound Sodium Lactate Intravenous Infusion BP (Hartmann's Solution)", 'B. Braun Melsungen AG', 'PA0736/046/001'], ["Hartmann's Solution for Infusion", 'Fresenius Kabi Deutschland GmbH', 'PA2059/057/003']], 'hartmann'],
    jp: ['current', [['ソルラクト輸液 (Sollacto)', 'Terumo', '3319534'], ['ハルトマン輸液「NP」', 'Nipro', '3319534'], ['ハルトマン液「コバヤシ」', 'Neo Critical Care Pharmaceutical', '3319534']]],
  },
  acetar: {
    us: ['never', []], uk: ['never', []], eu: ['never', []],
    jp: ['current', [['ソルアセトF輸液 (Solacet F)', 'Terumo', '3319557'], ['ソリューゲンF注', 'Hikari Pharmaceutical', '3319557']]],
  },
  acetar5: {
    us: ['never', []], uk: ['never', []], eu: ['never', []],
    jp: ['current', [['ソルアセトD輸液 (Solacet D)', 'Terumo', '3319551'], ['ソリューゲンG注', 'Neo Critical Care Pharmaceutical', '3319551'], ['アクメインD輸液', 'Hikari Pharmaceutical', '3319551'], ['ペロール注', 'Viatris', '3319551']]],
  },
  topbal: { us: ['never', [], 'sameAsPlaAbroad'], uk: ['never', [], 'sameAsPlaAbroad'], eu: ['never', [], 'sameAsPlaAbroad'], jp: ['never', []] },
  sterofundin: {
    us: ['never', []], uk: ['never', []],
    eu: ['current', [['Sterofundin ISO, oplossing voor infusie', 'B. Braun Melsungen AG', 'RVG 27041']], 'euNl'],
    jp: ['never', []],
  },
  pla: {
    us: ['current', [...usApps(['baxter', 'NDA017378', 'Plasma-Lyte A']), ['Normosol-R pH 7.4', 'Otsuka ICU Medical', '0e089a44-0cee-4804-8f6f-8508508ddb5c'], ['Isolyte S', 'B. Braun', '7e8fe27f-ff82-48c1-9bf6-3c589c8e985d']]],
    uk: ['current', [['Plasma-Lyte 148 infusion', 'Baxter Healthcare', '26635']]],
    eu: ['current', [['Plasma-Lyte 148 (pH 7.4) solution for infusion', 'Baxter Holding B.V.', 'PA2299/032/001']]],
    jp: ['never', []],
  },
  // Albumin and mannitol abroad: searched 19 Oct 2026. US albumin is a biologic (not in Drugs@FDA): DailyMed labels.
  alb5: {
    us: ['current', [['FLEXBUMIN 5% (Albumin [Human])', 'Takeda Pharmaceuticals America', '79094f4e-5f5c-44d6-b563-d6078eafe83a']]],
    uk: ['current', [['Human Albumin Grifols 5% solution for infusion', 'Grifols UK', '14855'], ['Albunorm 5% solution for infusion', 'Octapharma', '61973'], ['Alburex 5% solution for infusion', 'CSL Behring UK', '80341'], ['Octalbin 5% solution for infusion', 'Octapharma', '178394']]],
    eu: ['current', [['Albunorm 5%, 50 g/l, solution for infusion', 'Octapharma (IP)', 'PA2219/007/001'], ['Human Albumin Baxalta 50 g/l Solution for Infusion', 'Baxalta Innovations GmbH', 'PA2004/004/001'], ['Alburex 5, 50 g/l, solution for infusion', 'CSL Behring GmbH', 'PA0800/008/001'], ['Albutein, 50 g/l, solution for infusion', 'Instituto Grifols S.A.', 'PA0849/006/001']]],
    jp: ['current', [['献血アルブミン5%静注「JB」', 'Japan Blood Products Organization', '6343410'], ['献血アルブミン5%静注「タケダ」', 'Takeda', '6343410'], ['アルブミナー5%静注 (Albuminar 5%)', 'CSL Behring', '6343410']]],
  },
  alb20: {
    us: ['current', [['FLEXBUMIN 20% (Albumin [Human])', 'Takeda Pharmaceuticals America', '98b96ee2-86d2-4056-bdda-4d75d72d891f'], ['Human Albumin Grifols 20%', 'Grifols USA', 'a43c5ed6-7423-4ee5-8acb-5fccc2d7b6cc']]],
    uk: ['current', [['Human Albumin Grifols 20% solution for infusion', 'Grifols UK', '146131'], ['Albunorm 20% solution for infusion', 'Octapharma', '61974'], ['Zenalb 20% solution for infusion', 'Bio Products Laboratory', '14036'], ['Alburex 20% solution for infusion', 'CSL Behring UK', '80342']]],
    eu: ['current', [['Albunorm 20%, 200 g/l, solution for infusion', 'Octapharma (IP)', 'PA2219/007/002'], ['Human Albumin Baxalta 200 g/l Solution for Infusion', 'Baxalta Innovations GmbH', 'PA2004/004/002'], ['Alburex 20, 200 g/l, solution for infusion', 'CSL Behring GmbH', 'PA0800/008/002'], ['Albutein, 200 g/l, solution for infusion', 'Instituto Grifols S.A.', 'PA0849/006/002'], ['Human Albumin CSL Behring, 200 g/l, solution for infusion', 'CSL Behring GmbH', 'PA0800/012/001']]],
    jp: ['current', [['アルブミン−ベーリング20%静注', 'CSL Behring', '6343410'], ['献血アルブミン20%静注「タケダ」', 'Takeda', '6343410'], ['献血アルブミン20%静注「JB」', 'Japan Blood Products Organization', '6343410'], ['献血アルブミン20%静注「KMB」', 'KM Biologics', '6343410']]],
  },
  alb25: {
    us: ['current', [['FLEXBUMIN 25% (Albumin [Human])', 'Takeda Pharmaceuticals America', 'bdb4e167-27a2-4b50-b245-43df9cd535cb']]],
    uk: ['past', [['Albutein 25% solution for infusion', 'Grifols UK', '76425']]],
    eu: ['past', [['Albutein 25%', 'Instituto Grifols S.A.', 'PA0849/005/003'], ['Albuminar 25', 'Aventis Behring Limited', 'PA0010/022/008A']]],
    jp: ['current', [['アルブミナー25%静注 (Albuminar 25%)', 'CSL Behring', '6343410'], ['献血アルブミン25%静注「ベネシス」', 'Japan Blood Products Organization', '6343410'], ['献血アルブミン25%静注「タケダ」', 'Takeda', '6343410'], ['献血アルブミン25%静注「KMB」', 'KM Biologics', '6343410'], ['赤十字アルブミン25%静注', 'Japan Blood Products Organization', '6343410']]],
  },
  d50: {
    us: ['current',[['50% Dextrose Injection USP (25 g/50 mL)','Hospira','4ed365da-4e62-4329-c1b9-c197ab4fb6e1']]],
    uk: ['current', [['Steriflex No.34 glucose 50% infusion 500ml bags', 'Fresenius Kabi', '15643'], ['Glucose 50% solution for infusion 50ml vials', 'hameln pharma', '15805'], ['Glucose 50% solution for infusion 50ml vials', 'Alliance Healthcare', '13340']]],
    eu: ['current', [['Glucose 50% w/v sterile concentrate, concentrate solution for infusion', 'B. Braun Melsungen AG', 'PA0736/045/003']]],
    jp: ['current', [['光糖液50%', 'Hikari Pharmaceutical (光製薬)', '3231401'], ['50%ブドウ糖注射液「ニッシン」', 'Nissin Pharmaceutical (日新製薬)', '3231401']]],
  },
  d20: {
    us: ['never', []],
    uk: ['current', [['Steriflex No.31 glucose 20% infusion 500ml bags', 'Fresenius Kabi', '15634'], ['Glucose 20% solution for infusion 100ml vials', 'hameln pharma', '88699']]],
    eu: ['never', []],
    jp: ['current', [['大塚糖液20%', 'Otsuka Pharmaceutical Factory', '3231401'], ['20%ブドウ糖注射液「ニッシン」', 'Nissin Pharmaceutical (日新製薬)', '3231401']]],
  },
  nsskcl20: {
    us: ['current', usApps(['icu', 'NDA019686', 'Potassium Chloride 20 mEq in Sodium Chloride 0.9%'], ['bbraun', 'NDA019708', 'Potassium Chloride 0.15% in Sodium Chloride 0.9%'])],
    uk: ['current', [['Potassium chloride 0.15% (potassium 20mmol/1litre) / Sodium chloride 0.9% infusion 1litre', 'Fresenius Kabi', '188176'], ['Potassium chloride 0.15% (potassium 10mmol/500ml) / Sodium chloride 0.9% infusion 500ml', 'B.Braun Medical', '160930']]],
    eu: ['current', [['Potassium Chloride 0.15% w/v & Sodium Chloride 0.9% w/v Solution for Infusion BP', 'Baxter Holding B.V.', 'PA2299/010/002'], ['Potassium Chloride 0.15% w/v & Sodium Chloride 0.9% w/v Solution for Infusion', 'Fresenius Kabi Deutschland GmbH', 'PA2059/052/001']]],
    jp: ['never', []],
  },
  nsskcl40: {
    us: ['current', usApps(['icu', 'NDA019686', 'Potassium Chloride 40 mEq in Sodium Chloride 0.9%'])],
    uk: ['current', [['Potassium chloride 0.3% (potassium 40mmol/1litre) / Sodium chloride 0.9% infusion 1litre', 'B.Braun Medical', '160936']]],
    eu: ['current', [['Potassium Chloride 0.3% w/v & Sodium Chloride 0.9% w/v Solution for Infusion BP', 'Baxter Holding B.V.', 'PA2299/010/001'], ['Potassium Chloride 0.3% w/v & Sodium Chloride 0.9% w/v Solution for Infusion', 'Fresenius Kabi Deutschland GmbH', 'PA2059/052/002']]],
    jp: ['never', []],
  },
  d5nsk20: {
    us: ['current', usApps(['baxter', 'NDA019308', 'Potassium Chloride 20 mEq in Dextrose 5% and Sodium Chloride 0.9%'], ['icu', 'NDA019691', 'Potassium Chloride 20 mEq in Dextrose 5% and Sodium Chloride 0.9%'])],
    uk: ['never', []],
    eu: ['never', []],
    jp: ['never', []],
  },
  d5lr: {
    us: ['current', usApps(['baxter', 'NDA016679', "Lactated Ringer's and Dextrose 5%"])],
    uk: ['never', []],
    eu: ['never', []],
    jp: ['current', [['ラクテックD輸液', 'Otsuka Pharmaceutical Factory', '3319537'], ['ソルラクトD輸液', 'Terumo', '3319537'], ['ハルトマンD液「フソー」', 'Fuso Pharmaceutical', '3319537']]],
  },
  ringer: {
    us: ['current', usApps(['baxter', 'NDA018495', "Ringer's Injection"], ['icu', 'NDA017635', "Ringer's Injection"])],
    uk: ['past', [['Ringers infusion 1litre Viaflex bags', 'Baxter Healthcare', '15217'], ['Steriflex No.9 ringers infusion 1litre bags', 'Fresenius Kabi', '15218'], ['Intraven ringers infusion 1litre bags', 'Terumo BCT', '15535']]],
    eu: ['current', [["Ringer's Solution for Infusion, Viaflo container", 'Baxter Holding B.V.', 'PA2299/011/001']]],
    jp: ['never', []],
  },
  d10s: {
    us: ['never', []],
    uk: ['never', []],
    eu: ['never', []],
    jp: ['never', []],
  },
  hco84: {
    us: ['current', usApps(['hospira', 'ANDA202494', 'Sodium Bicarbonate 8.4% (50 mEq/50 mL)'], ['fresenius', 'ANDA206688', 'Sodium Bicarbonate 8.4% (50 mEq/50 mL)'])],
    uk: ['current', [['Sodium bicarbonate 8.4% (1mmol/ml) solution for infusion 250ml bottles', 'B.Braun Medical', '160840'], ['Polyfusor sodium bicarbonate 8.4% infusion 200ml bottles', 'Fresenius Kabi', '12956'], ['Sodium bicarbonate 8.4% (1mmol/ml) solution for injection 10ml ampoules', 'Martindale Pharmaceuticals', '13062']]],
    eu: ['current', [['8.4% w/v Sodium Bicarbonate Intravenous Infusion BP', 'B. Braun Melsungen AG', 'PA0736/048/001']]],
    jp: ['current', [['メイロン静注8.4%', 'Otsuka Pharmaceutical Factory', '3929400']]],
  },
  hco75: {
    us: ['current', usApps(['hospira', 'ANDA202494', 'Sodium Bicarbonate 7.5% (44.6 mEq/50 mL)'])],
    uk: ['never', []],
    eu: ['never', []],
    jp: ['never', [], 'jpHco7'],
  },
  hco126: {
    us: ['current', usApps(['baxter', 'NDA218524', 'Sodium Bicarbonate 150 mEq/1000 mL'], ['amneal', 'NDA220790', 'Sodium Bicarbonate 150 mEq/1000 mL'])],
    uk: ['current', [['Polyfusor sodium bicarbonate 1.26% infusion 500ml bottles', 'Fresenius Kabi', '15123']]],
    eu: ['never', []],
    jp: ['never', []],
  },
  gel: {
    us: ['never', []],
    uk: ['current', [['Gelofusine 4% infusion 1litre Ecobags', 'B.Braun Medical', '185713'], ['Gelofusine 4% infusion 500ml Ecobags', 'B.Braun Medical', '185712']]],
    eu: ['current', [['Gelofusine 40mg/ml Solution for Infusion', 'B. Braun Melsungen AG', 'PA0736/011/001']]],
    jp: ['never', []],
  },
  voluven: {
    us: ['never', [], 'usHetaOnly'],
    uk: ['past', [['Voluven 6% infusion 500ml Freeflex bags', 'Fresenius Kabi', '26684']]],
    eu: ['past', [['Voluven 6% Solution for Infusion (Polyolefine / Freeflex Bag)', 'Fresenius Kabi Limited', 'PA0566/020/002'], ['Voluven 6% Solution for Infusion (PVC Bag)', 'Fresenius Kabi Limited', 'PA0566/020/003']]],
    jp: ['current', [['ボルベン輸液6%', 'Fresenius Kabi Japan (フレゼニウス カービ ジャパン)', '3319408']]],
  },
  dex40: {
    us: ['current', [['LMD in Sodium Chloride (dextran 40)', 'Hospira', '3c273512-84e2-2cea-b201-12345a6bd1fe']]],
    uk: ['past', [["Dextran '40' 10% in Sodium chloride 0.9% solution for injection 500ml bags", 'Baxter Healthcare', '27068']]],
    eu: ['never', []],
    jp: ['never', [], 'jpDex40'],
  },
  man20: {
    us: ['current', [['Osmitrol 20% in Water', 'Baxter Healthcare', 'NDA013684'], ['Mannitol 20% in Plastic Container', 'B. Braun', 'NDA020006'], ['Mannitol 20% in Plastic Container', 'Otsuka ICU Medical', 'NDA019603']]],
    uk: ['current', [['Polyfusor mannitol 20% infusion', 'Fresenius Kabi', '15678']]],
    eu: ['past', [['Mannitol 20% Solution for Infusion BP', 'Baxter Healthcare Limited', 'PA0167/037/016']], 'euMan1015'],
    jp: ['current', [['20%マンニットール注射液「YD」', 'Yoshindo', '2190400']]],
  },
};
const hpraUrl = (q, past) => 'https://www.hpra.ie/find-a-medicine/for-human-use/' + (past ? 'withdrawn-medicines' : 'authorised-medicines') + '?data=' +
  btoa(JSON.stringify({ id: null, skip: 0, take: 10, query: q, order: 'LastUpdated DESC', status: past ? 'Withdrawn' : 'Authorised', filters: { from: null, to: null, routes: null, placeOfSale: null, advertisingConditions: null, marketingAvailability: null, atcCode: null, medicineType: null } }));
// Link to one product's record in its country's register
const recordUrl = (r, code, st) => {
  if (r === 'th') return thRecordUrl(TH_REG[code][0]);
  if (r === 'us') return /^[0-9a-f]{8}-/.test(code) ? 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=' + code : 'https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=' + code.replace(/^\D+/, '');
  if (r === 'uk') return 'https://dmd-browser.nhsbsa.nhs.uk/amp/view/' + code;
  if (r === 'eu') return /^RVG/.test(code) ? SOURCES.euSterofundin.url : hpraUrl(code, st === 'past');
  return 'https://www.pmda.go.jp/PmdaSearch/iyakuDetail/GeneralList/' + code;
};
const REGISTER_HOME = {
  th: 'https://pertento.fda.moph.go.th/FDA_SEARCH_DRUG/SEARCH_DRUG/FRM_SEARCH_DRUG.aspx',
  us: 'https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm',
  uk: 'https://dmd-browser.nhsbsa.nhs.uk/',
  eu: 'https://www.hpra.ie/find-a-medicine/for-human-use',
  jp: 'https://www.pmda.go.jp/PmdaSearch/iyakuSearch/',
};
// { status, items: [{ name, holder, code, url }], note }
const regIn = (f, r) => {
  if (r === 'th') {
    const past = !f.thai.length && (f.thPast || []).length;
    return { status: f.thai.length ? 'current' : past ? 'past' : 'never', items: (past ? thProductsOf(f.thPast) : thProducts(f)).map(p => ({ name: p.name, holder: HOLDERS[p.holder], code: p.reg, url: thRecordUrl(p.code) })), note: f.thNote || null };
  }
  const [status, items, note] = (ABROAD[f.id] || {})[r] || ['never', []];
  return { status, items: items.map(([name, holder, code]) => ({ name, holder, code, url: recordUrl(r, code, status) })), note: note || null };
};
const statusIn = (f, r) => regIn(f, r).status;
const holderText = (h, lang) => (typeof h === 'string' ? h : h[lang]);
// Holder names in one country, without repeats: "Baxter Healthcare, B. Braun +2"
const holderSummary = (f, r, lang, max = 2) => {
  const names = [...new Set(regIn(f, r).items.map(i => holderText(i.holder, lang)))];
  return names.length ? names.slice(0, max).join(', ') + (names.length > max ? ` +${names.length - max}` : '') : null;
};

// =====================================================================
// References (the numbered list at the bottom of the page)
// =====================================================================
const REFERENCES = [
  { key: 'nice', cite: 'National Institute for Health and Care Excellence. Intravenous fluid therapy in adults in hospital (CG174). Updated 2017.', url: 'https://www.nice.org.uk/guidance/cg174/chapter/Recommendations' },
  { key: 'ssc', cite: 'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med 2021;49:e1063–e1143.', url: 'https://doi.org/10.1097/CCM.0000000000005337' },
  { key: 'myburgh', cite: 'Myburgh JA, Mythen MG. Resuscitation fluids. N Engl J Med 2013;369:1243–51 (Table 1: human plasma).', url: 'https://doi.org/10.1056/NEJMra1208627' },
  { key: 'adrogueHypo', cite: 'Adrogué HJ, Madias NE. Hyponatremia. N Engl J Med 2000;342:1581–9.', url: 'https://doi.org/10.1056/NEJM200005253422107' },
  { key: 'adrogueHyper', cite: 'Adrogué HJ, Madias NE. Hypernatremia. N Engl J Med 2000;342:1493–9.', url: 'https://doi.org/10.1056/NEJM200005183422006' },
  { key: 'spasovski', cite: 'Spasovski G, Vanholder R, Allolio B, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol 2014;170:G1–G47.', url: 'https://doi.org/10.1530/EJE-13-1020' },
  { key: 'devine', cite: 'Devine BJ. Gentamicin therapy. Drug Intell Clin Pharm 1974;8:650–5 (ideal body weight formula).', url: null },
  { key: 'szczech', cite: 'Szczech L. Update review of free water deficit in hypernatremia. MDCalc Journal 2025 (formula from Adrogué & Madias, N Engl J Med 2000).', url: 'https://doi.org/10.65357/001c.154432' },
  { key: 'thfda', cite: 'Thai Food and Drug Administration. Drug register search and product records (formula, licence holder, status). Searched 14 October 2026.', url: 'https://pertento.fda.moph.go.th/FDA_SEARCH_DRUG/SEARCH_DRUG/FRM_SEARCH_DRUG.aspx' },
  { key: 'drugsfda', cite: 'US Food and Drug Administration. Drugs@FDA (application and marketing status), via openFDA. Searched 14 October 2026.', url: 'https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm' },
  { key: 'dmd', cite: 'NHS Business Services Authority. Dictionary of Medicines and Devices (dm+d) browser: products supplied in the UK. Searched 14 October 2026.', url: 'https://dmd-browser.nhsbsa.nhs.uk/' },
  { key: 'hpra', cite: 'Health Products Regulatory Authority (Ireland). Human medicines lists (authorised and withdrawn), XML of 14 October 2026.', url: 'https://www.hpra.ie/find-a-medicine/for-human-use' },
  { key: 'pmda', cite: 'Pharmaceuticals and Medical Devices Agency (Japan). Package insert search for prescription drugs. Searched 14 October 2026.', url: 'https://www.pmda.go.jp/PmdaSearch/iyakuSearch/' },
  { key: 'adaDka', cite: 'Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic crises in adults with diabetes: a consensus report. Diabetes Care 2024;47:1257–1275.', url: 'https://doi.org/10.2337/dci24-0032' },
  { key: 'katz', cite: 'Katz MA. Hyperglycemia-induced hyponatremia: calculation of expected serum sodium depression. N Engl J Med 1973;289:843–844.', url: 'https://doi.org/10.1056/NEJM197310182891607' },
  { key: 'kardalas', cite: 'Kardalas E, Paschou SA, Anagnostis P, et al. Hypokalemia: a clinical update. Endocr Connect 2018;7:R135–R146.', url: 'https://doi.org/10.1530/EC-18-0109' },
  { key: 'espenIcu', cite: 'Singer P, Blaser AR, Berger MM, et al. ESPEN guideline on clinical nutrition in the intensive care unit. Clin Nutr 2019;38:48–79.', url: 'https://doi.org/10.1016/j.clnu.2018.08.037' },
  { key: 'sibicc', cite: 'Hawryluk GWJ, Aguilera S, Buki A, et al. A management algorithm for patients with intracranial pressure monitoring: the Seattle International Severe Traumatic Brain Injury Consensus Conference (SIBICC). Intensive Care Med 2019;45:1783–1794.', url: 'https://doi.org/10.1007/s00134-019-05805-9' },
  { key: 'easl', cite: 'European Association for the Study of the Liver. EASL Clinical Practice Guidelines for the management of patients with decompensated cirrhosis. J Hepatol 2018;69:406–460.', url: 'https://doi.org/10.1016/j.jhep.2018.03.024' },
  { key: 'sortSbp', cite: 'Sort P, Navasa M, Arroyo V, et al. Effect of intravenous albumin on renal impairment and mortality in patients with cirrhosis and spontaneous bacterial peritonitis. N Engl J Med 1999;341:403–409.', url: 'https://doi.org/10.1056/NEJM199908053410603' },
  { key: 'safeTbi', cite: 'SAFE Study Investigators. Saline or albumin for fluid resuscitation in patients with traumatic brain injury. N Engl J Med 2007;357:874–884.', url: 'https://doi.org/10.1056/NEJMoa067514' },
  { key: 'confirm', cite: 'Wong F, Pappas SC, Curry MP, et al. Terlipressin plus albumin for the treatment of type 1 hepatorenal syndrome (CONFIRM). N Engl J Med 2021;384:818–828.', url: 'https://doi.org/10.1056/NEJMoa2008290' },
  { key: 'sood', cite: 'Sood L, Sterns RH, Hix JK, Silver SM, Chen L. Hypertonic saline and desmopressin: a simple strategy for safe correction of severe hyponatremia. Am J Kidney Dis 2013;61:571–578.', url: 'https://doi.org/10.1053/j.ajkd.2012.11.032' },
  { key: 'perianayagam', cite: 'Perianayagam A, Sterns RH, Silver SM, et al. DDAVP is effective in preventing and reversing inadvertent overcorrection of hyponatremia. Clin J Am Soc Nephrol 2008;3:331–336.', url: 'https://doi.org/10.2215/CJN.03190807' },
  ...['usNaCl09', 'usNaCl045', 'usNaCl3', 'usDex', 'usDexNaCl', 'usKDexNaCl', 'usLR', 'usD50', 'usKNaCl', 'usD5LR', 'usRinger', 'usHco3', 'usHco75', 'ukGelo', 'nzVoluven', 'usLMD', 'usPL', 'usAlb5', 'usAlb', 'usAlb25', 'usMan', 'thTopBal', 'thAcetRinger', 'euSterofundin'].map(k => ({ key: k, cite: SOURCES[k].cite, url: SOURCES[k].url })),
];
const refUrl = (key) => (REFERENCES.find(r => r.key === key) || {}).url;

// =====================================================================
// Changelog (newest first; one entry per day)
// =====================================================================
const changelogData = [
  {version:"v1.9.3",date:"January 1, 2027",features:["The title header now has a soft colour for the app’s topic."],bugs:[]},
{ version: 'v1.9.2', date: 'December 24, 2026', features: [
      'The version number is now at the bottom of the page, as on the MED Library home page. Tap it to open this update log.',
      'Phones: larger text (12 px or more) and larger buttons. Tablets and computers are unchanged.',
  ], bugs: [] },
  { version: 'v1.9.1', date: 'December 23, 2026', features: [
      'pH added from product labels for sodium bicarbonate 7.5%, Gelofusine, Voluven and dextran 40. Still Unknown (no document gives the value): pH of 5%D/N/3, /4, /5, 10% dextrose in NSS, Ringer’s acetate, Acetar-5, TOP Balance, albumin, and energy of the acetate and polymer fluids.',
  ], bugs: [] },
  { version: 'v1.9.0', date: 'November 9, 2026', features: [
    'New Table view next to Tile and List: one row per fluid with sodium, potassium, chloride, calcium, magnesium, buffer, dextrose, energy, osmolarity, pH and registration per country. The fluid column stays in place while the table scrolls sideways, and a row opens the details. The toggle shows the name of the view in use.',
    'New Donate button in the header (a heart): it opens a pop-up with the PromptPay QR code to support the guide. Donations are voluntary and change nothing in the content.',
      'The guide buttons are grouped by task (fluid choice, maintenance and drip rate; sodium, re-lowering and water; potassium, DKA and glucose rate; raised ICP and albumin) and use the soft tints of the Bronchodilator guide. Re-lowering now has the sodium violet instead of the amber it shared with potassium.',
      'Fourteen new fluids, each with Thai FDA, US, UK, Ireland and Japan records checked on 9 November 2026: 50% and 20% dextrose; 0.9% NaCl with KCl 20 and 40 mmol/L; 5% dextrose in 0.9% NaCl with KCl 20 mmol/L; 5% dextrose in lactated Ringer’s; Ringer’s solution; 10% dextrose in 0.9% NaCl; sodium bicarbonate 8.4%, 7.5% and 1.26% (new Sodium bicarbonate type); gelatin 4% (Gelofusine), hydroxyethyl starch 6% (Voluven) and 10% dextran 40. Normosol-R pH 7.4 and Isolyte S are listed under Plasma-Lyte A, whose formulation they share. Not added for lack of a record or a verified formula: Volulyte and Tetraspan, 5% and 7.5% NaCl, bicarbonate 1.4%. The sodium, water deficit and maintenance calculators leave out bicarbonate, colloids and dextrose above 10%.',
      'The header no longer carries the line of text under the title.',
      'A Tools button above the guide buttons folds them away or shows them again; the app remembers the choice.',
  ], bugs: [
    'Number boxes keep a minimum width on narrow phones, so the planned-change box in the water deficit guide no longer shrinks to a sliver beside a long unit label.',
  ] },
  { version: 'v1.8.0', date: 'October 19, 2026', features: [
    'Guides rewritten against their sources: 3% bolus and re-lowering (European hyponatraemia guideline 2014, Sood 2013, Perianayagam 2008), potassium (Kardalas 2018), DKA/HHS (ADA/EASD consensus 2024), glucose infusion rate (ESPEN ICU 2019), raised ICP (SIBICC 2019, Osmitrol and 3% NaCl labels) and albumin (EASL 2018, Sort 1999, SAFE-TBI, CONFIRM, Surviving Sepsis 2021, Flexbumin labels).',
    'Albumin 5%, 20% and 25% and mannitol 20%: real Thai FDA registrations, records in the US, UK, EU and Japan, and label values with sources.',
  ], bugs: [
    'Removed Thai registration numbers, label links and records abroad for albumin and mannitol that did not exist.',
    'TOP Balance no longer shows pH, osmolarity from a label, or energy: its Thai document does not state them (osmolarity is calculated from its formula).',
    'DKA/HHS: insulin is now held below potassium 3.5 mmol/L (was 3.3), potassium is added below 5.0 mmol/L, dextrose is added below glucose 250 mg/dL, and 0.45% saline only when osmolality is not falling (was chosen by corrected sodium).',
    'Raised ICP: hypertonic saline has the same limits as mannitol (sodium 155 mmol/L, osmolality 320 mOsm/kg); the unsourced 360 mOsm/kg limit and comparison table were removed.',
    'Albumin after paracentesis of more than 5 L is 8 g per litre removed, and the guide no longer says that albumin is not needed under 5 L.',
    'Mannitol 20% pH is 5.0 (4.5–7.0) as on its label, and its card opens from the ICP guide.',
    'Albumin and mannitol are left out of the sodium change, water deficit and maintenance calculators.',
    'Version history in Thai no longer stops the app.',
  ] },
  { version: 'v1.7.0', date: 'October 16, 2026', features: [
    'Re-lowering guide for too-rapid correction of hyponatraemia, also a tab in the sodium guide.',
    'Albumin guide: paracentesis, SBP, AKI/hepatorenal syndrome, and 5% vs 20% vs 25%.',
    'Raised ICP guide: mannitol 20%, 3% saline, choosing an agent, and perfusion pressure.',
    'Human albumin 5% and 25% cards.',
    'Better text contrast in light and dark mode.',
  ], bugs: [] },
  { version: 'v1.4.0', date: 'October 15, 2026', features: [
    'The page description covers all five countries (Thailand, US, UK, EU and Japan), not Thailand only.',
    'Sodium change and water deficit guides: one-tap planned changes of 6, 8, 10 or 12 mmol/L; the sodium change guide also has Raise and Lower buttons.',
    '3% saline bolus tab in the sodium guide, potassium guide, and DKA/HHS guide.',
    'Glucose infusion rate calculator.',
    'Human albumin 20% and mannitol 20% cards; pH filter.',
    'Save a fluid card or the comparison table as a PNG image; compare up to 6 fluids.',
  ], bugs: [] },
  { version: 'v1.1.0', date: 'October 14, 2026', features: [
    '18 crystalloid fluids used in Thailand: NSS, NSS/2, 3% NaCl, 5% and 10% dextrose, 5%D/NSS, 5%D/N/2 (also with KCl 20 or 40), 5%D/N/3, 5%D/N/4, 5%D/N/5, LRS, Acetar, Acetar-5, TOP Balance, Sterofundin ISO and Plasma-Lyte A.',
    'Each card shows sodium, potassium, chloride, calcium, magnesium, buffer, dextrose, energy, osmolarity and pH per litre, each with its source; values worked out from a printed formula are marked "calc.".',
    'Thai FDA registrations for every fluid, with a link to each register record (checked 14 October 2026).',
    'Filters (type, sodium band, contents, Thai registration), search by short names such as NSS, D5W, DN/2, RLS, and by company, sort, tile and list views.',
    'Compare up to three fluids side by side with human plasma.',
    'Guides: fluid choice (NICE 5 Rs, Surviving Sepsis 2021), maintenance calculator (NICE CG174), sodium change per litre (Adrogué–Madias) and drip rate.',
    'Country chips and registration status as in the bronchodilator guide: Thailand, US, UK, EU and Japan, each with the products found and a link to their record; filter by country and by status (current, past, never).',
    'Water deficit guide for hypernatraemia: free water deficit, time to correct at a planned rate, and litres of each sodium-poor fluid for that day.',
  ], bugs: [] },
];
const CHANGELOG_TH = {"v1.9.3":{features:["หัวข้อแอปมีพื้นสีอ่อนตามหมวดของแอปแล้ว"],bugs:[]},
  'v1.9.2': { features: [
      'เลขเวอร์ชันย้ายไปอยู่ด้านล่างของหน้า เหมือนหน้าแรกของ MED Library แตะเพื่อเปิดประวัติการอัปเดตนี้',
      'บนโทรศัพท์: ตัวอักษรใหญ่ขึ้น (อย่างน้อย 12 px) และปุ่มใหญ่ขึ้น แท็บเล็ตและคอมพิวเตอร์ ไม่เปลี่ยน',
  ], bugs: [] },
  'v1.9.1': { features: [
      'เพิ่มค่า pH จากฉลากผลิตภัณฑ์ของโซเดียมไบคาร์บอเนต 7.5% Gelofusine Voluven และเดกซ์แทรน 40 ที่ยังไม่ทราบ (ไม่มีเอกสารระบุ): pH ของ 5%D/N/3, /4, /5, เดกซ์โทรส 10% ใน NSS, Ringer’s acetate, Acetar-5, TOP Balance, อัลบูมิน และพลังงานของสารน้ำที่มีอะซีเตตและพอลิเมอร์',
  ], bugs: [] },
  'v1.9.0': { features: [
    'มุมมองตารางใหม่ ถัดจากมุมมองการ์ดและรายการ: หนึ่งแถวต่อสารน้ำหนึ่งชนิด แสดงโซเดียม โพแทสเซียม คลอไรด์ แคลเซียม แมกนีเซียม บัฟเฟอร์ เดกซ์โทรส พลังงาน ออสโมลาริตี pH และทะเบียนรายประเทศ คอลัมน์ชื่อสารน้ำอยู่กับที่ขณะเลื่อนตารางไปด้านข้าง แตะแถวเพื่อเปิดรายละเอียด และปุ่มสลับแสดงชื่อมุมมองที่ใช้อยู่',
    'ปุ่มบริจาคใหม่ที่ส่วนหัวของหน้า (รูปหัวใจ): เปิดหน้าต่างแสดงคิวอาร์โค้ดพร้อมเพย์เพื่อสนับสนุนคู่มือ การบริจาคเป็นไปตามความสมัครใจและไม่มีผลต่อเนื้อหา',
      'ปุ่มคู่มือจัดเป็นกลุ่มตามงาน (เลือกสารน้ำ บำรุงรักษา และอัตราหยด; โซเดียม การลดโซเดียมกลับ และน้ำ; โพแทสเซียม DKA และอัตราให้กลูโคส; ความดันในกะโหลกสูง และอัลบูมิน) และใช้สีอ่อนแบบเดียวกับคู่มือยาพ่น การลดโซเดียมกลับใช้สีม่วงของโซเดียมแทนสีอำพันที่ซ้ำกับโพแทสเซียม',
      'สารน้ำใหม่ 14 ชนิด ตรวจทะเบียน อย. สหรัฐฯ สหราชอาณาจักร ไอร์แลนด์ และญี่ปุ่น เมื่อ 9 พฤศจิกายน 2569: เดกซ์โทรส 50% และ 20%; 0.9% NaCl + KCl 20 และ 40 mmol/L; 5% เดกซ์โทรสใน 0.9% NaCl + KCl 20 mmol/L; 5% เดกซ์โทรสในแลคเตตริงเกอร์; ริงเกอร์; 10% เดกซ์โทรสใน 0.9% NaCl; โซเดียมไบคาร์บอเนต 8.4% 7.5% และ 1.26% (ชนิดใหม่: โซเดียมไบคาร์บอเนต); เจลาติน 4% (Gelofusine) ไฮดรอกซีเอทิลสตาร์ช 6% (Voluven) และเดกซ์แทรน 40 10% Normosol-R pH 7.4 และ Isolyte S แสดงอยู่ใต้ Plasma-Lyte A เพราะสูตรเดียวกัน ที่ไม่ได้เพิ่มเพราะไม่มีทะเบียนหรือสูตรที่ยืนยันได้: Volulyte และ Tetraspan, NaCl 5% และ 7.5%, ไบคาร์บอเนต 1.4% เครื่องคำนวณโซเดียม การขาดน้ำ และสารน้ำบำรุงรักษาไม่รวมไบคาร์บอเนต คอลลอยด์ และเดกซ์โทรสที่สูงกว่า 10%',
      'นำข้อความบรรทัดใต้ชื่อแอปที่ส่วนหัวออก',
      'ปุ่มเครื่องมือเหนือปุ่มคู่มือ ใช้พับเก็บหรือแสดงปุ่มคู่มือ และแอปจำค่าที่เลือกไว้',
  ], bugs: [
    'ช่องกรอกตัวเลขมีความกว้างขั้นต่ำบนโทรศัพท์จอแคบ ช่องการเปลี่ยนแปลงที่วางแผนในคู่มือการขาดน้ำจึงไม่หดเหลือนิดเดียวข้างหน่วยที่ยาว',
  ] },
  'v1.8.0': { features: [
    'เขียนคู่มือใหม่ตามแหล่งอ้างอิง: 3% bolus และการลดโซเดียมกลับ (แนวทางยุโรป 2014, Sood 2013, Perianayagam 2008) โพแทสเซียม (Kardalas 2018) DKA/HHS (ADA/EASD 2024) อัตราการให้กลูโคส (ESPEN ICU 2019) ความดันในกะโหลกสูง (SIBICC 2019 ฉลาก Osmitrol และ 3% NaCl) และอัลบูมิน (EASL 2018, Sort 1999, SAFE-TBI, CONFIRM, Surviving Sepsis 2021 ฉลาก Flexbumin)',
    'อัลบูมิน 5% 20% 25% และแมนนิทอล 20%: ทะเบียน อย. จริง ข้อมูลทะเบียนในสหรัฐฯ สหราชอาณาจักร สหภาพยุโรป และญี่ปุ่น และค่าจากฉลากพร้อมแหล่งอ้างอิง',
  ], bugs: [
    'นำเลขทะเบียนไทย ลิงก์ฉลาก และข้อมูลทะเบียนต่างประเทศของอัลบูมินและแมนนิทอลที่ไม่มีอยู่จริงออก',
    'TOP Balance ไม่แสดง pH ออสโมลาริตีจากฉลาก และพลังงานอีก เพราะเอกสารของไทยไม่ได้ระบุ (ออสโมลาริตีคำนวณจากสูตรตำรับ)',
    'DKA/HHS: เลื่อนอินซูลินเมื่อโพแทสเซียมต่ำกว่า 3.5 mmol/L (เดิม 3.3) เติมโพแทสเซียมเมื่อต่ำกว่า 5.0 mmol/L เติมเดกซ์โทรสเมื่อน้ำตาลต่ำกว่า 250 mg/dL และใช้ 0.45% saline เฉพาะเมื่อออสโมลาลิตีไม่ลดลง (เดิมเลือกตามโซเดียมที่ปรับแล้ว)',
    'ความดันในกะโหลกสูง: hypertonic saline ใช้ขีดจำกัดเดียวกับแมนนิทอล (โซเดียม 155 mmol/L ออสโมลาลิตี 320 mOsm/kg) นำขีดจำกัด 360 mOsm/kg และตารางเปรียบเทียบที่ไม่มีแหล่งอ้างอิงออก',
    'อัลบูมินหลังเจาะน้ำในท้องมากกว่า 5 L คือ 8 g ต่อลิตรที่เจาะออก และคู่มือไม่ระบุแล้วว่าไม่ต้องให้อัลบูมินเมื่อน้อยกว่า 5 L',
    'pH ของแมนนิทอล 20% เป็น 5.0 (4.5–7.0) ตามฉลาก และเปิดการ์ดได้จากคู่มือความดันในกะโหลก',
    'ไม่รวมอัลบูมินและแมนนิทอลในเครื่องคำนวณการเปลี่ยนแปลงโซเดียม การขาดน้ำ และสารน้ำบำรุงรักษา',
    'เปิดประวัติเวอร์ชันภาษาไทยแล้วแอปไม่หยุดทำงานอีก',
  ] },
  'v1.7.0': { features: [
    'คู่มือการลดโซเดียมกลับเมื่อแก้โซเดียมต่ำเร็วเกินไป และเป็นแท็บในคู่มือโซเดียมด้วย',
    'คู่มืออัลบูมิน: การเจาะน้ำในท้อง SBP ไตวายเฉียบพลัน/hepatorenal syndrome และ 5% เทียบ 20% เทียบ 25%',
    'คู่มือความดันในกะโหลกสูง: แมนนิทอล 20% 3% saline การเลือกยา และความดันเลี้ยงสมอง',
    'การ์ดอัลบูมิน 5% และ 25%',
    'ข้อความอ่านง่ายขึ้นทั้งโหมดสว่างและมืด',
  ], bugs: [] },
  'v1.4.0': { features: [
    'คำอธิบายหน้าแอปครอบคลุมทั้งห้าประเทศ (ไทย สหรัฐฯ สหราชอาณาจักร สหภาพยุโรป และญี่ปุ่น) ไม่ใช่เฉพาะไทย',
    'คู่มือการเปลี่ยนแปลงโซเดียมและการขาดน้ำ: ปุ่มเลือกการเปลี่ยนแปลงที่วางแผน 6, 8, 10 หรือ 12 mmol/L และคู่มือการเปลี่ยนแปลงโซเดียมมีปุ่มเพิ่มและลด',
    'แท็บ 3% saline bolus ในคู่มือโซเดียม คู่มือโพแทสเซียม และคู่มือ DKA/HHS',
    'เครื่องคำนวณอัตราการให้กลูโคส',
    'การ์ดอัลบูมิน 20% และแมนนิทอล 20% ตัวกรอง pH',
    'บันทึกการ์ดสารน้ำหรือตารางเปรียบเทียบเป็นภาพ PNG เปรียบเทียบได้สูงสุด 6 ชนิด',
  ], bugs: [] },
  'v1.1.0': { features: [
    'สารน้ำคริสตัลลอยด์ 18 ชนิดที่ใช้ในประเทศไทย: NSS, NSS/2, 3% NaCl, 5% และ 10% เดกซ์โทรส, 5%D/NSS, 5%D/N/2 (และชนิดผสม KCl 20 หรือ 40), 5%D/N/3, 5%D/N/4, 5%D/N/5, LRS, Acetar, Acetar-5, TOP Balance, Sterofundin ISO และ Plasma-Lyte A',
    'แต่ละการ์ดแสดงโซเดียม โพแทสเซียม คลอไรด์ แคลเซียม แมกนีเซียม บัฟเฟอร์ เดกซ์โทรส พลังงาน ออสโมลาริตี และ pH ต่อลิตร พร้อมแหล่งอ้างอิง ค่าที่คำนวณจากสูตรตำรับจะมีเครื่องหมาย "คำนวณ"',
    'ทะเบียนยา อย. ของสารน้ำแต่ละชนิด พร้อมลิงก์ไปยังข้อมูลทะเบียนแต่ละรายการ (ตรวจสอบ 14 ตุลาคม 2569)',
    'ตัวกรอง (ชนิด ช่วงโซเดียม ส่วนประกอบ ทะเบียนไทย) ค้นหาด้วยชื่อย่อ เช่น NSS, D5W, DN/2, RLS และชื่อบริษัท เรียงลำดับ มุมมองการ์ดและรายการ',
    'เปรียบเทียบสารน้ำได้สูงสุด 3 ชนิด เทียบกับพลาสมา',
    'คู่มือ: การเลือกสารน้ำ (NICE 5 Rs, Surviving Sepsis 2021) คำนวณสารน้ำบำรุงรักษา (NICE CG174) การเปลี่ยนแปลงโซเดียมต่อลิตร (Adrogué–Madias) และอัตราหยด',
    'ชิปประเทศและสถานะทะเบียนแบบเดียวกับคู่มือยาขยายหลอดลม: ไทย สหรัฐฯ สหราชอาณาจักร สหภาพยุโรป และญี่ปุ่น พร้อมผลิตภัณฑ์ที่พบและลิงก์ไปยังข้อมูลทะเบียน กรองตามประเทศและสถานะ (ปัจจุบัน เคยมี ไม่เคยมี)',
    'คู่มือการขาดน้ำสำหรับโซเดียมสูง: ปริมาณน้ำที่ขาด เวลาที่ใช้แก้ตามอัตราที่วางแผน และปริมาณสารน้ำที่มีโซเดียมต่ำแต่ละชนิดในวันนั้น',
  ], bugs: [] },
};
const APP_VERSION = changelogData[0].version;
const TH_MONTHS = { January: 'ม.ค.', February: 'ก.พ.', March: 'มี.ค.', April: 'เม.ย.', May: 'พ.ค.', June: 'มิ.ย.', July: 'ก.ค.', August: 'ส.ค.', September: 'ก.ย.', October: 'ต.ค.', November: 'พ.ย.', December: 'ธ.ค.' };
const thaiDate = (d) => { const m = /^(\w+) (\d+), (\d{4})$/.exec(d); return m && TH_MONTHS[m[1]] ? `${m[2]} ${TH_MONTHS[m[1]]} ${+m[3] + 543}` : d; };

// =====================================================================
// Interface text
// =====================================================================
const translations = {
  en: {
    isTh: false,
    title: 'Adult IV Fluid Guide',
    discLink: 'Disclaimer and references ↓',
    themeToLight: 'Switch to light mode', themeToDark: 'Switch to dark mode',
    searchPlaceholder: 'Search fluid, short name (NSS, D5W, RLS) or company…', searchPlaceholderShort: 'Search fluids…',
    searchOpen: 'Search', searchClose: 'Close search',
    sortLabel: 'Sort', sortType: 'Type (saline first)', sortNameAsc: 'Name (A–Z)', sortNaDesc: 'Sodium (high → low)', sortNaAsc: 'Sodium (low → high)', sortClAsc: 'Chloride (low → high)', sortOsmAsc: 'Osmolarity (low → high)',
    gridView: 'Tile view', listView: 'List view', tableView: 'Table view', tableHint: 'One row per fluid, values per litre. The table scrolls sideways; the fluid column stays in place. Tap a row for its details.', colFluid: 'Fluid', colReg: 'Registration', filtersBtn: 'Filters',
    typeLabel: 'Type', families: { saline: 'Saline', balanced: 'Balanced', dextrose: 'Dextrose', dexsaline: 'Dextrose-saline', hypertonic: 'Hypertonic', alkali: 'Alkalinising', colloid: 'Colloid' },
    familyLong: { saline: 'Sodium chloride in water', balanced: 'Balanced crystalloid (buffered)', dextrose: 'Dextrose in water', dexsaline: 'Dextrose with sodium chloride', hypertonic: 'Hypertonic saline', alkali: 'Sodium bicarbonate', colloid: 'Colloid (plasma volume expander)' },
    naLabel: 'Na⁺', naBands: { low: '< 130', resus: '130–154', high: '> 154' }, naBandLong: { low: 'Sodium below 130 mmol/L', resus: 'Sodium 130–154 mmol/L', high: 'Sodium above 154 mmol/L' },
    naTitle: 'Sodium band. NICE CG174 1.3.1: crystalloids used for resuscitation contain sodium 130–154 mmol/L.',
    phLabel: 'pH', phBands: { acidic: '< 6.0', physio: '6.0–7.5' }, phBandLong: { acidic: 'Acidic (pH < 6.0)', physio: 'Near-physiological (pH 6.0–7.5)' },
    phTitle: 'Solution pH range: acidic crystalloids vs near-physiological buffered solutions.',
    containsLabel: 'Contains', contains: { k: 'K⁺', ca: 'Ca²⁺', mg: 'Mg²⁺', glucose: 'Glucose', buffer: 'Buffer' },
    containsLong: { k: 'Contains potassium', ca: 'Contains calcium', mg: 'Contains magnesium', glucose: 'Contains glucose', buffer: 'Contains a buffer' },
    thLabel: 'Thai FDA',
    countriesLabel: "Countries",
    countriesAll: "All",
    countriesAllTitle: "Show every country",
    countryCodes: {"th":"TH","us":"US","uk":"UK","eu":"EU","jp":"JP"},
    countryNames: {"th":"Thailand","us":"United States","uk":"United Kingdom","eu":"European Union (Ireland list)","jp":"Japan"},
    regLabel: "FDA",
    regTitle: "Registration status in the selected countries",
    regOpts: {"current":"Currently","past":"Past","never":"Never"},
    regStatus: {"current":"registered","past":"registration ended","never":"not registered"},
    regNeverText: (c) => `No product of this fluid and strength was found in ${c} (searched 14 Oct 2026).`,
    noCountry: "Choose at least one country.",
    registerNames: {"th":"Thai FDA register","us":"Drugs@FDA","uk":"NHS dm+d","eu":"HPRA (Ireland)","jp":"PMDA"},
    regMatchNote: "Other countries: a product of the same fluid and strength on that country's list. Formulas can differ slightly between makers and countries (for example Hartmann's solution in the UK and Ireland); check the local label. UK = products supplied to the NHS (dm+d); EU = the Irish list (HPRA), plus the Dutch register for Sterofundin ISO.",
    regNotes: {"usHetaOnly":"United States: the DailyMed labels found are hetastarch 450/0.7 (Hextend, hetastarch in sodium chloride); no Voluven (130/0.4) label was found.","jpHco7":"Japan: Meylon is sold as 7% and 8.4%, no 7.5% product was found.","jpDex40":"Japan: low-molecular dextran is sold in glucose and in lactated Ringer's, not in 0.9% sodium chloride.","euMan1015":"Ireland: only 10% and 15% mannitol are authorised now; the 20% product was withdrawn.","jpNoHalf":"Japan: no 0.45% sodium chloride infusion was found.","uk27":"UK: 2.7% sodium chloride infusion is supplied instead (Fresenius Kabi).","jp10":"Japan: only 10% sodium chloride ampoules were found.","jpNoDexSaline":"Japan: no dextrose-saline of this strength was found.","euNoKDexHalf":"Ireland: potassium chloride comes premixed in 5% glucose or 0.9% saline, not in 5% glucose with 0.45% saline.","ukK40":"UK: only the 0.15% (20 mmol/L) strength was found in 5% glucose with 0.45% saline.","ukLowSaline":"UK: low-sodium dextrose-saline is 0.18% sodium chloride in 4% glucose.","eu033":"Ireland: 0.3% sodium chloride comes with 3.3% glucose, not 5%.","euLowSaline":"Ireland: low-sodium dextrose-saline is 0.18% sodium chloride in 4% glucose.","us02":"US: the low-sodium strength is 0.2% sodium chloride in 5% dextrose.","hartmann":"Sold as compound sodium lactate (Hartmann's solution); its formula differs slightly from the US Lactated Ringer's.","sameAsPlaAbroad":"The same formula is sold as Plasma-Lyte (see its card).","euNl":"Not on the Irish list; authorised in the Netherlands (CBG, RVG 27041)."},
    chipsLabel: 'Active filters', clearShort: 'Clear', clearFilters: 'Clear all filters', chipRemove: (l) => `Remove filter: ${l}`,
    countShowing: 'Showing', countOf: 'of', countFluids: 'fluids',
    legendBtn: 'Key', legendTitle: 'Key', legendSub: 'How to read the cards',
    noFluids: 'No fluid matches these filters.',
    select: 'Select', selected: 'Selected', detailBtn: 'Details', detailClose: 'Close', clear: 'Clear', remove: 'Remove',
    exportPng: 'Export PNG', exportPngTitle: 'Download summary card as PNG image', exportComparePng: 'Export PNG',
    perLitre: 'per litre', unknown: 'Unknown', none: '–', calc: 'calc.', calcTitle: 'Calculated from the formula',
    rows: { na: 'Sodium', k: 'Potassium', cl: 'Chloride', ca: 'Calcium', mg: 'Magnesium', buffer: 'Buffer', dex: 'Dextrose', kcal: 'Energy', osm: 'Osmolarity', ph: 'pH' },
    units: { mmol: 'mmol/L', osm: 'mOsm/L', g: 'g/L', kcal: 'kcal/L' },
    buffers: { lactate: 'Lactate', acetate: 'Acetate', gluconate: 'Gluconate', malate: 'Malate', bicarbonate: 'Bicarbonate' },
    hydrous: 'hydrous', anhydrous: 'anhydrous',
    thCount: (n) => (n ? `Thai FDA: ${n} registered product${n > 1 ? 's' : ''}` : 'Not registered in Thailand'),
    flags: {
      vein: 'Over 900 mOsm/L: use a large or central vein',
      low: 'Hypotonic in the body: hyponatraemia risk',
      ca: 'Contains calcium: not with ceftriaxone or citrated blood',
      glu: 'Contains glucose: monitor blood glucose',
      cl: 'Chloride over 120 mmol/L: check chloride daily',
      resus: 'Sodium 130–154 mmol/L: resuscitation range',
      colloid: 'Colloid: monitor for circulatory overload and allergic reactions',
      osmotic: 'Hypertonic osmotic agent: monitor diuresis and serum osmolality',
    },
    flagNotes: {
      vein: 'US labels: hypertonic solutions may damage veins and should go through a large vein; consider a central vein for 900 mOsm/L or more.',
      low: 'Labels warn that fluids with less sodium than the patient’s serum, including dextrose solutions once the glucose is used, can cause hyponatraemia.',
      ca: "Ringer's acetate SmPC (Thai FDA): ceftriaxone must not be mixed or given at the same time as calcium-containing solutions, even through different lines. Lactated Ringer's label: do not give through the same set as citrated blood (risk of clotting).",
      glu: 'US dextrose labels: dextrose can worsen high blood glucose; monitor blood glucose and give insulin as needed.',
      cl: 'NICE CG174 1.2.5: after fluids with chloride over 120 mmol/L, check serum chloride daily.',
      resus: 'NICE CG174 1.3.1: use crystalloids with sodium 130–154 mmol/L for resuscitation (500 mL bolus over less than 15 minutes).',
      colloid: 'Flexbumin labels: do not use after hypersensitivity to albumin, or in severe anaemia or cardiac failure with normal or increased intravascular volume; infusing too fast can cause circulatory overload and pulmonary oedema.',
      osmotic: 'Osmitrol label: an osmotic diuretic; evaluate renal, cardiac and pulmonary status first; during and after infusion monitor serum osmolarity, electrolytes, acid-base balance, the osmol gap, volume status and urine output; use a set with an in-line filter (crystals); not through the same set as blood.',
    },
    // detail view
    detailComposition: 'Composition per litre', detailFormula: 'Formula (per litre)', detailFlags: 'Points to watch', detailThai: 'Registration by country',
    detailNoThai: 'No current Thai registration was found (searched 14 Oct 2026).',
    detailThaiNote: 'Each record below was opened on 14 Oct 2026; its formula matches this card. The list may not include every maker.',
    detailOpenRecord: 'Open register record',
    labelMEq: (v) => `label: ${v} mEq/L`,
    srcShow: 'Show sources', srcHide: 'Hide sources', srcLabel: 'Source',
    srcUnknown: 'No reference found', srcCalc: 'Calculated from the formula above',
    srcReg: (reg) => `Thai FDA register record ${reg}`,
    srcKcalFactor: '3.4 kcal per g of dextrose hydrous (US labels)',
    phOther: (ph) => `Not on this product's documents. Ringer's acetate of the same formula (Able Medical) states pH ${ph}.`,
    sameAsPla: 'Same formula as Plasma-Lyte A (US label: 294 mOsm/L, 21 kcal/L, pH 7.4).',
    thNotes: {
      man20Otsuka: 'Another Thai Otsuka record, 20% Mannitol Intravenous Infusion (1C 164/55), shows "awaiting status check" in the register (19 Oct 2026), so it is not listed.',
      sterofundinMg: 'The Thai register record lists magnesium chloride hexahydrate 0.37 g/L; the SmPC gives 0.20 g/L (1.0 mmol/L), which is used here.',
      acetar5Other: "Two other 5% dextrose in Ringer's acetate products are registered with dextrose monohydrate instead of anhydrous dextrose (a little less glucose): ARI-5 (Thai Nakorn Patana, 2A 604/31) and 5% Dextrose in Acetated Ringer's (Starlab, 2C 21/51).",
    },
    plasma: 'Plasma', plasmaNote: 'Human plasma: Myburgh & Mythen, NEJM 2013',
    // selection bar and compare
    selectMax: 'Up to 6 fluids can be selected', compare: 'Compare', compareTitle: 'Compare fluids', compareSub: 'Per litre, next to human plasma',
    naChangeBtn: 'Na⁺ change',
    // key
    keyValues: 'Values', keyValuesText: 'All values are per litre of fluid. Sodium, potassium, chloride, calcium, magnesium and buffers are in mmol/L; calcium and magnesium printed in mEq/L on a label are divided by 2.',
    keyCalc: 'Calculated from the formula: the label (or the Thai FDA register record) gives the salts in grams, and the amount of each ion is worked out from them. Osmolarity "calc." adds up all the particles, as the US labels do.',
    keyUnknown: 'No document for this product gives the value.',
    keyNone: 'The fluid contains none.',
    keyCountries: 'Country chips', keyChipCurrent: 'Registered (country colour); the line beside it names the makers', keyChipPast: 'Registration ended (withdrawn or discontinued)', keyChipNever: 'Not registered: no product of this fluid and strength found', keyBands: 'Sodium bands', keyFlags: 'Warnings at the bottom of each card', keyFamilies: 'Types',
    // guides
    tools: 'Tools',
    guides: { choose: 'Fluid choice', maint: 'Maintenance', sodium: 'Sodium & 3% bolus', relower: 'Relowering (ODS)', kguide: 'Potassium guide', dka: 'DKA / HHS', water: 'Water deficit', drip: 'Drip rate', gir: 'GIR Calculator', icp: 'ICP & Osmotherapy', albumin: 'Albumin Guide' },
    guideShort: { choose: 'Choice', maint: 'Maint.', sodium: 'Na⁺', relower: 'Relower', kguide: 'K⁺', dka: 'DKA', water: 'Water', drip: 'Drip', gir: 'GIR', icp: 'ICP', albumin: 'Albumin' },
    // disclaimer and references
    discTitle: 'Disclaimer',
    discPoints: [
      'This guide supports, and does not replace, clinical judgement. Check the label of the bag you are using: products from different makers may differ.',
      'Values come from product labels and the Thai FDA register. Values marked "calc." are worked out from the printed formula; "Unknown" means no document was found.',
      'The calculators give estimates only. Recheck serum sodium, potassium and fluid balance regularly.',
      'For adults only. Children need their own fluid guidance.',
    ],
    discReviewed: 'Data checked 14 October 2026.',
    refTitle: 'References', refUsedFor: 'Used for',
    refUsed: {
      nice: 'Resuscitation sodium range, maintenance amounts, chloride monitoring, 5 Rs', ssc: 'Fluid choice in sepsis', myburgh: 'Human plasma values', adrogueHypo: 'Sodium change per litre formula and total body water', adrogueHyper: 'Hypernatraemia correction rate',
      spasovski: 'Hyponatraemia correction limits', devine: 'Ideal body weight', thfda: 'Thai registrations, holders and formulas',
      szczech: 'Free water deficit formula and correction limit', drugsfda: 'US registration status', dmd: 'UK products and status', hpra: 'EU (Ireland) registration status', pmda: 'Japan registrations',
      adaDka: 'DKA/HHS fluids, dextrose, potassium and insulin rates', katz: 'Glucose-adjusted sodium', kardalas: 'Hypokalaemia severity, deficit and IV potassium', espenIcu: 'Glucose infusion limits in ICU', sibicc: 'ICP/CPP thresholds, osmotherapy dose and limits', easl: 'Albumin in paracentesis, SBP, AKI/HRS; terlipressin and noradrenaline', sortSbp: 'Albumin in SBP trial', safeTbi: 'Albumin in traumatic brain injury', confirm: 'Terlipressin respiratory risk', sood: 'Desmopressin clamp with 3% saline', perianayagam: 'Desmopressin and 5% dextrose to re-lower sodium',
      usD50: '50% dextrose: osmolarity, pH', usKNaCl: 'NSS + KCl: osmolarity and pH', usD5LR: "5% dextrose in lactated Ringer's: osmolarity, pH, energy", usRinger: "Ringer's solution: osmolarity, pH", usHco3: 'Sodium bicarbonate: pH, strength', usHco75: 'Sodium bicarbonate 7.5%: pH', ukGelo: 'Gelofusine: pH', nzVoluven: 'Voluven: pH', usLMD: 'Dextran 40 in NaCl: pH',
      usNaCl09: 'NSS values', usNaCl045: 'NSS/2 values, hyponatraemia warning', usNaCl3: '3% NaCl values, large-vein warning', usDex: '5% and 10% dextrose values, central vein at 900 mOsm/L or more, blood glucose', usDexNaCl: '5%D/NSS and 5%D/N/2 values, hyponatraemia warning', usKDexNaCl: '5%D/N/2 with KCl values',
      usLR: "Lactated Ringer's values, citrated-blood warning", usPL: 'Plasma-Lyte A values', usAlb5: 'Albumin 5%: sodium and oncotic effect', usAlb: 'Albumin 20%: sodium, oncotic effect, contraindications', usAlb25: 'Albumin 25%: sodium and oncotic effect', usMan: 'Mannitol 20% values, dosing and monitoring', thTopBal: 'TOP Balance values', thAcetRinger: "Ringer's acetate pH, calcium and ceftriaxone warning", euSterofundin: 'Sterofundin ISO values',
    },
    madeBy: 'Made by Warodom Phaenthong, M.D.',
    changelogTitle: 'Version history', changelogSub: 'What changed and when', latest: 'Latest', newFeatures: 'New', bugFixes: 'Fixes',
  },
  th: {
    isTh: true,
    title: 'คู่มือสารน้ำทางหลอดเลือดดำ (ผู้ใหญ่)',
    discLink: 'ข้อควรทราบและเอกสารอ้างอิง ↓',
    themeToLight: 'เปลี่ยนเป็นโหมดสว่าง', themeToDark: 'เปลี่ยนเป็นโหมดมืด',
    searchPlaceholder: 'ค้นหาสารน้ำ ชื่อย่อ (NSS, D5W, RLS) หรือบริษัท…', searchPlaceholderShort: 'ค้นหาสารน้ำ…',
    searchOpen: 'ค้นหา', searchClose: 'ปิดการค้นหา',
    sortLabel: 'เรียงลำดับ', sortType: 'ชนิด (น้ำเกลือก่อน)', sortNameAsc: 'ชื่อ (A–Z)', sortNaDesc: 'โซเดียม (มาก → น้อย)', sortNaAsc: 'โซเดียม (น้อย → มาก)', sortClAsc: 'คลอไรด์ (น้อย → มาก)', sortOsmAsc: 'ออสโมลาริตี (น้อย → มาก)',
    gridView: 'มุมมองการ์ด', listView: 'มุมมองรายการ', tableView: 'มุมมองตาราง', tableHint: 'หนึ่งแถวต่อสารน้ำหนึ่งชนิด ค่าต่อลิตร เลื่อนตารางไปด้านข้างได้ โดยคอลัมน์ชื่อสารน้ำอยู่กับที่ แตะแถวเพื่อดูรายละเอียด', colFluid: 'สารน้ำ', colReg: 'ทะเบียน', filtersBtn: 'ตัวกรอง',
    typeLabel: 'ชนิด', families: { saline: 'น้ำเกลือ', balanced: 'Balanced', dextrose: 'เดกซ์โทรส', dexsaline: 'เดกซ์โทรส-เกลือ', hypertonic: 'เกลือเข้มข้น', alkali: 'ด่าง (ไบคาร์บอเนต)', colloid: 'คอลลอยด์' },
    familyLong: { saline: 'โซเดียมคลอไรด์ในน้ำ', balanced: 'Balanced crystalloid (มีบัฟเฟอร์)', dextrose: 'เดกซ์โทรสในน้ำ', dexsaline: 'เดกซ์โทรสผสมโซเดียมคลอไรด์', hypertonic: 'น้ำเกลือความเข้มข้นสูง', alkali: 'โซเดียมไบคาร์บอเนต', colloid: 'สารน้ำคอลลอยด์ (เพิ่มปริมาตรพลาสมา)' },
    naLabel: 'Na⁺', naBands: { low: '< 130', resus: '130–154', high: '> 154' }, naBandLong: { low: 'โซเดียมต่ำกว่า 130 mmol/L', resus: 'โซเดียม 130–154 mmol/L', high: 'โซเดียมสูงกว่า 154 mmol/L' },
    naTitle: 'ช่วงโซเดียม NICE CG174 1.3.1: สารน้ำคริสตัลลอยด์สำหรับกู้ชีพมีโซเดียม 130–154 mmol/L',
    phLabel: 'pH', phBands: { acidic: '< 6.0', physio: '6.0–7.5' }, phBandLong: { acidic: 'กรด (pH < 6.0)', physio: 'ใกล้เคียงพลาสมา (pH 6.0–7.5)' },
    phTitle: 'ช่วงความเป็นกรด-ด่าง: สารน้ำที่เป็นกรด เทียบกับสารน้ำที่มีบัฟเฟอร์ใกล้เคียงพลาสมา',
    containsLabel: 'มี', contains: { k: 'K⁺', ca: 'Ca²⁺', mg: 'Mg²⁺', glucose: 'กลูโคส', buffer: 'บัฟเฟอร์' },
    containsLong: { k: 'มีโพแทสเซียม', ca: 'มีแคลเซียม', mg: 'มีแมกนีเซียม', glucose: 'มีกลูโคส', buffer: 'มีบัฟเฟอร์' },
    thLabel: 'อย.',
    countriesLabel: "ประเทศ",
    countriesAll: "ทั้งหมด",
    countriesAllTitle: "แสดงทุกประเทศ",
    countryCodes: {"th":"TH","us":"US","uk":"UK","eu":"EU","jp":"JP"},
    countryNames: {"th":"ไทย","us":"สหรัฐอเมริกา","uk":"สหราชอาณาจักร","eu":"สหภาพยุโรป (รายการไอร์แลนด์)","jp":"ญี่ปุ่น"},
    regLabel: "อย.",
    regTitle: "สถานะทะเบียนในประเทศที่เลือก",
    regOpts: {"current":"ปัจจุบัน","past":"เคยมี","never":"ไม่เคยมี"},
    regStatus: {"current":"มีทะเบียน","past":"ทะเบียนสิ้นสุดแล้ว","never":"ไม่มีทะเบียน"},
    regNeverText: (c) => `ไม่พบผลิตภัณฑ์สารน้ำชนิดและความแรงนี้ใน${c} (ค้นหา 14 ต.ค. 2569)`,
    noCountry: "เลือกอย่างน้อยหนึ่งประเทศ",
    registerNames: {"th":"ทะเบียนยา อย.","us":"Drugs@FDA","uk":"NHS dm+d","eu":"HPRA (ไอร์แลนด์)","jp":"PMDA"},
    regMatchNote: "ประเทศอื่น: ผลิตภัณฑ์สารน้ำชนิดและความแรงเดียวกันในรายการของประเทศนั้น สูตรตำรับอาจต่างกันเล็กน้อยตามผู้ผลิตและประเทศ (เช่น Hartmann's solution ในสหราชอาณาจักรและไอร์แลนด์) ตรวจฉลากในประเทศนั้น UK = ผลิตภัณฑ์ที่จัดส่งให้ NHS (dm+d) EU = รายการของไอร์แลนด์ (HPRA) และทะเบียนเนเธอร์แลนด์สำหรับ Sterofundin ISO",
    regNotes: {"usHetaOnly":"สหรัฐฯ: ฉลาก DailyMed ที่พบเป็น hetastarch 450/0.7 (Hextend, hetastarch in sodium chloride) ไม่พบฉลาก Voluven (130/0.4)","jpHco7":"ญี่ปุ่น: เมโรนมี 7% และ 8.4% ไม่พบผลิตภัณฑ์ 7.5%","jpDex40":"ญี่ปุ่น: เดกซ์แทรนโมเลกุลต่ำมีในกลูโคสและในแลคเตตริงเกอร์ ไม่มีใน 0.9% โซเดียมคลอไรด์","euMan1015":"ไอร์แลนด์: ปัจจุบันมีเฉพาะแมนนิทอล 10% และ 15% ผลิตภัณฑ์ 20% ถูกถอนแล้ว","jpNoHalf":"ญี่ปุ่น: ไม่พบ 0.45% โซเดียมคลอไรด์ชนิดหยด","uk27":"สหราชอาณาจักร: มี 2.7% โซเดียมคลอไรด์แทน (Fresenius Kabi)","jp10":"ญี่ปุ่น: พบเฉพาะแอมพูล 10% โซเดียมคลอไรด์","jpNoDexSaline":"ญี่ปุ่น: ไม่พบเดกซ์โทรส-เกลือความแรงนี้","euNoKDexHalf":"ไอร์แลนด์: โพแทสเซียมคลอไรด์ผสมสำเร็จมีใน 5% กลูโคสหรือ 0.9% เกลือ ไม่มีใน 5% กลูโคสกับ 0.45% เกลือ","ukK40":"สหราชอาณาจักร: พบเฉพาะความแรง 0.15% (20 mmol/L) ใน 5% กลูโคสกับ 0.45% เกลือ","ukLowSaline":"สหราชอาณาจักร: เดกซ์โทรส-เกลือโซเดียมต่ำคือ 0.18% โซเดียมคลอไรด์ใน 4% กลูโคส","eu033":"ไอร์แลนด์: 0.3% โซเดียมคลอไรด์มากับ 3.3% กลูโคส ไม่ใช่ 5%","euLowSaline":"ไอร์แลนด์: เดกซ์โทรส-เกลือโซเดียมต่ำคือ 0.18% โซเดียมคลอไรด์ใน 4% กลูโคส","us02":"สหรัฐฯ: ความแรงโซเดียมต่ำคือ 0.2% โซเดียมคลอไรด์ใน 5% เดกซ์โทรส","hartmann":"จำหน่ายในชื่อ compound sodium lactate (Hartmann's solution) สูตรต่างจาก Lactated Ringer's ของสหรัฐฯ เล็กน้อย","sameAsPlaAbroad":"สูตรเดียวกันจำหน่ายในชื่อ Plasma-Lyte (ดูการ์ดของ Plasma-Lyte)","euNl":"ไม่อยู่ในรายการของไอร์แลนด์ ได้รับอนุญาตในเนเธอร์แลนด์ (CBG, RVG 27041)"},
    chipsLabel: 'ตัวกรองที่ใช้อยู่', clearShort: 'ล้าง', clearFilters: 'ล้างตัวกรองทั้งหมด', chipRemove: (l) => `เอาตัวกรองออก: ${l}`,
    countShowing: 'แสดง', countOf: 'จาก', countFluids: 'ชนิด',
    legendBtn: 'คำอธิบาย', legendTitle: 'คำอธิบายสัญลักษณ์', legendSub: 'วิธีอ่านการ์ด',
    noFluids: 'ไม่พบสารน้ำที่ตรงกับตัวกรอง',
    select: 'เลือก', selected: 'เลือกแล้ว', detailBtn: 'รายละเอียด', detailClose: 'ปิด', clear: 'ล้าง', remove: 'นำออก',
    exportPng: 'ส่งออกเป็น PNG', exportPngTitle: 'ดาวน์โหลดการ์ดสรุปข้อมูลเป็นรูปภาพ PNG', exportComparePng: 'ส่งออกเป็น PNG',
    perLitre: 'ต่อลิตร', unknown: 'ไม่ทราบ', none: '–', calc: 'คำนวณ', calcTitle: 'คำนวณจากสูตรตำรับ',
    rows: { na: 'โซเดียม', k: 'โพแทสเซียม', cl: 'คลอไรด์', ca: 'แคลเซียม', mg: 'แมกนีเซียม', buffer: 'บัฟเฟอร์', dex: 'เดกซ์โทรส', kcal: 'พลังงาน', osm: 'ออสโมลาริตี', ph: 'pH' },
    units: { mmol: 'mmol/L', osm: 'mOsm/L', g: 'g/L', kcal: 'kcal/L' },
    buffers: { lactate: 'แลคเตต', acetate: 'อะซีเตต', gluconate: 'กลูโคเนต', malate: 'มาเลต', bicarbonate: 'ไบคาร์บอเนต' },
    hydrous: 'โมโนไฮเดรต', anhydrous: 'แอนไฮดรัส',
    thCount: (n) => (n ? `อย.: มีทะเบียน ${n} รายการ` : 'ไม่มีทะเบียนในประเทศไทย'),
    flags: {
      vein: 'เกิน 900 mOsm/L: ให้ทางหลอดเลือดใหญ่หรือ central',
      low: 'Hypotonic ในร่างกาย: เสี่ยงโซเดียมต่ำ',
      ca: 'มีแคลเซียม: ห้ามให้ร่วมกับ ceftriaxone หรือเลือดที่มี citrate',
      glu: 'มีกลูโคส: ติดตามระดับน้ำตาลในเลือด',
      cl: 'คลอไรด์เกิน 120 mmol/L: ตรวจคลอไรด์ทุกวัน',
      resus: 'โซเดียม 130–154 mmol/L: ช่วงสำหรับกู้ชีพ',
      colloid: 'คอลลอยด์: ติดตามภาวะน้ำเกินและปฏิกิริยาแพ้',
      osmotic: 'สารขับปัสสาวะออสโมติก: ติดตามปริมาณปัสสาวะและออสโมลาลิตี',
    },
    flagNotes: {
      vein: 'ฉลากสหรัฐฯ: สารละลาย hypertonic อาจทำลายหลอดเลือดดำ ควรให้ทางหลอดเลือดดำใหญ่ และพิจารณา central vein เมื่อ 900 mOsm/L ขึ้นไป',
      low: 'ฉลากเตือนว่าสารน้ำที่มีโซเดียมน้อยกว่าโซเดียมในเลือดผู้ป่วย รวมถึงสารละลายเดกซ์โทรสเมื่อกลูโคสถูกใช้ไปแล้ว ทำให้เกิดโซเดียมต่ำได้',
      ca: "SmPC ของ Ringer's acetate (อย.): ห้ามผสมหรือให้ ceftriaxone พร้อมกับสารน้ำที่มีแคลเซียม แม้ผ่านสายคนละเส้น ฉลาก Lactated Ringer's: ห้ามให้ผ่านชุดสายเดียวกับเลือดที่มี citrate (เสี่ยงเลือดแข็งตัว)",
      glu: 'ฉลากเดกซ์โทรสสหรัฐฯ: เดกซ์โทรสทำให้น้ำตาลในเลือดสูงขึ้นได้ ควรติดตามระดับน้ำตาลและให้อินซูลินตามความจำเป็น',
      cl: 'NICE CG174 1.2.5: หลังให้สารน้ำที่มีคลอไรด์เกิน 120 mmol/L ให้ตรวจคลอไรด์ในเลือดทุกวัน',
      resus: 'NICE CG174 1.3.1: ใช้คริสตัลลอยด์ที่มีโซเดียม 130–154 mmol/L สำหรับกู้ชีพ (bolus 500 mL ภายในไม่เกิน 15 นาที)',
      colloid: 'ฉลาก Flexbumin: ห้ามใช้เมื่อเคยแพ้อัลบูมิน หรือมีภาวะซีดรุนแรงหรือหัวใจล้มเหลวที่ปริมาตรในหลอดเลือดปกติหรือเกิน การให้เร็วเกินไปทำให้สารน้ำเกินและน้ำท่วมปอดได้',
      osmotic: 'ฉลาก Osmitrol: เป็นยาขับปัสสาวะออสโมติก ประเมินการทำงานของไต หัวใจ และปอดก่อนให้ ระหว่างและหลังให้ติดตามออสโมลาริตีในเลือด อิเล็กโทรไลต์ กรด-ด่าง osmol gap ภาวะสารน้ำ และปริมาณปัสสาวะ ใช้ชุดให้สารน้ำที่มีตัวกรอง (อาจตกผลึก) และห้ามให้ผ่านชุดสายเดียวกับเลือด',
    },
    detailComposition: 'ส่วนประกอบต่อลิตร', detailFormula: 'สูตรตำรับ (ต่อลิตร)', detailFlags: 'ข้อควรระวัง', detailThai: 'ทะเบียนตามประเทศ',
    detailNoThai: 'ไม่พบทะเบียนที่ยังคงอยู่ในประเทศไทย (ค้นหา 14 ต.ค. 2569)',
    detailThaiNote: 'เปิดดูข้อมูลทะเบียนทุกรายการด้านล่างเมื่อ 14 ต.ค. 2569 สูตรตำรับตรงกับการ์ดนี้ รายการอาจไม่ครบทุกผู้ผลิต',
    detailOpenRecord: 'เปิดข้อมูลทะเบียน',
    labelMEq: (v) => `ฉลาก: ${v} mEq/L`,
    srcShow: 'แสดงแหล่งอ้างอิง', srcHide: 'ซ่อนแหล่งอ้างอิง', srcLabel: 'แหล่งอ้างอิง',
    srcUnknown: 'ไม่พบเอกสารอ้างอิง', srcCalc: 'คำนวณจากสูตรตำรับด้านบน',
    srcReg: (reg) => `ข้อมูลทะเบียน อย. ${reg}`,
    srcKcalFactor: '3.4 kcal ต่อกรัมของเดกซ์โทรสโมโนไฮเดรต (ฉลากสหรัฐฯ)',
    phOther: (ph) => `ไม่มีในเอกสารของผลิตภัณฑ์นี้ Ringer's acetate สูตรเดียวกัน (Able Medical) ระบุ pH ${ph}`,
    sameAsPla: 'สูตรเดียวกับ Plasma-Lyte A (ฉลากสหรัฐฯ: 294 mOsm/L, 21 kcal/L, pH 7.4)',
    thNotes: {
      man20Otsuka: 'ทะเบียนของไทยโอซูก้าอีกรายการ 20% Mannitol Intravenous Infusion (1C 164/55) มีสถานะ "รอตรวจสอบสถานะ" ในฐานข้อมูล อย. (19 ต.ค. 2569) จึงไม่ได้แสดง',
      sterofundinMg: 'ข้อมูลทะเบียนไทยระบุแมกนีเซียมคลอไรด์เฮกซะไฮเดรต 0.37 g/L แต่ SmPC ระบุ 0.20 g/L (1.0 mmol/L) ซึ่งใช้ในแอปนี้',
      acetar5Other: "มีผลิตภัณฑ์ 5% เดกซ์โทรสใน Ringer's acetate อีก 2 รายการที่ใช้เดกซ์โทรสโมโนไฮเดรตแทนแอนไฮดรัส (กลูโคสน้อยกว่าเล็กน้อย): ARI-5 (ไทยนครพัฒนา, 2A 604/31) และ 5% Dextrose in Acetated Ringer's (สตาร์แล็บ, 2C 21/51)",
    },
    plasma: 'พลาสมา', plasmaNote: 'พลาสมามนุษย์: Myburgh & Mythen, NEJM 2013',
    selectMax: 'เลือกได้สูงสุด 6 ชนิด', compare: 'เปรียบเทียบ', compareTitle: 'เปรียบเทียบสารน้ำ', compareSub: 'ต่อลิตร เทียบกับพลาสมามนุษย์',
    naChangeBtn: 'การเปลี่ยน Na⁺',
    keyValues: 'ค่าต่าง ๆ', keyValuesText: 'ทุกค่าเป็นต่อลิตรของสารน้ำ โซเดียม โพแทสเซียม คลอไรด์ แคลเซียม แมกนีเซียม และบัฟเฟอร์ เป็น mmol/L แคลเซียมและแมกนีเซียมที่ฉลากระบุเป็น mEq/L หารด้วย 2',
    keyCalc: 'คำนวณจากสูตรตำรับ: ฉลาก (หรือข้อมูลทะเบียน อย.) ระบุเกลือเป็นกรัม แล้วคำนวณปริมาณไอออนจากเกลือนั้น ออสโมลาริตีที่ "คำนวณ" คือผลรวมของอนุภาคทั้งหมด แบบเดียวกับฉลากสหรัฐฯ',
    keyUnknown: 'ไม่มีเอกสารของผลิตภัณฑ์นี้ที่ระบุค่า',
    keyNone: 'สารน้ำนี้ไม่มีส่วนประกอบนี้',
    keyCountries: 'ชิปประเทศ', keyChipCurrent: 'มีทะเบียน (สีของประเทศ) ข้างชิประบุผู้ผลิต', keyChipPast: 'ทะเบียนสิ้นสุดแล้ว (ถอนหรือเลิกจำหน่าย)', keyChipNever: 'ไม่มีทะเบียน: ไม่พบผลิตภัณฑ์ชนิดและความแรงนี้', keyBands: 'ช่วงโซเดียม', keyFlags: 'คำเตือนด้านล่างของแต่ละการ์ด', keyFamilies: 'ชนิด',
    tools: 'เครื่องมือ',
    guides: { choose: 'เลือกสารน้ำ', maint: 'บำรุงรักษา', sodium: 'Na⁺ และ 3% bolus', relower: 'การลด Na กลับ (ODS)', kguide: 'คู่มือโพแทสเซียม', dka: 'โปรโตคอล DKA/HHS', water: 'การขาดน้ำ', drip: 'อัตราหยด', gir: 'เครื่องคำนวณ GIR', icp: 'ICP และ Osmotherapy', albumin: 'แนวทางใช้อัลบูมิน' },
    guideShort: { choose: 'เลือก', maint: 'บำรุง', sodium: 'Na⁺', relower: 'ลด Na กลับ', kguide: 'K⁺', dka: 'DKA', water: 'น้ำ', drip: 'หยด', gir: 'GIR', icp: 'ICP', albumin: 'อัลบูมิน' },
    discTitle: 'ข้อควรทราบ',
    discPoints: [
      'คู่มือนี้ช่วยประกอบการตัดสินใจทางคลินิก ไม่ได้ใช้แทน ตรวจสอบฉลากของถุงที่ใช้จริงเสมอ เพราะผลิตภัณฑ์ต่างผู้ผลิตอาจแตกต่างกัน',
      'ค่าต่าง ๆ มาจากฉลากผลิตภัณฑ์และทะเบียน อย. ค่าที่มีเครื่องหมาย "คำนวณ" คำนวณจากสูตรตำรับ ส่วน "ไม่ทราบ" คือไม่พบเอกสาร',
      'เครื่องคำนวณให้ค่าประมาณเท่านั้น ควรตรวจโซเดียม โพแทสเซียม และสมดุลสารน้ำซ้ำเป็นระยะ',
      'สำหรับผู้ใหญ่เท่านั้น เด็กต้องใช้แนวทางเฉพาะ',
    ],
    discReviewed: 'ตรวจสอบข้อมูล 14 ตุลาคม 2569',
    refTitle: 'เอกสารอ้างอิง', refUsedFor: 'ใช้สำหรับ',
    refUsed: {
      nice: 'ช่วงโซเดียมสำหรับกู้ชีพ ปริมาณสารน้ำบำรุงรักษา การติดตามคลอไรด์ 5 Rs', ssc: 'การเลือกสารน้ำในภาวะติดเชื้อในกระแสเลือด', myburgh: 'ค่าพลาสมามนุษย์', adrogueHypo: 'สูตรการเปลี่ยนแปลงโซเดียมต่อลิตรและน้ำในร่างกาย', adrogueHyper: 'อัตราการแก้โซเดียมสูง',
      spasovski: 'ขีดจำกัดการแก้โซเดียมต่ำ', devine: 'น้ำหนักตัวในอุดมคติ', thfda: 'ทะเบียนไทย ผู้รับอนุญาต และสูตรตำรับ',
      szczech: 'สูตรการขาดน้ำอิสระและขีดจำกัดการแก้ไข', drugsfda: 'สถานะทะเบียนสหรัฐฯ', dmd: 'ผลิตภัณฑ์และสถานะในสหราชอาณาจักร', hpra: 'สถานะทะเบียน EU (ไอร์แลนด์)', pmda: 'ทะเบียนญี่ปุ่น',
      adaDka: 'สารน้ำ เดกซ์โทรส โพแทสเซียม และอินซูลินใน DKA/HHS', katz: 'โซเดียมปรับตามน้ำตาล', kardalas: 'ความรุนแรงของโพแทสเซียมต่ำ ปริมาณที่ขาด และการให้ทางหลอดเลือด', espenIcu: 'ขีดจำกัดการให้กลูโคสใน ICU', sibicc: 'เกณฑ์ ICP/CPP ขนาดและขีดจำกัดสารออสโมติก', easl: 'อัลบูมินในการเจาะน้ำในท้อง SBP AKI/HRS terlipressin และ noradrenaline', sortSbp: 'งานวิจัยอัลบูมินใน SBP', safeTbi: 'อัลบูมินในบาดเจ็บที่สมอง', confirm: 'ความเสี่ยงต่อระบบหายใจของ terlipressin', sood: 'Desmopressin clamp ร่วมกับ 3% saline', perianayagam: 'Desmopressin และ 5% dextrose เพื่อลดโซเดียมกลับ',
      usD50: 'เดกซ์โทรส 50%: ออสโมลาริตี pH', usKNaCl: 'NSS + KCl: ออสโมลาริตีและ pH', usD5LR: '5% เดกซ์โทรสในแลคเตตริงเกอร์: ออสโมลาริตี pH พลังงาน', usRinger: 'ริงเกอร์: ออสโมลาริตี pH', usHco3: 'โซเดียมไบคาร์บอเนต: pH และความเข้มข้น', usHco75: 'โซเดียมไบคาร์บอเนต 7.5%: pH', ukGelo: 'Gelofusine: pH', nzVoluven: 'Voluven: pH', usLMD: 'เดกซ์แทรน 40 ใน NaCl: pH',
      usNaCl09: 'ค่าของ NSS', usNaCl045: 'ค่าของ NSS/2', usNaCl3: 'ค่าของ 3% NaCl คำเตือนให้ทางหลอดเลือดใหญ่', usDex: 'ค่าของ 5% และ 10% เดกซ์โทรส central vein เมื่อ 900 mOsm/L ขึ้นไป น้ำตาลในเลือด', usDexNaCl: 'ค่าของ 5%D/NSS และ 5%D/N/2 คำเตือนโซเดียมต่ำ', usKDexNaCl: 'ค่าของ 5%D/N/2 ผสม KCl',
      usLR: "ค่าของ Lactated Ringer's คำเตือนเรื่องแคลเซียม", usPL: 'ค่าของ Plasma-Lyte A', usAlb5: 'อัลบูมิน 5%: โซเดียมและผลทางออนโคติก', usAlb: 'อัลบูมิน 20%: โซเดียม ผลทางออนโคติก ข้อห้ามใช้', usAlb25: 'อัลบูมิน 25%: โซเดียมและผลทางออนโคติก', usMan: 'ค่า ขนาดยา และการติดตามของแมนนิทอล 20%', thTopBal: 'ค่าของ TOP Balance', thAcetRinger: "pH ของ Ringer's acetate คำเตือนแคลเซียมกับ ceftriaxone", euSterofundin: 'ค่าของ Sterofundin ISO',
    },
    madeBy: 'Made by Warodom Phaenthong, M.D.',
    changelogTitle: 'ประวัติเวอร์ชัน', changelogSub: 'สิ่งที่เปลี่ยนแปลงและวันที่', latest: 'ล่าสุด', newFeatures: 'ใหม่', bugFixes: 'แก้ไข',
  },
};

// =====================================================================
// Display helpers
// =====================================================================
const FAMILY_STYLE = {
  saline: { tag: 'bg-sky-100 text-sky-800', hex: '#0ea5e9', edge: 'border-t-sky-500' },
  balanced: { tag: 'bg-emerald-100 text-emerald-800', hex: '#10b981', edge: 'border-t-emerald-500' },
  dextrose: { tag: 'bg-amber-100 text-amber-800', hex: '#f59e0b', edge: 'border-t-amber-500' },
  dexsaline: { tag: 'bg-violet-100 text-violet-800', hex: '#8b5cf6', edge: 'border-t-violet-500' },
  hypertonic: { tag: 'bg-rose-100 text-rose-800', hex: '#f43f5e', edge: 'border-t-rose-500' },
  alkali: { tag: 'bg-teal-100 text-teal-800', hex: '#14b8a6', edge: 'border-t-teal-500' },
  colloid: { tag: 'bg-purple-100 text-purple-800', hex: '#9333ea', edge: 'border-t-purple-500' },
};
const FAMILIES = ['saline', 'balanced', 'dextrose', 'dexsaline', 'hypertonic', 'alkali', 'colloid'];
const NA_BANDS = ['low', 'resus', 'high'];
const NA_BAND_STYLE = { low: ['bg-amber-700 text-white shadow-sm', 'text-amber-800 hover:bg-amber-50'], resus: ['bg-emerald-700 text-white shadow-sm', 'text-emerald-800 hover:bg-emerald-50'], high: ['bg-rose-700 text-white shadow-sm', 'text-rose-800 hover:bg-rose-50'] };
const PH_BANDS = ['acidic', 'physio'];
const PH_BAND_STYLE = { acidic: ['bg-amber-700 text-white shadow-sm', 'text-amber-800 hover:bg-amber-50'], physio: ['bg-teal-700 text-white shadow-sm', 'text-teal-800 hover:bg-teal-50'] };
const CONTAINS = ['k', 'ca', 'mg', 'glucose', 'buffer'];
// Ion tiles on the cards: colour per ion
const ION_TILES = [
  ['na', 'Na⁺', 'bg-sky-50 border-sky-200 text-sky-800'],
  ['k', 'K⁺', 'bg-violet-50 border-violet-200 text-violet-800'],
  ['cl', 'Cl⁻', 'bg-teal-50 border-teal-200 text-teal-800'],
  ['ca', 'Ca²⁺', 'bg-orange-50 border-orange-200 text-orange-800'],
  ['mg', 'Mg²⁺', 'bg-lime-50 border-lime-200 text-lime-800'],
];
const fmt = (v) => (v == null ? null : Number.isInteger(v) ? String(v) : v >= 10 ? String(Math.round(v)) : String(+v.toFixed(2)));

// Warnings at the bottom of a card: chosen by rule; each names the documents it comes from
const FLAG_RULES = [
  ['vein', (f) => (num(f, 'osm') || 0) >= 900, ['usNaCl3', 'usDex'], 'border-rose-200 bg-rose-50 text-rose-800'],
  ['low', (f) => naBand(f) === 'low', ['usNaCl045', 'usDexNaCl', 'usDex'], 'border-amber-200 bg-amber-50 text-amber-800'],
  ['ca', (f) => hasIon(f, 'ca'), ['thAcetRinger', 'usLR'], 'border-orange-200 bg-orange-50 text-orange-800'],
  ['cl', (f) => (num(f, 'cl') || 0) > 120, ['nice'], 'border-yellow-200 bg-yellow-50 text-yellow-800'],
  ['glu', (f) => dexOf(f) > 0, ['usDex', 'usDexNaCl'], 'border-sky-200 bg-sky-50 text-sky-800'],
  ['resus', (f) => naBand(f) === 'resus' && !dexOf(f) && f.family !== 'colloid', ['nice'], 'border-emerald-200 bg-emerald-50 text-emerald-800'],
  ['colloid', (f) => /^alb/.test(f.id), ['usAlb'], 'border-purple-200 bg-purple-50 text-purple-800'],
  ['osmotic', (f) => f.id === 'man20', ['usMan'], 'border-rose-200 bg-rose-50 text-rose-800'],
];
const flagsOf = (f) => FLAG_RULES.filter(([, test]) => test(f));
const srcItem = (key) => ({ label: (REFERENCES.find(r => r.key === key) || SOURCES[key] || {}).cite || key, url: refUrl(key) || (SOURCES[key] || {}).url });
const SHORT_SRC = { szczech: 'Szczech 2025', nice: 'NICE CG174', ssc: 'SSC 2021', myburgh: 'Myburgh 2013', adrogueHypo: 'Adrogué 2000', adrogueHyper: 'Adrogué 2000', spasovski: 'Spasovski 2014', devine: 'Devine 1974', adaDka: 'ADA/EASD 2024', katz: 'Katz 1973', kardalas: 'Kardalas 2018', espenIcu: 'ESPEN ICU 2019', sibicc: 'SIBICC 2019', easl: 'EASL 2018', sortSbp: 'Sort 1999', safeTbi: 'SAFE-TBI 2007', confirm: 'CONFIRM 2021', sood: 'Sood 2013', perianayagam: 'Perianayagam 2008', usMan: 'Osmitrol label', usAlb5: 'Flexbumin 5% label', usAlb: 'Flexbumin 20% label', usAlb25: 'Flexbumin 25% label', usNaCl3: '3% NaCl label', usDex: 'Dextrose label' };

// --- IV bag picture: bag tinted by type, liquid level, port ---
const BagIcon = ({ family, className }) => {
  const c = FAMILY_STYLE[family].hex;
  return (
    <svg viewBox="0 0 64 80" className={className} fill="none" aria-hidden="true">
      <circle cx="32" cy="6" r="3.5" stroke="#94a3b8" strokeWidth="2" />
      <path d="M32 9.5V13" stroke="#94a3b8" strokeWidth="2" />
      <rect x="12" y="13" width="40" height="50" rx="9" fill={c} fillOpacity="0.12" stroke={c} strokeWidth="2.5" />
      <path d="M14.5 30h35v22a8 8 0 0 1-8 8h-19a8 8 0 0 1-8-8z" fill={c} fillOpacity="0.45" />
      {[22, 30, 38, 46].map(y => <path key={y} d={`M17 ${y}h6`} stroke={c} strokeWidth="1.6" strokeLinecap="round" />)}
      <rect x="28.5" y="63" width="7" height="8" rx="1.5" fill={c} fillOpacity="0.6" stroke={c} strokeWidth="1.5" />
      <path d="M32 71v4" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 75.5c-1.6 1.8-2 2.6-2 3.2a2 2 0 0 0 4 0c0-.6-.4-1.4-2-3.2z" fill={c} />
    </svg>
  );
};
const DropIcon = ({ className }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 2.7c-3.5 4.3-6 7.7-6 11.1a6 6 0 0 0 12 0c0-3.4-2.5-6.8-6-11.1z" /></svg>);
const DripIcon = ({ className }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M9 2h6M10 2v4l-2 3v6a4 4 0 0 0 8 0V9l-2-3V2" /><path d="M12 19v3" /></svg>);
const ScaleIcon = ({ className }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 3v18M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0zM8 21h8" /></svg>);

const CalcMark = ({ t }) => <sup className="ml-0.5 text-[9px] font-bold text-fuchsia-600" title={t.calcTitle} data-calc>{t.calc}</sup>;
const UnknownText = ({ t }) => <span className="text-slate-400 font-bold" data-unknown>{t.unknown}</span>;
// One value with its unit, "calc." mark, "–" for none or Unknown
const Val = ({ f, k, t, unit = true }) => {
  const x = fieldOf(f, k);
  if (!x) return <UnknownText t={t} />;
  if (!x.v) return <span className="text-slate-400">{t.none}</span>;
  return <span className="tabular-nums">{fmt(x.v)}{unit && <span className="text-[10px] font-medium opacity-70 ml-0.5">{k === 'osm' ? t.units.osm : k === 'kcal' ? t.units.kcal : k === 'dex' ? t.units.g : t.units.mmol}</span>}{x.calc && <CalcMark t={t} />}</span>;
};
const phOf = (f) => f.label.ph || null;
const phNumOf = (f) => { const s = phOf(f); if (!s) return null; const m = /(\d+(?:\.\d+)?)/.exec(s); return m ? parseFloat(m[1]) : null; };
const phBandOf = (f) => { const n = phNumOf(f); if (n == null) return null; return n < 6.0 ? 'acidic' : (n <= 7.5 ? 'physio' : null); };
const BufferText = ({ f, t }) => {
  const b = bufferOf(f);
  if (!b.length) return <span className="text-slate-400">{t.none}</span>;
  const calc = b.some(([k]) => fieldOf(f, k).calc);
  return (
    <span className="tabular-nums">
      {b.map(([k, v], i) => (
        <span key={k} className="inline-block whitespace-nowrap">
          {i > 0 && <span> + </span>}
          {`${t.buffers[k]} ${fmt(v)}`}
          {i === b.length - 1 && calc && <CalcMark t={t} />}
        </span>
      ))}
    </span>
  );
};
const DexText = ({ f, t }) => {
  const g = dexOf(f);
  if (!g) return <span className="text-slate-400">{t.none}</span>;
  const hyd = f.formula.some(([s]) => s === 'DextroseAnh') ? t.anhydrous : t.hydrous;
  return <span className="tabular-nums">{fmt(g)}<span className="text-[10px] font-medium opacity-70 ml-0.5">{t.units.g}</span> <span className="text-[10px] font-medium text-slate-400">({hyd})</span></span>;
};
const KcalText = ({ f, t }) => {
  const x = fieldOf(f, 'kcal');
  if (!x) return <UnknownText t={t} />;
  if (!x.v) return <span className="text-slate-400">{t.none}</span>;
  return <Val f={f} k="kcal" t={t} />;
};

const FamilyTag = ({ f, t }) => <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${FAMILY_STYLE[f.family].tag}`} data-family={f.family}>{t.families[f.family]}</span>;

// --- Country chips: current = country colour, past = amber "†", never = grey "⊘" ---
const StatusChip = ({ f, r, t }) => {
  const st = statusIn(f, r);
  const cls = st === 'current' ? COUNTRY_COLORS[r].chip : st === 'past' ? 'border-amber-300 bg-amber-50 text-amber-800' : 'border-slate-200 text-slate-400';
  return (
    <span title={`${t.countryNames[r]}: ${t.regStatus[st]}`} data-country={r} data-status={st}
      className={`shrink-0 text-[10px] font-bold rounded border px-1 py-px leading-none whitespace-nowrap ${cls}`}>
      {t.countryCodes[r]}{st === 'past' ? ' †' : st === 'never' ? ' ⊘' : ''}
    </span>
  );
};
// Country block on cards and list rows: one line per selected country where the fluid is or was registered
// (chip + makers there), then a row with the remaining chips (selected countries where it is not registered,
// and unselected countries where it is or was). An unselected country where it never was gets no chip.
const CountryLines = ({ f, t, regions, className = '' }) => {
  const lang = t.isTh ? 'th' : 'en';
  const all = REGIONS.map(r => [r, statusIn(f, r)]);
  const lined = all.filter(([r, st]) => regions.includes(r) && st !== 'never');
  const rest = all.filter(([r, st]) => !lined.some(([x]) => x === r) && (st !== 'never' || regions.includes(r)));
  return (
    <div className={`flex flex-col gap-1 min-w-0 text-[11px] ${className}`} data-countries>
      {lined.map(([r]) => (
        <p key={r} className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0 text-slate-500 font-medium leading-snug" data-holder-line={r}>
          <StatusChip f={f} r={r} t={t} />
          <span className="break-words min-w-0" data-holder-name>{holderSummary(f, r, lang)}</span>
        </p>
      ))}
      {rest.length > 0 && (
        <div className="flex flex-wrap items-center gap-1 min-w-0" data-country-rest>
          {rest.map(([r]) => <StatusChip key={r} f={f} r={r} t={t} />)}
        </div>
      )}
    </div>
  );
};
// Detail view: all five countries with their products and register links
const CountryDetail = ({ f, t, src }) => {
  const lang = t.isTh ? 'th' : 'en';
  const stCls = { current: 'text-emerald-700', past: 'text-amber-700', never: 'text-slate-400' };
  return (
    <>
      {REGIONS.map(r => {
        const reg = regIn(f, r);
        return (
          <div key={r} className="py-2 border-b border-slate-200 last:border-b-0 min-w-0" data-detail-country={r} data-status={reg.status}>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <StatusChip f={f} r={r} t={t} />
              <span className="text-xs font-bold text-slate-700">{t.countryNames[r]}</span>
              <span className={`text-[11px] font-bold ${stCls[reg.status]}`}>{t.regStatus[reg.status]}</span>
            </div>
            {reg.items.length > 0 && (
              <ul className="flex flex-col mt-1">
                {reg.items.map((p, i) => (
                  <li key={i} className="py-1 text-xs min-w-0" data-reg-item={r}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <span className="font-bold text-slate-800 break-words min-w-0">{p.name}</span>
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-[11px] font-bold text-indigo-600 hover:underline shrink-0" data-reg-link={r}>{/^[0-9a-f]{8}-/.test(p.code) ? 'DailyMed' : p.code} ↗</a>
                    </div>
                    <p className="text-[11px] text-slate-500 break-words">{holderText(p.holder, lang)}</p>
                  </li>
                ))}
              </ul>
            )}
            {reg.status === 'never' && <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{r === 'th' ? t.detailNoThai : t.regNeverText(t.countryNames[r])}</p>}
            {reg.note && <p className="text-[11px] text-amber-700 font-medium mt-0.5 leading-snug break-words" data-reg-note={reg.note}>{r === 'th' ? t.thNotes[reg.note] : t.regNotes[reg.note]}</p>}
            {src('reg-' + r, [{ label: t.registerNames[r], url: REGISTER_HOME[r] }])}
          </div>
        );
      })}
      <p className="text-[11px] text-slate-500 leading-snug pt-2">{t.regMatchNote}</p>
    </>
  );
};

const FlagList = ({ f, t, className = '' }) => {
  const fl = flagsOf(f);
  if (!fl.length) return null;
  return (
    <div className={`flex flex-col gap-1.5 ${className}`} data-flags>
      {fl.map(([k, , , cls]) => (
        <div key={k} className={`flex items-start gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold leading-snug ${cls}`} data-flag={k}>
          {k === 'resus' ? <Check className="w-3 h-3 shrink-0 mt-0.5" /> : <AlertTriangle className="w-3 h-3 shrink-0 mt-0.5" />}
          <span className="min-w-0 break-words">{t.flags[k]}</span>
        </div>
      ))}
    </div>
  );
};

// --- Card (tile view) ---
const FluidCard = ({ f, t, selected, onSelect, onDetails, highlight, regions = ["th"] }) => (
  <div id={'fluid-' + f.id} data-fluid={f.id} onClick={(e) => { if (!e.target.closest('button,a')) onDetails(); }}
    className={`${highlight ? 'ring-4 ring-sky-400 ' : ''}cursor-pointer h-full rounded-xl md:rounded-2xl border border-t-4 ${FAMILY_STYLE[f.family].edge} ${selected ? 'border-indigo-500 ring-1 ring-indigo-500' : 'border-slate-200 hover:shadow-md'} bg-white p-3.5 md:p-5 flex flex-col shadow-sm transition-all relative`}>
    <div className="absolute top-3 right-3 md:top-4 md:right-4 flex flex-col items-end gap-1.5" data-card-actions>
      <button onClick={onSelect} data-select aria-pressed={selected} className={`flex items-center gap-1 md:gap-1.5 px-2 md:px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase transition-colors border ${selected ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-400 border-slate-200 hover:border-indigo-300 hover:text-indigo-500 hover:bg-indigo-50 shadow-sm'}`}>
        {selected ? <Check className="w-3 h-3" /> : <CompareIcon className="w-3 h-3" />}<span>{selected ? t.selected : t.select}</span>
      </button>
      <button onClick={onDetails} data-details className="flex items-center gap-1 px-2 md:px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase transition-colors border border-indigo-100 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 shadow-sm">
        {t.detailBtn} <span aria-hidden="true">›</span>
      </button>
    </div>
    <div className="flex items-end gap-2 mb-3 pt-1">
      <div className="p-2 rounded-lg md:rounded-xl bg-slate-50 border border-slate-100"><BagIcon family={f.family} className="w-10 h-12 md:w-12 md:h-14" /></div>
    </div>
    <div className="flex-grow">
      <div className="flex gap-2 items-center mb-1 flex-wrap pr-24">
        <FamilyTag f={f} t={t} />
        <span className="text-[11px] font-extrabold text-slate-500 tracking-wide" data-short>{f.short}</span>
      </div>
      <h3 className="text-lg font-extrabold text-slate-800 leading-tight mb-1 mt-2 break-words">{f.name[t.isTh ? 'th' : 'en']}</h3>
      <CountryLines f={f} t={t} regions={regions} className="mb-2" />
      <div className="grid grid-cols-3 gap-1.5 mt-3" data-ion-tiles>
        {ION_TILES.map(([k, label, cls]) => (
          <div key={k} className={`rounded-lg border px-1.5 py-1.5 min-w-0 ${hasIon(f, k) || k === 'na' || k === 'cl' ? cls : 'bg-slate-50 border-slate-100 text-slate-400'}`} data-ion={k}>
            <div className="text-[10px] font-bold opacity-80 leading-none">{label}</div>
            <div className="text-sm font-extrabold leading-tight mt-1 break-words"><Val f={f} k={k} t={t} unit={false} /></div>
          </div>
        ))}
        <div className={`rounded-lg border px-1.5 py-1.5 min-w-0 ${hasIon(f, 'buffer') ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-slate-50 border-slate-100 text-slate-400'}`} data-ion="buffer">
          <div className="text-[10px] font-bold opacity-80 leading-none">{t.rows.buffer}</div>
          <div className="text-sm font-extrabold leading-tight mt-1 break-words">{hasIon(f, 'buffer') ? <span className="tabular-nums">{fmt(bufferOf(f).reduce((a, [, v]) => a + v, 0))}{bufferOf(f).some(([k]) => fieldOf(f, k).calc) && <CalcMark t={t} />}</span> : t.none}</div>
        </div>
      </div>
      <p className="text-[10px] text-slate-400 font-medium mt-1">{t.units.mmol}</p>
      <div className="space-y-1.5 text-xs bg-slate-50 p-3 rounded-lg border border-slate-100 mt-3" data-card-facts>
        {[
          [t.rows.buffer, <BufferText f={f} t={t} />, 'buffer'],
          [t.rows.dex, <DexText f={f} t={t} />, 'dex'],
          [t.rows.kcal, <KcalText f={f} t={t} />, 'kcal'],
          [t.rows.osm, <Val f={f} k="osm" t={t} />, 'osm'],
          [t.rows.ph, phOf(f) || <UnknownText t={t} />, 'ph'],
        ].map(([label, value, k]) => (
          <div key={k} className="flex justify-between items-start gap-2 border-b border-slate-200 last:border-b-0 pb-1.5 pt-1 min-w-0" data-fact={k}>
            <span className="text-slate-500 font-medium shrink-0">{label}</span>
            <span className="font-bold text-slate-700 text-right break-words min-w-0">{value}</span>
          </div>
        ))}
      </div>
    </div>
    <FlagList f={f} t={t} className="mt-auto pt-4" />
  </div>
);

// --- Row (list view) ---
const FluidRow = ({ f, t, selected, onSelect, onDetails, highlight, regions = ["th"] }) => (
  <div id={'fluid-' + f.id} data-fluid={f.id} onClick={(e) => { if (!e.target.closest('button,a')) onDetails(); }}
    className={`${highlight ? 'ring-4 ring-sky-400 ' : ''}cursor-pointer w-full rounded-xl border border-l-4 ${FAMILY_STYLE[f.family].edge.replace('border-t-', 'border-l-')} ${selected ? 'border-indigo-500 ring-1 ring-indigo-500' : 'border-slate-200 hover:shadow-sm'} bg-white p-3 md:p-4 flex items-start sm:items-center gap-3 md:gap-4 transition-all`}>
    <div className="p-1.5 rounded-lg bg-slate-50 border border-slate-100 shrink-0"><BagIcon family={f.family} className="w-8 h-10" /></div>
    <div className="min-w-0 flex-1">
      <div className="flex gap-2 items-center flex-wrap">
        <FamilyTag f={f} t={t} />
        <span className="text-[11px] font-extrabold text-slate-500" data-short>{f.short}</span>
      </div>
      <h3 className="text-sm md:text-base font-extrabold text-slate-800 leading-tight mt-1 break-words">{f.name[t.isTh ? 'th' : 'en']}</h3>
      <p className="text-[11px] md:text-xs text-slate-600 mt-1 flex flex-wrap gap-x-3 gap-y-0.5" data-row-values>
        {[['na', 'Na'], ['k', 'K'], ['cl', 'Cl'], ['osm', 'Osm']].map(([k, l]) => <span key={k} className="whitespace-nowrap"><span className="text-slate-400 font-bold">{l}</span> <b className="text-slate-800"><Val f={f} k={k} t={t} unit={false} /></b></span>)}
        {dexOf(f) > 0 && <span className="whitespace-nowrap"><span className="text-slate-400 font-bold">{t.rows.dex}</span> <b className="text-slate-800">{fmt(dexOf(f))} g</b></span>}
      </p>
      <CountryLines f={f} t={t} regions={regions} className="mt-1" />
    </div>
    <div className="shrink-0 flex flex-col items-stretch gap-1.5" data-list-select>
      <button onClick={onSelect} data-select aria-pressed={selected} aria-label={selected ? t.selected : t.select} title={selected ? t.selected : t.select} className={`flex items-center justify-center w-8 h-8 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-md text-[10px] font-bold tracking-wider uppercase transition-colors border ${selected ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-400 border-slate-200 hover:border-indigo-300 hover:text-indigo-500 hover:bg-indigo-50 shadow-sm'}`}>
        {selected ? <Check className="w-4 h-4 sm:w-3 sm:h-3" /> : <CompareIcon className="w-4 h-4 sm:w-3 sm:h-3" />}<span className="hidden sm:inline sm:ml-1.5">{selected ? t.selected : t.select}</span>
      </button>
      <button onClick={onDetails} data-details aria-label={t.detailBtn} title={t.detailBtn} className="flex items-center justify-center w-8 h-8 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-md text-[10px] font-bold tracking-wider uppercase transition-colors border border-indigo-100 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 shadow-sm">
        <InfoIcon className="w-4 h-4 sm:hidden" /><span className="hidden sm:inline">{t.detailBtn} ›</span>
      </button>
    </div>
  </div>
);

const FluidTable = ({ list, t, regions, selectedIds, highlightId, onSelect, onDetails }) => {
  const th = 'px-2.5 py-2 text-left text-[10px] font-bold uppercase tracking-wider text-slate-500 whitespace-nowrap border-b border-slate-200 bg-slate-50';
  const td = 'px-2.5 py-2 align-top border-b border-slate-100';
  return (
    <div className="rounded-xl md:rounded-2xl border border-slate-200 bg-white shadow-sm overflow-x-auto relative" data-fluid-table>
      <table className="w-full min-w-[1100px] text-xs border-separate border-spacing-0">
        <thead>
          <tr>
            <th className={th + ' sticky left-0 z-10 min-w-[170px]'}>{t.colFluid}</th>
            {ION_TILES.map(([k, label]) => <th key={k} className={th}>{label}</th>)}
            <th className={th}>{t.rows.buffer}</th>
            <th className={th}>{t.rows.dex}</th>
            <th className={th}>{t.rows.kcal}</th>
            <th className={th}>{t.rows.osm}</th>
            <th className={th}>{t.rows.ph}</th>
            <th className={th}>{t.colReg}</th>
            <th className={th}><span className="sr-only">{t.detailBtn}</span></th>
          </tr>
        </thead>
        <tbody>
          {list.map(f => {
            const sel = selectedIds.includes(f.id);
            const bg = sel ? 'bg-indigo-50' : highlightId === f.id ? 'bg-sky-50' : 'bg-white';
            return (
              <tr key={f.id} id={'fluid-' + f.id} data-fluid={f.id} data-table-row={f.id} onClick={(e) => { if (!e.target.closest('button,a')) onDetails(f.id); }} className={`cursor-pointer ${sel ? '' : 'hover:[&>td]:bg-slate-50'}`}>
                <td className={`${td} ${bg} sticky left-0 z-[1] min-w-[170px] max-w-[220px] border-r border-slate-100`}>
                  <div className="flex items-start gap-2 min-w-0">
                    <div className="shrink-0"><BagIcon family={f.family} className="w-6 h-8" /></div>
                    <div className="min-w-0">
                      <span className="block font-extrabold text-slate-800 leading-tight break-words" data-table-name>{f.name[t.isTh ? 'th' : 'en']}</span>
                      <span className="flex flex-wrap items-center gap-1 mt-0.5"><FamilyTag f={f} t={t} /><span className="text-[10px] font-extrabold text-slate-500" data-short>{f.short}</span></span>
                    </div>
                  </div>
                </td>
                {ION_TILES.map(([k]) => <td key={k} className={`${td} ${bg} font-bold tabular-nums ${hasIon(f, k) || k === 'na' || k === 'cl' ? 'text-slate-800' : 'text-slate-400'}`} data-ion={k}><Val f={f} k={k} t={t} unit={false} /></td>)}
                <td className={`${td} ${bg}`} data-fact="buffer"><BufferText f={f} t={t} /></td>
                <td className={`${td} ${bg}`} data-fact="dex"><DexText f={f} t={t} /></td>
                <td className={`${td} ${bg}`} data-fact="kcal"><KcalText f={f} t={t} /></td>
                <td className={`${td} ${bg} font-bold tabular-nums`} data-fact="osm"><Val f={f} k="osm" t={t} /></td>
                <td className={`${td} ${bg} font-bold whitespace-nowrap`} data-fact="ph">{phOf(f) || <UnknownText t={t} />}</td>
                <td className={`${td} ${bg}`}><div className="w-[150px]" data-table-reg><CountryLines f={f} t={t} regions={regions} /></div></td>
                <td className={`${td} ${bg}`}>
                  <div className="flex flex-col gap-1 items-stretch" data-card-actions>
                    <button onClick={() => onSelect(f)} data-select aria-pressed={sel} className={`flex items-center justify-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase whitespace-nowrap transition-colors border ${sel ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}>
                      {sel ? <Check className="w-3 h-3" /> : <CompareIcon className="w-3 h-3" />} {sel ? t.selected : t.select}
                    </button>
                    <button onClick={() => onDetails(f.id)} data-details className="flex items-center justify-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase whitespace-nowrap transition-colors border border-indigo-100 bg-indigo-50 text-indigo-700 hover:bg-indigo-100">
                      {t.detailBtn} <span aria-hidden="true">›</span>
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

// --- Modal shell shared by every pop-up ---
const Modal = ({ title, sub, onClose, children, footer, tone = 'bg-slate-50', icon = null, wide = false, attrs = {} }) => {
  useEffect(() => { const k = (e) => { if (e.key === 'Escape') onClose(); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);
  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }} {...attrs}>
      <div className={`bg-white w-full ${wide ? 'max-w-4xl' : 'max-w-2xl'} rounded-2xl shadow-2xl flex flex-col max-h-[95vh] animate-in fade-in zoom-in-95 duration-200`} role="dialog" aria-modal="true" aria-label={typeof title === 'string' ? title : undefined}>
        <div className={`flex items-start gap-3 p-4 sm:p-5 border-b border-slate-100 ${tone} rounded-t-2xl shrink-0`}>
          {icon}
          <div className="min-w-0 flex-1">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-800 leading-tight break-words">{title}</h2>
            {sub && <p className="text-xs text-slate-600 mt-0.5">{sub}</p>}
          </div>
          <button onClick={onClose} data-modal-close className="p-2 -m-1 text-slate-400 hover:text-slate-700 hover:bg-white rounded-full transition-colors shrink-0" aria-label="Close"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-3 sm:p-5 flex-grow overflow-y-auto flex flex-col gap-3 bg-white">{children}</div>
        {footer && <div className="flex flex-wrap items-center justify-end gap-2 p-3 sm:p-4 border-t border-slate-100 shrink-0">{footer}</div>}
      </div>
    </div>
  );
};
const Section = ({ title, children, attrs = {}, tone = 'bg-slate-50 border-slate-200' }) => (
  <section className={`${tone} rounded-xl border p-3 sm:p-4 min-w-0`} {...attrs}>
    {title && <h3 className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">{title}</h3>}
    {children}
  </section>
);
const SourceLine = ({ items, t, k }) => (
  <p className="text-[10px] font-medium text-slate-400 leading-snug pt-1 break-words text-left" data-src={k}>
    <span className="font-bold">{t.srcLabel}:</span>{' '}
    {items == null ? <span data-src-unknown>{t.srcUnknown}</span> : items.map((it, i) => (
      <span key={i}>{i > 0 && ' · '}{it.url
        ? <a href={it.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline decoration-dotted hover:decoration-solid" data-src-link>{it.label}</a>
        : <span data-src-text>{it.label}</span>}</span>
    ))}
  </p>
);
const CloseBtn = ({ onClose, t }) => <button onClick={onClose} className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 text-white hover:bg-slate-700 transition-colors">{t.detailClose}</button>;

// Sources behind one displayed value of a fluid
const valueSources = (f, k, t) => {
  const x = k === 'buffer' ? (bufferOf(f).length ? fieldOf(f, bufferOf(f)[0][0]) : { v: 0, src: f.formulaSrc || f.labelSrc, reg: f.formulaReg }) : k === 'dex' ? (dexOf(f) ? fieldOf(f, 'dex') : { v: 0, src: f.formulaSrc || f.labelSrc, reg: f.formulaReg }) : fieldOf(f, k);
  if (!x) return null;
  const docs = x.src === 'thReg' && TH_REG[x.reg] ? [{ label: t.srcReg(x.reg), url: thRecordUrl(TH_REG[x.reg][0]) }] : x.src ? [srcItem(x.src)] : [];
  return [...docs, ...(x.calc && x.v ? [{ label: t.srcCalc }] : []), ...(x.kcalFactor ? [{ label: t.srcKcalFactor, url: SOURCES.usDex.url }] : [])];
};

// --- PNG Exporters (High-DPI HTML5 Canvas) ---
function exportFluidToPng(f, lang, t) {
  const canvas = document.createElement('canvas');
  const dpr = 2;
  const w = 720;
  const h = 880;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, w, h);

  const pad = 28;
  const cardW = w - pad * 2;
  const cardH = h - pad * 2;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(pad, pad, cardW, cardH, 16) : ctx.rect(pad, pad, cardW, cardH);
  ctx.fill();
  ctx.stroke();

  const famColor = (FAMILY_STYLE[f.family] || {}).hex || '#0ea5e9';
  ctx.fillStyle = famColor;
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(pad, pad, cardW, 8, [16, 16, 0, 0]);
  } else {
    ctx.rect(pad, pad, cardW, 8);
  }
  ctx.fill();

  let y = pad + 32;
  ctx.font = '600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText('ADULT IV FLUID GUIDE  •  ' + APP_VERSION, pad + 24, y);

  const famBadge = (t.families[f.family] || f.family).toUpperCase();
  ctx.font = 'bold 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  const badgeW = ctx.measureText(famBadge).width + 16;
  ctx.fillStyle = famColor + '18';
  ctx.strokeStyle = famColor + '40';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(w - pad - 24 - badgeW, y - 12, badgeW, 20, 6) : ctx.rect(w - pad - 24 - badgeW, y - 12, badgeW, 20);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = famColor;
  ctx.fillText(famBadge, w - pad - 24 - badgeW + 8, y + 2);

  y += 32;
  ctx.font = 'bold 24px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#0f172a';
  ctx.fillText(f.short, pad + 24, y);

  y += 24;
  ctx.font = '600 15px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#334155';
  ctx.fillText(f.name[lang] || f.name.en, pad + 24, y);

  y += 18;
  ctx.font = '400 12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText(t.familyLong[f.family] || '', pad + 24, y);

  y += 16;
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad + 24, y);
  ctx.lineTo(w - pad - 24, y);
  ctx.stroke();

  y += 24;
  ctx.font = 'bold 12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText((t.detailComposition || 'Composition per litre').toUpperCase(), pad + 24, y);

  const compRows = [
    [t.rows.na, (num(f, 'na') != null ? fmt(num(f, 'na')) + ' ' + t.units.mmol : t.none)],
    [t.rows.k, (num(f, 'k') != null ? fmt(num(f, 'k')) + ' ' + t.units.mmol : t.none)],
    [t.rows.cl, (num(f, 'cl') != null ? fmt(num(f, 'cl')) + ' ' + t.units.mmol : t.none)],
    [t.rows.ca, (num(f, 'ca') != null ? fmt(num(f, 'ca')) + ' ' + t.units.mmol : t.none)],
    [t.rows.mg, (num(f, 'mg') != null ? fmt(num(f, 'mg')) + ' ' + t.units.mmol : t.none)],
    [t.rows.buffer, bufferOf(f).length ? bufferOf(f).map(([k, v]) => `${t.buffers[k]} ${fmt(v)}`).join(' + ') + ' ' + t.units.mmol : t.none],
    [t.rows.dex, dexOf(f) ? `${fmt(dexOf(f))} ${t.units.g}` : t.none],
    [t.rows.kcal, num(f, 'kcal') != null ? `${fmt(num(f, 'kcal'))} ${t.units.kcal}` : t.none],
    [t.rows.osm, num(f, 'osm') != null ? `${fmt(num(f, 'osm'))} ${t.units.osm}` : t.unknown],
    [t.rows.ph, phOf(f) || t.unknown],
  ];

  y += 12;
  const colW = (cardW - 48) / 2;
  compRows.forEach(([lbl, val], idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const rx = pad + 24 + col * colW;
    const ry = y + row * 28;

    ctx.fillStyle = row % 2 === 0 ? '#f8fafc' : '#ffffff';
    ctx.fillRect(rx, ry - 14, colW - 8, 26);

    ctx.font = '500 12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = '#64748b';
    ctx.fillText(lbl, rx + 8, ry + 3);

    ctx.font = 'bold 12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'right';
    ctx.fillText(val, rx + colW - 16, ry + 3);
    ctx.textAlign = 'left';
  });

  y += Math.ceil(compRows.length / 2) * 28 + 14;

  const fl = flagsOf(f);
  if (fl.length > 0) {
    ctx.font = 'bold 12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = '#475569';
    ctx.fillText((t.detailFlags || 'Clinical Points').toUpperCase(), pad + 24, y);
    y += 18;

    fl.slice(0, 3).forEach(([k]) => {
      ctx.fillStyle = k === 'resus' ? '#ecfdf5' : '#fffbeb';
      ctx.strokeStyle = k === 'resus' ? '#a7f3d0' : '#fde68a';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(pad + 24, y - 10, cardW - 48, 24, 6) : ctx.rect(pad + 24, y - 10, cardW - 48, 24);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = k === 'resus' ? '#065f46' : '#92400e';
      ctx.font = 'bold 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillText((k === 'resus' ? '✓ ' : '⚠️ ') + (t.flags[k] || k), pad + 32, y + 6);
      y += 28;
    });
  }

  y += 8;
  ctx.font = 'bold 12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText((t.detailThai || 'Registration').toUpperCase(), pad + 24, y);
  y += 18;

  REGIONS.forEach((r, idx) => {
    const reg = regIn(f, r);
    const rx = pad + 24 + idx * 80;
    const isCur = reg.status === 'current';
    const isPast = reg.status === 'past';
    ctx.fillStyle = isCur ? '#ecfdf5' : (isPast ? '#fffbeb' : '#f1f5f9');
    ctx.strokeStyle = isCur ? '#6ee7b7' : (isPast ? '#fcd34d' : '#cbd5e1');
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(rx, y - 10, 70, 24, 6) : ctx.rect(rx, y - 10, 70, 24);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isCur ? '#047857' : (isPast ? '#b45309' : '#64748b');
    ctx.font = 'bold 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillText(`${t.countryCodes[r]} ${isCur ? '✓' : (isPast ? '†' : '⊘')}`, rx + 14, y + 6);
  });

  const footY = h - pad - 20;
  ctx.font = '400 10px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('Adult IV Fluid Guide • Dr. Warodom Phaenthong • Creative Commons BY-NC-SA 4.0', pad + 24, footY);
  ctx.textAlign = 'right';
  ctx.fillText('Values from official labels & pharmacopeia formulas', w - pad - 24, footY);
  ctx.textAlign = 'left';

  const a = document.createElement('a');
  a.download = `iv-fluid-${f.id}.png`;
  a.href = canvas.toDataURL('image/png');
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function exportCompareToPng(list, lang, t) {
  const canvas = document.createElement('canvas');
  const dpr = 2;
  const colW = 120;
  const labelW = 160;
  const pad = 24;
  const w = pad * 2 + labelW + (list.length + 1) * colW;
  const h = 580;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, w, h);

  const cardW = w - pad * 2;
  const cardH = h - pad * 2;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(pad, pad, cardW, cardH, 12) : ctx.rect(pad, pad, cardW, cardH);
  ctx.fill();
  ctx.stroke();

  let y = pad + 26;
  ctx.font = 'bold 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#0f172a';
  ctx.fillText(t.compareTitle + ' — ' + (t.compareSub || 'per litre'), pad + 20, y);

  ctx.font = '500 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'right';
  ctx.fillText('ADULT IV FLUID GUIDE • ' + APP_VERSION, w - pad - 20, y);
  ctx.textAlign = 'left';

  y += 24;
  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(pad + 12, y - 14, cardW - 24, 44);

  let colX = pad + 20 + labelW;
  list.forEach(f => {
    ctx.font = 'bold 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = (FAMILY_STYLE[f.family] || {}).hex || '#0f172a';
    ctx.fillText(f.short, colX, y + 4);
    ctx.font = '500 10px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = '#64748b';
    const nameStr = (f.name[lang] || f.name.en).slice(0, 15);
    ctx.fillText(nameStr, colX, y + 18);
    colX += colW;
  });

  ctx.font = 'bold 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText(t.plasma, colX, y + 4);
  ctx.font = '500 10px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText('Reference', colX, y + 18);

  const range = (k) => { const r = PLASMA[k]; return r ? (r[0] === r[1] ? String(r[0]) : `${r[0]}–${r[1]}`) : t.none; };
  const rows = [
    [t.rows.na + ' (mmol/L)', (f) => num(f, 'na') != null ? fmt(num(f, 'na')) : t.none, range('na')],
    [t.rows.k + ' (mmol/L)', (f) => num(f, 'k') != null ? fmt(num(f, 'k')) : t.none, range('k')],
    [t.rows.cl + ' (mmol/L)', (f) => num(f, 'cl') != null ? fmt(num(f, 'cl')) : t.none, range('cl')],
    [t.rows.ca + ' (mmol/L)', (f) => num(f, 'ca') != null ? fmt(num(f, 'ca')) : t.none, range('ca')],
    [t.rows.mg + ' (mmol/L)', (f) => num(f, 'mg') != null ? fmt(num(f, 'mg')) : t.none, range('mg')],
    [t.rows.buffer + ' (mmol/L)', (f) => bufferOf(f).length ? fmt(bufferOf(f).reduce((a, [, v]) => a + v, 0)) : t.none, '24–32'],
    [t.rows.dex + ' (g/L)', (f) => dexOf(f) ? fmt(dexOf(f)) : t.none, t.none],
    [t.rows.kcal + ' (kcal/L)', (f) => num(f, 'kcal') != null ? fmt(num(f, 'kcal')) : t.none, t.none],
    [t.rows.osm + ' (mOsm/L)', (f) => num(f, 'osm') != null ? fmt(num(f, 'osm')) : t.unknown, range('osm')],
    [t.rows.ph, (f) => phOf(f) || t.unknown, '7.35–7.45'],
  ];

  y += 36;
  rows.forEach(([lbl, getter, plVal], rIdx) => {
    ctx.fillStyle = rIdx % 2 === 0 ? '#ffffff' : '#f8fafc';
    ctx.fillRect(pad + 12, y - 10, cardW - 24, 26);

    ctx.font = '600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = '#475569';
    ctx.fillText(lbl, pad + 20, y + 6);

    let x = pad + 20 + labelW;
    list.forEach(f => {
      ctx.font = 'bold 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillStyle = '#0f172a';
      ctx.fillText(String(getter(f)), x, y + 6);
      x += colW;
    });

    ctx.font = '500 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = '#64748b';
    ctx.fillText(plVal, x, y + 6);

    y += 26;
  });

  const footY = h - pad - 14;
  ctx.font = '400 10px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('Adult IV Fluid Guide • Human Plasma: Myburgh & Mythen, NEJM 2013 • Warodom Phaenthong, M.D.', pad + 20, footY);

  const a = document.createElement('a');
  a.download = `iv-fluid-compare-${list.map(f => f.short).join('-')}.png`;
  a.href = canvas.toDataURL('image/png');
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// --- Detail view ---
const FluidDetailModal = ({ f, t, onClose, selected, onSelect }) => {
  const [showSrc, setShowSrc] = useState(() => { try { return localStorage.getItem('ivf-show-sources') === '1'; } catch (e) { return false; } });
  const toggleSrc = () => setShowSrc(v => { try { localStorage.setItem('ivf-show-sources', v ? '0' : '1'); } catch (e) {} return !v; });
  const src = (k, items) => (showSrc ? <SourceLine k={k} items={items} t={t} /> : null);
  const row = (k, label, value, extra = null) => (
    <div key={k} className="py-1.5 border-b border-slate-200 last:border-b-0 text-xs min-w-0" data-detail-row={k}>
      <div className="flex justify-between items-start gap-3 min-w-0">
        <span className="text-slate-500 font-medium break-words min-w-0">{label}</span>
        <span className="font-bold text-slate-700 text-right break-words max-w-[65%]">{value}{extra && <span className="block text-[10px] font-medium text-slate-400">{extra}</span>}</span>
      </div>
      {src(k, k === 'ph' ? (f.label.ph ? [srcItem(f.labelSrc)] : null) : valueSources(f, k, t))}
    </div>
  );
  const lang = t.isTh ? 'th' : 'en';
  return (
    <Modal title={f.name[lang]} onClose={onClose} attrs={{ 'data-detail-modal': f.id }}
      icon={<div className="p-2 rounded-xl bg-white border border-slate-200 shrink-0"><BagIcon family={f.family} className="w-10 h-12 sm:w-12 sm:h-14" /></div>}
      sub={<span className="inline-flex flex-wrap items-center gap-1.5 mt-1"><FamilyTag f={f} t={t} /><span className="font-extrabold text-slate-500">{f.short}</span><span>· {t.familyLong[f.family]}</span></span>}
      footer={<>
        <button onClick={toggleSrc} aria-pressed={showSrc} data-src-toggle className={`mr-auto flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold border transition-colors ${showSrc ? 'bg-slate-100 text-slate-800 border-slate-300' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600'}`}>
          <BookOpen className="w-3.5 h-3.5" /> {showSrc ? t.srcHide : t.srcShow}
        </button>
        <button onClick={() => exportFluidToPng(f, lang, t)} data-detail-export-png title={t.exportPngTitle} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-indigo-600 transition-colors shadow-sm">
          <DownloadIcon className="w-3.5 h-3.5" /> {t.exportPng}
        </button>
        <button onClick={onSelect} data-detail-select className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold border transition-colors ${selected ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600'}`}>
          {selected ? <Check className="w-3.5 h-3.5" /> : <CompareIcon className="w-3.5 h-3.5" />} {selected ? t.selected : t.select}
        </button>
        <CloseBtn onClose={onClose} t={t} />
      </>}>
      <FlagList f={f} t={t} />
      <Section title={t.detailComposition} attrs={{ 'data-detail-comp': '' }}>
        {row('na', t.rows.na, <Val f={f} k="na" t={t} />, f.labelMEq && f.labelMEq.na ? t.labelMEq(f.labelMEq.na) : null)}
        {row('k', t.rows.k, <Val f={f} k="k" t={t} />)}
        {row('cl', t.rows.cl, <Val f={f} k="cl" t={t} />)}
        {row('ca', t.rows.ca, <Val f={f} k="ca" t={t} />, f.labelMEq && f.labelMEq.ca ? t.labelMEq(f.labelMEq.ca) : null)}
        {row('mg', t.rows.mg, <Val f={f} k="mg" t={t} />, f.labelMEq && f.labelMEq.mg ? t.labelMEq(f.labelMEq.mg) : null)}
        {row('buffer', t.rows.buffer, <BufferText f={f} t={t} />, bufferOf(f).length ? t.units.mmol : null)}
        {row('dex', t.rows.dex, <DexText f={f} t={t} />)}
        {row('kcal', t.rows.kcal, <KcalText f={f} t={t} />)}
        {row('osm', t.rows.osm, <Val f={f} k="osm" t={t} />)}
        {row('ph', t.rows.ph, phOf(f) || <UnknownText t={t} />, !phOf(f) && f.phOther ? t.phOther(f.phOther.ph) : null)}
        {f.sameAs === 'pla' && <p className="text-[11px] text-slate-500 leading-snug pt-2" data-same-as>{t.sameAsPla}</p>}
      </Section>
      {f.formula && (
        <Section title={t.detailFormula} attrs={{ 'data-detail-formula': '' }}>
          <ul className="text-xs text-slate-700 flex flex-col gap-1">
            {f.formula.map(([s, g]) => <li key={s} className="flex justify-between gap-3"><span className="min-w-0 break-words">{SALTS[s][lang]}</span><b className="tabular-nums shrink-0">{fmt(g)} g</b></li>)}
          </ul>
          {src('formula', f.formulaSrc === 'thReg' ? [{ label: t.srcReg(f.formulaReg), url: thRecordUrl(TH_REG[f.formulaReg][0]) }] : [srcItem(f.formulaSrc)])}
        </Section>
      )}
      {flagsOf(f).length > 0 && (
        <Section title={t.detailFlags} attrs={{ 'data-detail-flags': '' }}>
          <ul className="flex flex-col gap-2">
            {flagsOf(f).map(([k, , srcs]) => (
              <li key={k} className="text-xs text-slate-700 leading-snug">
                <b>{t.flags[k]}.</b> {t.flagNotes[k]}
                {src('flag-' + k, srcs.map(srcItem))}
              </li>
            ))}
          </ul>
        </Section>
      )}
      <Section title={t.detailThai} attrs={{ 'data-detail-thai': '' }}>
        <CountryDetail f={f} t={t} src={src} />
      </Section>
    </Modal>
  );
};

// --- Compare (up to 6 fluids next to plasma) ---
const CompareModal = ({ list, t, onClose, onRemove }) => {
  const lang = t.isTh ? 'th' : 'en';
  const range = (k) => { const r = PLASMA[k]; return r ? (r[0] === r[1] ? String(r[0]) : `${r[0]}–${r[1]}`) : t.none; };
  const rows = [
    ['na', t.rows.na, (f) => <Val f={f} k="na" t={t} unit={false} />, range('na')],
    ['k', t.rows.k, (f) => <Val f={f} k="k" t={t} unit={false} />, range('k')],
    ['cl', t.rows.cl, (f) => <Val f={f} k="cl" t={t} unit={false} />, range('cl')],
    ['ca', t.rows.ca, (f) => <Val f={f} k="ca" t={t} unit={false} />, range('ca')],
    ['mg', t.rows.mg, (f) => <Val f={f} k="mg" t={t} unit={false} />, range('mg')],
    ['buffer', t.rows.buffer, (f) => <BufferText f={f} t={t} />, `HCO₃⁻ ${range('hco3')}, ${t.buffers.lactate} ${range('lactate')}`],
    ['dex', t.rows.dex + ' (' + t.units.g + ')', (f) => (dexOf(f) ? fmt(dexOf(f)) : t.none), t.none],
    ['kcal', t.rows.kcal + ' (' + t.units.kcal + ')', (f) => <KcalText f={f} t={t} />, t.none],
    ['osm', t.rows.osm + ' (' + t.units.osm + ')', (f) => <Val f={f} k="osm" t={t} unit={false} />, range('osm')],
    ['ph', t.rows.ph, (f) => phOf(f) || <UnknownText t={t} />, t.none],
    ['th', t.countriesLabel, (f) => <span className="flex flex-wrap gap-1">{REGIONS.map(r => <StatusChip key={r} f={f} r={r} t={t} />)}</span>, t.none],
  ];
  return (
    <Modal title={t.compareTitle} sub={t.compareSub + ' (' + t.units.mmol + ')'} onClose={onClose} wide attrs={{ 'data-compare-modal': '' }}
      footer={<>
        <button onClick={() => exportCompareToPng(list, lang, t)} data-compare-export-png className="mr-auto flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-indigo-600 transition-colors shadow-sm">
          <DownloadIcon className="w-3.5 h-3.5" /> {t.exportComparePng}
        </button>
        <CloseBtn onClose={onClose} t={t} />
      </>}>
      <div className="overflow-x-auto -mx-1 px-1">
        <table className="w-full text-xs border-collapse min-w-[500px]" data-compare-table>
          <thead>
            <tr>
              <th className="text-left p-2 text-slate-400 font-bold align-bottom w-24 sm:w-28 min-w-[95px] sm:min-w-[110px]"></th>
              {list.map(f => (
                <th key={f.id} className="p-2 text-left align-bottom min-w-[110px] sm:min-w-[125px] relative">
                  <div className="flex items-center justify-between mb-1">
                    <BagIcon family={f.family} className="w-6 h-7" />
                    {onRemove && list.length > 2 && (
                      <button onClick={() => onRemove(f.id)} data-compare-remove={f.id} title={`${t.remove} ${f.short}`} aria-label={`${t.remove} ${f.short}`} className="p-0.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded text-xs transition-colors leading-none">✕</button>
                    )}
                  </div>
                  <span className="block font-extrabold text-slate-800 leading-tight break-words">{f.short}</span>
                  <span className="block text-[10px] font-medium text-slate-500 leading-tight break-words">{f.name[lang]}</span>
                </th>
              ))}
              <th className="p-2 text-left align-bottom text-slate-500 font-extrabold min-w-[90px]">{t.plasma}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([k, label, cell, pl]) => (
              <tr key={k} className="border-t border-slate-200" data-compare-row={k}>
                <th className="text-left p-2 text-slate-500 font-medium">{label}</th>
                {list.map(f => <td key={f.id} className="p-2 font-bold text-slate-800 break-words">{cell(f)}</td>)}
                <td className="p-2 text-slate-500 font-medium">{pl}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-slate-500"><a href={refUrl('myburgh')} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">{t.plasmaNote}</a></p>
    </Modal>
  );
};

// --- Key ---
// <donate>
// Bedside UI donation button + PromptPay QR pop-up (source: shared/donate/Donate.jsx; installed by shared/donate/install.js).
// Self-contained: own open state, own Escape handling (it closes only itself), pop-up rendered in a portal so no parent
// stacking context can hide it. Needs React hooks (useState, useEffect) and ReactDOM in scope. Usage: <DonateButton isTh={lang === 'th'} />
const DONATE = {
  qr: 'data:image/jpeg;base64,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n/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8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',
  en: {
    btn: 'Donate', title: 'Support this guide', close: 'Close', alt: 'PromptPay QR code for donations',
    intro: 'This guide is free to use. If it helps your practice, you can support its development by scanning this PromptPay QR code with your banking app.',
    scan: 'Scan with a Thai banking app (PromptPay / Thai QR Payment).',
    note: 'Donations are voluntary and do not change the content of the guide.',
  },
  th: {
    btn: 'สนับสนุน', title: 'สนับสนุนคู่มือนี้', close: 'ปิด', alt: 'QR พร้อมเพย์สำหรับสนับสนุนผู้พัฒนา',
    intro: 'คู่มือนี้ใช้ได้ฟรี หากเป็นประโยชน์ต่อการทำงาน สามารถสนับสนุนการพัฒนาได้โดยสแกน QR พร้อมเพย์นี้ด้วยแอปธนาคาร',
    scan: 'สแกนด้วยแอปธนาคารของไทย (พร้อมเพย์ / Thai QR Payment)',
    note: 'การสนับสนุนเป็นความสมัครใจ และไม่มีผลต่อเนื้อหาของคู่มือ',
  },
};
const DonateButton = ({ isTh = false, className = '' }) => {
  const [open, setOpen] = useState(false);
  const d = DONATE[isTh ? 'th' : 'en'];
  useEffect(() => {
    if (!open) return;
    // capture phase: the page's own Escape handler never sees this key press, so only this pop-up closes
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open]);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} title={d.title} aria-label={d.title} aria-haspopup="dialog" data-donate-btn
        className={`text-[10px] font-bold text-slate-500 bg-white shadow-sm px-2.5 py-1.5 rounded-full border border-slate-200 flex items-center gap-1.5 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-all cursor-pointer ${className}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 text-rose-500" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" /></svg>
        <span className="hidden sm:inline">{d.btn}</span>
      </button>
      {open && ReactDOM.createPortal(
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }} data-donate-modal>
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl flex flex-col max-h-[95vh] animate-in fade-in zoom-in-95 duration-200" role="dialog" aria-modal="true" aria-label={d.title}>
            <div className="flex items-center justify-between gap-3 p-4 border-b border-slate-100 bg-slate-50 rounded-t-2xl shrink-0">
              <h2 className="text-base font-extrabold text-slate-800 leading-tight flex items-center gap-2 min-w-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-rose-500 shrink-0" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" /></svg>
                <span className="break-words min-w-0">{d.title}</span>
              </h2>
              <button type="button" onClick={() => setOpen(false)} className="p-2 -m-1 text-slate-400 hover:text-slate-700 hover:bg-white rounded-full transition-colors shrink-0" aria-label={d.close}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-4 flex-grow overflow-y-auto flex flex-col items-center gap-3 bg-white">
              <p className="text-xs text-slate-600 leading-relaxed text-center">{d.intro}</p>
              {/* the QR keeps a white card in dark mode so it scans reliably */}
              <div className="light-lock rounded-xl border border-slate-200 bg-white p-1.5 max-w-full">
                <img src={DONATE.qr} alt={d.alt} className="block mx-auto w-auto max-w-full rounded-lg" style={{ maxHeight: '52vh' }} data-donate-qr />
              </div>
              <p className="text-[11px] font-semibold text-slate-600 text-center">{d.scan}</p>
              <p className="text-[11px] text-slate-500 leading-snug text-center">{d.note}</p>
            </div>
            <div className="flex items-center justify-end p-3 border-t border-slate-100 shrink-0">
              <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 text-white hover:bg-slate-700 transition-colors">{d.close}</button>
            </div>
          </div>
        </div>, document.body)}
    </>
  );
};
// </donate>

const LegendModal = ({ t, onClose }) => {
  const row = (sample, text, key) => (
    <div key={key} className="flex flex-wrap items-center gap-x-2.5 gap-y-1 py-1.5 border-b border-slate-200 last:border-b-0 text-xs min-w-0">
      <span className="shrink-0 inline-flex items-center gap-1 min-w-[44px]">{sample}</span>
      <span className="text-slate-600 font-medium leading-snug break-words min-w-0 flex-1 basis-40">{text}</span>
    </div>
  );
  return (
    <Modal title={t.legendTitle} sub={t.legendSub} onClose={onClose} attrs={{ 'data-legend-modal': '' }} footer={<CloseBtn onClose={onClose} t={t} />}>
      <Section title={t.keyValues}>
        <p className="text-xs text-slate-600 leading-snug mb-1">{t.keyValuesText}</p>
        {row(<span className="font-bold text-slate-700">131<CalcMark t={t} /></span>, t.keyCalc, 'calc')}
        {row(<UnknownText t={t} />, t.keyUnknown, 'unknown')}
        {row(<span className="font-bold text-slate-400">{t.none}</span>, t.keyNone, 'none')}
      </Section>
      <Section title={t.keyFamilies}>
        {FAMILIES.map(k => row(<span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${FAMILY_STYLE[k].tag}`}>{t.families[k]}</span>, t.familyLong[k], k))}
      </Section>
      <Section title={t.keyCountries}>
        {row(<span className={`text-[10px] font-bold rounded border px-1 py-px ${COUNTRY_COLORS.th.chip}`}>TH</span>, t.keyChipCurrent, 'cur')}
        {row(<span className="text-[10px] font-bold rounded border px-1 py-px border-amber-300 bg-amber-50 text-amber-800">TH †</span>, t.keyChipPast, 'past')}
        {row(<span className="text-[10px] font-bold rounded border px-1 py-px border-slate-200 text-slate-400">TH ⊘</span>, t.keyChipNever, 'never')}
        <p className="text-[11px] text-slate-500 pt-1.5">{t.regMatchNote}</p>
      </Section>
      <Section title={t.keyBands}>
        {NA_BANDS.map(k => row(<span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${NA_BAND_STYLE[k][0]}`}>Na {t.naBands[k]}</span>, t.naBandLong[k], k))}
        <p className="text-[11px] text-slate-500 pt-1.5">{t.naTitle}</p>
      </Section>
      <Section title={t.keyFlags}>
        {FLAG_RULES.map(([k, , , cls]) => row(<span className={`inline-flex items-center rounded border px-1.5 py-0.5 ${cls}`}>{k === 'resus' ? <Check className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}</span>, <><b>{t.flags[k]}.</b> {t.flagNotes[k]}</>, k))}
      </Section>
    </Modal>
  );
};

const DisclaimerSection = ({ t }) => (
  <section className="mt-10 md:mt-14 rounded-2xl border border-amber-200 bg-amber-50 p-4 md:p-5" aria-labelledby="disclaimer-heading">
    <h2 id="disclaimer-heading" className="text-sm font-extrabold text-amber-800 uppercase tracking-wider mb-2 flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> {t.discTitle}</h2>
    <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm text-amber-900 leading-relaxed">{t.discPoints.map((p, i) => <li key={i}>{p}</li>)}</ul>
    <p className="mt-2 text-[11px] font-bold text-amber-700">{t.discReviewed}</p>
  </section>
);
const ReferencesSection = ({ t }) => {
  const [open, setOpen] = useState(false);
  return (
    <section className="mt-10 md:mt-14 pt-6 border-t border-slate-200" aria-labelledby="refs-heading">
      <h2 id="refs-heading" className="text-sm font-extrabold text-slate-700 uppercase tracking-wider">
        <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} data-refs-toggle className="w-full flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 hover:bg-slate-50 transition-colors">
          <span className="uppercase tracking-wider">{t.refTitle} <span className="text-slate-400 font-bold normal-case tracking-normal">({REFERENCES.length})</span></span>
          <span className={`text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">▾</span>
        </button>
      </h2>
      {open && <ol className="mt-3 flex flex-col gap-2.5" data-refs-list>
        {REFERENCES.map((r, i) => (
          <li key={r.key} className="flex gap-3 text-xs text-slate-600 leading-relaxed">
            <span className="shrink-0 font-bold text-slate-400 tabular-nums w-5 text-right">{i + 1}.</span>
            <span className="min-w-0">{r.cite}{' '}{r.url && <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline break-all">{r.url}</a>}
              <span className="block text-[11px] text-slate-500 mt-0.5"><span className="font-bold">{t.refUsedFor}:</span> {t.refUsed[r.key]}</span>
            </span>
          </li>
        ))}
      </ol>}
    </section>
  );
};

// =====================================================================
// Guides
// =====================================================================
const GUIDE_TEXT = {
  en: {
    chooseSub: 'NICE CG174 "5 Rs" and Surviving Sepsis Campaign 2021',
    tabs: { resus: 'Resuscitation', maint: 'Routine maintenance', replace: 'Replacement & redistribution', reassess: 'Reassessment' },
    resus: [
      ['Signs that urgent fluid resuscitation may be needed: systolic BP below 100 mmHg, heart rate above 90/min, capillary refill over 2 s or cold peripheries, respiratory rate above 20/min, NEWS 5 or more, or a positive passive leg raise.', 'nice', '1.2.1'],
      ['Use a crystalloid with sodium 130–154 mmol/L, as a 500 mL bolus over less than 15 minutes, then reassess (ABCDE).', 'nice', '1.3.1'],
      ['Sepsis or septic shock: crystalloids are the first-line fluid (strong recommendation); balanced crystalloids are suggested over normal saline (weak recommendation, low-quality evidence).', 'ssc', ''],
      ['Sepsis-induced hypoperfusion or septic shock: at least 30 mL/kg of IV crystalloid within the first 3 hours is suggested (weak recommendation, low-quality evidence).', 'ssc', ''],
    ],
    resusList: 'Fluids here with sodium 130–154 mmol/L and no glucose',
    maint: [
      ['Routine maintenance only: 25–30 mL/kg/day of water, about 1 mmol/kg/day each of potassium, sodium and chloride, and 50–100 g/day of glucose.', 'nice', '1.4.1'],
      ['Obese: use ideal body weight and lower volumes per kg; patients rarely need more than 3 L/day. Seek expert help if BMI is over 40.', 'nice', '1.4.2'],
      ['Consider less fluid (20–25 mL/kg/day) for older or frail patients, renal impairment or cardiac failure, and malnutrition with refeeding risk.', 'nice', '1.4.3'],
      ['Example: 25–30 mL/kg/day of 0.18% NaCl in 4% glucose with 27 mmol/L potassium on day 1. More than 2.5 L/day increases the risk of hyponatraemia. Use premixed potassium-containing fluids; NICE advises against adding potassium to bags.', 'nice', '1.4.4'],
    ],
    maintList: 'Fluids here with glucose and sodium below 130 mmol/L (potassium-containing first)',
    replace: [
      ['Add to or subtract from the maintenance prescription for existing deficits or excesses, ongoing losses and abnormal distribution.', 'nice', '1.5.1'],
      ['Seek expert help for complex problems: gross oedema, severe sepsis, hypo- or hypernatraemia, renal, liver or cardiac impairment, post-operative fluid retention, malnutrition or refeeding.', 'nice', '1.5.2'],
      ['With high-volume gastrointestinal losses, urinary sodium may help: below 30 mmol/L may mean total body sodium depletion even with a normal plasma sodium (misleading with renal impairment or diuretics).', 'nice', '1.2.4'],
    ],
    reassess: [
      ['During resuscitation: reassess with ABCDE; monitor respiratory rate, pulse, blood pressure and perfusion continuously; measure venous lactate and/or arterial pH and base excess.', 'nice', '1.2.3'],
      ['Everyone on IV fluids: at least daily clinical fluid status, urea, creatinine and electrolytes, and fluid balance chart; weigh twice weekly.', 'nice', '1.2.4'],
      ['After fluids with chloride over 120 mmol/L (for example 0.9% NaCl): check serum chloride daily; reassess the prescription if hyperchloraemia or acidaemia develops.', 'nice', '1.2.5'],
    ],
    openMaint: 'Open the maintenance calculator', openSodium: 'Open the sodium change calculator',
    // maintenance calculator
    maintSub: 'NICE CG174 routine maintenance (adults)',
    weight: 'Weight', kg: 'kg', lowRange: 'Older or frail, renal impairment, cardiac failure, or malnourished with refeeding risk (20–25 mL/kg/day)',
    obese: 'Obese: use ideal body weight', height: 'Height', cm: 'cm', sex: 'Sex', male: 'Male', female: 'Female',
    ibw: (w) => `Ideal body weight (Devine): ${w} kg`, bmi: (b) => `BMI ${b} kg/m²`, needHeight: 'Enter height to work out ideal body weight.',
    dosingWeight: 'Weight used', perDay: 'per day', perHour: 'mL/h',
    water: 'Water', electrolytes: 'Na⁺, K⁺, Cl⁻ (each)', glucoseNeed: 'Glucose',
    warn25: 'More than 2.5 L/day increases the risk of hyponatraemia (NICE 1.4.4).',
    warnObese: 'Patients rarely need more than 3 L/day; seek expert help if BMI is over 40 (NICE 1.4.2).',
    enterWeight: 'Enter the weight to see the daily needs.',
    tableTitle: (v) => `What ${v} mL/day of each fluid gives`, tableVolume: 'Daily volume for the table', mlDay: 'mL/day',
    colFluid: 'Fluid', colNa: 'Na⁺ mmol', colK: 'K⁺ mmol', colGlu: 'Glucose g', target: 'Need',
    gluOk: 'within 50–100 g', tableNote: 'Glucose in green is inside the 50–100 g/day range. Sodium and potassium needs are about 1 mmol/kg/day each.',
    // sodium change
    sodiumSub: 'Adrogué–Madias: expected change in serum sodium from 1 litre of each fluid',
    serumNa: 'Serum sodium', elderly: 'Elderly', tbw: (f, v) => `Total body water ${v} L (weight × ${f})`,
    formula: 'Change in serum Na⁺ per 1 L = (infusate Na⁺ + K⁺ − serum Na⁺) ÷ (total body water + 1)',
    tbwNote: 'Total body water fraction: 0.6 non-elderly men, 0.5 non-elderly women and elderly men, 0.45 elderly women.',
    planQuick: 'Quick pick (mmol/L)', raise: 'Raise ↑', lower: 'Lower ↓',
    targetChange: 'Planned change', target24: 'mmol/L', litresFor: (x) => `≈ ${x} L for the planned change`,
    colChange: 'Change per 1 L', enterNa: 'Enter serum sodium and weight.',
    limitsTitle: 'Correction limits',
    limits: [
      ['Hyponatraemia: limit the rise to 10 mmol/L in the first 24 hours and 8 mmol/L in every 24 hours after that (until sodium reaches 130 mmol/L).', 'spasovski'],
      ['Hypernatraemia: aim for a fall of about 10 mmol/L per day, except when it developed over hours.', 'adrogueHyper'],
    ],
    caveat: 'The formula assumes the litre is retained: it does not count urine, gut or skin losses. Recheck serum sodium often and adjust.',
    selectedFirst: 'Selected fluids are listed first.',
    // drip
    dripSub: 'Infusion rate and drops per minute for a gravity giving set',
    modeVolume: 'Volume over time', modeRate: 'Rate', volume: 'Volume', mL: 'mL', hours: 'Time', h: 'h', rate: 'Rate', dropFactor: 'Drop factor', gttmL: 'drops/mL',
    resRate: 'Rate', resDrops: 'Drops per minute', resSec: 'One drop every', sec: 's',
    dripNote: 'Check the drop factor printed on the giving-set pack (often 10, 15 or 20 drops/mL; micro-drip 60 drops/mL).',
    dripFormula: 'Drops/min = mL/h × drop factor ÷ 60',
    waterSub: 'Free water deficit in hypernatraemia, and how much of each sodium-poor fluid lowers sodium at the planned rate',
    targetNa: 'Target sodium', plannedFall: 'Planned fall', per24h: 'mmol/L per 24 h',
    waterFormula: 'Free water deficit (L) = total body water × (serum Na⁺ ÷ target Na⁺ − 1).',
    deficit: 'Free water deficit', toFall: (x) => `Time to lower sodium by ${x} mmol/L`, atRate: (r) => `at ${r} mmol/L per 24 h`, freeWaterRate: 'Free water rate', plusLosses: '+ ongoing losses',
    fluidPlan: (x) => `Litres of each fluid to lower sodium by ${x} mmol/L (Adrogué–Madias)`, fluidPlanNote: 'Change in serum sodium per litre for each fluid with sodium below 130 mmol/L; the litres and mL/h are for the next 24 hours, before ongoing losses.',
    waterNotHigh: 'Serum sodium is not above the target: there is no free water deficit to replace.',
    waterCautions: [['If the patient is volume depleted, correct that first with an isotonic fluid.', 'szczech'], ['Lower sodium by no more than 10 mmol/L in the first 24 hours; about 10 mmol/L per day in chronic hypernatraemia, unless it developed over hours.', 'adrogueHyper'], ['The deficit leaves out ongoing urine, gut and skin losses: add them, and recheck sodium often.', 'szczech'], ['Weight-based totals are less reliable after a large recent gain or loss of weight.', 'szczech']],
    // sodium guide tabs (text of the bolus and re-lowering tabs is in GUIDE2)
    modeContinuous: 'Change per litre', modeBolus: '3% bolus', modeRelowering: 'Re-lowering',
  },
  th: {
    chooseSub: 'NICE CG174 "5 Rs" และ Surviving Sepsis Campaign 2021',
    tabs: { resus: 'กู้ชีพ', maint: 'บำรุงรักษา', replace: 'ทดแทนและกระจายตัว', reassess: 'ประเมินซ้ำ' },
    resus: [
      ['อาการที่บ่งว่าอาจต้องให้สารน้ำกู้ชีพเร่งด่วน: ความดันซิสโตลิกต่ำกว่า 100 mmHg ชีพจรเกิน 90/นาที capillary refill เกิน 2 วินาทีหรือปลายมือเท้าเย็น หายใจเกิน 20/นาที NEWS ตั้งแต่ 5 หรือ passive leg raise ให้ผลบวก', 'nice', '1.2.1'],
      ['ใช้คริสตัลลอยด์ที่มีโซเดียม 130–154 mmol/L ให้ bolus 500 mL ภายในไม่เกิน 15 นาที แล้วประเมินซ้ำ (ABCDE)', 'nice', '1.3.1'],
      ['ภาวะติดเชื้อในกระแสเลือดหรือช็อกจากการติดเชื้อ: คริสตัลลอยด์เป็นสารน้ำทางเลือกแรก (คำแนะนำหนักแน่น) แนะนำ balanced crystalloid มากกว่า normal saline (คำแนะนำอ่อน หลักฐานคุณภาพต่ำ)', 'ssc', ''],
      ['ภาวะ hypoperfusion จากการติดเชื้อหรือช็อกจากการติดเชื้อ: แนะนำคริสตัลลอยด์อย่างน้อย 30 mL/kg ภายใน 3 ชั่วโมงแรก (คำแนะนำอ่อน หลักฐานคุณภาพต่ำ)', 'ssc', ''],
    ],
    resusList: 'สารน้ำในแอปที่มีโซเดียม 130–154 mmol/L และไม่มีกลูโคส',
    maint: [
      ['สำหรับบำรุงรักษาอย่างเดียว: น้ำ 25–30 mL/kg/วัน โพแทสเซียม โซเดียม และคลอไรด์ อย่างละประมาณ 1 mmol/kg/วัน และกลูโคส 50–100 g/วัน', 'nice', '1.4.1'],
      ['ผู้ป่วยอ้วน: ใช้น้ำหนักตัวในอุดมคติและปริมาณต่อ kg ช่วงล่าง ผู้ป่วยแทบไม่ต้องการเกิน 3 L/วัน ปรึกษาผู้เชี่ยวชาญถ้า BMI เกิน 40', 'nice', '1.4.2'],
      ['พิจารณาให้น้อยลง (20–25 mL/kg/วัน) ในผู้สูงอายุหรือเปราะบาง ไตบกพร่องหรือหัวใจล้มเหลว และภาวะขาดอาหารที่เสี่ยง refeeding', 'nice', '1.4.3'],
      ['ตัวอย่าง: 0.18% NaCl ใน 4% กลูโคส ผสมโพแทสเซียม 27 mmol/L ขนาด 25–30 mL/kg/วัน ในวันแรก การให้เกิน 2.5 L/วัน เพิ่มความเสี่ยงโซเดียมต่ำ ใช้สารน้ำผสมโพแทสเซียมสำเร็จรูป NICE แนะนำไม่ให้เติมโพแทสเซียมลงในถุงเอง', 'nice', '1.4.4'],
    ],
    maintList: 'สารน้ำในแอปที่มีกลูโคสและโซเดียมต่ำกว่า 130 mmol/L (ชนิดมีโพแทสเซียมก่อน)',
    replace: [
      ['เพิ่มหรือลดจากสารน้ำบำรุงรักษาตามภาวะขาดหรือเกินที่มีอยู่ การสูญเสียต่อเนื่อง และการกระจายตัวผิดปกติ', 'nice', '1.5.1'],
      ['ปรึกษาผู้เชี่ยวชาญเมื่อปัญหาซับซ้อน: บวมมาก ติดเชื้อรุนแรง โซเดียมต่ำหรือสูง ไต ตับ หรือหัวใจบกพร่อง การคั่งของสารน้ำหลังผ่าตัด ภาวะขาดอาหารหรือ refeeding', 'nice', '1.5.2'],
      ['เมื่อสูญเสียทางเดินอาหารปริมาณมาก โซเดียมในปัสสาวะอาจช่วยได้: ต่ำกว่า 30 mmol/L อาจบ่งว่าโซเดียมในร่างกายพร่องแม้โซเดียมในพลาสมาปกติ (คลาดเคลื่อนได้เมื่อไตบกพร่องหรือได้ยาขับปัสสาวะ)', 'nice', '1.2.4'],
    ],
    reassess: [
      ['ระหว่างกู้ชีพ: ประเมินซ้ำด้วย ABCDE ติดตามอัตราการหายใจ ชีพจร ความดันโลหิต และการไหลเวียนต่อเนื่อง ตรวจ lactate จากหลอดเลือดดำ และ/หรือ pH และ base excess จากหลอดเลือดแดง', 'nice', '1.2.3'],
      ['ผู้ป่วยทุกรายที่ได้สารน้ำ: ประเมินภาวะสารน้ำ ยูเรีย ครีเอตินิน อิเล็กโทรไลต์ และบันทึกสมดุลสารน้ำอย่างน้อยวันละครั้ง ชั่งน้ำหนักสัปดาห์ละ 2 ครั้ง', 'nice', '1.2.4'],
      ['หลังให้สารน้ำที่มีคลอไรด์เกิน 120 mmol/L (เช่น 0.9% NaCl): ตรวจคลอไรด์ทุกวัน ทบทวนคำสั่งเมื่อเกิดคลอไรด์สูงหรือเลือดเป็นกรด', 'nice', '1.2.5'],
    ],
    openMaint: 'เปิดเครื่องคำนวณสารน้ำบำรุงรักษา', openSodium: 'เปิดเครื่องคำนวณการเปลี่ยนแปลงโซเดียม',
    maintSub: 'NICE CG174 สารน้ำบำรุงรักษา (ผู้ใหญ่)',
    weight: 'น้ำหนัก', kg: 'kg', lowRange: 'ผู้สูงอายุหรือเปราะบาง ไตบกพร่อง หัวใจล้มเหลว หรือขาดอาหารเสี่ยง refeeding (20–25 mL/kg/วัน)',
    obese: 'อ้วน: ใช้น้ำหนักตัวในอุดมคติ', height: 'ส่วนสูง', cm: 'cm', sex: 'เพศ', male: 'ชาย', female: 'หญิง',
    ibw: (w) => `น้ำหนักตัวในอุดมคติ (Devine): ${w} kg`, bmi: (b) => `BMI ${b} kg/m²`, needHeight: 'ใส่ส่วนสูงเพื่อคำนวณน้ำหนักตัวในอุดมคติ',
    dosingWeight: 'น้ำหนักที่ใช้', perDay: 'ต่อวัน', perHour: 'mL/ชม.',
    water: 'น้ำ', electrolytes: 'Na⁺, K⁺, Cl⁻ (อย่างละ)', glucoseNeed: 'กลูโคส',
    warn25: 'การให้เกิน 2.5 L/วัน เพิ่มความเสี่ยงโซเดียมต่ำ (NICE 1.4.4)',
    warnObese: 'ผู้ป่วยแทบไม่ต้องการเกิน 3 L/วัน ปรึกษาผู้เชี่ยวชาญถ้า BMI เกิน 40 (NICE 1.4.2)',
    enterWeight: 'ใส่น้ำหนักเพื่อดูความต้องการต่อวัน',
    tableTitle: (v) => `สารน้ำแต่ละชนิด ${v} mL/วัน ให้อะไรบ้าง`, tableVolume: 'ปริมาณต่อวันในตาราง', mlDay: 'mL/วัน',
    colFluid: 'สารน้ำ', colNa: 'Na⁺ mmol', colK: 'K⁺ mmol', colGlu: 'กลูโคส g', target: 'ความต้องการ',
    gluOk: 'อยู่ในช่วง 50–100 g', tableNote: 'กลูโคสสีเขียวอยู่ในช่วง 50–100 g/วัน ความต้องการโซเดียมและโพแทสเซียมประมาณอย่างละ 1 mmol/kg/วัน',
    sodiumSub: 'Adrogué–Madias: การเปลี่ยนแปลงโซเดียมในเลือดที่คาดไว้จากสารน้ำแต่ละชนิด 1 ลิตร',
    serumNa: 'โซเดียมในเลือด', elderly: 'ผู้สูงอายุ', tbw: (f, v) => `น้ำในร่างกายทั้งหมด ${v} L (น้ำหนัก × ${f})`,
    formula: 'การเปลี่ยนแปลง Na⁺ ต่อ 1 L = (Na⁺ + K⁺ ในสารน้ำ − Na⁺ ในเลือด) ÷ (น้ำในร่างกายทั้งหมด + 1)',
    tbwNote: 'สัดส่วนน้ำในร่างกาย: 0.6 ชายที่ไม่สูงอายุ 0.5 หญิงที่ไม่สูงอายุและชายสูงอายุ 0.45 หญิงสูงอายุ',
    planQuick: 'เลือกด่วน (mmol/L)', raise: 'เพิ่ม ↑', lower: 'ลด ↓',
    targetChange: 'การเปลี่ยนแปลงที่วางแผน', target24: 'mmol/L', litresFor: (x) => `≈ ${x} L สำหรับการเปลี่ยนแปลงที่วางแผน`,
    colChange: 'เปลี่ยนต่อ 1 L', enterNa: 'ใส่โซเดียมในเลือดและน้ำหนัก',
    limitsTitle: 'ขีดจำกัดการแก้ไข',
    limits: [
      ['โซเดียมต่ำ: เพิ่มไม่เกิน 10 mmol/L ใน 24 ชั่วโมงแรก และไม่เกิน 8 mmol/L ในทุก 24 ชั่วโมงต่อมา (จนโซเดียมถึง 130 mmol/L)', 'spasovski'],
      ['โซเดียมสูง: ตั้งเป้าลดประมาณ 10 mmol/L ต่อวัน ยกเว้นกรณีที่เกิดขึ้นภายในไม่กี่ชั่วโมง', 'adrogueHyper'],
    ],
    caveat: 'สูตรนี้ถือว่าสารน้ำ 1 ลิตรคงอยู่ในร่างกาย ไม่นับการสูญเสียทางปัสสาวะ ทางเดินอาหาร หรือผิวหนัง ตรวจโซเดียมซ้ำบ่อย ๆ และปรับตามผล',
    selectedFirst: 'สารน้ำที่เลือกไว้แสดงก่อน',
    dripSub: 'อัตราการให้และจำนวนหยดต่อนาทีสำหรับชุดให้สารน้ำแบบหยด',
    modeVolume: 'ปริมาตรต่อเวลา', modeRate: 'อัตรา', volume: 'ปริมาตร', mL: 'mL', hours: 'เวลา', h: 'ชม.', rate: 'อัตรา', dropFactor: 'Drop factor', gttmL: 'หยด/mL',
    resRate: 'อัตรา', resDrops: 'หยดต่อนาที', resSec: 'หนึ่งหยดทุก', sec: 'วินาที',
    dripNote: 'ตรวจ drop factor ที่พิมพ์บนซองชุดให้สารน้ำ (มักเป็น 10, 15 หรือ 20 หยด/mL; micro-drip 60 หยด/mL)',
    dripFormula: 'หยด/นาที = mL/ชม. × drop factor ÷ 60',
    waterSub: 'ปริมาณน้ำอิสระที่ขาดในภาวะโซเดียมสูง และปริมาณสารน้ำโซเดียมต่ำแต่ละชนิดที่ลดโซเดียมตามอัตราที่วางแผน',
    targetNa: 'โซเดียมเป้าหมาย', plannedFall: 'ลดลงตามแผน', per24h: 'mmol/L ต่อ 24 ชม.',
    waterFormula: 'น้ำอิสระที่ขาด (L) = น้ำในร่างกายทั้งหมด × (Na⁺ ในเลือด ÷ Na⁺ เป้าหมาย − 1)',
    deficit: 'น้ำอิสระที่ขาด', toFall: (x) => `เวลาที่ใช้ลดโซเดียม ${x} mmol/L`, atRate: (r) => `ที่ ${r} mmol/L ต่อ 24 ชม.`, freeWaterRate: 'อัตราให้น้ำอิสระ', plusLosses: '+ การสูญเสียต่อเนื่อง',
    fluidPlan: (x) => `ปริมาณสารน้ำแต่ละชนิดเพื่อลดโซเดียม ${x} mmol/L (Adrogué–Madias)`, fluidPlanNote: 'การเปลี่ยนแปลงโซเดียมต่อลิตรของสารน้ำที่มีโซเดียมต่ำกว่า 130 mmol/L แต่ละชนิด ปริมาณและ mL/ชม. เป็นของ 24 ชั่วโมงข้างหน้า ยังไม่รวมการสูญเสียต่อเนื่อง',
    waterNotHigh: 'โซเดียมในเลือดไม่สูงกว่าเป้าหมาย จึงไม่มีน้ำอิสระที่ขาด',
    waterCautions: [['ถ้าผู้ป่วยขาดสารน้ำในหลอดเลือด ให้แก้ด้วยสารน้ำ isotonic ก่อน', 'szczech'], ['ลดโซเดียมไม่เกิน 10 mmol/L ใน 24 ชั่วโมงแรก และประมาณ 10 mmol/L ต่อวันในโซเดียมสูงเรื้อรัง ยกเว้นเกิดขึ้นภายในไม่กี่ชั่วโมง', 'adrogueHyper'], ['ค่าที่คำนวณไม่รวมการสูญเสียทางปัสสาวะ ทางเดินอาหาร และผิวหนังที่ยังเกิดอยู่ ให้บวกเพิ่มและตรวจโซเดียมซ้ำบ่อย ๆ', 'szczech'], ['ค่าที่คำนวณจากน้ำหนักเชื่อถือได้น้อยลงเมื่อน้ำหนักเปลี่ยนมากเมื่อเร็ว ๆ นี้', 'szczech']],
    // sodium guide tabs (text of the bolus and re-lowering tabs is in GUIDE2)
    modeContinuous: 'การเปลี่ยนต่อลิตร', modeBolus: '3% bolus', modeRelowering: 'ลดโซเดียมกลับ',
  },
};

const RefTag = ({ k, sec }) => (
  <a href={refUrl(k)} target="_blank" rel="noopener noreferrer" className="ml-1 text-[10px] font-bold text-indigo-600 hover:underline whitespace-nowrap" data-ref={k}>[{SHORT_SRC[k] || k}{sec ? ' ' + sec : ''}]</a>
);
const NumInput = ({ label, value, onChange, unit, attrs = {}, step = 'any', min = 0 }) => (
  <label className="flex flex-col gap-1 min-w-0">
    <span className="text-[11px] font-bold text-slate-500">{label}</span>
    <span className="flex items-center gap-1.5">
      <input type="number" inputMode="decimal" min={min} step={step} value={value} onChange={(e) => onChange(e.target.value)} placeholder="—"
        className="w-full min-w-[3.25rem] h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-base sm:text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 tabular-nums" {...attrs} />
      {unit && <span className="text-xs text-slate-500 font-medium min-w-0 break-words leading-tight">{unit}</span>}
    </span>
  </label>
);
const Toggle = ({ on, onClick, children, attrs = {} }) => (
  <button type="button" onClick={onClick} aria-pressed={on} {...attrs}
    className={`text-left flex items-start gap-2 px-3 py-2 rounded-lg border text-xs font-bold leading-snug transition-colors ${on ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
    <span className={`mt-0.5 w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 ${on ? 'border-white' : 'border-slate-300'}`}>{on && <Check className="w-2.5 h-2.5" />}</span>
    <span className="min-w-0 break-words">{children}</span>
  </button>
);
// One-tap planned sodium changes (mmol/L per 24 h)
const PLAN_STEPS = [6, 8, 10, 12];
const PresetChips = ({ value, onPick, attrs = {} }) => (
  <div className="flex flex-wrap gap-1.5" {...attrs}>
    {PLAN_STEPS.map(v => <button key={v} type="button" onClick={() => onPick(v)} aria-pressed={value === v} data-preset={v} className={`min-w-[2.5rem] px-2.5 py-1.5 rounded-lg border text-xs font-bold tabular-nums transition-colors ${value === v ? 'bg-violet-600 border-violet-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>{v}</button>)}
  </div>
);
const Seg = ({ value, options, onChange, attrs = {} }) => (
  <div className="flex bg-white rounded-lg border border-slate-200 p-0.5 shadow-sm w-fit max-w-full flex-wrap" {...attrs}>
    {options.map(([v, l]) => <button key={v} type="button" onClick={() => onChange(v)} aria-pressed={value === v} className={`px-2.5 py-1.5 rounded-md text-xs font-bold transition-colors ${value === v ? 'bg-slate-700 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>{l}</button>)}
  </div>
);
const toNum = (s) => { const n = parseFloat(s); return isFinite(n) && n > 0 ? n : null; };
const FluidChip = ({ f, t, onOpen }) => (
  <button type="button" onClick={() => onOpen(f.id)} data-guide-fluid={f.id}
    className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-left hover:border-indigo-300 hover:bg-indigo-50 transition-colors min-w-0">
    <BagIcon family={f.family} className="w-5 h-6 shrink-0" />
    <span className="min-w-0"><span className="block text-xs font-extrabold text-slate-800 leading-tight break-words">{f.short}</span><span className="block text-[10px] text-slate-500 leading-tight">Na {fmt(num(f, 'na'))} · K {fmt(num(f, 'k')) || '0'} · Cl {fmt(num(f, 'cl'))}</span></span>
  </button>
);

// --- 1. Fluid choice (5 Rs) ---
// =====================================================================
// Clinical guides, rewritten 19 Oct 2026 from the sources named on each line (every number below is in its source).
// 3% bolus and relowering: Spasovski 2014 (European guideline), Sood 2013, Perianayagam 2008.
// Potassium: Kardalas 2018. DKA/HHS: Umpierrez 2024 (ADA/EASD consensus). GIR: ESPEN ICU 2019.
// ICP: SIBICC 2019 and the Osmitrol / 3% NaCl labels. Albumin: EASL 2018, Sort 1999, SAFE-TBI 2007, CONFIRM 2021,
// Surviving Sepsis 2021 and the Flexbumin labels.
// =====================================================================
// Mannitol and albumin are not crystalloids: the sodium, water-deficit and maintenance calculators leave them out
const isCrystalloid = (f) => f.family !== 'colloid' && f.family !== 'alkali' && f.id !== 'man20' && dexOf(f) <= 100;

const GTabs = ({ tabs, value, onChange, tone = 'bg-slate-700 border-slate-700', attr }) => (
  <div className="flex flex-wrap gap-1.5" role="tablist" {...{ [attr]: '' }}>
    {tabs.map(([k, label]) => (
      <button key={k} type="button" role="tab" aria-selected={value === k} onClick={() => onChange(k)} {...{ [attr.replace(/s$/, '')]: k }}
        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${value === k ? `${tone} text-white` : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>{label}</button>
    ))}
  </div>
);
const Bullets = ({ items, cls = 'text-slate-700' }) => (
  <ul className="flex flex-col gap-1.5">
    {items.map(([text, k, sec], i) => <li key={i} className={`text-xs leading-snug flex gap-2 ${cls}`}><span className="shrink-0 font-bold opacity-60">•</span><span className="min-w-0">{text}{k && <RefTag k={k} sec={sec} />}</span></li>)}
  </ul>
);
const Stat = ({ label, value, sub, tone = 'border-slate-200 bg-slate-50 text-slate-900', attrs = {} }) => (
  <div className={`rounded-xl border p-3 min-w-0 ${tone}`} {...attrs}>
    <div className="text-[11px] font-bold opacity-80">{label}</div>
    <div className="text-lg font-extrabold tabular-nums break-words" data-stat-value>{value}</div>
    {sub && <div className="text-[11px] font-medium leading-snug">{sub}</div>}
  </div>
);
const PatientInputs = ({ g, na, setNa, wt, setWt, sex, setSex, old, setOld, prefix, naLabel }) => (
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
    <NumInput label={naLabel || g.serumNa} unit="mmol/L" value={na} onChange={setNa} attrs={{ [`data-${prefix}-na`]: '' }} />
    <NumInput label={g.weight} unit={g.kg} value={wt} onChange={setWt} attrs={{ [`data-${prefix}-weight`]: '' }} />
    <div className="flex flex-col gap-1"><span className="text-[11px] font-bold text-slate-500">{g.sex}</span><Seg value={sex} onChange={setSex} options={[['m', g.male], ['f', g.female]]} attrs={{ [`data-${prefix}-sex`]: '' }} /></div>
    <div className="flex flex-col gap-1 justify-end"><Toggle on={old} onClick={() => setOld(v => !v)} attrs={{ [`data-${prefix}-elderly`]: '' }}>{g.elderly}</Toggle></div>
  </div>
);
// Adrogué–Madias: change in serum Na from V litres of an infusate
const adrogueDelta = (infNaK, sNa, tbw, litres) => ((infNaK - sNa) / (tbw + 1)) * litres;

const GUIDE2 = {
  en: {
    // 3% bolus (European guideline 2014, section 7.1–7.2)
    bolusSub: '3% NaCl for hyponatraemia with severe or moderately severe symptoms (European guideline 2014)',
    sympTitle: 'Symptom classification (Table 5)',
    sympSevere: 'Severe: vomiting, cardiorespiratory distress, abnormal and deep somnolence, seizures, coma (GCS ≤ 8).',
    sympModerate: 'Moderately severe: nausea without vomiting, confusion, headache.',
    severeTitle: 'Severe symptoms: first hour',
    severe: [
      ['Infuse 150 mL of 3% saline over 20 minutes.', 'spasovski', '7.1.1.1'],
      ['Check serum sodium after 20 minutes while repeating a second 150 mL over the next 20 minutes.', 'spasovski', '7.1.1.2'],
      ['Repeat these steps twice, or until serum sodium has risen by 5 mmol/L.', 'spasovski', '7.1.1.3'],
      ['Practical advice in the guideline: consider a weight-based 2 mL/kg instead of the fixed 150 mL.', 'spasovski', '7.1'],
    ],
    afterTitle: 'When symptoms improve',
    after: [
      ['Stop the hypertonic saline; keep the line open with the smallest feasible volume of 0.9% saline.', 'spasovski', '7.1.2'],
      ['Limit the rise to 10 mmol/L in the first 24 hours and 8 mmol/L in every 24 hours after that, until sodium reaches 130 mmol/L.', 'spasovski', '7.1.2.4'],
      ['Check serum sodium after 6 and 12 hours, then daily until stable.', 'spasovski', '7.1.2.5'],
    ],
    noImproveTitle: 'No improvement after a 5 mmol/L rise',
    noImprove: [
      ['Continue 3% saline aiming for a further 1 mmol/L per hour.', 'spasovski', '7.1.3.1'],
      ['Stop when symptoms improve, sodium has risen 10 mmol/L in total, or sodium reaches 130 mmol/L, whichever comes first; check sodium every 4 hours meanwhile.', 'spasovski', '7.1.3'],
    ],
    moderateTitle: 'Moderately severe symptoms',
    moderate: [
      ['A single infusion of 150 mL 3% saline over 20 minutes.', 'spasovski', '7.2.1.4'],
      ['Aim for a 5 mmol/L rise per 24 hours; limit 10 mmol/L in the first 24 hours and 8 mmol/L in every 24 hours after that, until 130 mmol/L.', 'spasovski', '7.2.1'],
    ],
    bolusVol: 'Bolus volume', bolus150: '150 mL', bolus2kg: (ml) => `2 mL/kg${ml ? ` (${ml} mL)` : ''}`,
    bolusRise: 'Expected rise from one bolus', bolusAfter: 'Expected sodium afterwards',
    bolusCalcNote: 'Estimate with the Adrogué–Madias formula (3% NaCl: Na 513 mmol/L); measure, do not rely on it.',
    // Relowering (European guideline 7.5, Sood 2013, Perianayagam 2008)
    relowerSub: 'Too-rapid correction of hyponatraemia: when and how to lower sodium again',
    relowerTabs: { rescue: 'Re-lowering', clamp: 'dDAVP clamp', risk: 'Who is at risk' },
    startNa: 'Sodium at start of treatment', nowNa: 'Sodium now',
    period: 'Period', periodFirst: 'First 24 h', periodLater: 'Any later 24 h',
    rise: 'Rise so far', limit: 'Limit for this period', excess: 'Above the limit', ceiling: 'Sodium ceiling',
    overTitle: 'Correction is above the limit: re-lower', underTitle: 'Within the limit',
    underText: 'The rise is within the limit for this period. A sudden increase in urine output can warn that overly rapid correction is coming.',
    rescue: [
      ['Intervene promptly if sodium rises more than 10 mmol/L in the first 24 hours or more than 8 mmol/L in any 24 hours after that.', 'spasovski', '7.5.1.1'],
      ['Stop the ongoing active treatment.', 'spasovski', '7.5.1.2'],
      ['With an expert, consider electrolyte-free water (for example glucose solution) 10 mL/kg over 1 hour, with strict monitoring of urine output and fluid balance.', 'spasovski', '7.5.1.3'],
      ['With an expert, consider desmopressin 2 µg IV, not repeated more often than every 8 hours.', 'spasovski', '7.5.1.4'],
      ['In a 6-year chart review, desmopressin with 5% dextrose lowered sodium again after overcorrection without serious adverse effects.', 'perianayagam', ''],
    ],
    waterDose: '10 mL/kg glucose solution over 1 h', d5wFor: (x) => `5% dextrose to lower ${x} mmol/L (estimate)`,
    d5wNote: 'Adrogué–Madias estimate for the excess; ongoing urine output changes the result, so recheck sodium.',
    clampTitle: 'Desmopressin with 3% saline (Sood 2013)',
    clamp: [
      ['25 patients with sodium below 120 mmol/L received desmopressin 1–2 µg parenterally every 6–8 hours together with weight-based 3% saline aimed at a 6 mmol/L rise.', 'sood', ''],
      ['Mean rise was 5.8 mmol/L in the first 24 hours and 4.5 mmol/L in the second, with no correction over 12 mmol/L in 24 hours or 18 mmol/L in 48 hours.', 'sood', ''],
      ['A quality-improvement report without concurrent controls: the authors call for comparative studies.', 'sood', ''],
    ],
    riskTitle: 'Osmotic demyelination: risk and warning signs (European guideline)',
    risk: [
      ['Risk factors named in the guideline: history of alcohol abuse, liver disease, hypokalaemia, use of thiazides or antidepressants.', 'spasovski', '7.1'],
      ['In 54 published cases of osmotic demyelination, the starting sodium was below 120 mmol/L, and below 115 mmol/L in 85%.', 'spasovski', '7.1'],
      ['Overly rapid correction is likely when treating the cause restores water excretion: volume repletion in hypovolaemia, treatment of glucocorticoid deficiency, stopping thiazides or other SIADH-causing drugs, less fluid intake in primary polydipsia.', 'spasovski', '7.5'],
      ['A sudden increase in urine output can warn that overly rapid correction is imminent.', 'spasovski', '7.5'],
    ],
    // Potassium (Kardalas 2018)
    potassiumSub: 'Hypokalaemia: severity, replacement and safe IV rates (Kardalas 2018)',
    serumK: 'Serum potassium', targetK: 'Target potassium',
    sevTitle: 'Severity and treatment (Table 3)',
    sevMild: 'Mild (3.0–3.4 mmol/L): oral potassium about 72 mmol/day, or IV about 75 mmol/day; usually no symptoms; recheck daily.',
    sevModerate: 'Moderate (2.5–2.9 mmol/L): oral potassium about 96 mmol/day, or IV about 100 mmol/day; recheck daily.',
    sevSevere: 'Severe (below 2.5 mmol/L or symptoms): IV replacement with continuous ECG monitoring and serial potassium checks.',
    sevNone: 'Serum potassium is 3.5 mmol/L or more.',
    deficitTitle: 'Estimated body deficit',
    deficit: (lo, hi) => `≈ ${lo}–${hi} mmol`,
    deficitNote: 'Each 1 mmol/L fall in serum potassium represents roughly 200–400 mmol of body deficit; the estimate can be too high or too low.',
    ivTitle: 'IV potassium',
    iv: [
      ['Severe hypokalaemia: 40 mmol KCl in 1 L of 0.9% NaCl; standard rate 10 mmol/h, maximum 20 mmol/h.', 'kardalas', 'Table 3'],
      ['Prefer 0.9% sodium chloride as the carrier: 5% glucose may shift potassium into cells. Prefer premixed infusions.', 'kardalas', ''],
      ['Check magnesium: hypokalaemia with magnesium deficiency is often refractory until magnesium is corrected.', 'kardalas', ''],
      ['Renal impairment: replace very cautiously and involve the renal team.', 'kardalas', ''],
    ],
    hoursAt: (h, r) => `≈ ${h} h at ${r} mmol/h`,
    premixTitle: 'Premixed potassium fluids in this guide',
    // DKA / HHS (Umpierrez 2024)
    dkaSub: 'Fluids, dextrose and potassium in adult DKA and HHS (ADA/EASD consensus 2024)',
    dkaType: 'Condition', measuredNa: 'Measured sodium', bloodGlucose: 'Blood glucose', gluUnit: 'Glucose unit', gluMgdl: 'mg/dL', gluMmol: 'mmol/L',
    corrTitle: 'Sodium adjusted for glucose',
    corrValue: (v) => `${v} mmol/L`,
    corrNote: 'Measured Na⁺ + 1.6 × (glucose − 100 mg/dL) ÷ 100. As glucose falls by 100 mg/dL, sodium rises by about 1.6 mmol/L; this rise alone is not a reason for hypotonic fluid.',
    fluidTitle: 'Fluids',
    fluids: [
      ['Without renal or cardiac compromise: isotonic saline or a balanced crystalloid at 500–1000 mL/h for the first 2–4 hours.', 'adaDka', ''],
      ['Older adults, pregnancy, heart or kidney disease or dialysis: smaller boluses (for example 250 mL) with frequent reassessment.', 'adaDka', ''],
      ['Then choose fluid by hydration, blood pressure, heart rate, fluid balance and sodium; correct the estimated deficit within 24–48 hours.', 'adaDka', ''],
      ['0.45% saline only if osmolality is not falling despite adequate positive fluid balance and insulin.', 'adaDka', ''],
    ],
    hhsTitle: 'HHS: rate limits',
    hhs: [
      ['Glucose should fall no faster than 90–120 mg/dL (5–6.7 mmol/L) per hour.', 'adaDka', ''],
      ['Sodium should fall no more than 10 mmol/L in 24 hours; osmolality by no more than 3.0–8.0 mOsm/kg per hour. Correct a fall in osmolarity with 0.9% saline.', 'adaDka', ''],
    ],
    dexTitle: 'Dextrose',
    dexNow: 'Glucose is below 250 mg/dL (13.9 mmol/L): add 5–10% dextrose to the 0.9% saline and reduce insulin to 0.05 units/kg/h.',
    dexWait: 'Glucose is 250 mg/dL (13.9 mmol/L) or higher: no dextrose yet.',
    dex: [
      ['Once glucose is below 250 mg/dL (13.9 mmol/L), add 5–10% dextrose to the 0.9% saline and reduce insulin to 0.05 units/kg/h; keep glucose about 200 mg/dL (11.1 mmol/L) until ketoacidosis resolves.', 'adaDka', ''],
      ['Euglycaemic DKA (glucose below 200 mg/dL, for example with SGLT2 inhibitors): start 5–10% dextrose with the 0.9% saline.', 'adaDka', ''],
    ],
    insulinTitle: 'Insulin', insulinRate: (u) => `${u} units/h (0.1 units/kg/h)`, insulinLow: (u) => `${u} units/h at 0.05 units/kg/h`,
    insulinNote: 'Fixed-rate IV insulin 0.1 units/kg/h; a 0.1 units/kg bolus if IV access will be delayed.',
    kTitle: 'Potassium',
    kLow: 'Below 3.5 mmol/L: delay insulin; give potassium at 10 mmol/h until it is above 3.5 mmol/L.',
    kMid: '3.5 to below 5.0 mmol/L: add 20–30 mmol potassium per litre of IV fluid; keep potassium 4–5 mmol/L.',
    kHigh: '5.0 mmol/L or higher: no potassium yet; start once it falls below 5.0 mmol/L.',
    // GIR (ESPEN ICU 2019)
    girSub: 'Glucose infusion rate from dextrose fluids (mg/kg/min)',
    girModeRate: 'Rate → GIR', girModeTarget: 'GIR → rate', girFluid: 'Dextrose fluid', girDexCustom: 'Other dextrose %',
    girTarget: 'Target GIR', girResult: 'Glucose infusion rate', girRate: 'Infusion rate', girDaily: 'Dextrose per day', girKcal: 'Energy per day',
    girFormula: 'GIR (mg/kg/min) = rate (mL/h) × dextrose (%) × 10 ÷ (weight (kg) × 60)',
    girOver: 'Above 5 mg/kg/min: ESPEN advises that glucose given to ICU patients should not exceed 5 mg/kg/min.',
    girHigh: 'Above 3 mg/kg/min: ESPEN notes that avoiding IV glucose above 3–4 mg/kg/min is probably advisable.',
    girLimits: [
      ['Glucose (parenteral) or carbohydrate (enteral) for ICU patients should not exceed 5 mg/kg/min.', 'espenIcu', 'Rec 23'],
      ['Avoiding large IV glucose infusions (over 3–4 mg/kg/min) is probably advisable; the guideline calls these limits arbitrary.', 'espenIcu', ''],
      ['Energy uses 3.4 kcal per gram of dextrose hydrous (US labels).', 'usDex', ''],
    ],
    // ICP (SIBICC 2019, labels)
    icpSub: 'Osmotherapy and perfusion pressure in raised intracranial pressure (SIBICC 2019, product labels)',
    icpTabs: { mannitol: 'Mannitol 20%', nacl3: '3% saline', choose: 'Choosing an agent', cpp: 'CPP' },
    manDose: 'Dose', manGrams: 'Mannitol', manVol: '20% volume',
    man: [
      ['SIBICC tier 1: mannitol by intermittent bolus 0.25–1.0 g/kg; not by continuous infusion and not on a fixed schedule.', 'sibicc', ''],
      ['Osmitrol label: 0.25 g/kg IV over 30 minutes, which may be repeated every 6–8 hours; preferably through a large central vein.', 'usMan', ''],
      ['Use a set with an in-line filter (crystals); inspect for crystals; do not give through the same set as blood.', 'usMan', ''],
      ['Monitor serum osmolarity, electrolytes, acid-base balance, the osmol gap, volume status and urine output; stop if renal, cardiac or pulmonary status worsens.', 'usMan', ''],
    ],
    measOsm: 'Measured serum osmolality', osmOver: 'At or above 320 mOsm/kg: SIBICC uses 320 mOsm/kg (and sodium 155 mmol/L) as the limit for giving mannitol or hypertonic saline.',
    gapTitle: 'Osmol gap', gapNa: 'Sodium', gapGlu: 'Glucose', gapBun: 'BUN', gapCalc: 'Calculated osmolality', gapVal: 'Osmol gap',
    gapNote: 'Calculated osmolality = 2 × Na + glucose ÷ 18 + BUN ÷ 2.8 (mg/dL). The Osmitrol label asks for the osmol gap to be monitored; it gives no cut-off.',
    naclVol: 'Bolus volume', naclNa: 'Serum sodium now', naclRise: 'Expected rise', naclAfter: 'Expected sodium afterwards',
    naclOver: 'At or above 155 mmol/L: SIBICC uses sodium 155 mmol/L (and osmolality 320 mOsm/kg) as the limit for hypertonic saline or mannitol.',
    nacl: [
      ['SIBICC tier 1: hypertonic saline by intermittent bolus; the consensus gives no dose and no preferred concentration.', 'sibicc', ''],
      ['3% NaCl label: hypertonic solutions may damage veins; give through a large vein.', 'usNaCl3', ''],
      ['The expected rise uses the Adrogué–Madias formula with total body water 0.6 × weight; measure sodium.', 'adrogueHypo', ''],
    ],
    choose: [
      ['SIBICC recommends neither mannitol nor hypertonic saline over the other, and no dose levels for either.', 'sibicc', ''],
      ['Use the same limits for both: sodium 155 mmol/L and osmolality 320 mOsm/kg.', 'sibicc', ''],
      ['Not recommended: mannitol by continuous infusion, or scheduled hyperosmolar doses (for example every 4–6 hours).', 'sibicc', 'Table 1'],
      ['Mannitol is an osmotic diuretic: watch volume status and urine output.', 'usMan', ''],
    ],
    sbp: 'Systolic BP', dbp: 'Diastolic BP', icpVal: 'ICP', map: 'Mean arterial pressure', cppVal: 'CPP',
    cppFormula: 'MAP = DBP + (SBP − DBP) ÷ 3; CPP = MAP − ICP.',
    cpp: [['SIBICC adopted the Brain Trauma Foundation thresholds: treat ICP above 22 mmHg; keep CPP 60–70 mmHg.', 'sibicc', '']],
    cppLow: 'Below 60 mmHg', cppHigh: 'Above 70 mmHg', cppIn: 'Within 60–70 mmHg', icpHigh: 'Above 22 mmHg', icpOk: '22 mmHg or less',
    // Albumin (EASL 2018 and others)
    albSub: 'Albumin in cirrhosis and critical care (EASL 2018 and trials)',
    albTabs: { lvp: 'Paracentesis', sbp: 'SBP', hrs: 'AKI / HRS', compare: '5% · 20% · 25%' },
    removed: 'Ascites removed', albGrams: 'Albumin', vol20: '20% volume', vol25: '25% volume',
    lvp: [
      ['Paracentesis of more than 5 L: albumin 8 g per litre of ascites removed, given at the end of the paracentesis.', 'easl', ''],
      ['Less than 5 L: the risk of post-paracentesis circulatory dysfunction is low, but albumin is still generally advised because of concerns about other plasma expanders.', 'easl', ''],
    ],
    lvpUnder5: 'Under 5 L removed: the dose below still uses 8 g/L.',
    sbpDay1: 'At diagnosis (1.5 g/kg)', sbpDay3: 'Day 3 (1 g/kg)', sbpTotal: 'Total',
    sbp: [
      ['Give albumin 1.5 g/kg at diagnosis and 1 g/kg on day 3 to patients with SBP, to prevent AKI.', 'easl', ''],
      ['Trial of 126 patients (cefotaxime with or without albumin): renal impairment 33% vs 10% and in-hospital death 29% vs 10%.', 'sortSbp', ''],
    ],
    hrsDose: 'Albumin per day', hrsCapped: 'capped at 100 g',
    hrs: [
      ['AKI with no obvious cause, stage above 1A, or infection-induced: 20% albumin 1 g/kg per day (maximum 100 g) for two consecutive days.', 'easl', ''],
      ['HRS-AKI: terlipressin plus albumin is first-line. Terlipressin 1 mg IV every 4–6 hours, or a continuous infusion starting at 2 mg/day; if creatinine falls by less than 25% after two days, increase stepwise to at most 12 mg/day.', 'easl', ''],
      ['Albumin 20%: 20–40 g/day with vasoconstrictors.', 'easl', ''],
      ['Noradrenaline 0.5–3 mg/h is an alternative (central line, usually ICU). Midodrine plus octreotide only when neither is available; much less effective.', 'easl', ''],
      ['CONFIRM trial: terlipressin improved renal function, but respiratory failure was more common; deaths from respiratory disorders within 90 days 11% vs 2% with placebo.', 'confirm', ''],
    ],
    cmpHead: ['', '5%', '20%', '25%'],
    cmpRows: [
      ['Albumin per 100 mL', '5 g', '20 g', '25 g'],
      ['Sodium (label)', '145 ± 15 mEq/L', '145 ± 15 mEq/L', '145 ± 15 mEq/L'],
      ['Oncotic effect (label)', 'Equal to the same volume of plasma; expands plasma volume by about the volume given', 'About 4 × its volume of plasma; draws about 3 × its volume into the circulation within 15 min', 'About 5 × its volume of plasma; draws about 3.5 × its volume within 15 min'],
    ],
    cmpNote: 'From the Flexbumin labels (Takeda); the extra fluid is drawn in unless the patient is markedly dehydrated.',
    albSafety: [
      ['Labels: contraindicated after hypersensitivity to albumin, and in severe anaemia or cardiac failure with normal or increased intravascular volume.', 'usAlb', ''],
      ['Traumatic brain injury (SAFE-TBI, post hoc): 2-year mortality 33.2% with albumin vs 20.4% with saline (RR 1.63); in severe TBI 41.8% vs 22.2% (RR 1.88).', 'safeTbi', ''],
      ['Sepsis or septic shock after large volumes of crystalloid: albumin is suggested over crystalloid alone (weak recommendation, moderate-quality evidence).', 'ssc', ''],
    ],
    openFluid: (n) => `Open ${n}`,
  },
  th: {
    bolusSub: '3% NaCl สำหรับโซเดียมต่ำที่มีอาการรุนแรงหรือค่อนข้างรุนแรง (แนวทางยุโรป 2014)',
    sympTitle: 'การจัดระดับอาการ (ตาราง 5)',
    sympSevere: 'รุนแรง: อาเจียน หายใจลำบากหรือระบบไหลเวียนผิดปกติ ง่วงซึมลึกผิดปกติ ชัก โคม่า (GCS ≤ 8)',
    sympModerate: 'ค่อนข้างรุนแรง: คลื่นไส้โดยไม่อาเจียน สับสน ปวดศีรษะ',
    severeTitle: 'อาการรุนแรง: ชั่วโมงแรก',
    severe: [
      ['ให้ 3% saline 150 mL ใน 20 นาที', 'spasovski', '7.1.1.1'],
      ['ตรวจโซเดียมหลัง 20 นาที ขณะให้ 150 mL ครั้งที่สองใน 20 นาทีถัดไป', 'spasovski', '7.1.1.2'],
      ['ทำซ้ำสองครั้ง หรือจนโซเดียมเพิ่มขึ้น 5 mmol/L', 'spasovski', '7.1.1.3'],
      ['คำแนะนำเชิงปฏิบัติในแนวทาง: อาจใช้ 2 mL/kg ตามน้ำหนักแทน 150 mL', 'spasovski', '7.1'],
    ],
    afterTitle: 'เมื่ออาการดีขึ้น',
    after: [
      ['หยุด hypertonic saline ให้ 0.9% saline ปริมาณน้อยที่สุดเพื่อเปิดหลอดเลือดไว้', 'spasovski', '7.1.2'],
      ['ให้โซเดียมเพิ่มไม่เกิน 10 mmol/L ใน 24 ชั่วโมงแรก และไม่เกิน 8 mmol/L ในทุก 24 ชั่วโมงต่อมา จนถึง 130 mmol/L', 'spasovski', '7.1.2.4'],
      ['ตรวจโซเดียมที่ 6 และ 12 ชั่วโมง แล้วทุกวันจนคงที่', 'spasovski', '7.1.2.5'],
    ],
    noImproveTitle: 'อาการไม่ดีขึ้นหลังโซเดียมเพิ่ม 5 mmol/L',
    noImprove: [
      ['ให้ 3% saline ต่อ โดยตั้งเป้าเพิ่มอีก 1 mmol/L ต่อชั่วโมง', 'spasovski', '7.1.3.1'],
      ['หยุดเมื่ออาการดีขึ้น โซเดียมเพิ่มรวม 10 mmol/L หรือถึง 130 mmol/L แล้วแต่อย่างใดถึงก่อน ระหว่างนั้นตรวจโซเดียมทุก 4 ชั่วโมง', 'spasovski', '7.1.3'],
    ],
    moderateTitle: 'อาการค่อนข้างรุนแรง',
    moderate: [
      ['ให้ 3% saline 150 mL ใน 20 นาที ครั้งเดียว', 'spasovski', '7.2.1.4'],
      ['ตั้งเป้าเพิ่ม 5 mmol/L ต่อ 24 ชั่วโมง ไม่เกิน 10 mmol/L ใน 24 ชั่วโมงแรก และ 8 mmol/L ในทุก 24 ชั่วโมงต่อมา จนถึง 130 mmol/L', 'spasovski', '7.2.1'],
    ],
    bolusVol: 'ปริมาณที่ให้', bolus150: '150 mL', bolus2kg: (ml) => `2 mL/kg${ml ? ` (${ml} mL)` : ''}`,
    bolusRise: 'โซเดียมที่คาดว่าเพิ่มจากหนึ่งครั้ง', bolusAfter: 'โซเดียมที่คาดหลังให้',
    bolusCalcNote: 'ค่าประมาณจากสูตร Adrogué–Madias (3% NaCl มีโซเดียม 513 mmol/L) ต้องตรวจวัดจริง',
    relowerSub: 'แก้โซเดียมต่ำเร็วเกินไป: เมื่อไรและอย่างไรจึงลดโซเดียมกลับ',
    relowerTabs: { rescue: 'ลดโซเดียมกลับ', clamp: 'dDAVP clamp', risk: 'ผู้มีความเสี่ยง' },
    startNa: 'โซเดียมเมื่อเริ่มรักษา', nowNa: 'โซเดียมตอนนี้',
    period: 'ช่วงเวลา', periodFirst: '24 ชม. แรก', periodLater: '24 ชม. ต่อมา',
    rise: 'เพิ่มขึ้นแล้ว', limit: 'ขีดจำกัดของช่วงนี้', excess: 'เกินขีดจำกัด', ceiling: 'เพดานโซเดียม',
    overTitle: 'แก้เร็วเกินขีดจำกัด: ลดโซเดียมกลับ', underTitle: 'อยู่ในขีดจำกัด',
    underText: 'การเพิ่มของโซเดียมอยู่ในขีดจำกัดของช่วงนี้ ปัสสาวะที่ออกมากขึ้นอย่างกะทันหันอาจเตือนว่ากำลังจะแก้เร็วเกินไป',
    rescue: [
      ['ลงมือทันทีถ้าโซเดียมเพิ่มเกิน 10 mmol/L ใน 24 ชั่วโมงแรก หรือเกิน 8 mmol/L ใน 24 ชั่วโมงใดต่อมา', 'spasovski', '7.5.1.1'],
      ['หยุดการรักษาที่กำลังให้อยู่', 'spasovski', '7.5.1.2'],
      ['ปรึกษาผู้เชี่ยวชาญเพื่อพิจารณาให้น้ำที่ไม่มีอิเล็กโทรไลต์ (เช่น สารละลายกลูโคส) 10 mL/kg ใน 1 ชั่วโมง โดยติดตามปัสสาวะและสมดุลสารน้ำอย่างใกล้ชิด', 'spasovski', '7.5.1.3'],
      ['ปรึกษาผู้เชี่ยวชาญเพื่อพิจารณา desmopressin 2 µg ทางหลอดเลือดดำ ให้ซ้ำไม่บ่อยกว่าทุก 8 ชั่วโมง', 'spasovski', '7.5.1.4'],
      ['การทบทวนเวชระเบียน 6 ปี: desmopressin ร่วมกับ 5% dextrose ลดโซเดียมกลับหลังแก้เกินได้โดยไม่พบผลข้างเคียงร้ายแรง', 'perianayagam', ''],
    ],
    waterDose: 'สารละลายกลูโคส 10 mL/kg ใน 1 ชม.', d5wFor: (x) => `5% dextrose เพื่อลด ${x} mmol/L (ค่าประมาณ)`,
    d5wNote: 'ค่าประมาณ Adrogué–Madias สำหรับส่วนที่เกิน ปัสสาวะที่ออกต่อเนื่องจะเปลี่ยนผล ควรตรวจโซเดียมซ้ำ',
    clampTitle: 'Desmopressin ร่วมกับ 3% saline (Sood 2013)',
    clamp: [
      ['ผู้ป่วย 25 รายที่โซเดียมต่ำกว่า 120 mmol/L ได้ desmopressin 1–2 µg ฉีดทุก 6–8 ชั่วโมง ร่วมกับ 3% saline ตามน้ำหนักเพื่อเพิ่มโซเดียม 6 mmol/L', 'sood', ''],
      ['โซเดียมเพิ่มเฉลี่ย 5.8 mmol/L ใน 24 ชั่วโมงแรก และ 4.5 mmol/L ใน 24 ชั่วโมงที่สอง ไม่มีรายใดเพิ่มเกิน 12 mmol/L ใน 24 ชั่วโมงหรือ 18 mmol/L ใน 48 ชั่วโมง', 'sood', ''],
      ['เป็นรายงานพัฒนาคุณภาพที่ไม่มีกลุ่มควบคุม ผู้วิจัยเสนอให้มีการศึกษาเปรียบเทียบ', 'sood', ''],
    ],
    riskTitle: 'Osmotic demyelination: ความเสี่ยงและสัญญาณเตือน (แนวทางยุโรป)',
    risk: [
      ['ปัจจัยเสี่ยงที่ระบุในแนวทาง: ประวัติดื่มสุรา โรคตับ โพแทสเซียมต่ำ การใช้ยาขับปัสสาวะ thiazide หรือยาต้านซึมเศร้า', 'spasovski', '7.1'],
      ['ใน 54 รายงานผู้ป่วย osmotic demyelination โซเดียมเริ่มต้นต่ำกว่า 120 mmol/L และต่ำกว่า 115 mmol/L ใน 85%', 'spasovski', '7.1'],
      ['มักแก้เร็วเกินเมื่อการรักษาสาเหตุทำให้ขับน้ำได้อีก: ให้สารน้ำในภาวะขาดน้ำ รักษาภาวะขาดกลูโคคอร์ติคอยด์ หยุด thiazide หรือยาที่ทำให้เกิด SIADH ลดน้ำดื่มใน primary polydipsia', 'spasovski', '7.5'],
      ['ปัสสาวะที่ออกมากขึ้นอย่างกะทันหันอาจเตือนว่ากำลังจะแก้เร็วเกินไป', 'spasovski', '7.5'],
    ],
    potassiumSub: 'โพแทสเซียมต่ำ: ความรุนแรง การทดแทน และอัตราให้ทางหลอดเลือดดำ (Kardalas 2018)',
    serumK: 'โพแทสเซียมในเลือด', targetK: 'โพแทสเซียมเป้าหมาย',
    sevTitle: 'ความรุนแรงและการรักษา (ตาราง 3)',
    sevMild: 'เล็กน้อย (3.0–3.4 mmol/L): โพแทสเซียมกินประมาณ 72 mmol/วัน หรือทางหลอดเลือดดำประมาณ 75 mmol/วัน มักไม่มีอาการ ตรวจซ้ำทุกวัน',
    sevModerate: 'ปานกลาง (2.5–2.9 mmol/L): โพแทสเซียมกินประมาณ 96 mmol/วัน หรือทางหลอดเลือดดำประมาณ 100 mmol/วัน ตรวจซ้ำทุกวัน',
    sevSevere: 'รุนแรง (ต่ำกว่า 2.5 mmol/L หรือมีอาการ): ให้ทางหลอดเลือดดำ ติดตามคลื่นไฟฟ้าหัวใจต่อเนื่องและตรวจโพแทสเซียมเป็นระยะ',
    sevNone: 'โพแทสเซียมในเลือด 3.5 mmol/L ขึ้นไป',
    deficitTitle: 'ปริมาณที่ร่างกายขาดโดยประมาณ',
    deficit: (lo, hi) => `≈ ${lo}–${hi} mmol`,
    deficitNote: 'โพแทสเซียมในเลือดที่ลดลงทุก 1 mmol/L แสดงถึงการขาดประมาณ 200–400 mmol ค่านี้อาจสูงหรือต่ำกว่าความจริง',
    ivTitle: 'โพแทสเซียมทางหลอดเลือดดำ',
    iv: [
      ['โพแทสเซียมต่ำรุนแรง: KCl 40 mmol ใน 0.9% NaCl 1 L อัตรามาตรฐาน 10 mmol/ชม. สูงสุด 20 mmol/ชม.', 'kardalas', 'Table 3'],
      ['ควรใช้ 0.9% sodium chloride เป็นตัวพา เพราะ 5% กลูโคสอาจทำให้โพแทสเซียมเข้าเซลล์ ควรใช้สารน้ำผสมสำเร็จรูป', 'kardalas', ''],
      ['ตรวจแมกนีเซียม: โพแทสเซียมต่ำที่มีแมกนีเซียมต่ำร่วมมักแก้ไม่ขึ้นจนกว่าจะแก้แมกนีเซียม', 'kardalas', ''],
      ['ไตบกพร่อง: ให้อย่างระมัดระวังมากและปรึกษาทีมโรคไต', 'kardalas', ''],
    ],
    hoursAt: (h, r) => `≈ ${h} ชม. ที่ ${r} mmol/ชม.`,
    premixTitle: 'สารน้ำผสมโพแทสเซียมสำเร็จรูปในคู่มือนี้',
    dkaSub: 'สารน้ำ เดกซ์โทรส และโพแทสเซียมใน DKA และ HHS ผู้ใหญ่ (ADA/EASD 2024)',
    dkaType: 'ภาวะ', measuredNa: 'โซเดียมที่วัดได้', bloodGlucose: 'น้ำตาลในเลือด', gluUnit: 'หน่วยน้ำตาล', gluMgdl: 'mg/dL', gluMmol: 'mmol/L',
    corrTitle: 'โซเดียมปรับตามน้ำตาล',
    corrValue: (v) => `${v} mmol/L`,
    corrNote: 'Na⁺ ที่วัดได้ + 1.6 × (น้ำตาล − 100 mg/dL) ÷ 100 เมื่อน้ำตาลลดลง 100 mg/dL โซเดียมจะเพิ่มประมาณ 1.6 mmol/L การเพิ่มนี้อย่างเดียวไม่ใช่เหตุผลที่จะให้สารน้ำ hypotonic',
    fluidTitle: 'สารน้ำ',
    fluids: [
      ['ถ้าไม่มีปัญหาไตหรือหัวใจ: isotonic saline หรือ balanced crystalloid 500–1000 mL/ชม. ใน 2–4 ชั่วโมงแรก', 'adaDka', ''],
      ['ผู้สูงอายุ ตั้งครรภ์ โรคหัวใจหรือไต หรือฟอกไต: ให้ครั้งละน้อย (เช่น 250 mL) และประเมินซ้ำบ่อย', 'adaDka', ''],
      ['จากนั้นเลือกสารน้ำตามภาวะน้ำ ความดัน ชีพจร สมดุลสารน้ำ และโซเดียม แก้การขาดน้ำโดยประมาณภายใน 24–48 ชั่วโมง', 'adaDka', ''],
      ['ใช้ 0.45% saline เฉพาะเมื่อออสโมลาลิตีไม่ลดลงทั้งที่สมดุลสารน้ำเป็นบวกพอและได้อินซูลินเหมาะสม', 'adaDka', ''],
    ],
    hhsTitle: 'HHS: ขีดจำกัดอัตรา',
    hhs: [
      ['น้ำตาลควรลดไม่เร็วกว่า 90–120 mg/dL (5–6.7 mmol/L) ต่อชั่วโมง', 'adaDka', ''],
      ['โซเดียมควรลดไม่เกิน 10 mmol/L ใน 24 ชั่วโมง ออสโมลาลิตีลดไม่เกิน 3.0–8.0 mOsm/kg ต่อชั่วโมง แก้การลดของออสโมลาริตีด้วย 0.9% saline', 'adaDka', ''],
    ],
    dexTitle: 'เดกซ์โทรส',
    dexNow: 'น้ำตาลต่ำกว่า 250 mg/dL (13.9 mmol/L): เติม 5–10% dextrose ใน 0.9% saline และลดอินซูลินเป็น 0.05 unit/kg/ชม.',
    dexWait: 'น้ำตาล 250 mg/dL (13.9 mmol/L) ขึ้นไป: ยังไม่ต้องให้เดกซ์โทรส',
    dex: [
      ['เมื่อน้ำตาลต่ำกว่า 250 mg/dL (13.9 mmol/L) เติม 5–10% dextrose ใน 0.9% saline และลดอินซูลินเป็น 0.05 unit/kg/ชม. รักษาน้ำตาลประมาณ 200 mg/dL (11.1 mmol/L) จนภาวะเลือดเป็นกรดจากคีโตนหาย', 'adaDka', ''],
      ['Euglycaemic DKA (น้ำตาลต่ำกว่า 200 mg/dL เช่น จากยา SGLT2 inhibitor): เริ่ม 5–10% dextrose พร้อมกับ 0.9% saline', 'adaDka', ''],
    ],
    insulinTitle: 'อินซูลิน', insulinRate: (u) => `${u} unit/ชม. (0.1 unit/kg/ชม.)`, insulinLow: (u) => `${u} unit/ชม. ที่ 0.05 unit/kg/ชม.`,
    insulinNote: 'อินซูลินทางหลอดเลือดดำอัตราคงที่ 0.1 unit/kg/ชม. ให้ bolus 0.1 unit/kg ถ้าจะเปิดหลอดเลือดได้ช้า',
    kTitle: 'โพแทสเซียม',
    kLow: 'ต่ำกว่า 3.5 mmol/L: เลื่อนอินซูลินออกไป ให้โพแทสเซียม 10 mmol/ชม. จนสูงกว่า 3.5 mmol/L',
    kMid: '3.5 ถึงต่ำกว่า 5.0 mmol/L: เติมโพแทสเซียม 20–30 mmol ต่อสารน้ำ 1 ลิตร รักษาโพแทสเซียม 4–5 mmol/L',
    kHigh: '5.0 mmol/L ขึ้นไป: ยังไม่ต้องให้โพแทสเซียม เริ่มเมื่อต่ำกว่า 5.0 mmol/L',
    girSub: 'อัตราการให้กลูโคสจากสารน้ำเดกซ์โทรส (mg/kg/min)',
    girModeRate: 'อัตรา → GIR', girModeTarget: 'GIR → อัตรา', girFluid: 'สารน้ำเดกซ์โทรส', girDexCustom: 'เดกซ์โทรส % อื่น',
    girTarget: 'GIR เป้าหมาย', girResult: 'อัตราการให้กลูโคส', girRate: 'อัตราการให้', girDaily: 'เดกซ์โทรสต่อวัน', girKcal: 'พลังงานต่อวัน',
    girFormula: 'GIR (mg/kg/min) = อัตรา (mL/ชม.) × เดกซ์โทรส (%) × 10 ÷ (น้ำหนัก (kg) × 60)',
    girOver: 'เกิน 5 mg/kg/min: ESPEN แนะนำว่ากลูโคสที่ให้ผู้ป่วย ICU ไม่ควรเกิน 5 mg/kg/min',
    girHigh: 'เกิน 3 mg/kg/min: ESPEN ระบุว่าการหลีกเลี่ยงกลูโคสทางหลอดเลือดดำเกิน 3–4 mg/kg/min น่าจะเหมาะสม',
    girLimits: [
      ['กลูโคส (ทางหลอดเลือด) หรือคาร์โบไฮเดรต (ทางสายให้อาหาร) สำหรับผู้ป่วย ICU ไม่ควรเกิน 5 mg/kg/min', 'espenIcu', 'Rec 23'],
      ['การหลีกเลี่ยงกลูโคสทางหลอดเลือดดำปริมาณมาก (เกิน 3–4 mg/kg/min) น่าจะเหมาะสม แนวทางระบุว่าขีดจำกัดเหล่านี้กำหนดขึ้นเอง', 'espenIcu', ''],
      ['พลังงานคิดที่ 3.4 kcal ต่อกรัมของเดกซ์โทรสโมโนไฮเดรต (ฉลากสหรัฐฯ)', 'usDex', ''],
    ],
    icpSub: 'การรักษาด้วยสารออสโมติกและความดันเลี้ยงสมองในภาวะความดันในกะโหลกสูง (SIBICC 2019 และฉลากผลิตภัณฑ์)',
    icpTabs: { mannitol: 'Mannitol 20%', nacl3: '3% saline', choose: 'การเลือกยา', cpp: 'CPP' },
    manDose: 'ขนาดยา', manGrams: 'แมนนิทอล', manVol: 'ปริมาตร 20%',
    man: [
      ['SIBICC ขั้นที่ 1: แมนนิทอลแบบ bolus เป็นครั้ง ๆ 0.25–1.0 g/kg ไม่ให้แบบหยดต่อเนื่องและไม่ให้ตามเวลาที่กำหนด', 'sibicc', ''],
      ['ฉลาก Osmitrol: 0.25 g/kg ทางหลอดเลือดดำใน 30 นาที ให้ซ้ำได้ทุก 6–8 ชั่วโมง ควรให้ทางหลอดเลือดดำใหญ่ส่วนกลาง', 'usMan', ''],
      ['ใช้ชุดให้สารน้ำที่มีตัวกรอง (อาจตกผลึก) ตรวจดูผลึกก่อนให้ ห้ามให้ผ่านชุดสายเดียวกับเลือด', 'usMan', ''],
      ['ติดตามออสโมลาริตี อิเล็กโทรไลต์ กรด-ด่าง osmol gap ภาวะสารน้ำ และปัสสาวะ หยุดถ้าการทำงานของไต หัวใจ หรือปอดแย่ลง', 'usMan', ''],
    ],
    measOsm: 'ออสโมลาลิตีที่วัดได้', osmOver: '320 mOsm/kg ขึ้นไป: SIBICC ใช้ 320 mOsm/kg (และโซเดียม 155 mmol/L) เป็นขีดจำกัดของการให้แมนนิทอลหรือ hypertonic saline',
    gapTitle: 'Osmol gap', gapNa: 'โซเดียม', gapGlu: 'น้ำตาล', gapBun: 'BUN', gapCalc: 'ออสโมลาลิตีคำนวณ', gapVal: 'Osmol gap',
    gapNote: 'ออสโมลาลิตีคำนวณ = 2 × Na + น้ำตาล ÷ 18 + BUN ÷ 2.8 (mg/dL) ฉลาก Osmitrol ให้ติดตาม osmol gap แต่ไม่ได้ระบุค่าตัด',
    naclVol: 'ปริมาณที่ให้', naclNa: 'โซเดียมตอนนี้', naclRise: 'ที่คาดว่าเพิ่ม', naclAfter: 'โซเดียมที่คาดหลังให้',
    naclOver: '155 mmol/L ขึ้นไป: SIBICC ใช้โซเดียม 155 mmol/L (และออสโมลาลิตี 320 mOsm/kg) เป็นขีดจำกัดของ hypertonic saline หรือแมนนิทอล',
    nacl: [
      ['SIBICC ขั้นที่ 1: hypertonic saline แบบ bolus เป็นครั้ง ๆ ฉันทามติไม่ได้ระบุขนาดยาหรือความเข้มข้นที่แนะนำ', 'sibicc', ''],
      ['ฉลาก 3% NaCl: สารละลาย hypertonic อาจทำลายหลอดเลือดดำ ควรให้ทางหลอดเลือดดำใหญ่', 'usNaCl3', ''],
      ['ค่าที่คาดว่าเพิ่มใช้สูตร Adrogué–Madias โดยน้ำในร่างกาย 0.6 × น้ำหนัก ต้องตรวจโซเดียมจริง', 'adrogueHypo', ''],
    ],
    choose: [
      ['SIBICC ไม่แนะนำแมนนิทอลหรือ hypertonic saline เหนืออีกตัว และไม่กำหนดระดับขนาดยาของทั้งคู่', 'sibicc', ''],
      ['ใช้ขีดจำกัดเดียวกันทั้งสองตัว: โซเดียม 155 mmol/L และออสโมลาลิตี 320 mOsm/kg', 'sibicc', ''],
      ['ไม่แนะนำ: แมนนิทอลแบบหยดต่อเนื่อง หรือสารออสโมติกตามเวลาที่กำหนด (เช่น ทุก 4–6 ชั่วโมง)', 'sibicc', 'Table 1'],
      ['แมนนิทอลเป็นยาขับปัสสาวะออสโมติก: ติดตามภาวะสารน้ำและปัสสาวะ', 'usMan', ''],
    ],
    sbp: 'ความดันซิสโตลิก', dbp: 'ความดันไดแอสโตลิก', icpVal: 'ICP', map: 'ความดันเลือดแดงเฉลี่ย', cppVal: 'CPP',
    cppFormula: 'MAP = DBP + (SBP − DBP) ÷ 3; CPP = MAP − ICP',
    cpp: [['SIBICC ใช้เกณฑ์ของ Brain Trauma Foundation: รักษาเมื่อ ICP เกิน 22 mmHg และรักษา CPP 60–70 mmHg', 'sibicc', '']],
    cppLow: 'ต่ำกว่า 60 mmHg', cppHigh: 'สูงกว่า 70 mmHg', cppIn: 'อยู่ใน 60–70 mmHg', icpHigh: 'เกิน 22 mmHg', icpOk: '22 mmHg หรือต่ำกว่า',
    albSub: 'อัลบูมินในโรคตับแข็งและผู้ป่วยวิกฤต (EASL 2018 และงานวิจัย)',
    albTabs: { lvp: 'เจาะน้ำในท้อง', sbp: 'SBP', hrs: 'AKI / HRS', compare: '5% · 20% · 25%' },
    removed: 'น้ำในท้องที่เจาะออก', albGrams: 'อัลบูมิน', vol20: 'ปริมาตร 20%', vol25: 'ปริมาตร 25%',
    lvp: [
      ['เจาะน้ำในท้องมากกว่า 5 L: อัลบูมิน 8 g ต่อน้ำในท้องที่เจาะออก 1 ลิตร ให้เมื่อเจาะเสร็จ', 'easl', ''],
      ['น้อยกว่า 5 L: ความเสี่ยงต่อระบบไหลเวียนผิดปกติหลังเจาะต่ำ แต่ยังแนะนำให้อัลบูมินโดยทั่วไป เพราะกังวลเรื่องสารขยายปริมาตรอื่น', 'easl', ''],
    ],
    lvpUnder5: 'เจาะออกน้อยกว่า 5 L: ขนาดยาด้านล่างยังคิดที่ 8 g/L',
    sbpDay1: 'เมื่อวินิจฉัย (1.5 g/kg)', sbpDay3: 'วันที่ 3 (1 g/kg)', sbpTotal: 'รวม',
    sbp: [
      ['ให้อัลบูมิน 1.5 g/kg เมื่อวินิจฉัย และ 1 g/kg ในวันที่ 3 แก่ผู้ป่วย SBP เพื่อป้องกันไตวายเฉียบพลัน', 'easl', ''],
      ['การศึกษาผู้ป่วย 126 ราย (cefotaxime ร่วมหรือไม่ร่วมกับอัลบูมิน): ไตบกพร่อง 33% เทียบ 10% และเสียชีวิตในโรงพยาบาล 29% เทียบ 10%', 'sortSbp', ''],
    ],
    hrsDose: 'อัลบูมินต่อวัน', hrsCapped: 'สูงสุด 100 g',
    hrs: [
      ['AKI ที่ไม่มีสาเหตุชัด ระยะเกิน 1A หรือจากการติดเชื้อ: อัลบูมิน 20% 1 g/kg ต่อวัน (สูงสุด 100 g) 2 วันติดกัน', 'easl', ''],
      ['HRS-AKI: terlipressin ร่วมกับอัลบูมินเป็นทางเลือกแรก terlipressin 1 mg ทางหลอดเลือดดำทุก 4–6 ชั่วโมง หรือหยดต่อเนื่องเริ่ม 2 mg/วัน ถ้าครีเอตินินลดน้อยกว่า 25% หลัง 2 วัน เพิ่มทีละขั้นได้สูงสุด 12 mg/วัน', 'easl', ''],
      ['อัลบูมิน 20%: 20–40 g/วัน ร่วมกับยาหดหลอดเลือด', 'easl', ''],
      ['Noradrenaline 0.5–3 mg/ชม. เป็นทางเลือก (ต้องมีสายสวนหลอดเลือดดำส่วนกลาง มักอยู่ใน ICU) Midodrine ร่วมกับ octreotide ใช้เมื่อไม่มีทั้งสองอย่าง ได้ผลน้อยกว่ามาก', 'easl', ''],
      ['การศึกษา CONFIRM: terlipressin ทำให้การทำงานของไตดีขึ้น แต่ภาวะหายใจล้มเหลวพบมากขึ้น เสียชีวิตจากโรคระบบหายใจใน 90 วัน 11% เทียบ 2% กับยาหลอก', 'confirm', ''],
    ],
    cmpHead: ['', '5%', '20%', '25%'],
    cmpRows: [
      ['อัลบูมินต่อ 100 mL', '5 g', '20 g', '25 g'],
      ['โซเดียม (ฉลาก)', '145 ± 15 mEq/L', '145 ± 15 mEq/L', '145 ± 15 mEq/L'],
      ['ผลทางออนโคติก (ฉลาก)', 'เท่ากับพลาสมาปริมาตรเดียวกัน เพิ่มปริมาตรพลาสมาประมาณเท่าที่ให้', 'ประมาณ 4 เท่าของปริมาตรพลาสมา ดึงน้ำเข้าหลอดเลือดประมาณ 3 เท่าของปริมาตรใน 15 นาที', 'ประมาณ 5 เท่าของปริมาตรพลาสมา ดึงน้ำประมาณ 3.5 เท่าใน 15 นาที'],
    ],
    cmpNote: 'จากฉลาก Flexbumin (Takeda) น้ำจะถูกดึงเข้าหลอดเลือดยกเว้นผู้ป่วยขาดน้ำมาก',
    albSafety: [
      ['ฉลาก: ห้ามใช้เมื่อเคยแพ้อัลบูมิน และในภาวะซีดรุนแรงหรือหัวใจล้มเหลวที่ปริมาตรในหลอดเลือดปกติหรือเกิน', 'usAlb', ''],
      ['บาดเจ็บที่สมอง (SAFE-TBI วิเคราะห์ภายหลัง): อัตราตายที่ 2 ปี 33.2% เมื่อได้อัลบูมิน เทียบ 20.4% เมื่อได้ saline (RR 1.63) ในรายรุนแรง 41.8% เทียบ 22.2% (RR 1.88)', 'safeTbi', ''],
      ['ภาวะติดเชื้อในกระแสเลือดหรือช็อกหลังได้คริสตัลลอยด์ปริมาณมาก: แนะนำอัลบูมินมากกว่าคริสตัลลอยด์อย่างเดียว (คำแนะนำอ่อน หลักฐานคุณภาพปานกลาง)', 'ssc', ''],
    ],
    openFluid: (n) => `เปิด ${n}`,
  },
};

// --- Sodium guide: 3% bolus tab ---
const BolusContent = ({ lang, t, onOpenFluid }) => {
  const g = GUIDE_TEXT[lang], h = GUIDE2[lang];
  const [na, setNa] = useState(''), [wt, setWt] = useState(''), [sex, setSex] = useState('m'), [old, setOld] = useState(false);
  const [pick, setPick] = useState('150');
  const sNa = toNum(na), w = toNum(wt);
  const tbw = w ? w * TBW_FRACTION[sex][old ? 'old' : 'young'] : null;
  const vol = pick === '2kg' ? (w ? Math.round(w * 2) : null) : 150;
  const rise = sNa && tbw && vol ? adrogueDelta(513, sNa, tbw, vol / 1000) : null;
  return (
    <div className="flex flex-col gap-3" data-sodium-bolus-view>
      <Section title={h.sympTitle} tone="bg-rose-50 border-rose-200" attrs={{ 'data-bolus-symptoms': '' }}>
        <p className="text-xs text-rose-900 leading-snug font-bold">{h.sympSevere}</p>
        <p className="text-xs text-rose-900 leading-snug mt-1">{h.sympModerate} <RefTag k="spasovski" sec="Table 5" /></p>
      </Section>
      <Section>
        <PatientInputs g={g} na={na} setNa={setNa} wt={wt} setWt={setWt} sex={sex} setSex={setSex} old={old} setOld={setOld} prefix="bolus" />
        <div className="flex flex-col gap-1 mt-3"><span className="text-[11px] font-bold text-slate-500">{h.bolusVol}</span>
          <Seg value={pick} onChange={setPick} options={[['150', h.bolus150], ['2kg', h.bolus2kg(w ? Math.round(w * 2) : null)]]} attrs={{ 'data-bolus-pick': '' }} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
          <Stat label={h.bolusRise} value={rise != null ? `+${rise.toFixed(1)} mmol/L` : '—'} tone="border-violet-200 bg-violet-50 text-violet-900" attrs={{ 'data-bolus-rise': '' }} />
          <Stat label={h.bolusAfter} value={rise != null ? `${(sNa + rise).toFixed(1)} mmol/L` : '—'} tone="border-sky-200 bg-sky-50 text-sky-900" attrs={{ 'data-bolus-after': '' }} />
        </div>
        <p className="text-[11px] text-slate-500 mt-2">{h.bolusCalcNote} <RefTag k="adrogueHypo" /></p>
      </Section>
      <Section title={h.severeTitle} attrs={{ 'data-bolus-severe': '' }}><Bullets items={h.severe} /></Section>
      <Section title={h.afterTitle}><Bullets items={h.after} /></Section>
      <Section title={h.noImproveTitle}><Bullets items={h.noImprove} /></Section>
      <Section title={h.moderateTitle} attrs={{ 'data-bolus-moderate': '' }}><Bullets items={h.moderate} /></Section>
      {(() => { const f = FLUIDS.find(x => x.id === 'nacl3'); return f ? <div className="self-start"><FluidChip f={f} t={t} onOpen={onOpenFluid} /></div> : null; })()}
    </div>
  );
};

// --- Sodium guide: re-lowering tab (also opened from the header button) ---
const ReloweringContent = ({ lang, t, onOpenFluid }) => {
  const g = GUIDE_TEXT[lang], h = GUIDE2[lang];
  const [tab, setTab] = useState('rescue');
  const [start, setStart] = useState(''), [now, setNow] = useState(''), [wt, setWt] = useState('');
  const [sex, setSex] = useState('m'), [old, setOld] = useState(false), [period, setPeriod] = useState('first');
  const s0 = toNum(start), s1 = toNum(now), w = toNum(wt);
  const limit = period === 'first' ? 10 : 8;
  const rise = s0 && s1 ? s1 - s0 : null;
  const excess = rise != null ? rise - limit : null;
  const tbw = w ? w * TBW_FRACTION[sex][old ? 'old' : 'young'] : null;
  const d5wPerL = s1 && tbw ? adrogueDelta(0, s1, tbw, 1) : null; // negative
  const d5wL = excess > 0 && d5wPerL ? excess / -d5wPerL : null;
  return (
    <div className="flex flex-col gap-3" data-relower-view>
      <GTabs tabs={Object.entries(h.relowerTabs)} value={tab} onChange={setTab} tone="bg-violet-700 border-violet-700" attr="data-relower-tabs" />
      {tab === 'rescue' && (
        <>
          <Section>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <NumInput label={h.startNa} unit="mmol/L" value={start} onChange={setStart} attrs={{ 'data-relower-start': '' }} />
              <NumInput label={h.nowNa} unit="mmol/L" value={now} onChange={setNow} attrs={{ 'data-relower-now': '' }} />
              <NumInput label={g.weight} unit={g.kg} value={wt} onChange={setWt} attrs={{ 'data-relower-weight': '' }} />
              <div className="flex flex-col gap-1"><span className="text-[11px] font-bold text-slate-500">{h.period}</span><Seg value={period} onChange={setPeriod} options={[['first', h.periodFirst], ['later', h.periodLater]]} attrs={{ 'data-relower-period': '' }} /></div>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-3">
              <div className="flex flex-col gap-1"><span className="text-[11px] font-bold text-slate-500">{g.sex}</span><Seg value={sex} onChange={setSex} options={[['m', g.male], ['f', g.female]]} /></div>
              <div className="flex flex-col gap-1 justify-end"><Toggle on={old} onClick={() => setOld(v => !v)}>{g.elderly}</Toggle></div>
            </div>
          </Section>
          {rise != null && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" data-relower-result>
              <Stat label={h.rise} value={`${rise > 0 ? '+' : ''}${fmt(+rise.toFixed(1))} mmol/L`} attrs={{ 'data-relower-rise': '' }} />
              <Stat label={h.limit} value={`${limit} mmol/L`} />
              <Stat label={h.excess} value={excess > 0 ? `${fmt(+excess.toFixed(1))} mmol/L` : '—'} tone={excess > 0 ? 'border-rose-300 bg-rose-50 text-rose-900' : 'border-emerald-200 bg-emerald-50 text-emerald-900'} attrs={{ 'data-relower-excess': '' }} />
              <Stat label={h.ceiling} value={`${fmt(s0 + limit)} mmol/L`} attrs={{ 'data-relower-ceiling': '' }} />
            </div>
          )}
          {excess > 0 ? (
            <Section title={h.overTitle} tone="bg-rose-50 border-rose-300" attrs={{ 'data-relower-alert': 'over' }}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-2">
                <Stat label={h.waterDose} value={w ? `${Math.round(w * 10)} mL` : '—'} tone="border-sky-200 bg-white text-sky-900" attrs={{ 'data-relower-water': '' }} />
                <Stat label="Desmopressin" value="2 µg IV" sub={lang === 'th' ? 'ไม่บ่อยกว่าทุก 8 ชม.' : 'not more often than every 8 h'} tone="border-violet-200 bg-white text-violet-900" />
                <Stat label={h.d5wFor(fmt(+excess.toFixed(1)))} value={d5wL ? `${d5wL.toFixed(2)} L` : '—'} sub={h.d5wNote} tone="border-amber-200 bg-white text-amber-900" attrs={{ 'data-relower-d5w': '' }} />
              </div>
            </Section>
          ) : rise != null ? (
            <Section title={h.underTitle} tone="bg-emerald-50 border-emerald-200" attrs={{ 'data-relower-alert': 'within' }}><p className="text-xs text-emerald-900">{h.underText} <RefTag k="spasovski" sec="7.5" /></p></Section>
          ) : null}
          <Section><Bullets items={h.rescue} /></Section>
          <div className="flex flex-wrap gap-2">{['d5w', 'nacl3'].map(id => { const f = FLUIDS.find(x => x.id === id); return f ? <FluidChip key={id} f={f} t={t} onOpen={onOpenFluid} /> : null; })}</div>
        </>
      )}
      {tab === 'clamp' && <Section title={h.clampTitle} attrs={{ 'data-relower-clamp': '' }}><Bullets items={h.clamp} /></Section>}
      {tab === 'risk' && <Section title={h.riskTitle} attrs={{ 'data-relower-risk': '' }}><Bullets items={h.risk} /></Section>}
    </div>
  );
};
const ReloweringGuide = ({ lang, t, onClose, onOpenFluid }) => (
  <Modal title={t.guides.relower} sub={GUIDE2[lang].relowerSub} onClose={onClose} tone="bg-violet-50" wide attrs={{ 'data-guide-modal': 'relower' }} icon={<div className="p-2 bg-violet-100 text-violet-800 rounded-xl shrink-0"><ShieldAlertIcon className="w-5 h-5" /></div>} footer={<CloseBtn onClose={onClose} t={t} />}>
    <ReloweringContent lang={lang} t={t} onOpenFluid={onOpenFluid} />
  </Modal>
);

// --- Potassium ---
const PotassiumGuide = ({ lang, t, onClose, onOpenFluid }) => {
  const h = GUIDE2[lang];
  const [kVal, setKVal] = useState(''), [target, setTarget] = useState('4.0');
  const k = toNum(kVal), tk = toNum(target);
  const sev = !k ? null : k < 2.5 ? 'severe' : k < 3.0 ? 'moderate' : k < 3.5 ? 'mild' : 'none';
  const drop = k && tk && tk > k ? tk - k : 0;
  const lo = Math.round(drop * 200), hi = Math.round(drop * 400);
  return (
    <Modal title={t.guides.kguide} sub={h.potassiumSub} onClose={onClose} tone="bg-amber-50" wide attrs={{ 'data-guide-modal': 'kguide' }} icon={<div className="p-2 bg-amber-100 text-amber-700 rounded-xl shrink-0"><ZapIcon className="w-5 h-5" /></div>} footer={<CloseBtn onClose={onClose} t={t} />}>
      <Section>
        <div className="grid grid-cols-2 gap-3">
          <NumInput label={h.serumK} unit="mmol/L" value={kVal} onChange={setKVal} step="0.1" attrs={{ 'data-k-serum': '' }} />
          <NumInput label={h.targetK} unit="mmol/L" value={target} onChange={setTarget} step="0.1" attrs={{ 'data-k-target': '' }} />
        </div>
      </Section>
      <Section title={h.sevTitle} attrs={{ 'data-k-severity': sev || '' }}>
        <ul className="flex flex-col gap-1.5">
          {[['mild', h.sevMild], ['moderate', h.sevModerate], ['severe', h.sevSevere]].map(([key, text]) => (
            <li key={key} className={`text-xs leading-snug rounded-lg px-2 py-1.5 ${sev === key ? 'bg-amber-100 text-amber-900 font-bold border border-amber-300' : 'text-slate-700'}`} data-k-band={key}>{text}</li>
          ))}
        </ul>
        {sev === 'none' && <p className="text-xs text-slate-600 mt-2">{h.sevNone}</p>}
        <p className="text-[11px] text-slate-500 mt-1"><RefTag k="kardalas" sec="Table 3" /></p>
      </Section>
      {drop > 0 && (
        <Section title={h.deficitTitle} attrs={{ 'data-k-deficit': '' }}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <Stat label={h.deficitTitle} value={h.deficit(lo, hi)} tone="border-amber-200 bg-amber-50 text-amber-900" attrs={{ 'data-k-deficit-val': '' }} />
            <Stat label="10 mmol/h" value={h.hoursAt(Math.round(lo / 10), 10)} />
            <Stat label="20 mmol/h" value={h.hoursAt(Math.round(lo / 20), 20)} />
          </div>
          <p className="text-[11px] text-slate-500 mt-2">{h.deficitNote} <RefTag k="kardalas" /></p>
        </Section>
      )}
      <Section title={h.ivTitle} tone="bg-blue-50 border-blue-200" attrs={{ 'data-k-iv': '' }}><Bullets items={h.iv} /></Section>
      <Section title={h.premixTitle}><div className="flex flex-wrap gap-2">{['d5s2k20', 'd5s2k40'].map(id => { const f = FLUIDS.find(x => x.id === id); return f ? <FluidChip key={id} f={f} t={t} onOpen={onOpenFluid} /> : null; })}</div></Section>
    </Modal>
  );
};

// --- DKA / HHS (ADA/EASD 2024) ---
const DkaGuide = ({ lang, t, onClose, onOpenFluid }) => {
  const h = GUIDE2[lang];
  const [type, setType] = useState('dka');
  const [sNa, setSNa] = useState(''), [glu, setGlu] = useState(''), [unit, setUnit] = useState('mgdl'), [sK, setSK] = useState(''), [wt, setWt] = useState('');
  const na = toNum(sNa), rawGlu = toNum(glu), k = toNum(sK), w = toNum(wt);
  const gluMg = rawGlu ? (unit === 'mgdl' ? rawGlu : rawGlu * 18.016) : null;
  const corr = na && gluMg ? na + 1.6 * (gluMg - 100) / 100 : null;
  const dexNow = gluMg != null && gluMg < 250;
  const kBand = !k ? null : k < 3.5 ? 'low' : k < 5.0 ? 'mid' : 'high';
  const chips = (ids) => <div className="flex flex-wrap gap-2 mt-2">{ids.map(id => { const f = FLUIDS.find(x => x.id === id); return f ? <FluidChip key={id} f={f} t={t} onOpen={onOpenFluid} /> : null; })}</div>;
  return (
    <Modal title={t.guides.dka} sub={h.dkaSub} onClose={onClose} tone="bg-indigo-50" wide attrs={{ 'data-guide-modal': 'dka' }} icon={<div className="p-2 bg-indigo-100 text-indigo-700 rounded-xl shrink-0"><FlameIcon className="w-5 h-5" /></div>} footer={<CloseBtn onClose={onClose} t={t} />}>
      <Section>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="flex flex-col gap-1"><span className="text-[11px] font-bold text-slate-500">{h.dkaType}</span><Seg value={type} onChange={setType} options={[['dka', 'DKA'], ['hhs', 'HHS']]} attrs={{ 'data-dka-type': '' }} /></div>
          <div className="flex flex-col gap-1"><span className="text-[11px] font-bold text-slate-500">{h.gluUnit}</span><Seg value={unit} onChange={setUnit} options={[['mgdl', h.gluMgdl], ['mmol', h.gluMmol]]} attrs={{ 'data-dka-glu-unit': '' }} /></div>
          <NumInput label={h.bloodGlucose} unit={unit === 'mgdl' ? 'mg/dL' : 'mmol/L'} value={glu} onChange={setGlu} attrs={{ 'data-dka-glucose': '' }} />
          <NumInput label={h.measuredNa} unit="mmol/L" value={sNa} onChange={setSNa} attrs={{ 'data-dka-na': '' }} />
          <NumInput label="K⁺" unit="mmol/L" value={sK} onChange={setSK} step="0.1" attrs={{ 'data-dka-k': '' }} />
          <NumInput label={GUIDE_TEXT[lang].weight} unit="kg" value={wt} onChange={setWt} attrs={{ 'data-dka-weight': '' }} />
        </div>
      </Section>
      {corr != null && (
        <Section title={h.corrTitle} attrs={{ 'data-dka-corr': '' }}>
          <div className="text-xl font-extrabold tabular-nums text-indigo-900" data-dka-corr-val>{h.corrValue(corr.toFixed(1))}</div>
          <p className="text-[11px] text-slate-500 mt-1">{h.corrNote} <RefTag k="adaDka" /> <RefTag k="katz" /></p>
        </Section>
      )}
      <Section title={h.fluidTitle} attrs={{ 'data-dka-fluids': '' }}><Bullets items={h.fluids} />{chips(['nss', 'lrs', 'acetar', 'half'])}</Section>
      {type === 'hhs' && <Section title={h.hhsTitle} tone="bg-amber-50 border-amber-200" attrs={{ 'data-dka-hhs': '' }}><Bullets items={h.hhs} cls="text-amber-900" /></Section>}
      <Section title={h.dexTitle} tone={dexNow ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'} attrs={{ 'data-dka-dex': dexNow ? 'now' : 'wait' }}>
        {gluMg != null && <p className="text-xs font-bold mb-2" data-dka-dex-alert>{dexNow ? h.dexNow : h.dexWait}</p>}
        <Bullets items={h.dex} />{chips(['d5s', 'd10w'])}
      </Section>
      <Section title={h.insulinTitle} attrs={{ 'data-dka-insulin': '' }}>
        {w ? <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2"><Stat label={h.insulinTitle} value={h.insulinRate(fmt(+(w * 0.1).toFixed(1)))} attrs={{ 'data-dka-insulin-rate': '' }} /><Stat label="< 250 mg/dL" value={h.insulinLow(fmt(+(w * 0.05).toFixed(1)))} /></div> : null}
        <p className="text-xs text-slate-700">{h.insulinNote} <RefTag k="adaDka" /></p>
      </Section>
      <Section title={h.kTitle} tone={kBand === 'low' ? 'bg-rose-50 border-rose-300' : kBand === 'high' ? 'bg-amber-50 border-amber-300' : 'bg-slate-50 border-slate-200'} attrs={{ 'data-dka-k-band': kBand || '' }}>
        <ul className="flex flex-col gap-1.5">
          {[['low', h.kLow], ['mid', h.kMid], ['high', h.kHigh]].map(([key, text]) => <li key={key} className={`text-xs leading-snug rounded-lg px-2 py-1.5 ${kBand === key ? 'bg-white font-bold border border-current' : 'text-slate-700'}`} data-dka-k-row={key}>{text}</li>)}
        </ul>
        <p className="text-[11px] text-slate-500 mt-1"><RefTag k="adaDka" /></p>
      </Section>
    </Modal>
  );
};

// --- GIR (ESPEN ICU 2019 limits) ---
const GirGuide = ({ lang, t, onClose, onOpenFluid }) => {
  const g = GUIDE_TEXT[lang], h = GUIDE2[lang];
  const [mode, setMode] = useState('rate'), [weight, setWeight] = useState(''), [fluidKey, setFluidKey] = useState('d5w'), [customDex, setCustomDex] = useState('5'), [rate, setRate] = useState(''), [targetGir, setTargetGir] = useState('');
  const dexFluids = useMemo(() => FLUIDS.filter(f => dexOf(f) > 0), []);
  const sel = FLUIDS.find(f => f.id === fluidKey);
  const pct = fluidKey === 'custom' ? (toNum(customDex) || 0) : (sel ? dexOf(sel) / 10 : 0);
  const wt = toNum(weight) || 0, r = toNum(rate) || 0, tg = toNum(targetGir) || 0;
  const gir = mode === 'rate' ? (wt && r && pct ? (r * pct * 10) / (wt * 60) : 0) : tg;
  const mlh = mode === 'rate' ? r : (wt && tg && pct ? (tg * wt * 60) / (pct * 10) : 0);
  const dayG = mlh && pct ? mlh * 24 * pct * 10 / 1000 : 0;
  const band = gir > 5 ? 'over' : gir > 3 ? 'high' : gir ? 'ok' : null;
  return (
    <Modal title={t.guides.gir} sub={h.girSub} onClose={onClose} tone="bg-teal-50" wide attrs={{ 'data-guide-modal': 'gir' }} icon={<div className="p-2 bg-teal-100 text-teal-700 rounded-xl shrink-0"><TrendingUpIcon className="w-5 h-5" /></div>} footer={<CloseBtn onClose={onClose} t={t} />}>
      <Section>
        <Seg value={mode} onChange={setMode} options={[['rate', h.girModeRate], ['target', h.girModeTarget]]} attrs={{ 'data-gir-mode': '' }} />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
          <NumInput label={g.weight} unit={g.kg} value={weight} onChange={setWeight} attrs={{ 'data-gir-weight': '' }} />
          <label className="flex flex-col gap-1 min-w-0"><span className="text-[11px] font-bold text-slate-500">{h.girFluid}</span>
            <select value={fluidKey} onChange={(e) => setFluidKey(e.target.value)} data-gir-fluid className="w-full min-w-0 h-9 px-2 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500">
              {dexFluids.map(f => <option key={f.id} value={f.id}>{f.short} ({fmt(dexOf(f) / 10)}%)</option>)}
              <option value="custom">{h.girDexCustom}</option>
            </select></label>
          {fluidKey === 'custom' ? <NumInput label={h.girDexCustom} unit="%" value={customDex} onChange={setCustomDex} attrs={{ 'data-gir-custom': '' }} /> : <div />}
          {mode === 'rate' ? <NumInput label={h.girRate} unit="mL/h" value={rate} onChange={setRate} attrs={{ 'data-gir-rate': '' }} /> : <NumInput label={h.girTarget} unit="mg/kg/min" value={targetGir} onChange={setTargetGir} attrs={{ 'data-gir-target': '' }} />}
        </div>
        <p className="text-[11px] text-slate-500 mt-2">{h.girFormula}</p>
      </Section>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" data-gir-result>
        <Stat label={h.girResult} value={gir ? `${gir.toFixed(2)} mg/kg/min` : '—'} tone={band === 'over' ? 'border-rose-300 bg-rose-50 text-rose-900' : band === 'high' ? 'border-amber-300 bg-amber-50 text-amber-900' : 'border-teal-200 bg-teal-50 text-teal-900'} attrs={{ 'data-gir-val': band || '' }} />
        <Stat label={h.girRate} value={mlh ? `${fmt(+mlh.toFixed(1))} mL/h` : '—'} tone="border-sky-200 bg-sky-50 text-sky-900" attrs={{ 'data-gir-mlh': '' }} />
        <Stat label={`${h.girDaily} / ${h.girKcal}`} value={dayG ? `${Math.round(dayG)} g` : '—'} sub={dayG ? `≈ ${Math.round(dayG * KCAL_PER_G_HYDROUS)} kcal` : ''} tone="border-indigo-200 bg-indigo-50 text-indigo-900" attrs={{ 'data-gir-daily': '' }} />
      </div>
      {band === 'over' && <p className="text-xs font-bold text-rose-900 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2" data-gir-alert="over">{h.girOver}</p>}
      {band === 'high' && <p className="text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2" data-gir-alert="high">{h.girHigh}</p>}
      <Section title={g.limitsTitle}><Bullets items={h.girLimits} /></Section>
    </Modal>
  );
};

// --- ICP & osmotherapy (SIBICC 2019, labels) ---
const IcpGuide = ({ lang, t, onClose, onOpenFluid }) => {
  const g = GUIDE_TEXT[lang], h = GUIDE2[lang];
  const [tab, setTab] = useState('mannitol');
  const [weight, setWeight] = useState(''), [manDose, setManDose] = useState(''), [osm, setOsm] = useState('');
  const [gNa, setGNa] = useState(''), [gGlu, setGGlu] = useState(''), [gBun, setGBun] = useState('');
  const [vol, setVol] = useState(''), [sNa, setSNa] = useState('');
  const [sbp, setSbp] = useState(''), [dbp, setDbp] = useState(''), [icp, setIcp] = useState('');
  const w = toNum(weight) || 0, d = toNum(manDose) || 0, mOsm = toNum(osm) || 0;
  const grams = w && d ? w * d : 0;
  const calcOsm = toNum(gNa) ? 2 * toNum(gNa) + (toNum(gGlu) || 0) / 18 + (toNum(gBun) || 0) / 2.8 : 0;
  const gap = mOsm && calcOsm ? mOsm - calcOsm : null;
  const v = toNum(vol) || 0, na = toNum(sNa) || 0;
  const rise = w && v && na ? adrogueDelta(513, na, w * 0.6, v / 1000) : null;
  const after = rise != null ? na + rise : null;
  const S = toNum(sbp) || 0, D = toNum(dbp) || 0, I = toNum(icp);
  const map = S && D ? D + (S - D) / 3 : 0;
  const cpp = map && I != null ? map - I : null;
  return (
    <Modal title={t.guides.icp} sub={h.icpSub} onClose={onClose} tone="bg-purple-50" wide attrs={{ 'data-guide-modal': 'icp' }} icon={<div className="p-2 bg-purple-100 text-purple-700 rounded-xl shrink-0"><BrainIcon className="w-5 h-5" /></div>} footer={<CloseBtn onClose={onClose} t={t} />}>
      <GTabs tabs={Object.entries(h.icpTabs)} value={tab} onChange={setTab} tone="bg-purple-700 border-purple-700" attr="data-icp-tabs" />
      {tab === 'mannitol' && (
        <div className="flex flex-col gap-3" data-icp-mannitol-view>
          <Section>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <NumInput label={g.weight} unit={g.kg} value={weight} onChange={setWeight} attrs={{ 'data-icp-weight': '' }} />
              <NumInput label={h.manDose} unit="g/kg" value={manDose} onChange={setManDose} step="0.05" attrs={{ 'data-man-dose': '' }} />
              <NumInput label={h.measOsm} unit="mOsm/kg" value={osm} onChange={setOsm} attrs={{ 'data-man-osm': '' }} />
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">{['0.25', '0.5', '1.0'].map(x => <button key={x} type="button" onClick={() => setManDose(x)} aria-pressed={manDose === x} data-man-preset={x} className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold ${manDose === x ? 'bg-purple-700 border-purple-700 text-white' : 'bg-white border-slate-200 text-slate-600'}`}>{x} g/kg</button>)}</div>
          </Section>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Stat label={h.manGrams} value={grams ? `${fmt(+grams.toFixed(1))} g` : '—'} tone="border-purple-200 bg-purple-50 text-purple-900" attrs={{ 'data-man-grams': '' }} />
            <Stat label={h.manVol} value={grams ? `${Math.round(grams * 5)} mL` : '—'} sub="200 g/L" tone="border-sky-200 bg-sky-50 text-sky-900" attrs={{ 'data-man-vol': '' }} />
          </div>
          {mOsm >= 320 && <p className="text-xs font-bold text-rose-900 bg-rose-50 border border-rose-300 rounded-lg px-3 py-2" data-man-osm-alert>{h.osmOver} <RefTag k="sibicc" /></p>}
          <Section><Bullets items={h.man} /></Section>
          <Section title={h.gapTitle} attrs={{ 'data-man-gap': '' }}>
            <div className="grid grid-cols-3 gap-2">
              <NumInput label={h.gapNa} unit="mmol/L" value={gNa} onChange={setGNa} attrs={{ 'data-gap-na': '' }} />
              <NumInput label={h.gapGlu} unit="mg/dL" value={gGlu} onChange={setGGlu} attrs={{ 'data-gap-glu': '' }} />
              <NumInput label={h.gapBun} unit="mg/dL" value={gBun} onChange={setGBun} attrs={{ 'data-gap-bun': '' }} />
            </div>
            <p className="text-xs font-bold text-slate-700 mt-2" data-gap-result>{h.gapCalc}: {calcOsm ? calcOsm.toFixed(1) : '—'} · {h.gapVal}: {gap != null ? `${gap >= 0 ? '+' : ''}${gap.toFixed(1)}` : '—'} mOsm/kg</p>
            <p className="text-[11px] text-slate-500 mt-1">{h.gapNote} <RefTag k="usMan" /></p>
          </Section>
          {(() => { const f = FLUIDS.find(x => x.id === 'man20'); return f ? <div className="self-start"><FluidChip f={f} t={t} onOpen={onOpenFluid} /></div> : null; })()}
        </div>
      )}
      {tab === 'nacl3' && (
        <div className="flex flex-col gap-3" data-icp-nacl3-view>
          <Section>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <NumInput label={g.weight} unit={g.kg} value={weight} onChange={setWeight} attrs={{ 'data-icp-weight': '' }} />
              <NumInput label={h.naclVol} unit="mL" value={vol} onChange={setVol} attrs={{ 'data-nacl3-vol': '' }} />
              <NumInput label={h.naclNa} unit="mmol/L" value={sNa} onChange={setSNa} attrs={{ 'data-nacl3-na': '' }} />
            </div>
          </Section>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Stat label={h.naclRise} value={rise != null ? `+${rise.toFixed(1)} mmol/L` : '—'} tone="border-purple-200 bg-purple-50 text-purple-900" attrs={{ 'data-nacl3-rise': '' }} />
            <Stat label={h.naclAfter} value={after != null ? `${after.toFixed(1)} mmol/L` : '—'} tone={after >= 155 || na >= 155 ? 'border-rose-300 bg-rose-50 text-rose-900' : 'border-sky-200 bg-sky-50 text-sky-900'} attrs={{ 'data-nacl3-after': '' }} />
          </div>
          {(na >= 155 || (after != null && after >= 155)) && <p className="text-xs font-bold text-rose-900 bg-rose-50 border border-rose-300 rounded-lg px-3 py-2" data-nacl3-alert>{h.naclOver} <RefTag k="sibicc" /></p>}
          <Section><Bullets items={h.nacl} /></Section>
          {(() => { const f = FLUIDS.find(x => x.id === 'nacl3'); return f ? <div className="self-start"><FluidChip f={f} t={t} onOpen={onOpenFluid} /></div> : null; })()}
        </div>
      )}
      {tab === 'choose' && <Section attrs={{ 'data-icp-choose-view': '' }}><Bullets items={h.choose} /></Section>}
      {tab === 'cpp' && (
        <div className="flex flex-col gap-3" data-icp-cpp-view>
          <Section>
            <div className="grid grid-cols-3 gap-3">
              <NumInput label={h.sbp} unit="mmHg" value={sbp} onChange={setSbp} attrs={{ 'data-cpp-sbp': '' }} />
              <NumInput label={h.dbp} unit="mmHg" value={dbp} onChange={setDbp} attrs={{ 'data-cpp-dbp': '' }} />
              <NumInput label={h.icpVal} unit="mmHg" value={icp} onChange={setIcp} attrs={{ 'data-cpp-icp': '' }} />
            </div>
            <p className="text-[11px] text-slate-500 mt-2">{h.cppFormula}</p>
          </Section>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <Stat label={h.map} value={map ? `${map.toFixed(1)} mmHg` : '—'} attrs={{ 'data-cpp-map': '' }} />
            <Stat label={h.icpVal} value={I != null ? `${fmt(I)} mmHg` : '—'} sub={I != null ? (I > 22 ? h.icpHigh : h.icpOk) : ''} tone={I > 22 ? 'border-rose-300 bg-rose-50 text-rose-900' : 'border-slate-200 bg-slate-50 text-slate-900'} attrs={{ 'data-cpp-icp-val': '' }} />
            <Stat label={h.cppVal} value={cpp != null ? `${cpp.toFixed(1)} mmHg` : '—'} sub={cpp != null ? (cpp < 60 ? h.cppLow : cpp > 70 ? h.cppHigh : h.cppIn) : ''} tone={cpp != null && (cpp < 60 || cpp > 70) ? 'border-amber-300 bg-amber-50 text-amber-900' : 'border-emerald-200 bg-emerald-50 text-emerald-900'} attrs={{ 'data-cpp-val': '' }} />
          </div>
          <Section><Bullets items={h.cpp} /></Section>
        </div>
      )}
    </Modal>
  );
};

// --- Albumin (EASL 2018 and trials) ---
const AlbuminGuide = ({ lang, t, onClose, onOpenFluid }) => {
  const g = GUIDE_TEXT[lang], h = GUIDE2[lang];
  const [tab, setTab] = useState('lvp');
  const [litres, setLitres] = useState(''), [weight, setWeight] = useState('');
  const L = toNum(litres) || 0, w = toNum(weight) || 0;
  const lvpG = L * 8;
  const sbp1 = w * 1.5, sbp3 = w * 1;
  const hrsG = w ? Math.min(w, 100) : 0;
  const vols = (gr) => [<Stat key="20" label={h.vol20} value={gr ? `${Math.round(gr * 5)} mL` : '—'} tone="border-sky-200 bg-sky-50 text-sky-900" />, <Stat key="25" label={h.vol25} value={gr ? `${Math.round(gr * 4)} mL` : '—'} tone="border-sky-200 bg-sky-50 text-sky-900" />];
  const chips = <div className="flex flex-wrap gap-2">{['alb5', 'alb20', 'alb25'].map(id => { const f = FLUIDS.find(x => x.id === id); return f ? <FluidChip key={id} f={f} t={t} onOpen={onOpenFluid} /> : null; })}</div>;
  return (
    <Modal title={t.guides.albumin} sub={h.albSub} onClose={onClose} tone="bg-purple-50" wide attrs={{ 'data-guide-modal': 'albumin' }} icon={<div className="p-2 bg-purple-100 text-purple-700 rounded-xl shrink-0"><DropletIcon className="w-5 h-5" /></div>} footer={<CloseBtn onClose={onClose} t={t} />}>
      <GTabs tabs={Object.entries(h.albTabs)} value={tab} onChange={setTab} tone="bg-purple-700 border-purple-700" attr="data-alb-tabs" />
      {tab === 'lvp' && (
        <div className="flex flex-col gap-3" data-alb-lvp>
          <Section><div className="w-full sm:w-56"><NumInput label={h.removed} unit="L" value={litres} onChange={setLitres} attrs={{ 'data-alb-litres': '' }} /></div></Section>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2"><Stat label={h.albGrams} value={lvpG ? `${fmt(lvpG)} g` : '—'} sub="8 g/L" tone="border-purple-200 bg-purple-50 text-purple-900" attrs={{ 'data-alb-lvp-g': '' }} />{vols(lvpG)}</div>
          {L > 0 && L <= 5 && <p className="text-xs text-slate-600" data-alb-under5>{h.lvpUnder5}</p>}
          <Section><Bullets items={h.lvp} /></Section>
        </div>
      )}
      {tab === 'sbp' && (
        <div className="flex flex-col gap-3" data-alb-sbp>
          <Section><div className="w-full sm:w-56"><NumInput label={g.weight} unit={g.kg} value={weight} onChange={setWeight} attrs={{ 'data-alb-weight': '' }} /></div></Section>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <Stat label={h.sbpDay1} value={w ? `${fmt(+sbp1.toFixed(1))} g` : '—'} tone="border-purple-200 bg-purple-50 text-purple-900" attrs={{ 'data-alb-sbp1': '' }} />
            <Stat label={h.sbpDay3} value={w ? `${fmt(+sbp3.toFixed(1))} g` : '—'} tone="border-purple-200 bg-purple-50 text-purple-900" attrs={{ 'data-alb-sbp3': '' }} />
            <Stat label={h.sbpTotal} value={w ? `${fmt(+(sbp1 + sbp3).toFixed(1))} g` : '—'} />
          </div>
          <Section><Bullets items={h.sbp} /></Section>
        </div>
      )}
      {tab === 'hrs' && (
        <div className="flex flex-col gap-3" data-alb-hrs>
          <Section><div className="w-full sm:w-56"><NumInput label={g.weight} unit={g.kg} value={weight} onChange={setWeight} attrs={{ 'data-alb-weight': '' }} /></div></Section>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2"><Stat label={h.hrsDose} value={hrsG ? `${fmt(hrsG)} g` : '—'} sub={w > 100 ? h.hrsCapped : '1 g/kg'} tone="border-purple-200 bg-purple-50 text-purple-900" attrs={{ 'data-alb-hrs-g': '' }} />{vols(hrsG)}</div>
          <Section><Bullets items={h.hrs} /></Section>
        </div>
      )}
      {tab === 'compare' && (
        <div className="flex flex-col gap-3" data-alb-compare>
          <div className="overflow-x-auto"><table className="w-full text-xs min-w-[420px]">
            <thead><tr className="text-slate-500">{h.cmpHead.map((c, i) => <th key={i} className="text-left p-1.5 font-bold">{c}</th>)}</tr></thead>
            <tbody>{h.cmpRows.map((row, i) => <tr key={i} className="border-t border-slate-200">{row.map((c, j) => <td key={j} className={`p-1.5 align-top ${j ? 'text-slate-800 font-medium' : 'text-slate-500 font-bold'}`}>{c}</td>)}</tr>)}</tbody>
          </table></div>
          <p className="text-[11px] text-slate-500">{h.cmpNote} <RefTag k="usAlb5" /> <RefTag k="usAlb" /> <RefTag k="usAlb25" /></p>
          <Section tone="bg-rose-50 border-rose-200"><Bullets items={h.albSafety} cls="text-rose-900" /></Section>
        </div>
      )}
      {chips}
    </Modal>
  );
};

const ChooseGuide = ({ lang, t, onClose, onOpenFluid, onOpenGuide }) => {
  const g = GUIDE_TEXT[lang];
  const [tab, setTab] = useState('resus');
  const resus = FLUIDS.filter(f => naBand(f) === 'resus' && !dexOf(f)).sort((a, b) => (a.family === 'balanced' ? 0 : 1) - (b.family === 'balanced' ? 0 : 1));
  const maint = FLUIDS.filter(f => naBand(f) === 'low' && dexOf(f) > 0).sort((a, b) => (num(b, 'k') || 0) - (num(a, 'k') || 0) || (num(b, 'na') || 0) - (num(a, 'na') || 0));
  const list = (items) => (
    <ul className="flex flex-col gap-2.5">
      {items.map(([text, k, sec], i) => <li key={i} className="text-xs sm:text-sm text-slate-700 leading-snug flex gap-2"><span className="text-rose-500 font-bold shrink-0">•</span><span className="min-w-0">{text}<RefTag k={k} sec={sec} /></span></li>)}
    </ul>
  );
  return (
    <Modal title={t.guides.choose} sub={g.chooseSub} onClose={onClose} tone="bg-rose-50" attrs={{ 'data-guide-modal': 'choose' }} icon={<div className="p-2 bg-rose-100 text-rose-700 rounded-xl shrink-0"><ActivityIcon className="w-5 h-5" /></div>} footer={<CloseBtn onClose={onClose} t={t} />}>
      <div className="flex flex-wrap gap-1.5" role="tablist" data-choose-tabs>
        {Object.keys(g.tabs).map(k => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} data-tab={k} className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${tab === k ? 'bg-rose-600 border-rose-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>{g.tabs[k]}</button>)}
      </div>
      <Section>{list(g[tab])}</Section>
      {tab === 'resus' && <Section title={g.resusList}><div className="grid grid-cols-1 sm:grid-cols-2 gap-2">{resus.map(f => <FluidChip key={f.id} f={f} t={t} onOpen={onOpenFluid} />)}</div></Section>}
      {tab === 'maint' && <>
        <Section title={g.maintList}><div className="grid grid-cols-1 sm:grid-cols-2 gap-2">{maint.map(f => <FluidChip key={f.id} f={f} t={t} onOpen={onOpenFluid} />)}</div></Section>
        <button onClick={() => onOpenGuide('maint')} data-open-maint className="self-start px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"><Stethoscope className="w-3.5 h-3.5" /> {g.openMaint}</button>
      </>}
      {tab === 'replace' && <button onClick={() => onOpenGuide('sodium')} data-open-sodium className="self-start px-3 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold inline-flex items-center gap-1.5"><ScaleIcon className="w-3.5 h-3.5" /> {g.openSodium}</button>}
    </Modal>
  );
};

// --- 2. Maintenance calculator (NICE CG174 1.4) ---
// Devine 1974 ideal body weight: 50 kg (men) or 45.5 kg (women) + 0.91 kg per cm above 152.4 cm
const devineIbw = (heightCm, sex) => (sex === 'f' ? 45.5 : 50) + 0.91 * (heightCm - 152.4);
const MaintGuide = ({ lang, t, onClose }) => {
  const g = GUIDE_TEXT[lang];
  const [wt, setWt] = useState('');
  const [low, setLow] = useState(false);
  const [obese, setObese] = useState(false);
  const [ht, setHt] = useState('');
  const [sex, setSex] = useState('m');
  const [vol, setVol] = useState('');
  const w = toNum(wt), h = toNum(ht);
  const ibw = obese && h ? Math.max(0, devineIbw(h, sex)) : null;
  const dw = obese ? (ibw && ibw > 0 ? Math.min(ibw, w || ibw) : null) : w;
  const perKg = low ? [20, 25] : [25, 30];
  const water = dw ? perKg.map(x => Math.round(dw * x)) : null;
  const autoVol = water ? Math.round((water[0] + water[1]) / 2 / 50) * 50 : null;
  const V = toNum(vol) || autoVol;
  const bmi = w && h ? (w / ((h / 100) ** 2)) : null;
  const rows = FLUIDS.filter(f => f.family !== 'hypertonic' && isCrystalloid(f));
  return (
    <Modal title={t.guides.maint} sub={g.maintSub} onClose={onClose} tone="bg-emerald-50" wide attrs={{ 'data-guide-modal': 'maint' }} icon={<div className="p-2 bg-emerald-100 text-emerald-700 rounded-xl shrink-0"><Stethoscope className="w-5 h-5" /></div>} footer={<CloseBtn onClose={onClose} t={t} />}>
      <Section>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <NumInput label={g.weight} unit={g.kg} value={wt} onChange={setWt} attrs={{ 'data-maint-weight': '' }} />
          <div className="flex flex-col gap-2">
            <Toggle on={low} onClick={() => setLow(v => !v)} attrs={{ 'data-maint-low': '' }}>{g.lowRange}</Toggle>
            <Toggle on={obese} onClick={() => setObese(v => !v)} attrs={{ 'data-maint-obese': '' }}>{g.obese}</Toggle>
          </div>
        </div>
        {obese && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
            <NumInput label={g.height} unit={g.cm} value={ht} onChange={setHt} attrs={{ 'data-maint-height': '' }} />
            <div className="flex flex-col gap-1"><span className="text-[11px] font-bold text-slate-500">{g.sex}</span><Seg value={sex} onChange={setSex} options={[['m', g.male], ['f', g.female]]} /></div>
            <p className="text-xs text-slate-600 sm:col-span-2" data-maint-ibw>{ibw ? g.ibw(ibw.toFixed(1)) : g.needHeight}{bmi ? ' · ' + g.bmi(bmi.toFixed(1)) : ''} <RefTag k="devine" /></p>
          </div>
        )}
      </Section>
      {!water ? <p className="text-sm text-slate-500" data-maint-empty>{g.enterWeight}</p> : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" data-maint-needs>
            <div className="rounded-xl border border-sky-200 bg-sky-50 p-3 text-sky-900"><div className="text-[11px] font-bold opacity-80">{g.water} · {perKg.join('–')} mL/kg/{lang === 'th' ? 'วัน' : 'day'}</div><div className="text-lg font-extrabold tabular-nums" data-maint-water>{water[0]}–{water[1]} mL</div><div className="text-[11px] font-medium tabular-nums">{Math.round(water[0] / 24)}–{Math.round(water[1] / 24)} {g.perHour}</div></div>
            <div className="rounded-xl border border-violet-200 bg-violet-50 p-3 text-violet-900"><div className="text-[11px] font-bold opacity-80">{g.electrolytes}</div><div className="text-lg font-extrabold tabular-nums" data-maint-lytes>≈ {Math.round(dw)} mmol</div><div className="text-[11px] font-medium">{g.perDay}</div></div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-900"><div className="text-[11px] font-bold opacity-80">{g.glucoseNeed}</div><div className="text-lg font-extrabold tabular-nums">50–100 g</div><div className="text-[11px] font-medium">{g.perDay}</div></div>
          </div>
          <p className="text-[11px] text-slate-500">{g.dosingWeight}: <b className="text-slate-700">{fmt(+dw.toFixed(1))} kg</b> <RefTag k="nice" sec={low ? '1.4.1, 1.4.3' : '1.4.1'} /></p>
          {(water[1] > 2500) && <p className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2" data-maint-warn25>{g.warn25}</p>}
          {obese && <p className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2" data-maint-warnobese>{g.warnObese}</p>}
          <Section title={g.tableTitle(V)} attrs={{ 'data-maint-table': '' }}>
            <div className="w-full sm:w-56 mb-2"><NumInput label={g.tableVolume} unit={g.mlDay} value={vol} onChange={setVol} attrs={{ placeholder: String(autoVol), 'data-maint-vol': '' }} /></div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs min-w-[380px]">
                <thead><tr className="text-slate-500"><th className="text-left p-1.5 font-bold">{g.colFluid}</th><th className="text-right p-1.5 font-bold">{g.colNa}</th><th className="text-right p-1.5 font-bold">{g.colK}</th><th className="text-right p-1.5 font-bold">{g.colGlu}</th></tr>
                  <tr className="text-slate-400 border-b border-slate-200"><th className="text-left p-1.5 font-medium">{g.target}</th><th className="text-right p-1.5 font-medium">≈ {Math.round(dw)}</th><th className="text-right p-1.5 font-medium">≈ {Math.round(dw)}</th><th className="text-right p-1.5 font-medium">50–100</th></tr></thead>
                <tbody>
                  {rows.map(f => { const gl = dexOf(f) * V / 1000; const ok = gl >= 50 && gl <= 100; return (
                    <tr key={f.id} className="border-b border-slate-100 last:border-b-0" data-maint-row={f.id}>
                      <td className="p-1.5 font-bold text-slate-700"><span className="inline-flex items-center gap-1.5"><BagIcon family={f.family} className="w-3.5 h-4 shrink-0" />{f.short}</span></td>
                      <td className="p-1.5 text-right tabular-nums font-bold text-slate-800">{Math.round((num(f, 'na') || 0) * V / 1000)}</td>
                      <td className="p-1.5 text-right tabular-nums font-bold text-slate-800">{Math.round((num(f, 'k') || 0) * V / 1000)}</td>
                      <td className={`p-1.5 text-right tabular-nums font-bold ${ok ? 'text-emerald-700' : 'text-slate-800'}`} title={ok ? g.gluOk : ''}>{Math.round(gl)}</td>
                    </tr>); })}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-500 pt-2">{g.tableNote}</p>
          </Section>
        </>
      )}
      <Section title={GUIDE_TEXT[lang].tabs.maint}>
        <ul className="flex flex-col gap-2">{g.maint.map(([text, k, sec], i) => <li key={i} className="text-xs text-slate-700 leading-snug">{text}<RefTag k={k} sec={sec} /></li>)}</ul>
      </Section>
    </Modal>
  );
};

// --- 3. Relowering & Overcorrection of Hyponatremia (Sterns, Spasovski, Verbalis) ---
const TBW_FRACTION = { m: { young: 0.6, old: 0.5 }, f: { young: 0.5, old: 0.45 } };

// --- 4. Sodium change per litre (Adrogué–Madias 2000) & Acute 3% Bolus ---
const SodiumGuide = ({ lang, t, onClose, selectedIds = [], onOpenFluid, initialMode = 'continuous' }) => {
  const g = GUIDE_TEXT[lang];
  const [mode, setMode] = useState(initialMode); // 'continuous' | 'bolus' | 'relowering'
  const [na, setNa] = useState('');
  const [wt, setWt] = useState('');
  const [sex, setSex] = useState('m');
  const [old, setOld] = useState(false);
  const [plan, setPlan] = useState('');
  const [dir, setDir] = useState(1); // 1 = raise (hyponatraemia), -1 = lower (hypernatraemia)

  const sNa = toNum(na), w = toNum(wt), planned = parseFloat(plan);
  const frac = TBW_FRACTION[sex][old ? 'old' : 'young'];
  const tbw = w ? w * frac : null;
  const rows = sNa && tbw ? FLUIDS.filter(isCrystalloid).map(f => ({ f, d: (naK(f) - sNa) / (tbw + 1) }))
    .sort((a, b) => (selectedIds.includes(b.f.id) - selectedIds.includes(a.f.id)) || b.d - a.d) : [];


  return (
    <Modal title={t.guides.sodium} sub={mode === 'bolus' ? GUIDE2[lang].bolusSub : mode === 'relowering' ? GUIDE2[lang].relowerSub : g.sodiumSub} onClose={onClose} tone={mode === 'bolus' ? 'bg-rose-50' : 'bg-violet-50'} wide attrs={{ 'data-guide-modal': 'sodium' }} icon={<div className={`p-2 ${mode === 'bolus' ? 'bg-rose-100 text-rose-700' : 'bg-violet-100 text-violet-700'} rounded-xl shrink-0`}>{mode === 'relowering' ? <ShieldAlertIcon className="w-5 h-5" /> : <ScaleIcon className="w-5 h-5" />}</div>} footer={<CloseBtn onClose={onClose} t={t} />}>
      <div className="flex flex-wrap gap-1.5 mb-3" role="tablist" data-sodium-tabs>
        <button type="button" role="tab" aria-selected={mode === 'continuous'} onClick={() => setMode('continuous')} data-sodium-tab="continuous" className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${mode === 'continuous' ? 'bg-violet-600 border-violet-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>{g.modeContinuous}</button>
        <button type="button" role="tab" aria-selected={mode === 'bolus'} onClick={() => setMode('bolus')} data-sodium-tab="bolus" className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${mode === 'bolus' ? 'bg-rose-600 border-rose-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>{g.modeBolus}</button>
        <button type="button" role="tab" aria-selected={mode === 'relowering'} onClick={() => setMode('relowering')} data-sodium-tab="relowering" className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${mode === 'relowering' ? 'bg-violet-800 border-violet-800 text-white' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>{g.modeRelowering}</button>
      </div>

      {mode === 'relowering' ? (
        <ReloweringContent lang={lang} t={t} onOpenFluid={onOpenFluid} />
      ) : mode === 'bolus' ? (
        <BolusContent lang={lang} t={t} onOpenFluid={onOpenFluid} />
      ) : (
        <>
          <Section>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <NumInput label={g.serumNa} unit="mmol/L" value={na} onChange={setNa} attrs={{ 'data-na-serum': '' }} />
              <NumInput label={g.weight} unit={g.kg} value={wt} onChange={setWt} attrs={{ 'data-na-weight': '' }} />
              <div className="flex flex-col gap-1"><span className="text-[11px] font-bold text-slate-500">{g.sex}</span><Seg value={sex} onChange={setSex} options={[['m', g.male], ['f', g.female]]} attrs={{ 'data-na-sex': '' }} /></div>
              <div className="flex flex-col gap-1 justify-end"><Toggle on={old} onClick={() => setOld(v => !v)} attrs={{ 'data-na-elderly': '' }}>{g.elderly}</Toggle></div>
            </div>
            <div className="flex flex-wrap items-end gap-3 mt-3">
              <div className="w-full sm:w-56"><NumInput label={g.targetChange} unit={g.target24} value={plan} onChange={(v) => { setPlan(v); const n = parseFloat(v); if (n) setDir(Math.sign(n)); }} min={-30} attrs={{ 'data-na-plan': '' }} /></div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-bold text-slate-500">{g.planQuick}</span>
                <div className="flex flex-wrap items-center gap-2">
                  <Seg value={dir} onChange={(d) => { setDir(d); const n = Math.abs(parseFloat(plan)); if (n) setPlan(String(d * n)); }} options={[[1, g.raise], [-1, g.lower]]} attrs={{ 'data-na-dir': '' }} />
                  <PresetChips value={isFinite(planned) && Math.sign(planned) === dir ? Math.abs(planned) : null} onPick={(v) => setPlan(String(dir * v))} attrs={{ 'data-na-presets': '' }} />
                </div>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 mt-2 leading-snug">{g.formula} <RefTag k="adrogueHypo" /></p>
            <p className="text-[11px] text-slate-500 leading-snug">{g.tbwNote}</p>
            {tbw && <p className="text-xs font-bold text-violet-800 mt-1" data-na-tbw>{g.tbw(frac, +tbw.toFixed(1))}</p>}
          </Section>
          {!rows.length ? <p className="text-sm text-slate-500" data-na-empty>{g.enterNa}</p> : (
            <Section title={g.colChange} attrs={{ 'data-na-table': '' }}>
              {selectedIds.length > 0 && <p className="text-[11px] text-slate-500 mb-1">{g.selectedFirst}</p>}
              <ul className="flex flex-col">
                {rows.map(({ f, d }) => {
                  const lit = isFinite(planned) && planned !== 0 && d !== 0 && Math.sign(planned) === Math.sign(d) ? planned / d : null;
                  return (
                    <li key={f.id} className={`flex items-center gap-2 py-1.5 border-b border-slate-200 last:border-b-0 min-w-0 ${selectedIds.includes(f.id) ? 'bg-indigo-50 -mx-1 px-1 rounded' : ''}`} data-na-row={f.id}>
                      <button type="button" onClick={() => onOpenFluid(f.id)} className="flex items-center gap-1.5 min-w-0 flex-1 text-left hover:underline"><BagIcon family={f.family} className="w-4 h-5 shrink-0" /><span className="text-xs font-bold text-slate-700 break-words min-w-0">{f.short}</span><span className="text-[10px] text-slate-400 shrink-0">Na+K {fmt(naK(f))}</span></button>
                      <span className="text-right shrink-0">
                        <span className={`block text-sm font-extrabold tabular-nums ${d > 0.05 ? 'text-rose-700' : d < -0.05 ? 'text-sky-700' : 'text-slate-600'}`} data-na-delta>{d > 0 ? '+' : ''}{d.toFixed(1)} <span className="text-[10px] font-medium">mmol/L</span></span>
                        {lit && <span className="block text-[10px] text-slate-500 tabular-nums" data-na-litres>{g.litresFor(lit.toFixed(1))}</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Section>
          )}
          <Section title={g.limitsTitle} tone="bg-amber-50 border-amber-200">
            <ul className="flex flex-col gap-1.5">{g.limits.map(([text, k], i) => <li key={i} className="text-xs text-amber-900 leading-snug">{text}<RefTag k={k} /></li>)}</ul>
            <p className="text-xs text-amber-900 font-bold leading-snug mt-2">{g.caveat}</p>
          </Section>
        </>
      )}
    </Modal>
  );
};

// --- 4. Potassium replacement & safe rate guide ---
// --- 5. DKA / HHS Fluid & Electrolyte Protocol ---
// --- 5. Free water deficit (hypernatraemia) ---
// Deficit (L) = total body water × (serum Na ÷ target Na − 1), target usually 140 (Szczech 2025, from Adrogué & Madias 2000).
// Fluid plan: Adrogué–Madias change per litre for each sodium-poor fluid, sized to the planned fall over 24 hours.
const WaterGuide = ({ lang, t, onClose, onOpenFluid }) => {
  const g = GUIDE_TEXT[lang];
  const [na, setNa] = useState('');
  const [wt, setWt] = useState('');
  const [sex, setSex] = useState('m');
  const [old, setOld] = useState(false);
  const [target, setTarget] = useState('140');
  const [fall, setFall] = useState('10');
  const sNa = toNum(na), w = toNum(wt), tNa = toNum(target) || 140, plan = toNum(fall);
  const frac = TBW_FRACTION[sex][old ? 'old' : 'young'];
  const tbw = w ? w * frac : null;
  const deficit = sNa && tbw ? tbw * (sNa / tNa - 1) : null;
  const hours = sNa && plan ? ((sNa - tNa) / plan) * 24 : null;
  const rows = sNa && tbw ? FLUIDS.filter(isCrystalloid).map(f => ({ f, d: (naK(f) - sNa) / (tbw + 1) })).filter(x => naBand(x.f) === 'low' && x.d < -0.05).sort((a, b) => a.d - b.d) : [];
  return (
    <Modal title={t.guides.water} sub={g.waterSub} onClose={onClose} tone="bg-cyan-50" wide attrs={{ 'data-guide-modal': 'water' }} icon={<div className="p-2 bg-cyan-100 text-cyan-700 rounded-xl shrink-0"><DropIcon className="w-5 h-5" /></div>} footer={<CloseBtn onClose={onClose} t={t} />}>
      <Section>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <NumInput label={g.serumNa} unit="mmol/L" value={na} onChange={setNa} attrs={{ 'data-water-na': '' }} />
          <NumInput label={g.weight} unit={g.kg} value={wt} onChange={setWt} attrs={{ 'data-water-weight': '' }} />
          <div className="flex flex-col gap-1"><span className="text-[11px] font-bold text-slate-500">{g.sex}</span><Seg value={sex} onChange={setSex} options={[['m', g.male], ['f', g.female]]} attrs={{ 'data-water-sex': '' }} /></div>
          <div className="flex flex-col gap-1 justify-end"><Toggle on={old} onClick={() => setOld(v => !v)} attrs={{ 'data-water-elderly': '' }}>{g.elderly}</Toggle></div>
          <NumInput label={g.targetNa} unit="mmol/L" value={target} onChange={setTarget} attrs={{ 'data-water-target': '' }} />
          <NumInput label={g.plannedFall} unit={g.per24h} value={fall} onChange={setFall} attrs={{ 'data-water-fall': '' }} />
        </div>
        <div className="flex flex-col gap-1 mt-3">
          <span className="text-[11px] font-bold text-slate-500">{g.planQuick} ({g.per24h})</span>
          <PresetChips value={toNum(fall)} onPick={(v) => setFall(String(v))} attrs={{ 'data-water-presets': '' }} />
        </div>
        <p className="text-[11px] text-slate-500 mt-2 leading-snug">{g.waterFormula} <RefTag k="szczech" /></p>
        <p className="text-[11px] text-slate-500 leading-snug">{g.tbwNote}</p>
      </Section>
      {!deficit ? <p className="text-sm text-slate-500" data-water-empty>{sNa && sNa <= tNa ? g.waterNotHigh : g.enterNa}</p> : deficit <= 0 ? <p className="text-sm text-slate-500" data-water-empty>{g.waterNotHigh}</p> : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" data-water-result>
            <div className="rounded-xl border border-cyan-200 bg-cyan-50 p-3 text-cyan-900"><div className="text-[11px] font-bold opacity-80">{g.deficit}</div><div className="text-xl font-extrabold tabular-nums" data-water-deficit>{deficit.toFixed(1)} L</div><div className="text-[11px] font-medium">{g.tbw(frac, +tbw.toFixed(1))}</div></div>
            <div className="rounded-xl border border-violet-200 bg-violet-50 p-3 text-violet-900"><div className="text-[11px] font-bold opacity-80">{g.toFall(fmt(+(sNa - tNa).toFixed(1)))}</div><div className="text-xl font-extrabold tabular-nums" data-water-hours>{hours ? Math.round(hours) + ' h' : '—'}</div><div className="text-[11px] font-medium">{g.atRate(plan || '—')}</div></div>
            <div className="rounded-xl border border-sky-200 bg-sky-50 p-3 text-sky-900"><div className="text-[11px] font-bold opacity-80">{g.freeWaterRate}</div><div className="text-xl font-extrabold tabular-nums" data-water-rate>{hours ? Math.round(deficit * 1000 / hours) : '—'}</div><div className="text-[11px] font-medium">{g.perHour} {g.plusLosses}</div></div>
          </div>
          <Section title={g.fluidPlan(plan || 0)} attrs={{ 'data-water-table': '' }}>
            <p className="text-[11px] text-slate-500 mb-1">{g.fluidPlanNote} <RefTag k="adrogueHyper" /></p>
            <ul className="flex flex-col">
              {rows.map(({ f, d }) => { const l = plan ? plan / -d : null; return (
                <li key={f.id} className="flex items-center gap-2 py-1.5 border-b border-slate-200 last:border-b-0 min-w-0" data-water-row={f.id}>
                  <button type="button" onClick={() => onOpenFluid(f.id)} className="flex items-center gap-1.5 min-w-0 flex-1 text-left hover:underline"><BagIcon family={f.family} className="w-4 h-5 shrink-0" /><span className="text-xs font-bold text-slate-700 break-words min-w-0">{f.short}</span><span className="text-[10px] text-slate-400 shrink-0">{d.toFixed(1)} /L</span></button>
                  <span className="text-right shrink-0">
                    <span className="block text-sm font-extrabold tabular-nums text-sky-700" data-water-litres>{l ? l.toFixed(1) + ' L' : '—'}</span>
                    {l && <span className="block text-[10px] text-slate-500 tabular-nums">≈ {Math.round(l * 1000 / 24)} {g.perHour}</span>}
                  </span>
                </li>); })}
            </ul>
          </Section>
        </>
      )}
      <Section title={g.limitsTitle} tone="bg-amber-50 border-amber-200">
        <ul className="flex flex-col gap-1.5">{g.waterCautions.map(([text, k], i) => <li key={i} className="text-xs text-amber-900 leading-snug">{text}{k && <RefTag k={k} />}</li>)}</ul>
      </Section>
    </Modal>
  );
};

// --- 4. Drip rate ---
const DROP_FACTORS = [10, 15, 20, 60];
const DripGuide = ({ lang, t, onClose }) => {
  const g = GUIDE_TEXT[lang];
  const [mode, setMode] = useState('vol');
  const [vol, setVol] = useState('1000');
  const [hrs, setHrs] = useState('8');
  const [rate, setRate] = useState('');
  const [df, setDf] = useState(20);
  const mlh = mode === 'vol' ? (toNum(vol) && toNum(hrs) ? toNum(vol) / toNum(hrs) : null) : toNum(rate);
  const dpm = mlh ? mlh * df / 60 : null;
  return (
    <Modal title={t.guides.drip} sub={g.dripSub} onClose={onClose} tone="bg-blue-50" attrs={{ 'data-guide-modal': 'drip' }} icon={<div className="p-2 bg-blue-100 text-blue-700 rounded-xl shrink-0"><DripIcon className="w-5 h-5" /></div>} footer={<CloseBtn onClose={onClose} t={t} />}>
      <Section>
        <Seg value={mode} onChange={setMode} options={[['vol', g.modeVolume], ['rate', g.modeRate]]} attrs={{ 'data-drip-mode': '' }} />
        <div className="grid grid-cols-2 gap-3 mt-3">
          {mode === 'vol' ? <>
            <NumInput label={g.volume} unit={g.mL} value={vol} onChange={setVol} attrs={{ 'data-drip-vol': '' }} />
            <NumInput label={g.hours} unit={g.h} value={hrs} onChange={setHrs} attrs={{ 'data-drip-hours': '' }} />
          </> : <NumInput label={g.rate} unit={g.perHour} value={rate} onChange={setRate} attrs={{ 'data-drip-rate': '' }} />}
        </div>
        <div className="flex flex-col gap-1 mt-3"><span className="text-[11px] font-bold text-slate-500">{g.dropFactor} ({g.gttmL})</span><Seg value={df} onChange={setDf} options={DROP_FACTORS.map(x => [x, String(x)])} attrs={{ 'data-drip-df': '' }} /></div>
      </Section>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" data-drip-result>
        <div className="rounded-xl border border-sky-200 bg-sky-50 p-3 text-sky-900"><div className="text-[11px] font-bold opacity-80">{g.resRate}</div><div className="text-xl font-extrabold tabular-nums" data-drip-mlh>{mlh ? fmt(+mlh.toFixed(1)) : '—'}</div><div className="text-[11px] font-medium">{g.perHour}</div></div>
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-blue-900"><div className="text-[11px] font-bold opacity-80">{g.resDrops}</div><div className="text-xl font-extrabold tabular-nums" data-drip-dpm>{dpm ? Math.round(dpm) : '—'}</div><div className="text-[11px] font-medium">{dpm ? '(' + dpm.toFixed(1) + ')' : ''}</div></div>
        <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-indigo-900"><div className="text-[11px] font-bold opacity-80">{g.resSec}</div><div className="text-xl font-extrabold tabular-nums" data-drip-sec>{dpm ? (60 / dpm).toFixed(1) : '—'}</div><div className="text-[11px] font-medium">{g.sec}</div></div>
      </div>
      <p className="text-[11px] text-slate-500 leading-snug">{g.dripFormula}. {g.dripNote}</p>
    </Modal>
  );
};

// --- 6. Glucose Infusion Rate (GIR) Calculator ---
// =====================================================================
// Albumin Indication Guide & Clinical Dosing Calculator
// =====================================================================
// =====================================================================
// Search
// =====================================================================
const normalise = (s) => String(s).toLowerCase().replace(/[\s.\-]+/g, '');
const searchText = (f) => normalise([f.short, f.name.en, f.name.th, ...f.aliases, ...REGIONS.flatMap(r => regIn(f, r).items.flatMap(i => [i.name, i.code, holderText(i.holder, 'en'), holderText(i.holder, 'th')]))].join(' '));
const SEARCH_CACHE = new Map();
const matches = (f, q) => { if (!SEARCH_CACHE.has(f.id)) SEARCH_CACHE.set(f.id, searchText(f)); return SEARCH_CACHE.get(f.id).includes(normalise(q)); };
const SORTS = {
  type: (a, b) => FLUIDS.indexOf(a) - FLUIDS.indexOf(b),
  nameAsc: (a, b) => a.short.localeCompare(b.short, 'en', { numeric: true }),
  naDesc: (a, b) => (num(b, 'na') || 0) - (num(a, 'na') || 0),
  naAsc: (a, b) => (num(a, 'na') || 0) - (num(b, 'na') || 0),
  clAsc: (a, b) => (num(a, 'cl') || 0) - (num(b, 'cl') || 0),
  osmAsc: (a, b) => (num(a, 'osm') ?? 9999) - (num(b, 'osm') ?? 9999),
};
const fluidIdFromHash = () => { const m = /fluid=([\w-]+)/.exec(location.hash || ''); return m && FLUIDS.some(f => f.id === m[1]) ? m[1] : null; };
const MAX_SELECT = 6;
const store = { get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };

function App() {
  const [lang, setLang] = useState(() => (store.get('ivf-lang', 'en') === 'th' ? 'th' : 'en'));
  useEffect(() => { store.set('ivf-lang', lang); document.documentElement.lang = lang; }, [lang]);
  const [theme, setTheme] = useState(() => {
    const saved = store.get('ivf-theme', null);
    if (saved === 'light' || saved === 'dark') return saved;
    const stamped = document.documentElement.getAttribute('data-theme');
    if (stamped === 'light' || stamped === 'dark') return stamped;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  useEffect(() => { document.documentElement.classList.toggle('dark', theme === 'dark'); }, [theme]);
  const toggleTheme = () => { const next = theme === 'dark' ? 'light' : 'dark'; setTheme(next); store.set('ivf-theme', next); };
  const t = translations[lang];

  const [searchTerm, setSearchTerm] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = React.useRef(null);
  useEffect(() => { if (searchOpen && searchRef.current) searchRef.current.focus(); }, [searchOpen]);
  const [sortOrder, setSortOrder] = useState('type');
  const [viewMode, setViewMode] = useState(() => { const v = store.get('ivf-view', 'grid'); return v === 'list' || v === 'table' ? v : 'grid'; });
  useEffect(() => store.set('ivf-view', viewMode), [viewMode]);
  const [families, setFamilies] = useState([]);
  const [bands, setBands] = useState([]);
  const [phBands, setPhBands] = useState([]);
  const [contains, setContains] = useState([]);
  const [countries, setCountries] = useState(['th']);
  const [regStatus, setRegStatus] = useState(['current']);
  const toggleCountry = (r) => setCountries(prev => (prev.includes(r) ? prev.filter(x => x !== r) : REGIONS.filter(x => x === r || prev.includes(x))));
  const allCountries = countries.length === REGIONS.length;
  const toggleAllCountries = () => setCountries(allCountries ? [] : [...REGIONS]);
  // at least one status stays on
  const toggleRegStatus = (k) => setRegStatus(prev => (prev.includes(k) ? (prev.length > 1 ? prev.filter(x => x !== k) : prev) : REG_STATUSES.filter(x => x === k || prev.includes(x))));
  const [narrow, setNarrow] = useState(() => window.innerWidth < 640);
  useEffect(() => { const r = () => setNarrow(window.innerWidth < 640); window.addEventListener('resize', r); return () => window.removeEventListener('resize', r); }, []);
  const [filtersOpen, setFiltersOpen] = useState(() => window.innerWidth >= 640);
  const [selected, setSelected] = useState([]);
  const [detailId, setDetailId] = useState(fluidIdFromHash);
  const [highlightId, setHighlightId] = useState(null);
  const [guide, setGuide] = useState(null);
  const [toolsOpen, setToolsOpen] = useState(() => store.get('ivf-tools-open', '1') === '1');
  const toggleTools = () => setToolsOpen(v => { store.set('ivf-tools-open', v ? '0' : '1'); return !v; });
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isLegendOpen, setIsLegendOpen] = useState(false);
  const [isChangelogOpen, setIsChangelogOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const showToast = (m) => { setToast(m); setTimeout(() => setToast(cur => (cur === m ? null : cur)), 3000); };
  // Pinned bar height, so the filter panel sits right under it
  const barRef = React.useRef(null);
  const [barH, setBarH] = useState(0);
  useEffect(() => {
    if (!barRef.current || !window.ResizeObserver) return;
    const ro = new ResizeObserver(() => setBarH(barRef.current.getBoundingClientRect().height));
    ro.observe(barRef.current); return () => ro.disconnect();
  }, []);
  // Deep link: #fluid=<id> opens that fluid
  useEffect(() => { const h = () => { const id = fluidIdFromHash(); if (id) setDetailId(id); }; window.addEventListener('hashchange', h); return () => window.removeEventListener('hashchange', h); }, []);

  const toggleIn = (setter) => (v) => setter(prev => (prev.includes(v) ? prev.filter(x => x !== v) : [...prev, v]));
  const toggleSelect = (f) => setSelected(prev => {
    if (prev.includes(f.id)) return prev.filter(x => x !== f.id);
    if (prev.length >= MAX_SELECT) { showToast(t.selectMax); return prev; }
    return [...prev, f.id];
  });
  const openFluid = (id) => { setGuide(null); setDetailId(id); };
  const clearFilters = () => { setFamilies([]); setBands([]); setPhBands([]); setContains([]); setSearchTerm(''); };

  const shown = useMemo(() => FLUIDS
    .filter(f => !families.length || families.includes(f.family))
    .filter(f => !bands.length || bands.includes(naBand(f)))
    .filter(f => !phBands.length || phBands.includes(phBandOf(f)))
    .filter(f => contains.every(k => hasIon(f, k)))
    .filter(f => countries.some(r => regStatus.includes(statusIn(f, r))))
    .filter(f => !searchTerm.trim() || matches(f, searchTerm.trim()))
    .sort((a, b) => SORTS[sortOrder](a, b) || SORTS.nameAsc(a, b)), [families, bands, phBands, contains, countries, regStatus, searchTerm, sortOrder]);

  const chips = [
    ...families.map(k => ({ key: 'fam-' + k, label: t.families[k], off: () => toggleIn(setFamilies)(k) })),
    ...bands.map(k => ({ key: 'na-' + k, label: 'Na ' + t.naBands[k], off: () => toggleIn(setBands)(k) })),
    ...phBands.map(k => ({ key: 'ph-' + k, label: 'pH ' + t.phBands[k], off: () => toggleIn(setPhBands)(k) })),
    ...contains.map(k => ({ key: 'has-' + k, label: t.containsLong[k], off: () => toggleIn(setContains)(k) })),

    ...(searchTerm.trim() ? [{ key: 'search', label: '“' + searchTerm.trim() + '”', off: () => setSearchTerm('') }] : []),
  ];
  const filterCount = families.length + bands.length + phBands.length + contains.length;
  const selFluids = selected.map(id => FLUIDS.find(f => f.id === id));
  const detail = detailId ? FLUIDS.find(f => f.id === detailId) : null;
  const closeDetail = () => { setDetailId(null); if (/fluid=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); };

  const groupBox = 'flex bg-white rounded-md border border-slate-200 p-0.5 shadow-sm shrink-0 items-center h-[26px] md:h-7 gap-0.5';
  const segBtn = 'h-full px-1.5 md:px-2 rounded flex items-center justify-center text-[10px] font-bold transition-all whitespace-nowrap';
  const groupLabel = (text, title) => <span className="pl-1 pr-0.5 text-[10px] font-bold text-slate-500 whitespace-nowrap" title={title}>{text}:</span>;
  // grouped by task: run a fluid / sodium and water / potassium and glucose / special fluids (3 per row on a phone)
  const GUIDE_BTNS = [
    ['choose', 'bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-700', ActivityIcon],
    ['maint', 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-700', Stethoscope],
    ['drip', 'bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700', DripIcon],
    ['sodium', 'bg-violet-50 hover:bg-violet-100 border-violet-200 text-violet-700', ScaleIcon],
    ['relower', 'bg-violet-50 hover:bg-violet-100 border-violet-200 text-violet-700', ShieldAlertIcon],
    ['water', 'bg-cyan-50 hover:bg-cyan-100 border-cyan-200 text-cyan-700', DropIcon],
    ['kguide', 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-700', ZapIcon],
    ['dka', 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200 text-indigo-700', FlameIcon],
    ['gir', 'bg-teal-50 hover:bg-teal-100 border-teal-200 text-teal-700', TrendingUpIcon],
    ['icp', 'bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-700', BrainIcon],
    ['albumin', 'bg-fuchsia-50 hover:bg-fuchsia-100 border-fuchsia-200 text-fuchsia-700', DropletIcon],
  ];

  return (
    <div id="main-app-container" className="min-h-screen bg-slate-100 p-2 sm:p-4 md:p-8 font-sans text-slate-900 pb-32 text-sm md:text-base overflow-clip w-full relative">
      {toast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] w-max max-w-[calc(100vw-1rem)] animate-in fade-in slide-in-from-top-5" data-toast>
          <div className="bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700">
            <span className="font-bold text-sm min-w-0 break-words">{toast}</span>
            <button onClick={() => setToast(null)} className="text-slate-400 hover:text-white shrink-0" aria-label={t.detailClose}><X className="w-4 h-4" /></button>
          </div>
        </div>
      )}

      {selFluids.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-2 z-40 flex justify-center animate-in slide-in-from-bottom-5">
          <div className="bg-slate-900 text-white px-2.5 py-2 rounded-xl shadow-2xl flex flex-col gap-1.5 w-full max-w-3xl border border-slate-700" data-select-bar>
            <div className="flex items-center gap-1.5 min-w-0">
              <Check className="w-3 h-3 text-emerald-400 shrink-0" />
              <h3 className="font-bold text-xs whitespace-nowrap">{selFluids.length} {t.selected}</h3>
              <p className="text-[10px] text-slate-400 leading-snug break-words min-w-0 flex-1">{selFluids.map(f => f.short).join(', ')}</p>
              <button onClick={() => setSelected([])} className="shrink-0 text-slate-400 hover:text-white px-1.5 py-0.5 text-[11px] font-medium transition-colors" data-bar-clear>{t.clear}</button>
            </div>
            <div className="grid grid-flow-col auto-cols-fr gap-1.5">
              <button onClick={() => setIsCompareOpen(true)} disabled={selFluids.length < 2} data-bar-compare className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white min-w-0 px-1 py-1.5 rounded-lg font-bold transition-colors shadow-sm text-[10px] sm:text-[11px] leading-tight text-center flex items-center justify-center gap-1">
                <CompareIcon className="w-3 h-3 shrink-0" /> {t.compare}
              </button>
              <button onClick={() => { if (selFluids.length === 1) exportFluidToPng(selFluids[0], lang, t); else exportCompareToPng(selFluids, lang, t); }} data-bar-export-png title={t.exportPng} className="bg-emerald-600 hover:bg-emerald-500 text-white min-w-0 px-1 py-1.5 rounded-lg font-bold transition-colors shadow-sm text-[10px] sm:text-[11px] leading-tight text-center flex items-center justify-center gap-1">
                <DownloadIcon className="w-3 h-3 shrink-0" /> {t.exportPng}
              </button>
              <button onClick={() => setGuide('sodium')} data-bar-sodium className="bg-violet-600 hover:bg-violet-500 text-white min-w-0 px-1 py-1.5 rounded-lg font-bold transition-colors shadow-sm text-[10px] sm:text-[11px] leading-tight text-center flex items-center justify-center gap-1">
                <ScaleIcon className="w-3 h-3 shrink-0" /> {t.naChangeBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {isChangelogOpen && (
        <Modal title={t.changelogTitle} sub={t.changelogSub} onClose={() => setIsChangelogOpen(false)} attrs={{ 'data-changelog': '' }} icon={<div className="p-2 bg-slate-200 text-slate-700 rounded-xl shrink-0"><HistoryIcon className="w-5 h-5" /></div>}>
          {changelogData.map((log, idx) => { const lt = lang === 'th' ? CHANGELOG_TH[log.version] : null; const feats = (lt ? lt.features : log.features) || []; const fixes = (lt ? lt.bugs : log.bugs) || []; return (
            <div key={log.version} className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-sm relative">
              {idx === 0 && <div className="absolute top-0 right-0 bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-bl-lg rounded-tr-xl uppercase tracking-widest">{t.latest}</div>}
              <div className="flex items-baseline justify-between mb-3 border-b border-slate-100 pb-3 pr-14">
                <h3 className="text-lg font-extrabold text-slate-800">{log.version}</h3>
                <span className="text-xs font-bold text-slate-400">{lang === 'th' ? thaiDate(log.date) : log.date}</span>
              </div>
              {feats.length > 0 && <div className="mb-2"><span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider mb-2 block">{t.newFeatures}</span><ul className="text-xs text-slate-700 space-y-1.5 pl-5 list-disc">{feats.map((x, i) => <li key={i}>{x}</li>)}</ul></div>}
              {fixes.length > 0 && <div><span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider mb-2 block">{t.bugFixes}</span><ul className="text-xs text-slate-700 space-y-1.5 pl-5 list-disc">{fixes.map((x, i) => <li key={i}>{x}</li>)}</ul></div>}
            </div>
          ); })}
        </Modal>
      )}

      <div className="max-w-6xl mx-auto relative pt-10 md:pt-0">
        <div className="absolute top-0 right-0 flex items-center gap-1.5 md:gap-2 z-20" data-top-controls>
          <button onClick={() => setIsChangelogOpen(true)} data-version className="text-[10px] font-bold text-slate-500 bg-white shadow-sm px-2.5 py-1.5 rounded-full border border-slate-200 flex items-center gap-1.5 hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-200 transition-all cursor-pointer">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>{APP_VERSION}
          </button>
          <DonateButton isTh={lang === 'th'} />
          <button onClick={() => setLang(lang === 'en' ? 'th' : 'en')} data-lang className="text-[10px] md:text-xs font-bold text-slate-700 bg-white shadow-sm px-2.5 py-1.5 rounded-full border border-slate-200 hover:bg-slate-50 transition-all cursor-pointer">{lang === 'en' ? 'ไทย' : 'EN'}</button>
          <button onClick={toggleTheme} data-theme-toggle aria-label={theme === 'dark' ? t.themeToLight : t.themeToDark} title={theme === 'dark' ? t.themeToLight : t.themeToDark} className="w-7 h-7 text-slate-600 bg-white shadow-sm rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 hover:text-slate-700 transition-all cursor-pointer">
            {theme === 'dark' ? <SunIcon className="w-3.5 h-3.5" /> : <MoonIcon className="w-3.5 h-3.5" />}
          </button>
        </div>

        <header className="mb-3 md:mb-4">
          <h1 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-800 mb-1 md:mb-2 leading-tight sm:pr-32 md:pr-48">{t.title}</h1>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 sm:block">
            <p className="text-[10px] md:text-xs font-semibold text-indigo-600 sm:mt-1">{t.madeBy}</p>
            <a href="#disclaimer-heading" onClick={(e) => { e.preventDefault(); const el = document.getElementById('disclaimer-heading'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className="block sm:mt-1 text-[11px] md:text-xs font-semibold text-amber-700 hover:underline">{t.discLink}</a>
          </div>
        </header>

        <div ref={barRef} className="sticky top-0 z-30 pt-2 pb-2 md:pt-3 md:pb-2.5 -mt-2 md:-mt-3 bg-slate-100/95 backdrop-blur-md" data-search-bar>
          <button type="button" onClick={toggleTools} data-tools-toggle aria-expanded={toolsOpen} aria-controls="guide-buttons" className="mb-1.5 flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-3 py-1 rounded-lg font-bold shadow-sm text-xs transition-colors">
            <Stethoscope className="w-3.5 h-3.5 shrink-0" /> {t.tools}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`w-3 h-3 shrink-0 transition-transform ${toolsOpen ? 'rotate-180' : ''}`}><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div id="guide-buttons" className={`${toolsOpen ? 'grid sm:flex' : 'hidden'} grid-cols-3 gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2 w-full mb-2`} data-guide-buttons>
            {GUIDE_BTNS.map(([k, tone, Icon]) => (
              <button key={k} onClick={() => setGuide(k)} data-guide={k} aria-label={t.guides[k]} title={t.guides[k]} className={`flex flex-col sm:flex-row min-w-0 items-center justify-center gap-0.5 sm:gap-1.5 md:gap-2 ${tone} border px-0.5 py-1.5 sm:px-3 sm:py-2 md:px-4 rounded-lg font-bold shadow-sm transition-all active:scale-95 text-xs md:text-sm`}>
                <Icon className="w-4 h-4 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 shrink-0" /> <span className="text-[10px] leading-[1.15] text-center sm:text-[length:inherit] sm:leading-normal sm:whitespace-nowrap min-w-0 max-w-full break-words">{narrow ? t.guideShort[k] : t.guides[k]}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-2 md:gap-3 w-full h-9 md:h-10">
            <button onClick={() => setSearchOpen(true)} aria-label={t.searchOpen} title={t.searchOpen} data-search-open
              className={`${searchOpen ? 'hidden' : 'flex sm:hidden'} shrink-0 h-full w-9 items-center justify-center rounded-lg border shadow-sm transition-colors ${searchTerm !== '' ? 'bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-500' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}><Search className="w-4 h-4" /></button>
            <div className={`${searchOpen ? 'block flex-1' : 'hidden sm:block'} relative min-w-0 sm:flex-none sm:w-[45%] md:w-[40%] h-full`} data-search-box>
              <input ref={searchRef} type="text" data-search-input placeholder={narrow ? t.searchPlaceholderShort : t.searchPlaceholder} className="w-full h-full pl-3 pr-9 md:pl-4 md:pr-10 rounded-lg border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-base sm:text-xs md:text-sm" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} onBlur={() => setSearchOpen(false)} onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); }} />
              <Search className="hidden sm:block absolute right-2.5 md:right-3 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5 md:w-4 md:h-4 pointer-events-none" />
              <button onMouseDown={(e) => e.preventDefault()} onClick={() => { setSearchTerm(''); setSearchOpen(false); }} aria-label={t.searchClose} className="flex sm:hidden absolute right-1 top-1/2 -translate-y-1/2 w-7 h-7 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100"><X className="w-4 h-4" /></button>
            </div>
            <div className={`${searchOpen ? 'hidden sm:block' : 'block'} relative flex-1 min-w-0 h-full`}>
              <div className="absolute inset-y-0 left-0 pl-2 sm:pl-2.5 flex items-center pointer-events-none"><SortIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-slate-400" /></div>
              <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} aria-label={t.sortLabel} data-sort className="w-full h-full pl-6 pr-1 sm:pl-8 sm:pr-6 rounded-lg border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-slate-600 text-[11px] md:text-xs font-bold appearance-none cursor-pointer">
                <option value="type">{t.sortType}</option><option value="nameAsc">{t.sortNameAsc}</option><option value="naDesc">{t.sortNaDesc}</option><option value="naAsc">{t.sortNaAsc}</option><option value="clAsc">{t.sortClAsc}</option><option value="osmAsc">{t.sortOsmAsc}</option>
              </select>
            </div>
            <div className={`${searchOpen ? 'hidden sm:flex' : 'flex'} bg-white rounded-lg border border-slate-200 p-0.5 shadow-sm shrink-0 items-center h-full`}>
              <button onClick={() => setViewMode('grid')} data-view="grid" aria-pressed={viewMode === 'grid'} className={`h-full px-2 md:px-2.5 rounded-md transition-colors flex items-center justify-center ${viewMode === 'grid' ? 'bg-slate-100 text-slate-900' : 'text-slate-400 hover:text-slate-600'}`} aria-label={t.gridView} title={t.gridView}><LayoutGrid className="w-3.5 h-3.5 md:w-4 md:h-4" />{viewMode === 'grid' && <span className="hidden sm:inline ml-1.5 text-[10px] font-bold whitespace-nowrap" data-view-label>{t.gridView}</span>}</button>
              <button onClick={() => setViewMode('list')} data-view="list" aria-pressed={viewMode === 'list'} className={`h-full px-2 md:px-2.5 rounded-md transition-colors flex items-center justify-center ${viewMode === 'list' ? 'bg-slate-100 text-slate-900' : 'text-slate-400 hover:text-slate-600'}`} aria-label={t.listView} title={t.listView}><ListIcon className="w-3.5 h-3.5 md:w-4 md:h-4" />{viewMode === 'list' && <span className="hidden sm:inline ml-1.5 text-[10px] font-bold whitespace-nowrap" data-view-label>{t.listView}</span>}</button>
              <button onClick={() => setViewMode('table')} data-view="table" aria-pressed={viewMode === 'table'} className={`h-full px-2 md:px-2.5 rounded-md transition-colors flex items-center justify-center ${viewMode === 'table' ? 'bg-slate-100 text-slate-900' : 'text-slate-400 hover:text-slate-600'}`} aria-label={t.tableView} title={t.tableView}><TableIcon className="w-3.5 h-3.5 md:w-4 md:h-4" />{viewMode === 'table' && <span className="hidden sm:inline ml-1.5 text-[10px] font-bold whitespace-nowrap" data-view-label>{t.tableView}</span>}</button>
            </div>
            <button onClick={() => setFiltersOpen(v => !v)} aria-expanded={filtersOpen} aria-label={t.filtersBtn} title={t.filtersBtn} data-filters-toggle
              className={`${searchOpen ? 'hidden sm:flex' : 'flex'} shrink-0 h-full px-2 md:px-3 rounded-lg border shadow-sm items-center gap-1 md:gap-1.5 text-[10px] md:text-xs font-bold whitespace-nowrap transition-colors ${filterCount ? 'bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-500' : filtersOpen ? 'bg-slate-100 border-slate-300 text-slate-900' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 md:w-3.5 md:h-3.5" aria-hidden="true"><path d="M3 5h18l-7 8.5V19l-4 2v-7.5z" /></svg>
              <span className="max-[359px]:hidden">{t.filtersBtn}</span>{filterCount > 0 && <span className="tabular-nums" data-filter-count>{filterCount}</span>}
            </button>
          </div>
        </div>

        <div id="filter-bar" className={`${filtersOpen ? 'flex' : 'hidden'} sticky z-20 max-h-[70vh] overflow-y-auto sm:max-h-none sm:overflow-visible pb-2 md:pb-3 mb-3 md:mb-5 bg-slate-100/95 backdrop-blur-md border-b border-slate-200/50 flex-col gap-2`} style={{ top: barH - 1 }} data-filter-bar>
          <div className="flex flex-wrap items-center gap-1.5 md:gap-2 w-full min-w-0" data-filter-row="registration">
            <div className={groupBox} role="group" aria-label={t.countriesLabel}>
              {groupLabel(t.countriesLabel)}
              <button onClick={toggleAllCountries} aria-pressed={allCountries} title={t.countriesAllTitle} data-country-all className={`${segBtn} ${allCountries ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}>{t.countriesAll}</button>
              {REGIONS.map(r => <button key={r} onClick={() => toggleCountry(r)} aria-pressed={countries.includes(r)} title={t.countryNames[r]} data-filter-country={r} className={`${segBtn} ${countries.includes(r) ? COUNTRY_COLORS[r].on : COUNTRY_COLORS[r].off}`}>{t.countryCodes[r]}</button>)}
            </div>
            <div className={groupBox} role="group" aria-label={t.regTitle} title={t.regTitle}>
              <span className="pl-1 pr-0.5 text-[10px] font-bold text-slate-500 whitespace-nowrap inline-flex items-center gap-0.5">{t.regLabel}<Check className="w-2.5 h-2.5 md:w-3 md:h-3 text-emerald-600" /></span>
              {REG_STATUSES.map(k => { const on = regStatus.includes(k); const tone = k === 'current' ? ['bg-emerald-700 text-white shadow-sm', 'text-emerald-800 hover:bg-emerald-50'] : k === 'past' ? ['bg-amber-700 text-white shadow-sm', 'text-amber-800 hover:bg-amber-50'] : ['bg-slate-700 text-white shadow-sm', 'text-slate-700 hover:bg-slate-50']; return (
                <button key={k} onClick={() => toggleRegStatus(k)} aria-pressed={on} data-filter-reg={k} className={`${segBtn} gap-1 ${on ? tone[0] : tone[1]}`}>{k !== 'current' && <span aria-hidden="true">{k === 'past' ? '†' : '⊘'}</span>}{t.regOpts[k]}</button>); })}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 md:gap-2 w-full min-w-0">
            <div className={groupBox} role="group" aria-label={t.typeLabel}>
              {groupLabel(t.typeLabel)}
              {FAMILIES.map(k => { const on = families.includes(k); return (
                <button key={k} onClick={() => toggleIn(setFamilies)(k)} aria-pressed={on} data-filter-family={k} className={`${segBtn} ${on ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}>
                  <span className="w-1.5 h-1.5 rounded-full mr-1 shrink-0" style={{ background: FAMILY_STYLE[k].hex }} aria-hidden="true"></span>{t.families[k]}
                </button>); })}
            </div>
            <div className={groupBox} role="group" aria-label={t.naTitle} title={t.naTitle}>
              {groupLabel(t.naLabel, t.naTitle)}
              {NA_BANDS.map(k => { const on = bands.includes(k); return <button key={k} onClick={() => toggleIn(setBands)(k)} aria-pressed={on} data-filter-band={k} className={`${segBtn} ${on ? NA_BAND_STYLE[k][0] : NA_BAND_STYLE[k][1]}`}>{t.naBands[k]}</button>; })}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 md:gap-2 w-full min-w-0">
            <div className={groupBox} role="group" aria-label={t.phTitle} title={t.phTitle}>
              {groupLabel(t.phLabel, t.phTitle)}
              {PH_BANDS.map(k => { const on = phBands.includes(k); return <button key={k} onClick={() => toggleIn(setPhBands)(k)} aria-pressed={on} data-filter-ph={k} className={`${segBtn} ${on ? PH_BAND_STYLE[k][0] : PH_BAND_STYLE[k][1]}`}>{t.phBands[k]}</button>; })}
            </div>
            <div className={groupBox} role="group" aria-label={t.containsLabel}>
              {groupLabel(t.containsLabel)}
              {CONTAINS.map(k => { const on = contains.includes(k); return <button key={k} onClick={() => toggleIn(setContains)(k)} aria-pressed={on} data-filter-has={k} title={t.containsLong[k]} className={`${segBtn} ${on ? 'bg-cyan-700 text-white shadow-sm' : 'text-cyan-800 hover:bg-cyan-50'}`}>{t.contains[k]}</button>; })}
            </div>
          </div>
        </div>

        <div className={`${filtersOpen ? '-mt-1 md:-mt-2' : 'mt-1 md:mt-1.5'} mb-2 md:mb-3 px-0.5`}>
          {chips.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 mb-1.5" role="group" aria-label={t.chipsLabel} data-active-filters>
              <button onClick={clearFilters} title={t.clearFilters} data-clear-filters className="shrink-0 min-h-[26px] px-2.5 rounded-full border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 shadow-sm inline-flex items-center gap-1 text-[11px] font-bold whitespace-nowrap transition-colors"><X className="w-3 h-3" /> {t.clearShort}</button>
              {chips.map(c => (
                <button key={c.key} onClick={c.off} data-chip={c.key} title={t.chipRemove(c.label)} aria-label={t.chipRemove(c.label)} className="max-w-full min-h-[26px] inline-flex items-center gap-1 pl-2.5 pr-1.5 py-0.5 rounded-full border border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100 text-[11px] font-bold leading-tight text-left transition-colors">
                  <span className="break-words min-w-0">{c.label}</span><X className="w-3 h-3 shrink-0 opacity-60" />
                </button>
              ))}
            </div>
          )}
          <div className="flex items-start justify-between gap-2">
            <div className="text-[11px] md:text-xs text-slate-600 min-w-0 pt-0.5" aria-live="polite" data-count>
              {t.countShowing} <span className="font-bold text-slate-800 tabular-nums">{shown.length}</span> {t.countOf} <span className="font-bold text-slate-800 tabular-nums">{FLUIDS.length}</span> {t.countFluids}
            </div>
            <button onClick={() => setIsLegendOpen(true)} data-legend-btn title={t.legendTitle} className="shrink-0 inline-flex items-center gap-1 h-6 md:h-7 px-2 rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 shadow-sm text-[11px] font-bold whitespace-nowrap transition-colors">
              <InfoIcon className="w-3 h-3" /> {t.legendBtn}
            </button>
          </div>
        </div>

        {shown.length === 0 ? (
          <div className="py-12 md:py-16 text-center text-slate-500 bg-white rounded-xl md:rounded-2xl border border-slate-200 border-dashed" data-empty>
            <Search className="w-8 h-8 md:w-10 md:h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-base md:text-lg font-medium" data-empty-note>{countries.length ? t.noFluids : t.noCountry}</p>
            <button onClick={clearFilters} className="mt-2 text-blue-600 hover:underline text-sm md:text-base">{t.clearFilters}</button>
          </div>
        ) : (
          viewMode === 'table' ? (
            <div id="fluid-list" data-view-mode="table">
              <p className="text-[11px] text-slate-500 mb-2" data-table-hint>{t.tableHint}</p>
              <FluidTable list={shown} t={t} regions={countries} selectedIds={selected} highlightId={highlightId} onSelect={toggleSelect} onDetails={(id) => setDetailId(id)} />
            </div>
          ) : (
          <div id="fluid-list" className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5' : 'flex flex-col gap-2 md:gap-3'} data-view-mode={viewMode}>
            {shown.map(f => { const Comp = viewMode === 'grid' ? FluidCard : FluidRow; return (
              <Comp key={f.id} f={f} t={t} regions={countries} selected={selected.includes(f.id)} highlight={highlightId === f.id} onSelect={() => toggleSelect(f)} onDetails={() => setDetailId(f.id)} />
            ); })}
          </div>
          )
        )}

        <DisclaimerSection t={t} />
        <ReferencesSection t={t} />
      </div>

      {detail && <FluidDetailModal f={detail} t={t} onClose={closeDetail} selected={selected.includes(detail.id)} onSelect={() => toggleSelect(detail)} />}
      {isCompareOpen && selFluids.length >= 2 && <CompareModal list={selFluids} t={t} onClose={() => setIsCompareOpen(false)} onRemove={(id) => setSelected(prev => prev.filter(x => x !== id))} />}
      {isLegendOpen && <LegendModal t={t} onClose={() => setIsLegendOpen(false)} />}
      {guide === 'choose' && <ChooseGuide lang={lang} t={t} onClose={() => setGuide(null)} onOpenFluid={openFluid} onOpenGuide={setGuide} />}
      {guide === 'maint' && <MaintGuide lang={lang} t={t} onClose={() => setGuide(null)} />}
      {guide === 'sodium' && <SodiumGuide lang={lang} t={t} onClose={() => setGuide(null)} selectedIds={selected} onOpenFluid={openFluid} />}
      {guide === 'relower' && <ReloweringGuide lang={lang} t={t} onClose={() => setGuide(null)} onOpenFluid={openFluid} />}
      {guide === 'kguide' && <PotassiumGuide lang={lang} t={t} onClose={() => setGuide(null)} onOpenFluid={openFluid} />}
      {guide === 'dka' && <DkaGuide lang={lang} t={t} onClose={() => setGuide(null)} onOpenFluid={openFluid} />}
      {guide === 'water' && <WaterGuide lang={lang} t={t} onClose={() => setGuide(null)} onOpenFluid={openFluid} />}
      {guide === 'drip' && <DripGuide lang={lang} t={t} onClose={() => setGuide(null)} />}
      {guide === 'gir' && <GirGuide lang={lang} t={t} onClose={() => setGuide(null)} onOpenFluid={openFluid} />}
      {guide === 'icp' && <IcpGuide lang={lang} t={t} onClose={() => setGuide(null)} onOpenFluid={openFluid} />}
      {guide === 'albumin' && <AlbuminGuide lang={lang} t={t} onClose={() => setGuide(null)} onOpenFluid={openFluid} />}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
