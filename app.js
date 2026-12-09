(() => {
/* ACTIVE MONOGRAM: the JG mark (final variant B) is active in the intro and the nav logo.
   A new final variant only needs ONE constant changed per use: MONOGRAM_SRC (intro) and NAV_MONOGRAM_SRC (nav logo).
   Each points at an SVG in brand/ whose stroke paths are in drawing order: 1 or 2 <path> elements, each with
   pathLength="1000" and (optional) data-duration-share = its share of the draw time. The viewBox and the stroke width
   (the default of var(--jg-stroke-width, N) in the path style) are read from each file, so the nav version carries its
   own thicker stroke through --jg-stroke-width. If the nav file cannot be loaded, the nav logo is derived from the
   intro file (same paths, thicker stroke). Other candidates kept in brand/: j-current.svg, jg-v2-a.svg, jg-v2-b.svg,
   jg-v2-c.svg. Preview one without editing: ?mono=j|jg|a|b|c (QA only).
   If the intro file cannot be fetched (e.g. file://), the inline copy of the JG (MONO_FALLBACK) is used. */
const MONOGRAM_SRC = 'brand/jg-monogram.svg';
const NAV_MONOGRAM_SRC = 'brand/jg-monogram-nav.svg';
const $ = (s, r = document) => r.querySelector(s); const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const bar = (w, c = '') => `<i class="bar ${c}" style="width:${w}%"></i>`;
const tag = t => `<span class="hl-tag">${t}</span>`;
const browser = body => `<div class="wf" role="img" aria-label="Illustrative recreation of a web interface, with one highlighted area showing the part I built"><div class="wf-top"><i></i><i></i><i></i><b></b></div><div class="wf-body">${body}</div></div>`;

/* ---------- Wireframes (illustrative recreations, spec §9: fictional data only, e.g. "Alex Rivera", "Account •••• 1234", round amounts; otherwise grey bars. No KPIs/metrics) ---------- */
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
      <div class="g3"><div class="box kpi">Customers${bar(70)}</div><div class="box kpi">Volume${bar(50)}</div><div class="box kpi">Active${bar(60)}</div></div>
      <div class="box hl">${tag('My part: ETL + dashboard')}<div class="chart" style="margin-top:6px"><i style="height:35%"></i><i style="height:52%"></i><i style="height:44%"></i><i style="height:70%"></i><i style="height:60%"></i><i style="height:88%"></i></div></div>
      <div class="tbl"><div style="grid-template-columns:2fr 1fr 1fr"><span>Customer</span><span>Date</span><span>Status</span></div><div style="grid-template-columns:2fr 1fr 1fr">${bar(70)}${bar(60)}<span class="st ok">Paid</span></div><div style="grid-template-columns:2fr 1fr 1fr">${bar(55)}${bar(60)}<span class="st">Open</span></div></div>
    </div></div>`),
  back: browser(`
    <div class="row" style="gap:6px"><span class="btnw">Cards</span><span class="btnw l">Loans</span><span class="btnw l">Disbursements</span><span style="flex:1"></span><div class="inp" style="width:90px">Search…</div></div>
    <div class="g2" style="grid-template-columns:1.6fr 1fr;align-items:start">
      <div class="tbl hl">${tag('My part: UI + services')}
        <div style="grid-template-columns:.8fr 1.4fr 1fr 1fr"><span>Ref</span><span>Request</span><span>Amount</span><span>Status</span></div>
        <div style="grid-template-columns:.8fr 1.4fr 1fr 1fr">${bar(60)}${bar(80)}<span>$1,250.00</span><span class="st ok">Approved</span></div>
        <div style="grid-template-columns:.8fr 1.4fr 1fr 1fr">${bar(60)}${bar(65)}<span>$2,000.00</span><span class="st">Pending</span></div>
        <div style="grid-template-columns:.8fr 1.4fr 1fr 1fr">${bar(60)}${bar(75)}<span>$500.00</span><span class="st ok">Paid</span></div>
        <div style="grid-template-columns:.8fr 1.4fr 1fr 1fr">${bar(60)}${bar(60)}<span>$1,000.00</span><span class="st">Review</span></div></div>
      <div class="box"><div class="h8">Request</div><div>Alex Rivera</div><div>Account •••• 1234</div>${bar(75)}<div class="stp"><i class="on"></i><i class="on"></i><i></i></div><span class="btnw">Approve</span> <span class="btnw l">Reject</span></div>
    </div>`),
  ins: browser(`
    <div class="g2" style="grid-template-columns:auto 1fr auto;align-items:center"><span class="box" style="padding:3px 8px">LOGO</span><span>${bar(55)}</span><span class="btnw l">My policies</span></div>
    <div class="g2" style="grid-template-columns:1.2fr 1fr;align-items:start">
      <div class="box"><div class="h8">Get a quote</div><div class="stp"><i class="on"></i><i></i><i></i></div>
        <div class="inp">Policy type</div><div class="g2"><div class="inp">Start date</div><div class="inp">Coverage</div></div>
        <div style="margin:4px 0">◉ Basic &nbsp; ○ Standard &nbsp; ○ Plus</div><span class="btnw">Calculate</span></div>
      <div class="box hl">${tag('Summary panel')}<div class="h8" style="margin-top:4px">Quote summary</div>${bar(85)}${bar(65)}<div class="h8" style="margin-top:6px">Total: $1,250.00</div><span class="btnw">Continue</span></div>
    </div>
    <div class="g3"><div class="blk">${bar(70)}${bar(50)}</div><div class="blk">${bar(70)}${bar(50)}</div><div class="blk">${bar(70)}${bar(50)}</div></div>`),
  health: `<div class="phone" role="img" aria-label="Illustrative recreation of a video-call screen between a patient and a doctor, with one highlighted area"><div class="phone__in"><div class="phone__sp"></div>
    <div class="box hl" style="text-align:center;padding:12px 6px;align-self:stretch;display:grid;align-content:center">${tag('My part: web + mobile UI')}<div class="av"></div>Dr. Alex Rivera${bar(50)}<span class="st" style="justify-self:center">● 12:04</span></div>
    <div class="pip">You</div><div class="ctrl"><i>🎤</i><i>📷</i><i class="end">✕</i><i>💬</i></div><div class="g2"><span class="btnw l" style="text-align:center">Notes</span><span class="btnw" style="text-align:center">Prescription</span></div></div></div>`,
  erp: browser(`
    <div class="side"><div class="nav-s"><span class="on">Sales</span><span>Stock</span><span>Purchases</span><span>Finance</span></div>
    <div style="display:grid;gap:8px">
      <div class="g3" style="grid-template-columns:1fr 1fr auto;align-items:center"><div class="inp">Period</div><div class="inp">Warehouse</div><span class="btnw">Filter</span></div>
      <div class="g2" style="grid-template-columns:1.5fr 1fr">
        <div class="tbl hl">${tag('My part: grid + services')}<div style="grid-template-columns:1fr 1.4fr .8fr .8fr"><span>Code</span><span>Item</span><span>Qty</span><span>Total</span></div>
          <div style="grid-template-columns:1fr 1.4fr .8fr .8fr"><span>A-001</span>${bar(75)}${bar(50)}${bar(60)}</div>
          <div style="grid-template-columns:1fr 1.4fr .8fr .8fr"><span>A-002</span>${bar(60)}${bar(35)}${bar(45)}</div>
          <div style="grid-template-columns:1fr 1.4fr .8fr .8fr"><span>B-017</span>${bar(70)}${bar(60)}${bar(70)}</div></div>
        <div class="box"><div class="h8">Sales by month</div><div class="chart" style="margin-top:6px"><i style="height:40%"></i><i style="height:62%"></i><i style="height:50%"></i><i style="height:82%"></i></div></div>
      </div></div></div>`)
};

/* ---------- Flow diagrams (HTML, responsive) ---------- */
const flow = (cols, legend = true) => `<div class="flowwrap"><div class="flow">${cols.map((c, i) => `${i ? '<span class="flow__a" aria-hidden="true">→</span>' : ''}<div class="flow__col">${c.map(n => `<div class="fn ${n.hl ? 'hl' : ''} ${n.ext ? 'ext' : ''}">${n.t}${n.s ? `<small>${n.s}</small>` : ''}</div>`).join('')}</div>`).join('')}</div>${legend ? '<p class="legend"><i></i> Highlighted = part I built</p>' : ''}</div>`;

const METRIC = '<div class="metric metric--placeholder" data-placeholder="true">[metric pending]</div>';
const NTT = ['Java', 'Quarkus', 'Node.js', 'TypeScript', 'NestJS', 'Angular', 'React', 'Next.js', 'Azure Functions', 'Docker', 'Kubernetes'];

const CASES = [
  { n: '01', sector: 'BANKING', title: 'Mibanco · Grupo Credicorp · via NTT DATA', meta: 'Full stack · Jun 2024 – present', wf: 'portal',
    ctx: 'Digital channels for a bank: a self-service web portal and the landing page and web portal for opening savings accounts.',
    built: 'Built the frontend of the self-service web portal, then the microservices behind the savings-account landing page and web portal.',
    flow: [[{ t: 'Landing page', s: 'frontend' }, { t: 'Web portal', s: 'frontend' }], [{ t: 'API layer', s: 'microservices', hl: 1 }], [{ t: 'Accounts service', hl: 1 }, { t: 'Auth', s: 'OAuth / JWT' }], [{ t: 'Data store', ext: 1 }]],
    stack: NTT, stackNote: 'across my NTT DATA work' },
  { n: '02', sector: 'FINTECH', title: 'Qulqi · via NTT DATA', meta: 'Full stack · Jan – Jun 2024', wf: 'dash',
    ctx: 'A reporting module for Qulqi\'s partners, so each partner can see data about its own customers.',
    built: 'Built the Node.js ETL process that feeds the reports and the React dashboard (with TanStack) that partners use.',
    flow: [[{ t: 'Source data', ext: 1 }], [{ t: 'Node.js ETL', hl: 1 }], [{ t: 'Reporting data' }], [{ t: 'React + TanStack dashboard', hl: 1 }]],
    stack: ['Node.js', 'ETL', 'React', 'TanStack'] },
  { n: '03', sector: 'BANKING', title: 'Interbank · via NTT DATA', meta: 'Full stack · Aug 2021 – Dec 2023', wf: 'back',
    ctx: 'Banking projects for credit cards, loans, disbursements and back office.',
    built: 'Full stack delivery across these projects: web interfaces and the backend services behind them.',
    flow: [[{ t: 'Back-office UI', s: 'frontend', hl: 1 }, { t: 'Customer web', s: 'frontend' }], [{ t: 'Cards service', hl: 1 }, { t: 'Loans service', hl: 1 }, { t: 'Disbursements', hl: 1 }], [{ t: 'Database', ext: 1 }]],
    stack: NTT, stackNote: 'across my NTT DATA work' },
  { n: '04', sector: 'INSURANCE', title: 'La Positiva · via Materia Gris', meta: 'Full stack · 2017 – 2019', wf: 'ins',
    ctx: 'Insurance software for La Positiva, delivered through the consultancy Materia Gris.',
    built: 'Full stack work on web and mobile applications at Materia Gris. <span class="pending">[scope details pending from Jean]</span>',
    flow: [[{ t: 'Web app', s: 'React' }, { t: 'Mobile app', s: 'Xamarin' }], [{ t: 'ASP.NET Core API', hl: 1 }], [{ t: 'SQL Server / Oracle', ext: 1 }]],
    stack: ['React', 'Redux', 'ASP.NET Core', 'Xamarin', 'SQL Server', 'Oracle'] },
  { n: '05', sector: 'HEALTHCARE', title: 'Omnicanal Salud', meta: 'Full stack · 2021', wf: 'health',
    ctx: 'A platform to connect patients and doctors, with video calls.',
    built: 'Full stack: web (React) and mobile (React Native) interfaces with real-time video calls, plus the ASP.NET Core services behind them.',
    flow: [[{ t: 'Web', s: 'React' }, { t: 'Mobile', s: 'React Native' }], [{ t: 'ASP.NET Core services', hl: 1 }], [{ t: 'SQL Server' , ext: 1}, { t: 'Video API', ext: 1 }]],
    stack: ['React', 'React Native', 'TypeScript', 'ASP.NET Core', 'SQL Server', 'Vonage API'] },
  { n: '06', sector: 'ERP', title: 'NavaSoft ERP', meta: 'Full stack · 2019 – 2021', wf: 'erp',
    ctx: 'Migration of a legacy FoxPro ERP to a modern web application.',
    built: 'Full stack: moved the system from FoxPro to an Angular frontend and ASP.NET Core web services, including charts and data grids.',
    flow: [[{ t: 'Legacy FoxPro ERP', ext: 1 }], [{ t: 'ASP.NET Core services', hl: 1 }], [{ t: 'Angular UI', hl: 1 }]],
    stack: ['Angular', 'ASP.NET Core', 'C#', 'SQL Server', 'D3', 'AG Grid', 'IIS / Azure'] }
];

/* =================== v2 =================== */
gsap.registerPlugin(ScrollTrigger);
/* Reduced motion (spec §13): read once at load. With `reduce` no tween, ScrollTrigger, Lenis or cursor follower is created and
   everything renders in its final state (the CSS side is the prefers-reduced-motion block in styles.css). If the user flips the OS
   setting while the page is open, the page reloads so the whole setup is rebuilt for the new setting. */
const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
const reduce = reduceMQ.matches;
reduceMQ.addEventListener('change', () => location.reload());
const mobile = innerWidth < 700;

/* ---------- Cases (deck layout) ---------- */
$('#cases').innerHTML = CASES.map(c => `
  <article class="case" id="case-${c.n}" aria-label="${c.title}">
    <div class="deck">
      <div class="deck__f"><div class="deck__st"><span class="deck__b b1"></span><span class="deck__b b2"></span><span class="ill">Illustrative recreation</span>${WF[c.wf]}</div><p class="deck__cap">Illustrative recreation with fictional data. Not the client's actual interface.</p></div></div>
    <div class="case__txt">
      <div class="row"><span class="tagp p">CASE ${c.n}</span><span class="tagp">${c.sector}</span><span class="tagp">FULL STACK</span></div>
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
/* mobile: 4 small cards anchored to the corners with px insets, so they sit fully inside any viewport >= 320px wide (tilt and
   idle drift included); the top pair clears the nav pill, the bottom pair clears the micro label. [tileIndex, css position, width px, layer, rotZ, rotY] */
const FLM = [[0, 'left:16px;top:86px', 108, 2, -6, 18], [9, 'right:16px;top:98px', 100, 1, 6, -18], [2, 'left:16px;bottom:74px', 100, 1, 5, 14], [3, 'right:16px;bottom:62px', 108, 2, -6, -16]];
const stage = $('#stage');
(mobile ? FLM : FL.map(([ti, l, t, w, z, rz, ry]) => [ti, `left:${l}%;top:${t}%`, w, z, rz, ry])).forEach(([ti, pos, w, z, rz, ry]) => {
  const d = document.createElement('div'); d.className = 'fl l' + z;
  d.style.cssText = `${pos};width:${w}px;height:${Math.round(w * 1.3)}px`;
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

/* statement words (keeps <mark> highlighter phrases) */
const fw = $('#fillwords');
let fillTw = [], fillDone = reduce; // reduced motion: words and highlighter in their final state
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

/* ---------- Scroll: Lenis smooth scroll, or native scroll with reduced motion ---------- */
/* With reduced motion there is no Lenis: `nativeScroll` offers the few methods the rest of the code (and QA scripts) use,
   on top of the browser's own instant scrolling. It is exposed as window.lenis too (isNative: true). */
const nativeScroll = {
  isNative: true,
  on(ev, fn) { if (ev === 'scroll') addEventListener('scroll', () => fn({ scroll: scrollY }), { passive: true }); },
  stop() { document.documentElement.classList.add('scroll-lock'); },
  start() { document.documentElement.classList.remove('scroll-lock'); },
  scrollTo(t, o) {
    if (typeof t === 'number') scrollTo({ top: t, behavior: 'auto' });
    else { t = typeof t === 'string' ? $(t) : t; t && t.scrollIntoView({ behavior: 'auto', block: 'start' }); }
    o && o.onComplete && o.onComplete();
  },
  raf() {}
};
const lenis = reduce ? nativeScroll : new Lenis({ lerp: 0.085, smoothWheel: true });
window.lenis = lenis;
if (!reduce) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
lenis.stop();
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  if (a.hasAttribute('data-talk')) return;
  const id = a.getAttribute('href');
  if (id.length < 2) { if (a.getAttribute('aria-disabled') === 'true') e.preventDefault(); return; } // "coming soon" placeholders go nowhere
  const t = $(id); if (!t) return;
  e.preventDefault();
  // "#hero" = back to top (nav logo, footer mark): scroll to 0, not to the element, because the pinned hero measures 900px too low once scrolled past
  if (reduce) t.scrollIntoView({ behavior: 'auto', block: 'start' }); // plain instant jump
  else lenis.scrollTo(id === '#hero' ? 0 : t, { duration: 1.6, easing: x => 1 - Math.pow(1 - x, 4) });
  if (nl.contains(a) && menuOpen()) { // menu link: close the menu and carry focus to the section, so it is not lost with the hidden link
    setMenu(false); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true });
  }
}));

