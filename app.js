(() => {
/* ACTIVE MONOGRAM. This constant is the only thing to change to swap the mark used by the intro and the nav logo.
   Point it at any SVG in brand/ whose stroke paths are in drawing order: 1 or 2 <path> elements, each with
   pathLength="1000" and (optional) data-duration-share = its share of the draw time; the viewBox and stroke
   widths are read from the file. Candidates: brand/jg-monogram.svg, brand/jg-v2-a.svg, brand/jg-v2-b.svg,
   brand/jg-v2-c.svg. Preview one without editing: ?mono=j|jg|a|b|c (QA only).
   If the file cannot be fetched (e.g. file://), the inline copy of the current J (MONO_FALLBACK) is used. */
const MONOGRAM_SRC = 'brand/j-current.svg';
const $ = (s, r = document) => r.querySelector(s); const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const bar = (w, c = '') => `<i class="bar ${c}" style="width:${w}%"></i>`;
const tag = t => `<span class="hl-tag">${t}</span>`;
const browser = body => `<div class="wf" role="img" aria-label="Illustrative recreation of a web interface, with one highlighted area showing the part I built"><div class="wf-top"><i></i><i></i><i></i><b></b></div><div class="wf-body">${body}</div></div>`;

/* ---------- Wireframes (illustrative, fictitious data, portfolio palette) ---------- */
const WF = {
  portal: browser(`
    <div class="g2" style="grid-template-columns:auto 1fr auto;align-items:center"><span class="box" style="padding:3px 8px">LOGO</span><span>${bar(60)}</span><span class="btnw l">Sign in</span></div>
    <div class="g2" style="grid-template-columns:1fr 1.1fr;align-items:stretch">
      <div class="box"><div class="h8">Open a savings account online</div>${bar(90)}${bar(70)}<div style="margin-top:6px"><span class="btnw">Start now</span></div>
        <div class="g2" style="margin-top:8px"><div class="blk">Plan A${bar(60)}</div><div class="blk">Plan B${bar(60)}</div></div></div>
      <div class="box hl">${tag('My part: UI + services')}<div class="stp"><i class="on"></i><i class="on"></i><i></i></div>Step 2 of 3 · Your details
        <div class="inp">Full name</div><div class="inp">Document number</div><div class="inp">Monthly deposit (sample)</div><span class="btnw">Continue</span></div>
    </div>
    <div class="g3"><div class="blk">${bar(70)}${bar(50)}</div><div class="blk">${bar(70)}${bar(50)}</div><div class="blk">${bar(70)}${bar(50)}</div></div>`),
  dash: browser(`
    <div class="side"><div class="nav-s"><span class="on">Reports</span><span>Customers</span><span>Payouts</span><span>Settings</span></div>
    <div style="display:grid;gap:8px">
      <div class="g3" style="grid-template-columns:1fr 1fr auto;align-items:center"><div class="inp">Partner: Sample Co.</div><div class="inp">Jan – Jun</div><span class="btnw l">Export</span></div>
      <div class="g3"><div class="box kpi">Customers<b>1,248</b></div><div class="box kpi">Volume<b>86.4K</b></div><div class="box kpi">Active<b>92%</b></div></div>
      <div class="box hl">${tag('My part: ETL + dashboard')}<div class="chart" style="margin-top:6px"><i style="height:35%"></i><i style="height:52%"></i><i style="height:44%"></i><i style="height:70%"></i><i style="height:60%"></i><i style="height:88%"></i></div></div>
      <div class="tbl"><div style="grid-template-columns:2fr 1fr 1fr"><span>Customer</span><span>Date</span><span>Status</span></div><div style="grid-template-columns:2fr 1fr 1fr">${bar(70)}${bar(60)}<span class="st ok">Paid</span></div><div style="grid-template-columns:2fr 1fr 1fr">${bar(55)}${bar(60)}<span class="st">Open</span></div></div>
    </div></div>`),
  back: browser(`
    <div class="row" style="gap:6px"><span class="btnw">Cards</span><span class="btnw l">Loans</span><span class="btnw l">Disbursements</span><span style="flex:1"></span><div class="inp" style="width:90px">Search…</div></div>
    <div class="g2" style="grid-template-columns:1.6fr 1fr;align-items:start">
      <div class="tbl hl">${tag('My part: UI + services')}
        <div style="grid-template-columns:.8fr 1.4fr 1fr 1fr"><span>Ref</span><span>Request</span><span>Amount</span><span>Status</span></div>
        <div style="grid-template-columns:.8fr 1.4fr 1fr 1fr"><span>#1042</span>${bar(80)}<span>2,500</span><span class="st ok">Approved</span></div>
        <div style="grid-template-columns:.8fr 1.4fr 1fr 1fr"><span>#1043</span>${bar(65)}<span>8,000</span><span class="st">Pending</span></div>
        <div style="grid-template-columns:.8fr 1.4fr 1fr 1fr"><span>#1044</span>${bar(75)}<span>1,200</span><span class="st ok">Paid</span></div>
        <div style="grid-template-columns:.8fr 1.4fr 1fr 1fr"><span>#1045</span>${bar(60)}<span>4,300</span><span class="st">Review</span></div></div>
      <div class="box"><div class="h8">Request #1043</div>${bar(90)}${bar(60)}${bar(75)}<div class="stp"><i class="on"></i><i class="on"></i><i></i></div><span class="btnw">Approve</span> <span class="btnw l">Reject</span></div>
    </div>`),
  ins: browser(`
    <div class="g2" style="grid-template-columns:auto 1fr auto;align-items:center"><span class="box" style="padding:3px 8px">LOGO</span><span>${bar(55)}</span><span class="btnw l">My policies</span></div>
    <div class="g2" style="grid-template-columns:1.2fr 1fr;align-items:start">
      <div class="box"><div class="h8">Get a quote</div><div class="stp"><i class="on"></i><i></i><i></i></div>
        <div class="inp">Policy type</div><div class="g2"><div class="inp">Start date</div><div class="inp">Coverage</div></div>
        <div style="margin:4px 0">◉ Basic &nbsp; ○ Standard &nbsp; ○ Plus</div><span class="btnw">Calculate</span></div>
      <div class="box hl">${tag('Summary panel')}<div class="h8" style="margin-top:4px">Quote summary</div>${bar(85)}${bar(65)}<div class="h8" style="margin-top:6px">Total: 0.00</div><span class="btnw">Continue</span></div>
    </div>
    <div class="g3"><div class="blk">${bar(70)}${bar(50)}</div><div class="blk">${bar(70)}${bar(50)}</div><div class="blk">${bar(70)}${bar(50)}</div></div>`),
  health: `<div class="phone" role="img" aria-label="Illustrative recreation of a video-call screen between a patient and a doctor, with one highlighted area"><div class="phone__in"><div class="phone__sp"></div>
    <div class="box hl" style="text-align:center;padding:12px 6px;align-self:stretch;display:grid;align-content:center">${tag('My part: web + mobile UI')}<div class="av"></div>Dr. Sample Name${bar(50)}<span class="st" style="justify-self:center">● 12:04</span></div>
    <div class="pip">You</div><div class="ctrl"><i>🎤</i><i>📷</i><i class="end">✕</i><i>💬</i></div><div class="g2"><span class="btnw l" style="text-align:center">Notes</span><span class="btnw" style="text-align:center">Prescription</span></div></div></div>`,
  erp: browser(`
    <div class="side"><div class="nav-s"><span class="on">Sales</span><span>Stock</span><span>Purchases</span><span>Finance</span></div>
    <div style="display:grid;gap:8px">
      <div class="g3" style="grid-template-columns:1fr 1fr auto;align-items:center"><div class="inp">Period</div><div class="inp">Warehouse</div><span class="btnw">Filter</span></div>
      <div class="g2" style="grid-template-columns:1.5fr 1fr">
        <div class="tbl hl">${tag('My part: grid + services')}<div style="grid-template-columns:1fr 1.4fr .8fr .8fr"><span>Code</span><span>Item</span><span>Qty</span><span>Total</span></div>
          <div style="grid-template-columns:1fr 1.4fr .8fr .8fr"><span>A-001</span>${bar(75)}<span>120</span><span>3.2K</span></div>
          <div style="grid-template-columns:1fr 1.4fr .8fr .8fr"><span>A-002</span>${bar(60)}<span>45</span><span>1.1K</span></div>
          <div style="grid-template-columns:1fr 1.4fr .8fr .8fr"><span>B-017</span>${bar(70)}<span>300</span><span>7.9K</span></div></div>
        <div class="box"><div class="h8">Sales by month</div><div class="chart" style="margin-top:6px"><i style="height:40%"></i><i style="height:62%"></i><i style="height:50%"></i><i style="height:82%"></i></div></div>
      </div></div></div>`)
};

/* ---------- Flow diagrams (HTML, responsive) ---------- */
const flow = (cols, legend = true) => `<div class="flowwrap"><div class="flow">${cols.map((c, i) => `${i ? '<span class="flow__a" aria-hidden="true">→</span>' : ''}<div class="flow__col">${c.map(n => `<div class="fn ${n.hl ? 'hl' : ''} ${n.ext ? 'ext' : ''}">${n.t}${n.s ? `<small>${n.s}</small>` : ''}</div>`).join('')}</div>`).join('')}</div>${legend ? '<p class="legend"><i></i> Highlighted = part I built</p>' : ''}</div>`;

const METRIC = '<div class="metric metric--placeholder" data-placeholder="true">[metric pending]</div>';
const NTT = ['Java', 'Quarkus', 'Node.js', 'TypeScript', 'NestJS', 'Angular', 'React', 'Next.js', 'Azure Functions', 'Docker', 'Kubernetes'];

const CASES = [
  { n: '01', sector: 'BANKING', title: 'Mibanco · Grupo Credicorp · via NTT DATA', meta: 'Full stack · Jun 2024 – present', wf: 'portal',
    cap: 'Self-service portal and savings-account flow',
    ctx: 'Digital channels for a bank: a self-service web portal and the landing page and web portal for opening savings accounts.',
    built: 'Built the frontend of the self-service web portal, then the microservices behind the savings-account landing page and web portal.',
    flow: [[{ t: 'Landing page', s: 'frontend' }, { t: 'Web portal', s: 'frontend' }], [{ t: 'API layer', s: 'microservices', hl: 1 }], [{ t: 'Accounts service', hl: 1 }, { t: 'Auth', s: 'OAuth / JWT' }], [{ t: 'Data store', ext: 1 }]],
    stack: NTT, stackNote: 'across my NTT DATA work' },
  { n: '02', sector: 'FINTECH', title: 'Qulqi · via NTT DATA', meta: 'Full stack · Jan – Jun 2024', wf: 'dash',
    cap: 'Partner reporting dashboard',
    ctx: 'A reporting module for Qulqi\'s partners, so each partner can see data about its own customers.',
    built: 'Built the Node.js ETL process that feeds the reports and the React dashboard (with TanStack) that partners use.',
    flow: [[{ t: 'Source data', ext: 1 }], [{ t: 'Node.js ETL', hl: 1 }], [{ t: 'Reporting data' }], [{ t: 'React + TanStack dashboard', hl: 1 }]],
    stack: ['Node.js', 'ETL', 'React', 'TanStack'] },
  { n: '03', sector: 'BANKING', title: 'Interbank · via NTT DATA', meta: 'Full stack · Aug 2021 – Dec 2023', wf: 'back',
    cap: 'Back-office request queue',
    ctx: 'Banking projects for credit cards, loans, disbursements and back office.',
    built: 'Full stack delivery across these projects: web interfaces and the backend services behind them.',
    flow: [[{ t: 'Back-office UI', s: 'frontend', hl: 1 }, { t: 'Customer web', s: 'frontend' }], [{ t: 'Cards service', hl: 1 }, { t: 'Loans service', hl: 1 }, { t: 'Disbursements', hl: 1 }], [{ t: 'Database', ext: 1 }]],
    stack: NTT, stackNote: 'across my NTT DATA work' },
  { n: '04', sector: 'INSURANCE', title: 'La Positiva · via Materia Gris', meta: 'Full stack · 2017 – 2019', wf: 'ins',
    cap: 'Quote flow for an insurance product',
    ctx: 'Insurance software for La Positiva, delivered through the consultancy Materia Gris.',
    built: 'Full stack work on web and mobile applications at Materia Gris. <span class="pending">[scope details pending from Jean]</span>',
    flow: [[{ t: 'Web app', s: 'React' }, { t: 'Mobile app', s: 'Xamarin' }], [{ t: 'ASP.NET Core API', hl: 1 }], [{ t: 'SQL Server / Oracle', ext: 1 }]],
    stack: ['React', 'Redux', 'ASP.NET Core', 'Xamarin', 'SQL Server', 'Oracle'] },
  { n: '05', sector: 'HEALTHCARE', title: 'Omnicanal Salud', meta: 'Full stack · 2021', wf: 'health',
    cap: 'Patient–doctor video call',
    ctx: 'A platform to connect patients and doctors, with video calls.',
    built: 'Full stack: web (React) and mobile (React Native) interfaces with real-time video calls, plus the ASP.NET Core services behind them.',
    flow: [[{ t: 'Web', s: 'React' }, { t: 'Mobile', s: 'React Native' }], [{ t: 'ASP.NET Core services', hl: 1 }], [{ t: 'SQL Server' , ext: 1}, { t: 'Video API', ext: 1 }]],
    stack: ['React', 'React Native', 'TypeScript', 'ASP.NET Core', 'SQL Server', 'Vonage API'] },
  { n: '06', sector: 'ERP', title: 'NavaSoft ERP', meta: 'Full stack · 2019 – 2021', wf: 'erp',
    cap: 'ERP data grid and reports',
    ctx: 'Migration of a legacy FoxPro ERP to a modern web application.',
    built: 'Full stack: moved the system from FoxPro to an Angular frontend and ASP.NET Core web services, including charts and data grids.',
    flow: [[{ t: 'Legacy FoxPro ERP', ext: 1 }], [{ t: 'ASP.NET Core services', hl: 1 }], [{ t: 'Angular UI', hl: 1 }]],
    stack: ['Angular', 'ASP.NET Core', 'C#', 'SQL Server', 'D3', 'AG Grid', 'IIS / Azure'] }
];

/* =================== v2 =================== */
gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = innerWidth < 700;

/* ---------- Cases (deck layout) ---------- */
$('#cases').innerHTML = CASES.map(c => `
  <article class="case" id="case-${c.n}" aria-label="${c.title}">
    <div class="deck">
      <div class="deck__f"><div class="deck__st"><span class="deck__b b1"></span><span class="deck__b b2"></span><span class="ill">ILLUSTRATIVE RECREATION</span>${WF[c.wf]}</div><p class="deck__cap">${c.cap} · fictitious data</p></div></div>
    <div class="case__txt">
      <div class="row"><span class="tagp p">CASE ${c.n}</span><span class="tagp">${c.sector}</span><span class="tagp">NDA</span></div>
      <h3>${c.title}</h3><p class="case__meta">${c.meta}</p>
      <div class="blockv"><span class="k">CONTEXT</span><p>${c.ctx}</p></div>
      <div class="blockv"><span class="k">WHAT I BUILT</span><p>${c.built}</p></div>
      <div class="blockv"><span class="k">FLOW</span>${flow(c.flow)}</div>
      <div class="blockv"><span class="k">STACK${c.stackNote ? ' · ' + c.stackNote.toUpperCase() : ''}</span><ul class="chips">${c.stack.map(s => `<li>${s}</li>`).join('')}</ul></div>
      <div class="metric" data-placeholder="true">[metric pending]</div>
    </div>
  </article>`).join('');

/* ---------- Tile art (used by hero orbit + work mosaic) ---------- */
const nodes = `<svg viewBox="0 0 200 120" width="100%"><g stroke="#2C2C2C" stroke-width="2" fill="none"><path d="M30 30 L100 60 L170 26 M100 60 L60 100 M100 60 L150 98"/></g><g fill="#FFFFFF" stroke="#2C2C2C" stroke-width="2"><circle cx="30" cy="30" r="10"/><circle cx="170" cy="26" r="10"/><circle cx="60" cy="100" r="10"/><circle cx="150" cy="98" r="10"/></g><circle cx="100" cy="60" r="16" fill="#2C2C2C"/></svg>`;
const bars = c => `<svg viewBox="0 0 200 110" width="100%"><g fill="${c}">${[40, 64, 52, 82, 70, 100].map((h, i) => `<rect x="${12 + i * 31}" y="${108 - h}" width="22" height="${h}" rx="3"/>`).join('')}</g></svg>`;
const rows = c => `<svg viewBox="0 0 200 110" width="100%"><g fill="${c}">${[0, 1, 2, 3, 4].map(i => `<rect x="0" y="${i * 22}" width="${150 - (i % 2) * 40}" height="10" rx="5"/><rect x="164" y="${i * 22}" width="36" height="10" rx="5" opacity=".5"/>`).join('')}</g></svg>`;
const phone = `<svg viewBox="0 0 200 120" width="100%"><rect x="70" y="2" width="62" height="116" rx="12" fill="none" stroke="#F1C6D4" stroke-width="3"/><circle cx="101" cy="46" r="16" fill="#F1C6D4"/><rect x="84" y="70" width="34" height="5" rx="2.5" fill="#F9F6F0"/><circle cx="88" cy="100" r="6" fill="#F9F6F0"/><circle cx="114" cy="100" r="6" fill="#F1C6D4"/></svg>`;
const grid = `<svg viewBox="0 0 200 110" width="100%"><g fill="none" stroke="#2C2C2C" stroke-width="2">${[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => `<rect x="${c * 50 + 2}" y="${r * 27 + 2}" width="46" height="23" rx="3" ${(r + c) % 3 === 0 ? 'fill="#F1C6D4"' : ''}/>`).join('')).join('')}</g></svg>`;
const form = `<svg viewBox="0 0 200 110" width="100%"><g fill="none" stroke="#2C2C2C" stroke-width="2.5"><rect x="2" y="4" width="196" height="22" rx="11"/><rect x="2" y="34" width="196" height="22" rx="11"/><rect x="2" y="64" width="120" height="22" rx="11"/></g><rect x="132" y="64" width="66" height="22" rx="11" fill="#2C2C2C"/><circle cx="16" cy="100" r="6" fill="#2C2C2C"/><circle cx="40" cy="100" r="6" fill="none" stroke="#2C2C2C" stroke-width="2"/></svg>`;
const code = c => `<div style="font:700 4.4rem/1 var(--type);color:${c};letter-spacing:-.05em">{ }</div>`;
const comps = `<svg viewBox="0 0 200 110" width="100%"><g fill="none" stroke="#2C2C2C" stroke-width="2.5"><rect x="2" y="2" width="196" height="24" rx="6"/><rect x="2" y="34" width="60" height="74" rx="6"/><rect x="70" y="34" width="128" height="34" rx="6" fill="#F1C6D4"/><rect x="70" y="76" width="128" height="32" rx="6"/></g></svg>`;
const spark = `<svg viewBox="0 0 200 110" width="100%"><g fill="#F1C6D4"><path d="M60 10 L70 45 L105 55 L70 65 L60 100 L50 65 L15 55 L50 45Z"/><path d="M150 20 L155 38 L173 43 L155 48 L150 66 L145 48 L127 43 L145 38Z" fill="#F9F6F0"/><circle cx="150" cy="92" r="8" fill="#F9F6F0"/></g></svg>`;
const TILES = [ // proj: true = a real project (shown in the Projects mosaic); the rest are only used by the hero cards (FL/FLM index into this array: do not reorder)
  { t: 'RAG Test Studio', c: 'Own project · thesis', bg: '#F1C6D4', fg: '#2C2C2C', art: nodes, href: '#project', w2: 1, proj: true },
  { t: 'Mibanco', c: 'Banking · via NTT DATA', bg: '#F9F6F0', fg: '#2C2C2C', art: form, href: '#case-01', proj: true },
  { t: 'Qulqi', c: 'Fintech · via NTT DATA', bg: '#3A2E36', fg: '#F9F6F0', art: bars('#F1C6D4'), href: '#case-02', proj: true },
  { t: 'Interbank', c: 'Banking · via NTT DATA', bg: '#F1C6D4', fg: '#2C2C2C', art: rows('#2C2C2C'), href: '#case-03', w2: 1, proj: true },
  { t: 'La Positiva', c: 'Insurance · via Materia Gris', bg: '#A86E7C', fg: '#FFFFFF', art: rows('#FFFFFF'), href: '#case-04', proj: true },
  { t: 'Omnicanal Salud', c: 'Healthcare', bg: '#2C2C2C', fg: '#F9F6F0', art: phone, href: '#case-05', proj: true },
  { t: 'NavaSoft ERP', c: 'ERP migration', bg: '#FFFFFF', fg: '#2C2C2C', art: grid, href: '#case-06', w2: 1, proj: true },
  { t: 'Java · Node.js', c: 'Backend', bg: '#D98BA0', fg: '#2C2C2C', art: code('#2C2C2C'), href: '#stack' },
  { t: 'React · Angular', c: 'Frontend', bg: '#FFFFFF', fg: '#2C2C2C', art: comps, href: '#stack' },
  { t: 'RAG · MCP', c: 'Applied AI', bg: '#3A2E36', fg: '#F9F6F0', art: spark, href: '#stack' }
];
const artHTML = T => `<div class="art" style="background:${T.bg};color:${T.fg}"><small>${T.c}</small><div>${T.art}</div><h4>${T.t}</h4></div>`;

/* hero: floating tilted cards at three depths (spec §5) */
const FL = [ // [tileIndex, left%, top%, width px, layer 0-2, rotZ, rotY]
  [0, 9, 20, 200, 2, -6, 22], [2, 26, 58, 150, 1, 5, 14], [8, 4, 66, 130, 0, 7, 28], [1, 70, 16, 170, 1, 6, -18],
  [9, 83, 50, 190, 2, -5, -24], [3, 60, 66, 160, 0, -7, -10], [6, 38, 8, 120, 0, 4, 8], [7, 86, 6, 120, 0, -8, -30]];
const FLM = [[0, -8, 8, 150, 2, -6, 18], [9, 64, 6, 140, 1, 6, -18], [2, -6, 70, 140, 1, 5, 14], [3, 62, 74, 150, 2, -6, -16]];
const stage = $('#stage');
(mobile ? FLM : FL).forEach(([ti, l, t, w, z, rz, ry]) => {
  const d = document.createElement('div'); d.className = 'fl l' + z;
  d.style.cssText = `left:${l}%;top:${t}%;width:${w}px;height:${Math.round(w * 1.3)}px`;
  gsap.set(d, { rotationY: ry, rotation: rz, transformPerspective: 0 });
  d.innerHTML = `<div class="fl__in">${artHTML(TILES[ti])}</div>`;
  stage.appendChild(d);
});

/* work mosaic */
const tileA = T => `<a class="tile ${T.w2 ? 'w2' : ''}" href="${T.href}">${artHTML(T)}<span class="tile__cap"><b>${T.t}</b> — ${T.c}</span></a>`;
/* project tiles only. Each row shows all of them once plus one repeat (so the row is wide enough to drift); row 2 starts halfway through so the same tile never sits above itself */
const PROJ = TILES.filter(T => T.proj);
const mrow = from => Array.from({ length: PROJ.length + 1 }, (_, i) => PROJ[(from + i) % PROJ.length]);
$('#mrow1').innerHTML = mrow(0).map(tileA).join('');
$('#mrow2').innerHTML = mrow(Math.ceil(PROJ.length / 2)).map(tileA).join('');

/* badges */
const scallop = (fill) => { let d = ''; for (let k = 0; k <= 360; k += 2) { const a = k * Math.PI / 180, r = 100 + 6 * Math.cos(12 * a); d += (k ? 'L' : 'M') + (110 + r * Math.cos(a)).toFixed(1) + ' ' + (110 + r * Math.sin(a)).toFixed(1); } return `<svg viewBox="0 0 220 220" aria-hidden="true"><path d="${d}Z" fill="${fill}" stroke="#2C2C2C" stroke-width="2"/></svg>`; };
const BADGES = [
  ['APPLIED AI', 'RAG · OpenAI SDK · pgvector · MCP · Claude Code · GitHub Copilot', '#2C2C2C', 1],
  ['BACKEND', 'Java · Quarkus · Node.js · TypeScript · NestJS · Express · ASP.NET Core', '#F9F6F0'],
  ['FRONTEND', 'React · Angular · Next.js · React Native · TanStack Query', '#A86E7C', 1],
  ['CLOUD & DEVOPS', 'Azure · Docker · Kubernetes · CI/CD · Supabase · Render', '#F1C6D4'],
  ['DATA', 'PostgreSQL · Oracle · SQL Server · MongoDB · Redis', '#D98BA0'],
  ['QUALITY', 'Jest · Vitest · Storybook · SonarQube · Sentry', '#2C2C2C', 1]
];
$('#badges').innerHTML = BADGES.map(([h, p, f, dk]) => `<div class="badge ${dk ? 'dk' : ''}">${scallop(f)}<h3>${h}</h3><p>${p}</p></div>`).join('');

/* statement words (keeps <mark> highlighter phrases) */
const fw = $('#fillwords');
let fillTw = [], fillDone = false;
function buildFill() {
  fillDone = fillDone || fillTw.some(t => t.progress() > 0);
  fillTw.forEach(t => { t.scrollTrigger && t.scrollTrigger.kill(); t.kill(); }); fillTw = [];
  fw.innerHTML = fw.innerHTML.replace(/<mark>(.*?)<\/mark>|([^<\s]+)/g, (m, mk, w) => mk ? `<mark>${mk.split(' ').map(x => `<span class="w">${x}</span>`).join(' ')}</mark>` : `<span class="w">${w}</span>`);
  if (fillDone) { gsap.set('.fillwords .w', { opacity: 1 }); gsap.set('.fillwords mark', { backgroundSize: '100% 60%' }); return; }
  fillTw = [
    gsap.to('.fillwords .w', { opacity: 1, duration: .05, stagger: .07, ease: 'none', scrollTrigger: { trigger: '.statement', start: 'top 45%' } }),
    gsap.to('.fillwords mark', { backgroundSize: '100% 60%', duration: .6, ease: 'expo.out', stagger: .15, delay: 1.1, scrollTrigger: { trigger: '.statement', start: 'top 45%' } })
  ];
}

/* ---------- Lenis smooth scroll ---------- */
const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
window.lenis = lenis;
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
lenis.stop();
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  if (a.hasAttribute('data-talk')) return;
  const id = a.getAttribute('href'); if (id.length < 2) return; const t = $(id); if (!t) return;
  e.preventDefault(); lenis.scrollTo(t, { duration: 1.6, easing: x => 1 - Math.pow(1 - x, 4) });
  nl.classList.remove('open');
}));

