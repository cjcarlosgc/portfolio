/* i18n: EN (source, in the markup) <-> ES. Dictionary keyed by the normalized English string. */
(() => {
'use strict';
const norm = s => String(s).replace(/\s+/g, ' ').trim();

const ES = {
  // FROM EXISTING SOURCES (case-studies.md / CV ES)
  'Jean Carlos García, Lead Full Stack Engineer (Java, Node.js/TypeScript, React/Angular) and applied AI (RAG, LLM integration, MCP). Lima, Peru. Open to remote roles.': 'Jean Carlos García, Lead Full Stack Engineer (Java, Node.js/TypeScript, React/Angular) e IA aplicada (RAG, integración de LLMs, MCP). Lima, Perú. Disponible para roles remotos.',
  'Applied AI': 'IA aplicada',
  'APPLIED AI': 'IA APLICADA',
  'Own project · thesis': 'Proyecto propio · tesis',
  'OWN PROJECT · BACHELOR\'S THESIS': 'PROYECTO PROPIO · TESIS DE BACHILLER',
  'A pull-request-driven platform that analyzes a GitHub PR, builds code and business-rule context with RAG, generates unit tests with an LLM, runs them in an isolated Docker sandbox and reports the result as a GitHub Check, with human review before any test is published.': 'Plataforma orientada a Pull Requests que analiza un PR de GitHub, construye con RAG el contexto de código y de reglas de negocio, genera pruebas unitarias con un LLM, las ejecuta en un sandbox Docker aislado y publica el resultado como GitHub Check, con revisión humana antes de publicar cualquier prueba.',
  'Lead developer: I designed the architecture and built all four services. A teammate contributed to the sandbox.': 'Desarrollador principal: diseñé la arquitectura y construí los cuatro servicios; un compañero aportó en el sandbox.',
  'A GitHub App webhook opens an analysis run for each PR.': 'Un webhook de GitHub App abre un análisis por cada PR.',
  'AST-aware indexing and hybrid semantic + structural retrieval.': 'Indexación consciente del AST y recuperación híbrida semántica + estructural.',
  'Generated tests run in an ephemeral Docker sandbox.': 'Las pruebas generadas se ejecutan en un sandbox Docker efímero.',
  'Live demo ↗': 'Demo en vivo ↗',
  'Full stack · Jun 2024 – present': 'Full stack · jun. 2024 – actualidad',
  'Full stack · Jan – Jun 2024': 'Full stack · ene. – jun. 2024',
  'Full stack · Aug 2021 – Dec 2023': 'Full stack · ago. 2021 – dic. 2023',
  'Built the frontend of the self-service web portal, then the microservices behind the savings-account landing page and web portal.': 'Construí el frontend del portal web de autoservicio y luego los microservicios detrás de la landing page de cuentas de ahorro y el portal web.',
  'A reporting module for Qulqi\'s partners, so each partner can see data about its own customers.': 'Un módulo de reportes para los socios de Qulqi, para que cada socio vea los datos de sus propios clientes.',
  'Built the Node.js ETL process that feeds the reports and the React dashboard (with TanStack) that partners use.': 'Construí el proceso ETL en Node.js que alimenta los reportes y el dashboard en React (con TanStack) que usan los socios.',
  'Banking projects for credit cards, loans, disbursements and back office.': 'Proyectos bancarios de tarjetas de crédito, préstamos, desembolsos y back office.',
  'Full stack delivery across these projects: web interfaces and the backend services behind them.': 'Desarrollo full stack en estos proyectos: interfaces web y los servicios backend detrás de ellas.',
  'Full stack: web (React) and mobile (React Native) interfaces with real-time video calls, plus the ASP.NET Core services behind them.': 'Full stack: interfaces web (React) y móviles (React Native) con videollamadas en tiempo real, más los servicios ASP.NET Core detrás de ellas.',
  'Migration of a legacy FoxPro ERP to a modern web application.': 'Migración de un ERP legado en FoxPro a una aplicación web moderna.',
  'Full stack: moved the system from FoxPro to an Angular frontend and ASP.NET Core web services, including charts and data grids.': 'Full stack: migré el sistema de FoxPro a un frontend en Angular y servicios web en ASP.NET Core, incluyendo gráficos y grillas de datos.',
  'CLOUD & DEVOPS': 'CLOUD Y DEVOPS',
  'QUALITY': 'CALIDAD',
  'Lima, Peru': 'Lima, Perú',
  'Lead Engineer @ NTT DATA since Aug 2021': 'Lead Engineer @ NTT DATA desde ago. 2021',
  'B.S. Systems Engineering': 'Bachiller en Ingeniería de Sistemas',

  // NEW TRANSLATIONS (faithful; for Asesor review)
  // -- head / nav / hero
  'Jean Carlos García — Full Stack Engineer · Applied AI': 'Jean Carlos García — Full Stack Engineer · IA aplicada',
  'Jean Carlos García — Full stack engineer and applied AI': 'Jean Carlos García — Ingeniero full stack e IA aplicada',
  'Skip to content': 'Saltar al contenido',
  'Skip intro': 'Saltar intro',
  'View': 'Ver',
  'Work': 'Trabajo',
  'Experience': 'Experiencia',
  'Services': 'Servicios',
  'About': 'Sobre mí',
  'Hire me': 'Contrátame',
  'Menu': 'Menú',
  'MENU': 'MENÚ',
  'Hire me full-time': 'Contrátame a tiempo completo',
  'Freelance / project work →': 'Freelance / trabajo por proyecto →',
  'Jean García, back to top': 'Jean García, volver arriba',
  'Primary': 'Principal',
  'Language': 'Idioma',
  'Clients: Interbank, Mibanco (Grupo Credicorp), Qulqi, La Positiva, Omnicanal Salud, NavaSoft': 'Clientes: Interbank, Mibanco (Grupo Credicorp), Qulqi, La Positiva, Omnicanal Salud, NavaSoft',
  // -- statement / work
  'Introduction': 'Introducción',
  'ABOUT JEAN': 'SOBRE JEAN',
  'Banking & fintech': 'Banca y fintech',
  'SELECTED WORK': 'TRABAJO SELECCIONADO',
  'Projects': 'Proyectos',
  'Banking · via NTT DATA': 'Banca · vía NTT DATA',
  'Fintech · via NTT DATA': 'Fintech · vía NTT DATA',
  'Insurance · via Materia Gris': 'Seguros · vía Materia Gris',
  'Healthcare': 'Salud',
  'ERP migration': 'Migración de ERP',
  // -- RAG Test Studio
  'PROBLEM': 'PROBLEMA',
  'Generating unit tests from a PR\'s changes requires both code context and business-rule context; the thesis asks whether a specialized RAG does this better than a general-purpose agent.': 'Generar pruebas unitarias a partir de los cambios de un PR requiere contexto de código y de reglas de negocio; la pregunta de tesis es si un RAG especializado lo hace mejor que un agente generalista.',
  'RESULT': 'RESULTADO',
  'Four services deployed: console and APIs on Render, sandbox on GCE.': 'Cuatro servicios desplegados: consola y APIs en Render, sandbox en GCE.',
  'MY ROLE': 'MI ROL',
  'HOW IT WORKS': 'CÓMO FUNCIONA',
  'Result appears as a GitHub Check; a human reviews before publishing.': 'El resultado aparece como GitHub Check; una persona lo revisa antes de publicar.',
  '[metric pending]': '[métrica pendiente]',
  'Placeholder for the demo video': 'Espacio reservado para el video demo',
  'DEMO VIDEO COMING SOON': 'VIDEO DEMO PRÓXIMAMENTE',
  'Architecture: GitHub sends PR events to the GitHub Integration API, which feeds the RAG Core API; the Developer Console talks to Core; Core calls the Test Execution Sandbox, Supabase and OpenAI.': 'Arquitectura: GitHub envía los eventos de PR a la GitHub Integration API, que alimenta la RAG Core API; la Developer Console se comunica con Core; Core llama al Test Execution Sandbox, Supabase y OpenAI.',
  '4 SERVICES I BUILT': 'CONSTRUÍ 4 SERVICIOS',
  'PR event · Check': 'Evento de PR · Check',
  'Pink = what I built · dashed = external services': 'Rosa = lo que construí · punteado = servicios externos',
  // -- experience (cases)
  'Enterprise experience': 'Experiencia empresarial',
  'Full stack work for banking, fintech, insurance, healthcare and ERP clients. Interfaces are illustrative recreations with fictitious data and no client logos.': 'Trabajo full stack para clientes de banca, fintech, seguros, salud y ERP. Las interfaces son recreaciones ilustrativas con datos ficticios y sin logos de clientes.',
  'Illustrative recreation': 'Recreación ilustrativa',
  'Illustrative recreation with fictional data. Not the client\'s actual interface.': 'Recreación ilustrativa con datos ficticios. No es la interfaz real del cliente.',
  'FULL STACK': 'FULL STACK',
  'Illustrative recreation of a web interface, with one highlighted area showing the part I built': 'Recreación ilustrativa de una interfaz web, con un área resaltada que muestra la parte que construí',
  'Illustrative recreation of a video-call screen between a patient and a doctor, with one highlighted area': 'Recreación ilustrativa de una pantalla de videollamada entre un paciente y un médico, con un área resaltada',
  'CASE 01': 'CASO 01', 'CASE 02': 'CASO 02', 'CASE 03': 'CASO 03', 'CASE 04': 'CASO 04', 'CASE 05': 'CASO 05', 'CASE 06': 'CASO 06',
  'BANKING': 'BANCA',
  'INSURANCE': 'SEGUROS',
  'HEALTHCARE': 'SALUD',
  'CONTEXT': 'CONTEXTO',
  'WHAT I BUILT': 'QUÉ CONSTRUÍ',
  'FLOW': 'FLUJO',
  'Highlighted = part I built': 'Resaltado = la parte que construí',
  'STACK · ACROSS MY NTT DATA WORK': 'STACK · EN TODO MI TRABAJO EN NTT DATA',
  'Mibanco · Grupo Credicorp · via NTT DATA': 'Mibanco · Grupo Credicorp · vía NTT DATA',
  'Qulqi · via NTT DATA': 'Qulqi · vía NTT DATA',
  'Interbank · via NTT DATA': 'Interbank · vía NTT DATA',
  'La Positiva · via Materia Gris': 'La Positiva · vía Materia Gris',
  'Digital channels for a bank: a self-service web portal and the landing page and web portal for opening savings accounts.': 'Canales digitales para un banco: un portal web de autoservicio y la landing page y el portal web para abrir cuentas de ahorro.',
  'Insurance software for La Positiva, delivered through the consultancy Materia Gris.': 'Software de seguros para La Positiva, entregado a través de la consultora Materia Gris.',
  'Full stack work on web and mobile applications at Materia Gris.': 'Trabajo full stack en aplicaciones web y móviles en Materia Gris.',
  '[scope details pending from Jean]': '[detalles del alcance pendientes de Jean]',
  'A platform to connect patients and doctors, with video calls.': 'Una plataforma para conectar pacientes y médicos, con videollamadas.',
  // flow diagrams
  'Web portal': 'Portal web',
  'API layer': 'Capa de API',
  'microservices': 'microservicios',
  'Accounts service': 'Servicio de cuentas',
  'Data store': 'Almacén de datos',
  'Source data': 'Datos de origen',
  'Node.js ETL': 'ETL en Node.js',
  'Reporting data': 'Datos de reportes',
  'React + TanStack dashboard': 'Dashboard en React + TanStack',
  'Back-office UI': 'UI de back office',
  'Customer web': 'Web de clientes',
  'Cards service': 'Servicio de tarjetas',
  'Loans service': 'Servicio de préstamos',
  'Database': 'Base de datos',
  'Web app': 'App web',
  'Mobile app': 'App móvil',
  'Mobile': 'Móvil',
  'ASP.NET Core services': 'Servicios ASP.NET Core',
  'Video API': 'API de video',
  'Legacy FoxPro ERP': 'ERP legado en FoxPro',
  'Angular UI': 'UI en Angular',
  // wireframes (fictitious UI)
  'Sign in': 'Iniciar sesión',
  'Open a savings account online': 'Abre una cuenta de ahorro en línea',
  'Start now': 'Empieza ahora',
  'My part: UI + services': 'Mi parte: UI + servicios',
  'Step 2 of 3 · Your details': 'Paso 2 de 3 · Tus datos',
  'Full name': 'Nombre completo',
  'Document number': 'Número de documento',
  'Monthly deposit (sample)': 'Depósito mensual (ejemplo)',
  'Continue': 'Continuar',
  'Reports': 'Reportes',
  'Customers': 'Clientes',
  'Payouts': 'Pagos',
  'Settings': 'Configuración',
  'Partner: Sample Co.': 'Socio: Empresa Ejemplo',
  'Jan – Jun': 'ene. – jun.',
  'Export': 'Exportar',
  'Volume': 'Volumen',
  'Active': 'Activos',
  'My part: ETL + dashboard': 'Mi parte: ETL + dashboard',
  'Customer': 'Cliente',
  'Date': 'Fecha',
  'Status': 'Estado',
  'Paid': 'Pagado',
  'Open': 'Abierto',
  'Cards': 'Tarjetas',
  'Loans': 'Préstamos',
  'Disbursements': 'Desembolsos',
  'Search…': 'Buscar…',
  'Request': 'Solicitud',
  'Amount': 'Monto',
  'Approved': 'Aprobado',
  'Pending': 'Pendiente',
  'Review': 'En revisión',
  'Account •••• 1234': 'Cuenta •••• 1234',
  'Approve': 'Aprobar',
  'Reject': 'Rechazar',
  'My policies': 'Mis pólizas',
  'Get a quote': 'Obtén una cotización',
  'Policy type': 'Tipo de póliza',
  'Start date': 'Fecha de inicio',
  'Coverage': 'Cobertura',
  '◉ Basic ○ Standard ○ Plus': '◉ Básico   ○ Estándar   ○ Plus',
  'Calculate': 'Calcular',
  'Summary panel': 'Panel de resumen',
  'Quote summary': 'Resumen de cotización',
  'My part: web + mobile UI': 'Mi parte: UI web + móvil',
  'You': 'Tú',
  'Notes': 'Notas',
  'Prescription': 'Receta',
  'Sales': 'Ventas',
  'Purchases': 'Compras',
  'Finance': 'Finanzas',
  'Period': 'Periodo',
  'Warehouse': 'Almacén',
  'Filter': 'Filtrar',
  'My part: grid + services': 'Mi parte: grilla + servicios',
  'Code': 'Código',
  'Item': 'Ítem',
  'Qty': 'Cant.',
  'Sales by month': 'Ventas por mes',
  // -- stack
  'Stack & applied AI': 'Stack e IA aplicada',
  'RAG systems, MCP integrations and AI-assisted development (Claude Code daily, GitHub Copilot), on top of solid engineering.': 'Sistemas RAG, integraciones MCP y desarrollo asistido por IA (Claude Code a diario, GitHub Copilot), sobre una base de ingeniería sólida.',
  'DATA': 'DATOS',
  'RAG systems': 'Sistemas RAG',
  'Retrieval, context building and LLM generation, as built in RAG Test Studio.': 'Recuperación, construcción de contexto y generación con LLM, tal como se construyó en RAG Test Studio.',
  'MCP integrations': 'Integraciones MCP',
  'Connecting AI to external APIs through the Model Context Protocol.': 'Conexión de la IA con APIs externas mediante el Model Context Protocol.',
  'AI-assisted development': 'Desarrollo asistido por IA',
  'Claude Code and GitHub Copilot, every day.': 'Claude Code y GitHub Copilot, todos los días.',
  'CERTIFICATION': 'CERTIFICACIÓN',
  'View credential ↗': 'Ver credencial ↗',
  'View credential (opens in a new tab)': 'Ver credencial (se abre en una pestaña nueva)',
  'Issued by Anthropic': 'Emitido por Anthropic',
  'Claude Certified Developer Foundations badge': 'Insignia Claude Certified Developer Foundations',
  // -- services
  'I also work with clients on a project basis': 'También trabajo con clientes por proyecto',
  'Freelance services, alongside a full-time role.': 'Servicios freelance, en paralelo a un rol a tiempo completo.',
  'Web design & development': 'Diseño y desarrollo web',
  'Modern, fast websites and web apps, from design to deployment.': 'Sitios y aplicaciones web modernos y rápidos, del diseño al despliegue.',
  'AI / RAG integration': 'Integración de IA / RAG',
  'Add retrieval and LLM features to your product, with traceable context.': 'Agrega capacidades de RAG y LLM a tu producto, con contexto trazable.',
  'Cloud automation': 'Automatización en la nube',
  'Automate repetitive workflows and pipelines on the cloud.': 'Automatiza flujos de trabajo y pipelines repetitivos en la nube.',
  'Backend / microservices consulting': 'Consultoría de backend / microservicios',
  'Architecture and design reviews for APIs and microservices.': 'Revisiones de arquitectura y diseño para APIs y microservicios.',
  // -- about
  'FULL STACK ENGINEER ✦ APPLIED AI ✦ LIMA, PERU ✦ OPEN TO REMOTE ✦': 'FULL STACK ENGINEER ✦ IA APLICADA ✦ LIMA, PERÚ ✦ DISPONIBLE PARA REMOTO ✦',
  'ABOUT ME': 'SOBRE MÍ',
  'Hi, I\'m Jean': 'Hola, soy Jean',
  'I\'ve spent years shipping enterprise software for banking, insurance, healthcare and ERP clients, working through software consultancies. I move between Java and Node.js/TypeScript microservices and React or Angular frontends, picking up whichever side of the stack needs hands.': 'Llevo años desarrollando software empresarial para clientes de banca, seguros, salud y ERP, trabajando a través de consultoras de software. Alterno entre microservicios en Java y Node.js/TypeScript y frontends en React o Angular, según lo que requiera el backlog.',
  'Lately I focus on applied AI: RAG systems, LLM integration and MCP. I use Claude Code and GitHub Copilot every day. I\'m looking for a remote, full-time engineering role.': 'Últimamente me enfoco en IA aplicada: sistemas RAG, integración de LLMs y MCP. Uso Claude Code y GitHub Copilot todos los días. Busco un rol de ingeniería remoto, a tiempo completo.',
  'Download CV': 'Descargar CV',
  'Download CV (opens in a new tab)': 'Descargar CV (se abre en una pestaña nueva)',
  'Focus': 'Enfoque',
  // -- talk / footer / contact
  'Have a role in mind?': '¿Tienes un rol en mente?',
  'LET\'S TALK': 'HABLEMOS',
  'Tell me about the role or the project.': 'Cuéntame sobre el rol o el proyecto.',
  'ELSEWHERE': 'EN OTROS SITIOS',
  'Back to top': 'Volver arriba',
  'Close': 'Cerrar',
  'CURRICULUM': 'CURRÍCULUM',
  'Download my CV, or reach out directly.': 'Descarga mi CV o escríbeme directamente.',
  'Download CV (PDF)': 'Descargar CV (PDF)',
  'Download CV (PDF) (opens in a new tab)': 'Descargar CV (PDF) (se abre en una pestaña nueva)',
  'Freelance inquiry': 'Consulta freelance',
  'Freelance inquiry →': 'Consulta freelance →',
  'EVERY GREAT TEAM STARTED WITH A CONVERSATION.': 'TODO GRAN EQUIPO EMPEZÓ CON UNA CONVERSACIÓN.',
  'GitHub profile (opens in a new tab)': 'Perfil de GitHub (se abre en una pestaña nueva)',
  'LinkedIn profile (opens in a new tab)': 'Perfil de LinkedIn (se abre en una pestaña nueva)',
  'GitHub: cjcarlosgc (opens in a new tab)': 'GitHub: cjcarlosgc (se abre en una pestaña nueva)',
  'LinkedIn: in/cjcarlosgc (opens in a new tab)': 'LinkedIn: in/cjcarlosgc (se abre en una pestaña nueva)'
};

/* Elements with inline markup (data-i18n="key"): innerHTML swap. */
const HTML_ES = {
  // FROM EXISTING SOURCES (CV ES vocabulary)
  statement: 'Soy <mark>ingeniero full stack</mark>. Construyo software para bancos como Mibanco, parte del <mark>grupo financiero más grande del Perú</mark>, y trabajo con <mark>IA aplicada</mark>.'
};

/* Identical in Spanish (proper nouns, technology names, UI tokens): no entry needed, no warning. */
const SAME = new Set(['EN', 'ES', 'English', 'Español', 'JG', 'LOGO', 'ERP', 'ETL', 'FINTECH', 'Fintech', 'STACK', 'Stack', 'BACKEND', 'Backend', 'FRONTEND', 'Frontend', 'frontend',
  'Full stack', 'Plan A', 'Plan B', 'Ref', 'Stock', 'Total', 'Total: $1,250.00', 'Alex Rivera', 'Dr. Alex Rivera', 'Web', 'Auth', 'Check', 'EMAIL', 'LINKEDIN', 'GITHUB', 'LinkedIn ↗', 'GitHub ↗', 'in/cjcarlosgc', 'cjcarlosgc', 'cjcarlosgc@outlook.com',
  'Jean Carlos García', '© 2026 Jean Carlos García', 'JEAN GARCÍA', 'LIMA', 'INTERBANK', 'MIBANCO', '(GRUPO CREDICORP)', 'QULQI', 'LA POSITIVA', 'OMNICANAL SALUD', 'NAVASOFT',
  'Interbank', 'Mibanco', 'Qulqi', 'La Positiva', 'Omnicanal Salud', 'NavaSoft ERP', 'RAG Test Studio', 'RAG Test', 'Studio', 'Anthropic', 'Claude Certified Developer Foundations', 'Claude Certified Developer — Foundations',
  'GitHub', 'GitHub Integration API', 'Developer Console', 'RAG Core API', 'Test Execution Sandbox', 'Supabase', 'OpenAI', 'embeddings', 'LLM', 'webhooks', 'Landing page',
  'RAG', 'MCP', 'Java', 'Quarkus', 'Node.js', 'TypeScript', 'NestJS', 'Express', 'ASP.NET Core', 'ASP.NET Core API', 'React', 'Angular', 'Next.js', 'React Native', 'Vite', 'TanStack', 'TanStack Query', 'Prisma',
  'PostgreSQL', 'Postgres', 'pgvector', 'Supabase Auth', 'OpenAI SDK', 'Claude Code', 'GitHub Copilot', 'Docker', 'Render', 'Kubernetes', 'Azure', 'Azure Functions', 'CI/CD', 'OAuth', 'JWT',
  'Oracle', 'SQL Server', 'MongoDB', 'Redis', 'Jest', 'Vitest', 'Storybook', 'SonarQube', 'Sentry', 'Redux', 'Xamarin', 'Vonage API', 'C#', 'D3', 'AG Grid', 'IIS']);
const letters = s => (s.match(/\p{L}/gu) || []).length;
const isSame = s => letters(s) < 2 || SAME.has(s) || (/ [·+\/] /.test(s) && s.split(/ [·+\/] /).every(p => letters(p) < 2 || SAME.has(p)));

/* ---------- state ---------- */
let cur = 'en';
const missing = [];
const store = { get: () => { try { return localStorage.getItem('lang'); } catch (e) { return null; } }, set: v => { try { localStorage.setItem('lang', v); } catch (e) {} } };
const valid = l => l === 'es' || l === 'en';

function es(text) { // normalized EN -> ES, or null
  if (Object.prototype.hasOwnProperty.call(ES, text)) return ES[text];
  if (text.startsWith('— ')) { const r = es(text.slice(2)); return r == null ? null : '— ' + r; }
  return null;
}
function miss(text) {
  const bare = text.startsWith('— ') ? text.slice(2) : text;
  if (isSame(bare) || missing.includes(text)) return;
  missing.push(text); console.warn('[i18n] missing ES:', text);
}
function tr(orig, lang) { // full original string -> string to show (keeps outer whitespace)
  if (lang !== 'es') return orig;
  const n = norm(orig); if (!n) return orig;
  const r = es(n); if (r == null) { miss(n); return orig; }
  return orig.match(/^\s*/)[0] + r + orig.match(/\s*$/)[0];
}

/* ---------- originals ---------- */
const SKIP = '[data-i18n-skip],[data-i18n],#twA,#twB,#pct,.tw,script,style,noscript';
const ATTRS = ['aria-label', 'title', 'alt', 'placeholder', 'data-text'];
const textOrig = new WeakMap(), attrOrig = new WeakMap(), hrefOrig = new WeakMap();
const htmlOrig = new Map(); // captured at script load, BEFORE app.js touches the markup
document.querySelectorAll('[data-i18n]').forEach(el => htmlOrig.set(el, el.innerHTML));
const titleOrig = document.title;
const metaDesc = document.querySelector('meta[name="description"]');
const descOrig = metaDesc ? metaDesc.getAttribute('content') : '';

function translate(lang) {
  document.title = tr(titleOrig, lang);
  if (metaDesc) metaDesc.setAttribute('content', tr(descOrig, lang));

  htmlOrig.forEach((orig, el) => { const k = el.getAttribute('data-i18n'); el.innerHTML = lang === 'es' && HTML_ES[k] ? HTML_ES[k] : orig; });

  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: n => (!n.parentElement || n.parentElement.closest(SKIP)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  });
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    if (!textOrig.has(n)) { if (!n.nodeValue.trim()) continue; textOrig.set(n, n.nodeValue); }
    const v = tr(textOrig.get(n), lang); if (n.nodeValue !== v) n.nodeValue = v;
  }

  document.body.querySelectorAll(ATTRS.map(a => `[${a}]`).join(',')).forEach(el => {
    if (el.closest('[data-i18n-skip]')) return;
    let o = attrOrig.get(el); if (!o) attrOrig.set(el, o = {});
    ATTRS.forEach(a => {
      if (!(a in o)) { if (!el.hasAttribute(a)) return; o[a] = el.getAttribute(a); }
      const v = tr(o[a], lang); if (el.getAttribute(a) !== v) el.setAttribute(a, v);
    });
  });

  document.querySelectorAll('[data-href-es]').forEach(a => {
    if (!hrefOrig.has(a)) hrefOrig.set(a, a.getAttribute('href'));
    const v = lang === 'es' ? a.getAttribute('data-href-es') : hrefOrig.get(a);
    if (a.getAttribute('href') !== v) a.setAttribute('href', v);
  });

  document.querySelectorAll('a[href^="mailto:"][href*="subject="]').forEach(a => {
    if (!hrefOrig.has(a)) hrefOrig.set(a, a.getAttribute('href'));
    const v = hrefOrig.get(a).replace(/([?&]subject=)([^&]*)/, (m, k, s) => { let d = s; try { d = decodeURIComponent(s); } catch (e) {} return k + encodeURIComponent(tr(d, lang)); });
    if (a.getAttribute('href') !== v) a.setAttribute('href', v);
  });
}

function apply(lang, opts) {
  cur = valid(lang) ? lang : 'en';
  document.documentElement.lang = cur;
  store.set(cur);
  document.querySelectorAll('.lang [data-lang]').forEach(b => { const on = b.dataset.lang === cur; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  try {
    const u = new URL(location.href);
    if (cur === 'es') u.searchParams.set('lang', 'es'); else u.searchParams.delete('lang');
    if (u.href !== location.href) history.replaceState(history.state, '', u);
  } catch (e) {}
  translate(cur);
  window.dispatchEvent(new CustomEvent('langchange', { detail: { lang: cur, initial: !!(opts && opts.initial) } }));
}

function initial() {
  let q = null; try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  if (valid(q)) { store.set(q); return q; }
  const s = store.get(); return valid(s) ? s : 'en';
}

document.querySelectorAll('.lang [data-lang]').forEach(b => b.addEventListener('click', () => { if (b.dataset.lang !== cur) apply(b.dataset.lang); }));

window.I18N = { lang: () => cur, apply, initial, t: en => tr(String(en), cur), missing: () => missing.slice() };
})();