/* ---------- Cursor (pointer: fine only; no follower with reduced motion) ---------- */
const cur = $('#cursor');
if (!reduce && matchMedia('(pointer: fine)').matches) {
  const qx = gsap.quickTo(cur, 'x', { duration: .45, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .45, ease: 'power3' });
  addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); });
  document.addEventListener('mouseover', e => {
    const v = e.target.closest('.tile,.deck,.fl,.video'); const l = e.target.closest('a,button,input,select,textarea,.scard');
    cur.classList.toggle('is-view', !!v); cur.classList.toggle('is-link', !v && !!l);
  });
}

/* ---------- Mobile menu ---------- */
/* Dropdown card under the nav pill (<= 860px). While it is open Tab cycles burger -> links -> burger and Esc closes it and
   returns focus to the burger (keydown handler: see "Keyboard" near the end); a tap outside or on a link closes it too. */
const nl = $('#navlinks'), burger = $('#burger');
const menuOpen = () => nl.classList.contains('open');
function setMenu(open, refocus) {
  nl.classList.toggle('open', open); burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (!open && refocus) burger.focus();
}
burger.addEventListener('click', () => setMenu(!menuOpen()));
document.addEventListener('pointerdown', e => { if (menuOpen() && !nl.contains(e.target) && !burger.contains(e.target)) setMenu(false); });
matchMedia('(min-width: 861px)').addEventListener('change', () => setMenu(false)); // the burger does not exist on desktop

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
/* QA only: ?mono=j|jg|a|b|c -> [intro file, nav file or null (= derive the nav logo from the intro file)] */
const MONO_QA = { j: ['brand/j-current.svg', null], jg: ['brand/jg-monogram.svg', 'brand/jg-monogram-nav.svg'], a: ['brand/jg-v2-a.svg', null], b: ['brand/jg-v2-b.svg', null], c: ['brand/jg-v2-c.svg', null] };
const monoQ = new URLSearchParams(location.search).get('mono');
const [monoSrc, monoNavSrc] = monoQ !== null && Object.prototype.hasOwnProperty.call(MONO_QA, monoQ) ? MONO_QA[monoQ] : [MONOGRAM_SRC, NAV_MONOGRAM_SRC];
/* inline copy of brand/jg-monogram.svg (J + arc, then G), used when the fetch fails (file://, offline) or takes longer than 1.5 s */
const MONO_FALLBACK = { vb: [13, 3, 355, 257], sw: 12, navSw: 20, paths: [
  { share: .597, d: 'M62 46 C72.2 38.5 80.7 29.7 92 24 C102.8 18.6 114.0 13.6 126 14 C135.1 14.3 145.4 18.1 150 26 C155.5 35.4 152.8 47.1 152 58 C150.8 73.8 147.4 88.5 144 104 C140.6 119.8 136.4 134.5 132 150 C128.3 163.0 124.9 175.4 120 188 C115.4 199.9 111.5 211.7 104 222 C96.9 231.7 88.9 240.9 78 246 C67.5 250.9 55.2 253.2 44 250 C34.3 247.2 24.1 239.9 22 230 C19.9 220.5 26.4 210.1 34 204 C44.8 195.4 58.4 192.1 72 190 C89.5 187.3 106.3 190.7 124 190 C143.1 189.3 161.2 189.3 180 186 C196.1 183.2 211.6 179.7 226 172 C236.4 166.4 242.5 156.2 251 148' },
  { share: .403, d: 'M352.96 52 C349.3 43.2 348.8 32.8 342.08 26 C334.6 18.3 324.5 12.0 313.76 12 C300.7 12.0 288.1 17.7 278.08 26 C266.7 35.5 259.3 48.3 253.76 62 C247.5 77.4 244.2 93.3 244 110 C243.8 125.9 245.0 141.9 252.48 156 C259.1 168.5 270.2 178.3 283.12 184 C296.1 189.7 311.0 191.8 324.64 188 C337.5 184.5 348.8 175.5 355.52 164 C360.3 155.8 359.9 144.1 354.88 136 C350.4 128.8 340.5 126.9 332.08 126 C321.7 124.8 312.0 128.6 301.6 130' }] };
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
let mono = null, monoNav = null, introPaths = [], navPaths = [], navSvg = null, monoSpark = null;
/* static copies of the nav mark: every [data-jg] element (contact corner, footer brand) gets the same SVG as the nav logo, fully drawn */
const jgMarks = $$('[data-jg]'), toTop = $('#toTop');
let topPaths = [], topTl = null; // footer "Back to top" mark
function monoPaths(svg, m) {
  return m.paths.map(p => { const el = document.createElementNS(SVG_NS, 'path'); el.setAttribute('d', p.d); el.setAttribute('pathLength', '1000'); svg.appendChild(el); return el; });
}
/* nav logo data derived from the intro file: same paths, thicker stroke, viewBox padded to keep the round caps inside */
const navFrom = m => { const [x, y, w, h] = m.vb, pad = Math.max(3, (m.navSw - m.sw) / 2); return { vb: [x - pad, y - pad, w + pad * 2, h + pad * 2], sw: m.navSw, paths: m.paths }; };
function buildMono(m, nav) {
  mono = m; monoNav = nav || navFrom(m);
  const ratio = monoNav.vb[2] + ' / ' + monoNav.vb[3]; // each container takes the mark's proportions: never clipped or squashed
  const navMark = host => {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', monoNav.vb.join(' '));
    svg.setAttribute('class', 'mono'); svg.setAttribute('fill', 'none'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
    svg.style.setProperty('--jg-stroke-width', monoNav.sw);
    host.style.aspectRatio = ratio;
    const paths = monoPaths(svg, monoNav); host.replaceChildren(svg);
    return [svg, paths];
  };
  [navSvg, navPaths] = navMark(navJ);
  jgMarks.forEach(el => { const [, paths] = navMark(el); if (toTop && toTop.contains(el)) topPaths = paths; });
  if (!introSvg) return;
  introSvg.setAttribute('viewBox', m.vb.join(' ')); introSvg.style.setProperty('--jg-stroke-width', m.sw); introSvg.style.aspectRatio = m.vb[2] + ' / ' + m.vb[3];
  introSvg.replaceChildren(); introPaths = monoPaths(introSvg, m);
  const p0 = introPaths[0].getPointAtLength(0); // start of the first stroke, in viewBox units
  monoSpark = document.createElementNS(SVG_NS, 'circle');
  monoSpark.setAttribute('class', 'mono__spark'); monoSpark.setAttribute('cx', p0.x); monoSpark.setAttribute('cy', p0.y); monoSpark.setAttribute('r', m.sw / 2);
  introSvg.appendChild(monoSpark);
}
/* draw 1..n paths strictly in sequence (never at the same time); each one takes (its duration share × total).
   JG: intro 1.4 s = J 836 ms then G 564 ms; nav .6 s = 358 ms then 242 ms (spec §4.1) */
function drawMono(tl, paths, data, at, total) {
  gsap.set(paths, { strokeDashoffset: 1000, opacity: 0 });
  paths.forEach((p, i) => {
    const d = data.paths[i].share * total;
    tl.set(p, { opacity: 1 }, at).to(p, { strokeDashoffset: 0, duration: d, ease: 'power2.inOut' }, at); at += d;
  });
}
/* footer "Back to top": the JG redraws itself on mouse hover and on :focus-visible (J, then G; .9 s in total, split by each
   path's duration share). A new trigger restarts it cleanly; nothing happens on leave/blur, so the mark ends fully drawn.
   Reduced motion: no redraw at all (styles.css only dims the mark). */
function redrawTop() {
  if (reduce || !topPaths.length) return;
  if (topTl) topTl.kill();
  gsap.set(topPaths, { strokeDashoffset: 1000 });
  topTl = gsap.timeline();
  let at = 0;
  topPaths.forEach((p, i) => { const d = monoNav.paths[i].share * .9; topTl.to(p, { strokeDashoffset: 0, duration: d, ease: 'power2.out' }, at); at += d; });
}
if (toTop) {
  toTop.addEventListener('mouseenter', redrawTop);
  toTop.addEventListener('focus', () => { if (toTop.matches(':focus-visible')) redrawTop(); });
}
let monoData = null, monoNavData = null;
const monoGet = src => fetch(src).then(r => { if (!r.ok) throw new Error('monogram: HTTP ' + r.status); return r.text(); }).then(parseMono);
const monoFetch = Promise.all([
  monoGet(monoSrc).then(m => { monoData = m; }).catch(() => {}),
  monoNavSrc ? monoGet(monoNavSrc).then(m => { monoNavData = m; }).catch(() => {}) : null // nav file missing/broken: derived from the intro file
]);
const within = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
/* resolves once the monogram is in the DOM (fetched data, or the inline JG after 1.5 s / on error) */
const monoBuilt = (...also) => within(Promise.all([monoFetch, ...also]), 1500).then(() => buildMono(monoData || MONO_FALLBACK, monoData ? monoNavData : null));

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
   0–.35 spark flies in · .35–1.186 J draws · 1.186–1.75 G draws · 1.75–2.65 hold (breath) · 2.65–3.05 curtain up ·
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
  drawMono(tl, introPaths, mono, T.spark, T.draw);
  tl.to(introSvg, { scale: 1.03, duration: T.hold / 2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, T.spark + T.draw) // breath
    .addLabel('curtain', T.curtain)
    .to(introEl, { yPercent: -100, duration: T.curtainDur, ease: 'power3.inOut' }, 'curtain')
    .to('.intro-skip', { autoAlpha: 0, duration: .2 }, 'curtain')
    .add(() => tl.timeScale(1), T.curtain + T.curtainDur)                        // back to normal speed after a skip
    .to(navPill, { autoAlpha: 1, y: 0, duration: .3, ease: 'power2.out' }, T.nav)
    .fromTo(navSvg, { scale: .8 }, { scale: 1, duration: T.navDraw, ease: 'back.out(1.4)' }, T.nav);
  drawMono(tl, navPaths, monoNav, T.nav, T.navDraw);                                    // the small monogram redraws in the nav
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

/* ---------- Scroll-driven and idle animations. None of this runs with reduced motion: the markup/CSS is already the final state ---------- */
if (!reduce) {
  /* nav: hide on scroll down, show on scroll up (spec §6) */
  let lastY = 0;
  lenis.on('scroll', ({ scroll }) => {
    if (document.body.classList.contains('is-intro') || navPill.contains(document.activeElement) || menuOpen()) return;
    const down = scroll > lastY && scroll > 200; lastY = scroll;
    gsap.to('#nav', { y: down ? -90 : 0, duration: .3, ease: 'power2.out', overwrite: 'auto' });
  });
  navPill.addEventListener('focusin', () => gsap.to('#nav', { y: 0, duration: .3, ease: 'power2.out', overwrite: 'auto' })); // always visible while focus is inside it

  /* Hero: idle drift, pointer parallax, scroll-out at three speeds */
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

  /* Statement: floating tags (word fill + highlighter tweens: buildFill(), which runs on 'langchange', see end of file) */
  $$('.tag').forEach((t, i) => {
    gsap.from(t, { scale: 0, rotation: -25, duration: .9, ease: 'back.out(2)', scrollTrigger: { trigger: '.statement', start: `top ${40 - i * 12}%` } });
    gsap.to(t, { y: -14, duration: 2 + i * .4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  });

  /* Work mosaic */
  gsap.fromTo('#mrow1', { x: 0 }, { x: () => -Math.min(600, $('#mrow1').scrollWidth - innerWidth), ease: 'none', scrollTrigger: { trigger: '.work', start: 'top bottom', end: 'bottom top', scrub: .8, invalidateOnRefresh: true } });
  gsap.fromTo('#mrow2', { x: () => -Math.min(600, $('#mrow2').scrollWidth - innerWidth) }, { x: 0, ease: 'none', scrollTrigger: { trigger: '.work', start: 'top bottom', end: 'bottom top', scrub: .8, invalidateOnRefresh: true } });
  gsap.from('.tile', { y: 140, rotation: () => gsap.utils.random(-6, 6), autoAlpha: 0, duration: 1.2, ease: 'expo.out', stagger: { each: .05, from: 'random' }, scrollTrigger: { trigger: '.mosaic', start: 'top 85%' } });
  gsap.from('.work__head > *', { y: 60, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.work', start: 'top 75%' } });

  /* Generic reveals */
  const reveal = (sel, trig, opts = {}) => gsap.from(sel, Object.assign({ y: 60, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: trig, start: 'top 78%' } }, opts));
  reveal('.rag__l > *', '.rag');
  reveal('.rag__r > *', '.rag', { y: 100, rotation: 3 });
  $$('.a-e path').forEach(p => { const l = p.getTotalLength(); gsap.fromTo(p, { strokeDasharray: l, strokeDashoffset: l }, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut', scrollTrigger: { trigger: '.arch', start: 'top 70%' }, delay: .5 }); });
  gsap.from('.a-n', { scale: .6, autoAlpha: 0, transformOrigin: '50% 50%', duration: .8, ease: 'back.out(2)', stagger: .07, scrollTrigger: { trigger: '.arch', start: 'top 72%' } });
  $$('.sec-head').forEach(h => reveal(h.children, h));

  /* Cases: deck flies in out of a blur */
  $$('.case').forEach((c, i) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: c, start: 'top 78%' } });
    tl.from(c.querySelector('.deck__f'), { y: 160, rotation: i % 2 ? 10 : -10, scale: .8, filter: 'blur(16px)', autoAlpha: 0, duration: 1.3, ease: 'expo.out' })
      .from(c.querySelectorAll('.deck__b'), { rotation: 0, scale: .9, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: .08 }, .25)
      .from(c.querySelectorAll('.case__txt > *'), { y: 40, autoAlpha: 0, duration: .9, ease: 'expo.out', stagger: .06 }, .15);
  });

  /* Stack (spec §7.6): Applied-AI cards fly in once, staggered; the resting tilt is the CSS `rotate`, so only the transform is animated */
  gsap.from('.aicard', { y: 60, rotation: i => (i % 2 ? -5 : 5), autoAlpha: 0, duration: .7, ease: 'expo.out', stagger: .1, clearProps: 'transform', scrollTrigger: { trigger: '.aicards', start: 'top 82%', once: true } });
  gsap.from('.srow', { y: 30, autoAlpha: 0, duration: .7, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.srows', start: 'top 85%', once: true } });
  reveal('.cert', '.cert', { y: 40 });

  /* About */
  reveal('.about__txt > *', '.about');
  gsap.from('.about__photo', { scale: .7, rotation: -8, autoAlpha: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.about', start: 'top 70%' } });
  gsap.to('.photo', { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true } });
  $$('[data-fill]').forEach(s => gsap.to(s, { backgroundPosition: '0% 0', ease: 'none', scrollTrigger: { trigger: s, start: 'top 88%', end: 'top 45%', scrub: true } }));

  /* Let's talk */
  reveal('.talk > *', '.talk', { y: 80 });
}

/* ---------- Services (spec §7.8): cards on a wavy string ----------
   Three layouts, chosen by CSS media queries and mirrored here with gsap.matchMedia() (which reverts a layout's tweens when it stops matching):
   - rail   (>= 861px, motion allowed): horizontal track scrubbed by scroll, the string sags between the cards, cards sway.
   - stack  (<= 860px, motion allowed): cards stacked vertically, the string runs down the middle behind them and draws as you scroll (it never un-draws).
   - static (reduced motion, any width): stack or grid, string fully drawn, nothing moves.
   The path has pathLength="1", so "how much is drawn" is just stroke-dashoffset 1 -> 0 and survives any rebuild of the geometry. */
const track = $('#track'), tsvg = $('#threadSvg'), tpath = $('#threadPath');
const RAIL = '(min-width: 861px) and (prefers-reduced-motion: no-preference)', STACK = '(max-width: 860px) and (prefers-reduced-motion: no-preference)';
const railMQ = matchMedia(RAIL);
let threadDrawn = reduce ? 1 : 0; // 0..1, kept across layout switches
track.prepend(tsvg);
function buildThread() {
  const cs = $$('.scard', track).map(c => ({ x: c.offsetLeft, y: c.offsetTop, w: c.offsetWidth, h: c.offsetHeight }));
  const rail = railMQ.matches, W = rail ? track.scrollWidth : track.offsetWidth, H = track.offsetHeight;
  tsvg.setAttribute('viewBox', `0 0 ${W} ${H}`); tsvg.style.width = W + 'px'; tsvg.style.height = H + 'px';
  let d;
  if (rail) {
    d = `M-200 ${cs[0].y + 60} C -60 ${cs[0].y + 150}, ${cs[0].x - 40} ${cs[0].y + 120}, ${cs[0].x} ${cs[0].y + 40}`;
    for (let i = 0; i < cs.length - 1; i++) {
      const a = cs[i], b = cs[i + 1], ax = a.x + a.w, ay = a.y + 40, bx = b.x, by = b.y + 40, sag = 110;
      d += ` M${ax} ${ay} C ${ax + 40} ${ay + sag}, ${bx - 40} ${by + sag}, ${bx} ${by}`;
    }
    const z = cs[cs.length - 1]; d += ` M${z.x + z.w} ${z.y + 40} C ${z.x + z.w + 60} ${z.y + 160}, ${W + 40} ${z.y + 40}, ${W + 300} ${z.y + 100}`;
  } else {
    /* one continuous line through the cards (they cover it): a slack S between consecutive cards, alternating sides.
       Stacked cards: down the middle of the track. Cards side by side (static grid): a sag from edge to edge. */
    const m = W / 2, ins = 14, a0 = cs[0], z = cs[cs.length - 1];
    const stacked = cs.every(c => c.x < m && c.x + c.w > m);
    d = stacked ? `M${m - 26} ${a0.y - 58} C ${m - 30} ${a0.y - 30}, ${m + 22} ${a0.y - 26}, ${m} ${a0.y + ins}` : `M${a0.x + a0.w / 2} ${a0.y + a0.h / 2}`;
    for (let i = 0; i < cs.length - 1; i++) {
      const a = cs[i], b = cs[i + 1], s = i % 2 ? -1 : 1;
      if (stacked) {
        const y1 = a.y + a.h - ins, y2 = b.y + ins, g = y2 - y1;
        d += ` L${m} ${y1} C ${m + s * 64} ${y1 + g * .42}, ${m - s * 64} ${y2 - g * .42}, ${m} ${y2}`;
      } else if (Math.abs(a.y - b.y) < a.h / 2) { // same row
        const x1 = a.x + a.w - ins, y1 = a.y + 46, x2 = b.x + ins, y2 = b.y + 46, g = x2 - x1;
        d += ` L${x1} ${y1} C ${x1 + g * .35} ${y1 + 70}, ${x2 - g * .35} ${y2 + 70}, ${x2} ${y2}`;
      } else { // wraps to the next row
        const x1 = a.x + a.w / 2, y1 = a.y + a.h - ins, x2 = b.x + b.w / 2, y2 = b.y + ins, g = y2 - y1;
        d += ` L${x1} ${y1} C ${x1} ${y1 + g * .9}, ${x2} ${y2 - g * .9}, ${x2} ${y2}`;
      }
    }
    d += stacked ? ` L${m} ${z.y + z.h - ins} C ${m - 26} ${z.y + z.h + 22}, ${m + 30} ${z.y + z.h + 30}, ${m + 22} ${z.y + z.h + 62}` : ` L${z.x + z.w / 2} ${z.y + z.h / 2}`;
  }
  tpath.setAttribute('d', d);
}
const threadSet = () => gsap.set(tpath, { strokeDashoffset: 1 - threadDrawn });
const mm = gsap.matchMedia();
mm.add(RAIL, () => {
  buildThread(); threadSet();
  if (threadDrawn < 1) gsap.to(tpath, { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut', scrollTrigger: { trigger: '.services', start: 'top 60%', once: true }, onComplete: () => { threadDrawn = 1; } });
  gsap.from('.scard', { y: -260, rotation: () => gsap.utils.random(-20, 20), autoAlpha: 0, duration: 1.4, ease: 'elastic.out(1,.6)', stagger: .12, scrollTrigger: { trigger: '.services', start: 'top 55%' } });
  $$('.scard').forEach((c, i) => gsap.to(c, { rotation: i % 2 ? 2.2 : -2.2, duration: 2.4 + i * .3, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
  gsap.fromTo(track, { x: 140 }, { x: () => -(track.scrollWidth - innerWidth) - 140, ease: 'none', scrollTrigger: { trigger: '.services', start: 'top 70%', end: 'bottom 20%', scrub: .8, invalidateOnRefresh: true } });
});
mm.add(STACK, () => {
  buildThread(); threadSet();
  if (threadDrawn < 1) ScrollTrigger.create({ // the string follows the scroll downwards only
    trigger: '#thread', start: 'top 80%', end: 'bottom 62%',
    onUpdate(self) {
      if (self.progress <= threadDrawn) return;
      threadDrawn = self.progress >= .995 ? 1 : self.progress;
      gsap.to(tpath, { strokeDashoffset: 1 - threadDrawn, duration: .5, ease: 'power2.out', overwrite: true });
      if (threadDrawn === 1) self.kill();
    }
  });
  $$('.scard').forEach((c, i) => gsap.from(c, { y: 70, rotation: i % 2 ? 6 : -6, autoAlpha: 0, duration: .9, ease: 'expo.out', clearProps: 'transform', scrollTrigger: { trigger: c, start: 'top 90%', once: true } }));
});
if (reduce) buildThread();
/* the geometry depends on the viewport and on the copy: rebuild on resize / orientation change (and on 'langchange' and font load, below) */
let threadRaf = 0;
const rebuildThread = () => { cancelAnimationFrame(threadRaf); threadRaf = requestAnimationFrame(buildThread); };
addEventListener('resize', rebuildThread); addEventListener('orientationchange', rebuildThread);

/* ---------- Let's talk → Contact dialog (spec §7.9) ----------
   #contact is a fixed full-screen dialog revealed by a clip-path circle. Two ways in, one state machine (cState: closed | open | closing):
   - click on any [data-talk]: the circle grows from the clicked element (0.9 s power3.inOut), then the content fades up.
   - scroll: while `.talk` travels from "top 80%" to "top top" the same circle is scrubbed out of the giant pill (radius 0 -> 150vmax,
     eased so the pill is readable before it is covered). While it is only partly revealed the dialog is `inert` and its content is
     hidden ("peek"): it is a picture of the circle, not a dialog yet. When the scrub reaches 1 it becomes the very same modal
     dialog as the click one (focus moves in, page inert, scroll locked).
   Leaving: X or Esc (both modes). After closing a scroll-opened dialog the scrub stays switched off ("dismissed") until the user
   scrolls back above the section, so the footer below is reachable and the dialog never re-opens under the user's feet.
   The scrub also stays off when the page loads already past the section and when keyboard focus has moved into the footer.
   While the dialog is open the scrub is ignored, so the two modes never fight. Closing always unlocks scroll and returns focus
   to the opener (the giant pill for scroll-opened). Reduced motion: no circle, no scrub; click shows/hides it instantly. */
const contact = $('#contact'), talkBtn = $('#talkBtn'), contactX = $('#contactX');
const pageParts = [$('.skip'), $('#nav'), $('#main'), $('.footer')]; // everything that is not the dialog
const cInner = $$('.contact__grid > * > *');
let cState = 'closed', cMode = null, cOpener = null, cOrigin = [0, 0], cTw = null, sp = 0, dismissed = null;
const fullR = () => 1.5 * Math.max(innerWidth, innerHeight); // 150vmax in px
const centerOf = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
const circle = (r, [x, y]) => `circle(${Math.round(r)}px at ${Math.round(x)}px ${Math.round(y)}px)`; // whole px on purpose: GSAP mis-tweens strings like "0.0px"
const scrubEase = gsap.parseEase('power3.in');
const scrubR = () => fullR() * scrubEase(sp);
const peeking = () => cState === 'closed' && !dismissed && sp > 0 && sp < 1;
const setPageInert = on => pageParts.forEach(el => el && el.toggleAttribute('inert', on));

function renderScrub() { // partly revealed circle while scrolling through .talk (only when no dialog is open)
  if (cState !== 'closed') return;
  if (!peeking()) { contact.hidden = true; contact.classList.remove('contact--peek'); return; }
  contact.hidden = false; contact.setAttribute('inert', ''); contact.classList.add('contact--peek');
  contact.style.clipPath = circle(scrubR(), centerOf(talkBtn));
}
let stRefreshing = false; // true while ScrollTrigger re-measures (load, fonts, language change, resize)
function onScrub(p) {
  sp = p;
  if (p <= 0) dismissed = false;                                         // above the section: armed (again)
  else if (p >= 1 && (dismissed === null || stRefreshing)) dismissed = true; // only real scrolling opens the dialog: not a page that loads already
  else if (dismissed === null) dismissed = false;                        //   past the section, nor a layout change that moves the section
  if (cState !== 'closed') return;
  if (p >= 1 && !dismissed) {
    if ($('.footer').contains(document.activeElement)) dismissed = true; // keyboard user tabbing through the footer: do not steal focus
    else return openContact(null, 'scroll');
  }
  renderScrub();
}
function openContact(e, how) {
  if (e && e.preventDefault) e.preventDefault();
  if (cState === 'open') return;
  const scroll = how === 'scroll', wasPeek = peeking();
  if (cTw) { cTw.kill(); cTw = null; }
  setMenu(false);
  const src = !scroll && e && e.currentTarget instanceof Element ? e.currentTarget : null;
  const active = document.activeElement && document.activeElement !== document.body ? document.activeElement : null;
  cMode = scroll ? 'scroll' : 'click';
  cOpener = scroll ? talkBtn : src || active || talkBtn;
  const [ox, oy] = centerOf(src || talkBtn);
  cOrigin = [Math.min(Math.max(ox, 0), innerWidth), Math.min(Math.max(oy, 0), innerHeight)]; // keep the origin on screen (e.g. openContact() called while the pill is far away)
  cState = 'open';
  contact.hidden = false; contact.removeAttribute('inert'); contact.classList.remove('contact--peek'); contact.scrollTop = 0;
  lenis.stop(); setPageInert(true);
  if (!reduce) {
    const settle = () => { cTw = null; contact.style.clipPath = `circle(150vmax at ${Math.round(cOrigin[0])}px ${Math.round(cOrigin[1])}px)`; };
    if (scroll) settle(); // the scrub already drew the circle
    else cTw = gsap.fromTo(contact, { clipPath: circle(wasPeek && cOpener === talkBtn ? scrubR() : 0, cOrigin) }, { clipPath: circle(fullR(), cOrigin), duration: .9, ease: 'power3.inOut', onComplete: settle });
    gsap.killTweensOf(cInner);
    gsap.fromTo(cInner, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .7, ease: 'power3.out', stagger: .08, delay: scroll ? 0 : .45 });
  }
  contactX.focus({ preventScroll: true });
}
function closeContact() {
  if (cState !== 'open') return;
  cState = 'closing';
  const opener = cOpener; cOpener = null;
  setPageInert(false); contact.setAttribute('inert', '');
  if (opener && opener.isConnected) opener.focus({ preventScroll: true });
  const done = () => { cTw = null; cState = 'closed'; cMode = null; contact.hidden = true; lenis.start(); renderScrub(); };
  if (reduce) return done();
  if (cMode === 'scroll') dismissed = true;
  const back = !dismissed && sp > 0 && sp < 1; // click-opened half-way through the scroll range: shrink back to the scrubbed circle, not to nothing
  cTw = gsap.fromTo(contact, { clipPath: circle(fullR(), cOrigin) }, { clipPath: circle(back ? scrubR() : 0, cMode === 'scroll' || back ? centerOf(talkBtn) : cOrigin), duration: .7, ease: 'power3.inOut', onComplete: done });
}
window.openContact = openContact; window.closeContact = closeContact;
$$('[data-talk]').forEach(b => b.addEventListener('click', openContact));
contactX.addEventListener('click', closeContact);
if (!reduce) {
  ScrollTrigger.addEventListener('refreshInit', () => { stRefreshing = true; });
  ScrollTrigger.addEventListener('refresh', () => { stRefreshing = false; });
  ScrollTrigger.create({ trigger: '.talk', start: 'top 80%', end: 'top top', onUpdate: self => onScrub(self.progress), onRefresh: self => { const was = stRefreshing; stRefreshing = true; onScrub(self.progress); stRefreshing = was; } });
}

/* ---------- Keyboard: Esc + focus traps (contact dialog, mobile menu) ---------- */
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
const focusables = root => $$(FOCUSABLE, root).filter(el => el.getClientRects().length);
function cycleFocus(e, els) { // Tab / Shift+Tab walk through `els` only, wrapping around
  if (!els.length) return;
  e.preventDefault();
  const i = els.indexOf(document.activeElement), n = els.length;
  els[i < 0 ? (e.shiftKey ? n - 1 : 0) : (i + (e.shiftKey ? -1 : 1) + n) % n].focus();
}
addEventListener('keydown', e => {
  if (cState === 'open') {
    if (e.key === 'Escape') { e.preventDefault(); closeContact(); }
    else if (e.key === 'Tab') cycleFocus(e, focusables(contact));
  } else if (menuOpen()) {
    if (e.key === 'Escape') { e.preventDefault(); setMenu(false, true); }
    else if (e.key === 'Tab') cycleFocus(e, [burger, ...focusables(nl)]);
  }
});

/* ---------- i18n: re-measure what depends on the copy, then apply the detected language ---------- */
addEventListener('langchange', e => {
  const initial = e.detail && e.detail.initial;
  if (reduce) { const [a, b] = phrases()[0]; $('#twA').textContent = a; $('#twB').textContent = b; }
  else if (!initial && twStarted) typewriter();
  buildFill();
  buildThread(); // how much of the string is drawn is a 0..1 dashoffset (pathLength="1"), so nothing else to fix here
  ScrollTrigger.refresh();
});
I18N.apply(I18N.initial(), { initial: true });

addEventListener('load', () => { buildThread(); ScrollTrigger.refresh(); });
document.fonts.ready.then(() => { buildThread(); ScrollTrigger.refresh(); });
})();