/* ---------- Cursor ---------- */
const cur = $('#cursor');
if (matchMedia('(pointer: fine)').matches) {
  const qx = gsap.quickTo(cur, 'x', { duration: .45, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .45, ease: 'power3' });
  addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); });
  document.addEventListener('mouseover', e => {
    const v = e.target.closest('.tile,.deck,.fl,.video'); const l = e.target.closest('a,button,input,select,textarea,.badge,.scard');
    cur.classList.toggle('is-view', !!v); cur.classList.toggle('is-link', !v && !!l);
  });
}

/* ---------- Mobile menu ---------- */
const nl = $('#navlinks'), burger = $('#burger');
burger.addEventListener('click', () => { const o = nl.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });

/* ---------- Typewriter (rotating phrases; spec §5 timing) ---------- */
const PHRASES = {
  en: [['FULL STACK ENGINEER', '& applied AI.'], ['JAVA. NODE. REACT.', 'and RAG.'], ['REMOTE, FROM LIMA,', 'to your team.']],
  es: [['FULL STACK ENGINEER', 'e IA aplicada.'], ['JAVA. NODE. REACT.', 'y RAG.'], ['REMOTO, DESDE LIMA,', 'para tu equipo.']]
};
const phrases = () => PHRASES[window.I18N ? I18N.lang() : 'en'] || PHRASES.en;
let twTok = 0, twStarted = false;
function typewriter() {
  const A = $('#twA'), B = $('#twB'); let p = 0;
  const my = ++twTok; twStarted = true; A.textContent = ''; B.textContent = '';
  const wait = ms => new Promise(r => setTimeout(r, ms));
  (async function loop() {
    while (my === twTok) {
      const L = phrases(), [a, b] = L[p % L.length], full = a + ' ' + b;
      for (let i = 1; i <= full.length; i++) { A.textContent = full.slice(0, Math.min(i, a.length)); B.textContent = i > a.length + 1 ? full.slice(a.length + 1, i) : ''; await wait(55); if (my !== twTok) return; }
      await wait(1600); if (my !== twTok) return;
      for (let i = full.length; i >= 0; i--) { A.textContent = full.slice(0, Math.min(i, a.length)); B.textContent = i > a.length + 1 ? full.slice(a.length + 1, i) : ''; await wait(28); if (my !== twTok) return; }
      await wait(300); p++;
    }
  })();
}

/* ---------- Monogram (swappable: see MONOGRAM_SRC at the top; 1 or 2 stroke paths) ---------- */
const MONO_QA = { j: 'brand/j-current.svg', jg: 'brand/jg-monogram.svg', a: 'brand/jg-v2-a.svg', b: 'brand/jg-v2-b.svg', c: 'brand/jg-v2-c.svg' }; // QA only: ?mono=j|jg|a|b|c
const monoQ = new URLSearchParams(location.search).get('mono');
const monoSrc = monoQ !== null && Object.prototype.hasOwnProperty.call(MONO_QA, monoQ) ? MONO_QA[monoQ] : MONOGRAM_SRC;
/* inline copy of brand/j-current.svg, used when the fetch fails (file://, offline) or takes longer than 1.5 s */
const MONO_FALLBACK = { vb: [0, 0, 120, 160], sw: 7, navSw: 9, paths: [{ share: 1, d: 'M18 34 C 40 18, 92 14, 100 30 C 106 44, 78 46, 70 40 C 64 36, 70 26, 80 30 C 86 34, 84 70, 82 104 C 80 136, 56 150, 38 140 C 22 132, 24 110, 42 108 C 58 106, 70 116, 76 124' }] };
const SVG_NS = 'http://www.w3.org/2000/svg';
function parseMono(text) {
  const doc = new DOMParser().parseFromString(text, 'image/svg+xml'), svg = doc.documentElement;
  if (!svg || svg.nodeName !== 'svg' || doc.querySelector('parsererror')) throw new Error('monogram: not an SVG');
  const vb = (svg.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
  const ps = [...svg.querySelectorAll('path')].filter(p => p.getAttribute('d'));
  if (vb.length !== 4 || !vb.every(Number.isFinite) || vb[2] <= 0 || vb[3] <= 0 || !ps.length) throw new Error('monogram: missing viewBox or path');
  const num = v => { v = parseFloat(v); return Number.isFinite(v) && v > 0 ? v : 0; };
  const raw = ps.map(p => num(p.getAttribute('data-duration-share')) || 1 / ps.length), sum = raw.reduce((a, b) => a + b, 0);
  const sw = num((/--jg-stroke-width\s*,\s*([\d.]+)/.exec(ps[0].getAttribute('style') || '') || [])[1]) || num(ps[0].getAttribute('stroke-width')) || vb[3] * .045;
  return { vb, sw, navSw: num(svg.getAttribute('data-nav-stroke-width')) || sw * 1.5, paths: ps.map((p, i) => ({ d: p.getAttribute('d'), share: raw[i] / sum })) };
}
const introSvg = $('#introJ'), navJ = $('#navJ');
let mono = null, introPaths = [], navPaths = [], navSvg = null, monoSpark = null;
function monoPaths(svg, m) {
  return m.paths.map(p => { const el = document.createElementNS(SVG_NS, 'path'); el.setAttribute('d', p.d); el.setAttribute('pathLength', '1000'); svg.appendChild(el); return el; });
}
function buildMono(m) {
  mono = m; const [x, y, w, h] = m.vb, pad = 3; // nav: thicker stroke, so pad the viewBox to keep the round caps inside
  navSvg = document.createElementNS(SVG_NS, 'svg');
  navSvg.setAttribute('viewBox', `${x - pad} ${y - pad} ${w + pad * 2} ${h + pad * 2}`);
  navSvg.setAttribute('class', 'mono'); navSvg.setAttribute('fill', 'none'); navSvg.setAttribute('aria-hidden', 'true'); navSvg.setAttribute('focusable', 'false');
  navSvg.style.setProperty('--jg-stroke-width', m.navSw);
  navPaths = monoPaths(navSvg, m); navJ.replaceChildren(navSvg);
  if (!introSvg) return;
  introSvg.setAttribute('viewBox', m.vb.join(' ')); introSvg.style.setProperty('--jg-stroke-width', m.sw);
  introSvg.replaceChildren(); introPaths = monoPaths(introSvg, m);
  const p0 = introPaths[0].getPointAtLength(0); // start of the first stroke, in viewBox units
  monoSpark = document.createElementNS(SVG_NS, 'circle');
  monoSpark.setAttribute('class', 'mono__spark'); monoSpark.setAttribute('cx', p0.x); monoSpark.setAttribute('cy', p0.y); monoSpark.setAttribute('r', m.sw / 2);
  introSvg.appendChild(monoSpark);
}
/* draw 1..n paths in sequence; each one takes (its duration share × total) */
function drawMono(tl, paths, at, total) {
  gsap.set(paths, { strokeDashoffset: 1000, opacity: 0 });
  paths.forEach((p, i) => {
    const d = mono.paths[i].share * total;
    tl.set(p, { opacity: 1 }, at).to(p, { strokeDashoffset: 0, duration: d, ease: 'power2.inOut' }, at); at += d;
  });
}
let monoData = null;
const monoFetch = fetch(monoSrc).then(r => { if (!r.ok) throw new Error('monogram: HTTP ' + r.status); return r.text(); }).then(t => { monoData = parseMono(t); }).catch(() => {});
const within = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
/* resolves once the monogram is in the DOM (fetched data, or the inline J after 1.5 s / on error) */
const monoBuilt = (...also) => within(Promise.all([monoFetch, ...also]), 1500).then(() => buildMono(monoData || MONO_FALLBACK));

/* ---------- Intro (spec §4): spark → monogram draws → hold → curtain up → monogram redraws in nav → rest of the nav fades in ---------- */
const navPill = $('#navPill'), introEl = $('#intro');
const navKids = [...navPill.children].filter(x => !x.classList.contains('nav__logo'));
function heroIn(tl, at) {
  tl.fromTo('.fl__in', { autoAlpha: 0, scale: .7, y: 80 }, { autoAlpha: 1, scale: 1, y: 0, duration: 1.4, ease: 'expo.out', stagger: { each: .05, from: 'random' } }, at)
    .fromTo('.hero__cta > *, .hero__micro, .hero__hint', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .8, ease: 'power3.out', stagger: .1 }, at + 1.2);
}
function endState() {
  document.documentElement.classList.remove('intro-lock'); document.body.classList.remove('is-intro');
  introEl && introEl.remove(); lenis.start();
}
/* Intro timeline (spec §4.1), seconds:
   0–.35 spark flies in · .35–1.75 monogram draws · 1.75–2.65 hold (breath) · 2.65–3.05 curtain up ·
   2.85–3.45 nav pill + nav monogram redraw · 3.0 typewriter · 3.45 unlock · 3.8–4.3 rest of the nav fades in */
const T = { spark: .35, draw: 1.4, hold: .9, curtain: 2.65, curtainDur: .4, nav: 2.85, navDraw: .6, type: 3.0, unlock: 3.45, navRest: 3.8, hero: 2.8 };
function intro() {
  const unit = introSvg.getBoundingClientRect().height / mono.vb[3]; // px per viewBox unit
  gsap.set(navPill, { autoAlpha: 0, y: -16 });
  gsap.set(navKids, { autoAlpha: 0, y: -16 });
  gsap.set(monoSpark, { x: -.45 * innerWidth / unit, y: -.2 * innerHeight / unit });
  gsap.set('.fl__in, .hero__cta > *, .hero__micro, .hero__hint', { autoAlpha: 0 });
  const tl = gsap.timeline();
  tl.to(monoSpark, { x: 0, y: 0, duration: T.spark, ease: 'power2.out' }, 0)   // spark flies in to the start of the first stroke
    .set(monoSpark, { opacity: 0 }, T.spark + .01);                              // hand-off to the stroke
  drawMono(tl, introPaths, T.spark, T.draw);
  tl.to(introSvg, { scale: 1.03, duration: T.hold / 2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, T.spark + T.draw) // breath
    .addLabel('curtain', T.curtain)
    .to(introEl, { yPercent: -100, duration: T.curtainDur, ease: 'power3.inOut' }, 'curtain')
    .to('.intro-skip', { autoAlpha: 0, duration: .2 }, 'curtain')
    .add(() => tl.timeScale(1), T.curtain + T.curtainDur)                        // back to normal speed after a skip
    .to(navPill, { autoAlpha: 1, y: 0, duration: .3, ease: 'power2.out' }, T.nav)
    .fromTo(navSvg, { scale: .8 }, { scale: 1, duration: T.navDraw, ease: 'back.out(1.4)' }, T.nav);
  drawMono(tl, navPaths, T.nav, T.navDraw);                                      // the small monogram redraws in the nav
  tl.add(typewriter, T.type)
    .add(() => { endState(); sessionStorage.setItem('introSeen', '1'); }, T.unlock)
    .to(navKids, { autoAlpha: 1, y: 0, duration: .5, ease: 'expo.out', stagger: .05, clearProps: 'transform' }, T.navRest);
  heroIn(tl, T.hero);
  /* skip (spec §4.2): button, click/tap on the overlay, or any key; only before the curtain starts */
  const skip = () => { if (tl.time() < tl.labels.curtain) { tl.seek('curtain'); tl.timeScale(2); } };
  introEl.addEventListener('click', skip);
  addEventListener('keydown', skip, { once: true });
}
document.documentElement.classList.add('intro-lock');
if (reduce) { // no overlay; nav monogram already fully drawn, 200 ms opacity fade of the nav logo only
  endState(); monoBuilt().then(() => gsap.fromTo(navJ, { opacity: 0 }, { opacity: 1, duration: .2, ease: 'none' }));
  $$('.fl__in').forEach(e => e.style.opacity = 1); $('#twA').textContent = PHRASES.en[0][0]; $('#twB').textContent = PHRASES.en[0][1];
} else if (sessionStorage.getItem('introSeen')) { // later loads in the session: no intro, nav monogram fully drawn
  endState(); monoBuilt(); const tl = gsap.timeline(); heroIn(tl, 0); setTimeout(typewriter, 400);
} else { monoBuilt(document.fonts.ready).then(() => requestAnimationFrame(intro)); }

/* nav: hide on scroll down, show on scroll up (spec §6) */
let lastY = 0;
lenis.on('scroll', ({ scroll }) => {
  if (document.body.classList.contains('is-intro') || navPill.contains(document.activeElement)) return;
  const down = scroll > lastY && scroll > 200; lastY = scroll;
  gsap.to('#nav', { y: down ? -90 : 0, duration: .3, ease: 'power2.out', overwrite: 'auto' });
});

/* ---------- Hero: idle drift, pointer parallax, scroll-out at three speeds ---------- */
$$('.fl').forEach(f => {
  gsap.to(f, { y: gsap.utils.random(-10, 10), rotation: '+=' + gsap.utils.random(-1.5, 1.5), duration: gsap.utils.random(5, 8), yoyo: true, repeat: -1, ease: 'sine.inOut', delay: gsap.utils.random(0, 2) });
});
if (!mobile && matchMedia('(pointer: fine)').matches) {
  const depth = [4, 10, 18];
  [0, 1, 2].forEach(z => {
    const els = $$('.fl.l' + z + ' .fl__in'); if (!els.length) return;
    const qx = gsap.quickTo(els, 'x', { duration: 1.2, ease: 'power3' }), qy = gsap.quickTo(els, 'y', { duration: 1.2, ease: 'power3' });
    addEventListener('mousemove', e => { qx(-(e.clientX / innerWidth - .5) * 2 * depth[z]); qy(-(e.clientY / innerHeight - .5) * 2 * depth[z]); });
  });
}
ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top', pin: true, pinSpacing: false });
[0, 1, 2].forEach(z => $('.fl.l' + z) && gsap.to('.fl.l' + z, { yPercent: -(60 + z * 70), ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } }));
gsap.to('.hero__center', { yPercent: -40, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '60% top', scrub: true } });

/* ---------- Statement: word fill + floating tags ---------- */
/* word fill + highlighter tweens: buildFill() (runs on 'langchange', see end of file) */
$$('.tag').forEach((t, i) => {
  gsap.from(t, { scale: 0, rotation: -25, duration: .9, ease: 'back.out(2)', scrollTrigger: { trigger: '.statement', start: `top ${40 - i * 12}%` } });
  gsap.to(t, { y: -14, duration: 2 + i * .4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
});

/* ---------- Work mosaic ---------- */
gsap.fromTo('#mrow1', { x: 0 }, { x: () => -Math.min(600, $('#mrow1').scrollWidth - innerWidth), ease: 'none', scrollTrigger: { trigger: '.work', start: 'top bottom', end: 'bottom top', scrub: .8, invalidateOnRefresh: true } });
gsap.fromTo('#mrow2', { x: () => -Math.min(600, $('#mrow2').scrollWidth - innerWidth) }, { x: 0, ease: 'none', scrollTrigger: { trigger: '.work', start: 'top bottom', end: 'bottom top', scrub: .8, invalidateOnRefresh: true } });
gsap.from('.tile', { y: 140, rotation: () => gsap.utils.random(-6, 6), autoAlpha: 0, duration: 1.2, ease: 'expo.out', stagger: { each: .05, from: 'random' }, scrollTrigger: { trigger: '.mosaic', start: 'top 85%' } });
gsap.from('.work__head > *', { y: 60, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.work', start: 'top 75%' } });

/* ---------- Generic reveals ---------- */
const reveal = (sel, trig, opts = {}) => gsap.from(sel, Object.assign({ y: 60, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: trig, start: 'top 78%' } }, opts));
reveal('.rag__l > *', '.rag');
reveal('.rag__r > *', '.rag', { y: 100, rotation: 3 });
$$('.a-e path').forEach(p => { const l = p.getTotalLength(); gsap.fromTo(p, { strokeDasharray: l, strokeDashoffset: l }, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut', scrollTrigger: { trigger: '.arch', start: 'top 70%' }, delay: .5 }); });
gsap.from('.a-n', { scale: .6, autoAlpha: 0, transformOrigin: '50% 50%', duration: .8, ease: 'back.out(2)', stagger: .07, scrollTrigger: { trigger: '.arch', start: 'top 72%' } });
$$('.sec-head').forEach(h => reveal(h.children, h));

/* ---------- Cases: deck flies in out of a blur ---------- */
$$('.case').forEach((c, i) => {
  const tl = gsap.timeline({ scrollTrigger: { trigger: c, start: 'top 78%' } });
  tl.from(c.querySelector('.deck__f'), { y: 160, rotation: i % 2 ? 10 : -10, scale: .8, filter: 'blur(16px)', autoAlpha: 0, duration: 1.3, ease: 'expo.out' })
    .from(c.querySelectorAll('.deck__b'), { rotation: 0, scale: .9, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: .08 }, .25)
    .from(c.querySelectorAll('.case__txt > *'), { y: 40, autoAlpha: 0, duration: .9, ease: 'expo.out', stagger: .06 }, .15);
});

/* ---------- Badges pop + spin ---------- */
gsap.from('.badge', { scale: 0, rotation: -140, duration: 1.2, ease: 'back.out(1.6)', stagger: .09, scrollTrigger: { trigger: '.badges', start: 'top 80%' } });
$$('.badge svg').forEach((s, i) => gsap.to(s, { rotation: i % 2 ? 360 : -360, duration: 40, repeat: -1, ease: 'none' }));
reveal('.cert', '.cert', { y: 40 });

/* ---------- Services: hanging cards on a wavy thread ---------- */
const track = $('#track'), tsvg = $('#threadSvg'), tpath = $('#threadPath');
track.prepend(tsvg);
function buildThread() {
  const cs = $$('.scard', track).map(c => ({ x: c.offsetLeft, y: c.offsetTop, w: c.offsetWidth, h: c.offsetHeight }));
  const W = track.scrollWidth, H = track.offsetHeight;
  tsvg.setAttribute('viewBox', `0 0 ${W} ${H}`); tsvg.style.width = W + 'px'; tsvg.style.height = H + 'px';
  let d = `M-200 ${cs[0].y + 60} C -60 ${cs[0].y + 150}, ${cs[0].x - 40} ${cs[0].y + 120}, ${cs[0].x} ${cs[0].y + 40}`;
  for (let i = 0; i < cs.length - 1; i++) {
    const a = cs[i], b = cs[i + 1], ax = a.x + a.w, ay = a.y + 40, bx = b.x, by = b.y + 40, sag = 110;
    d += ` M${ax} ${ay} C ${ax + 40} ${ay + sag}, ${bx - 40} ${by + sag}, ${bx} ${by}`;
  }
  const z = cs[cs.length - 1]; d += ` M${z.x + z.w} ${z.y + 40} C ${z.x + z.w + 60} ${z.y + 160}, ${W + 40} ${z.y + 40}, ${W + 300} ${z.y + 100}`;
  tpath.setAttribute('d', d);
}
buildThread();
const threadTw = gsap.fromTo(tpath, { strokeDasharray: () => tpath.getTotalLength(), strokeDashoffset: () => tpath.getTotalLength() }, { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut', scrollTrigger: { trigger: '.services', start: 'top 60%' } });
gsap.from('.scard', { y: -260, rotation: () => gsap.utils.random(-20, 20), autoAlpha: 0, duration: 1.4, ease: 'elastic.out(1,.6)', stagger: .12, scrollTrigger: { trigger: '.services', start: 'top 55%' } });
$$('.scard').forEach((c, i) => gsap.to(c, { rotation: i % 2 ? 2.2 : -2.2, duration: 2.4 + i * .3, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
gsap.fromTo(track, { x: () => mobile ? 0 : 140 }, { x: () => -(track.scrollWidth - innerWidth) - (mobile ? 20 : 140), ease: 'none', scrollTrigger: { trigger: '.services', start: 'top 70%', end: 'bottom 20%', scrub: .8, invalidateOnRefresh: true } });

/* ---------- About ---------- */
reveal('.about__txt > *', '.about');
gsap.from('.about__photo', { scale: .7, rotation: -8, autoAlpha: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.about', start: 'top 70%' } });
gsap.to('.photo', { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true } });
$$('[data-fill]').forEach(s => gsap.to(s, { backgroundPosition: '0% 0', ease: 'none', scrollTrigger: { trigger: s, start: 'top 88%', end: 'top 45%', scrub: true } }));

/* ---------- Let's talk → circle reveal contact ---------- */
reveal('.talk > *', '.talk', { y: 80 });
const contact = $('#contact');
function openContact(e) {
  e && e.preventDefault();
  const b = $('#talkBtn').getBoundingClientRect(); const src = e && e.currentTarget ? e.currentTarget.getBoundingClientRect() : b;
  const cx = src.left + src.width / 2, cy = src.top + src.height / 2;
  contact.hidden = false; lenis.stop();
  gsap.fromTo(contact, { clipPath: `circle(0px at ${cx}px ${cy}px)` }, { clipPath: `circle(150% at ${cx}px ${cy}px)`, duration: 1.2, ease: 'expo.inOut' });
  gsap.from('.contact__grid > * > *', { y: 50, autoAlpha: 0, duration: .9, ease: 'expo.out', stagger: .05, delay: .55 });
  contact.dataset.cx = cx; contact.dataset.cy = cy;
}
function closeContact() {
  gsap.to(contact, { clipPath: `circle(0px at ${contact.dataset.cx}px ${contact.dataset.cy}px)`, duration: .9, ease: 'expo.inOut', onComplete: () => { contact.hidden = true; lenis.start(); } });
}
window.openContact = openContact; window.closeContact = closeContact;
$$('[data-talk]').forEach(b => b.addEventListener('click', openContact));
$('#contactX').addEventListener('click', closeContact);
addEventListener('keydown', e => { if (e.key === 'Escape' && !contact.hidden) closeContact(); });

/* ---------- i18n: re-measure what depends on the copy, then apply the detected language ---------- */
addEventListener('langchange', e => {
  const initial = e.detail && e.detail.initial;
  if (reduce) { const [a, b] = phrases()[0]; $('#twA').textContent = a; $('#twB').textContent = b; }
  else if (!initial && twStarted) typewriter();
  buildFill();
  buildThread();
  if (threadTw.progress() < 1) {
    threadTw.invalidate();
    if (!threadTw.progress()) { const l = tpath.getTotalLength(); gsap.set(tpath, { strokeDasharray: l, strokeDashoffset: l }); }
  } else gsap.set(tpath, { strokeDasharray: 'none', strokeDashoffset: 0 });
  ScrollTrigger.refresh();
});
I18N.apply(I18N.initial(), { initial: true });

addEventListener('load', () => { buildThread(); ScrollTrigger.refresh(); });
document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
