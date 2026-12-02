import { mkdirSync, writeFileSync, copyFileSync, cpSync } from "node:fs";
import { site, projects, bio } from "./data.mjs";
import { brands, caseFonts, casePage } from "./cases.mjs";

const ROOT = new URL("./", import.meta.url).pathname;
const OUT = ROOT + "dist/";
mkdirSync(OUT + "proyectos", { recursive: true });
copyFileSync(ROOT + "styles.css", OUT + "styles.css");
copyFileSync(ROOT + "case.css", OUT + "case.css");
for (const f of ["motion.css","motion.js"]) copyFileSync(ROOT + f, OUT + f);
cpSync(ROOT + "img", OUT + "img", { recursive: true });

// Datos visuales tomados del Figma (PORTFOLIO V3 / WEB)
const visual = {
  axis: { label: "01 / UX/UI", line: "#7768FF", bar: "#171B30", card: "axis-dashboard", hero: "axis-dashboard", heroPos: "center top",
    tags: "UX/UI / PRODUCT DESIGN / CONCEPT STUDY",
    gallery: [["axis-brandbook"], ["axis-inventario", "axis-dashboard"], ["axis-flujo"], ["axis-reposicion", "axis-registrada"]] },
  vanta: { label: "02 / BRANDING", line: "#CBFA43", bar: "#10110F", card: "vanta-campaign", hero: "vanta-campaign", heroPos: "center 30%",
    tags: "BRANDING / DIRECTION / CONCEPT STUDY",
    gallery: [["vanta-brandbook"], ["vanta-applications"], ["vanta-campaign", "vanta-mockup"]] },
  flux: { label: "03 / UX/UI", line: "#A8E6C8", bar: "#163B36", card: "flux-card", hero: "flux-hero", heroPos: "center",
    tags: "UX/UI / FINTECH / CONCEPT STUDY",
    gallery: [["flux-brandbook"], ["flux-inicio", "flux-actividad", "flux-metas", "flux-nueva", "flux-creada"], ["flux-flujo"]] },
  noir27: { label: "04 / BRANDING", line: "#BC9569", bar: "#181312", card: "noir27-campaign", hero: "noir27-campaign", heroPos: "center 45%",
    tags: "ART DIRECTION / PACKAGING / CONCEPT STUDY",
    gallery: [["noir27-brandbook"], ["noir27-applications"]] },
  forma: { label: "05 / IDENTIDAD", line: "#BA5A3D", bar: "#30332D", card: "forma-campaign", hero: "forma-campaign", heroPos: "center 55%",
    tags: "IDENTIDAD / WEB / CONCEPT STUDY",
    gallery: [["forma-brandbook"], ["forma-applications"]] },
  distorsion: { label: "06 / EXPLORACIÓN GRÁFICA", line: "#E8FB3C", bar: "#261B43", card: "distorsion-campaign", hero: "distorsion-campaign", heroPos: "center 45%",
    tags: "GRAPHIC DESIGN / CULTURE / CONCEPT STUDY",
    gallery: [["distorsion-brandbook"], ["distorsion-applications"]] },
};

const FONTS = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;500&family=IBM+Plex+Mono:wght@400;500&display=swap";
const img = (root, name, alt, cls = "", lazy = true) =>
  `<img src="${root}img/${name}.webp" alt="${alt}"${cls ? ` class="${cls}"` : ""}${lazy ? ' loading="lazy"' : ""} decoding="async">`;

const head = (title, desc, root) => `<!DOCTYPE html><html lang="es"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">
<meta property="og:image" content="${root}img/vanta-campaign.webp"><meta name="theme-color" content="#111112">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23111112'/%3E%3Ctext x='12' y='46' font-family='Arial' font-weight='700' font-size='40' fill='%23EFEEE8'%3EB.%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FONTS}" rel="stylesheet"><link rel="stylesheet" href="${root}styles.css"><link rel="stylesheet" href="${root}motion.css"><script>document.documentElement.classList.add("js")</script></head>`;

const nav = (root, right) => `<header class="nav"><a class="logo" href="${root}">B.</a>
${right ? `<span class="mono nav-right">${right}</span>` : `<button class="menu-btn mono" aria-expanded="false" aria-controls="menu">MENÚ</button>
<nav id="menu"><a href="${root}#proyectos">Proyectos</a><a href="${root}#servicios">Servicios</a><a href="${root}#sobre-mi">Sobre mí</a><a href="${root}#contacto">Contacto</a></nav>`}</header>`;

const foot = `<footer class="foot mono">B. / PORTFOLIO 2026</footer>
<script src="/motion.js" defer></script>
<script>const b=document.querySelector('.menu-btn'),n=document.getElementById('menu');if(b){b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'CERRAR':'MENÚ'});n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{n.classList.remove('open');b.textContent='MENÚ'}))}</script>
</body></html>`;

const card = (p) => {
  const v = visual[p.slug];
  return `<a class="card" href="proyectos/${p.slug}.html" style="--bar:${v.bar};--line:${v.line}">
  <div class="card-img card-${p.slug}">${img("", v.card, `${p.name} — ${p.category}`)}</div>
  <div class="card-bar"><span class="mono">${v.label}</span><b>${p.name}</b><i></i></div></a>`;
};

const contactBtn = site.email
  ? `<a class="btn btn-light" href="mailto:${site.email}">${site.email}</a>`
  : "";

const home = `${head(site.title, site.description, "")}<body>
<div class="wrap">${nav("")}
<section class="hero">
  <div class="hero-text">
    <span class="mono muted" data-reveal>DISEÑO GRÁFICO + UX/UI / MONTEVIDEO</span>
    <h1 class="lines"><span class="line"><span>Diseño visual</span></span><span class="line"><span>para marcas y</span></span><span class="line"><span>productos digitales.</span></span></h1>
    <p data-reveal style="--d:350ms">Identidad visual y UX/UI con criterio de negocio.<br>Para marcas, empresas, agencias y equipos de producto.</p>
    <div class="cta" data-reveal style="--d:450ms"><a class="btn btn-acc" href="#proyectos">Ver proyectos</a><a class="link" href="#contacto">Hablemos</a></div>
  </div>
  <div class="hero-collage">
    <div class="c1">${img("", "vanta-campaign", "VANTA — campaña", "", false)}</div>
    <div class="c2">${img("", "noir27-campaign", "NOIR/27 — frasco", "", false)}</div>
    <div class="c3">${img("", "forma-campaign", "FORMA — Casa Umbral", "", false)}</div>
  </div>
</section>
<div class="marquee" aria-hidden="true"><div class="marquee-track">${(() => { const items = ["Identidad visual","Branding","UX/UI","Diseño web","Dirección de arte","AXIS","VANTA","FLUX","NOIR/27","FORMA","DISTORSIÓN"]; const row = items.map((t) => `<span>${t}</span><span class="dot">/</span>`).join(""); return row + row; })()}</div></div>

<section class="work" id="proyectos">
  <div class="row-head" data-reveal><h2>Proyectos seleccionados</h2></div>
  <div class="prep" data-reveal>
    <span class="mono muted">PROYECTOS PRIORITARIOS / CASOS EN PREPARACIÓN</span>
    <div class="prep-grid"><div><b>KROMA</b><span>Identidad y dirección creativa</span></div><div><b>Phone Haus</b><span>Alcance UX y comercio digital</span></div></div>
    <span class="mono muted">PENDIENTE INCORPORAR EVIDENCIA ORIGINAL</span>
  </div>
  <span class="mono muted sub">EXPLORACIONES CONCEPTUALES</span>
  <div class="grid" data-stagger="70">${projects.map(card).join("")}</div>
</section>

<section class="services" id="servicios">
  <h2 data-reveal>Servicios de diseño</h2>
  <ul data-reveal style="--d:120ms"><li>Identidad visual y branding</li><li>UX/UI y producto digital</li><li>Diseño web y dirección de arte</li></ul>
</section>

<section class="about" id="sobre-mi">
  <div data-reveal><span class="mono muted">SOBRE MÍ / DISEÑO + NEGOCIO</span><h2>Entender antes<br>de diseñar.</h2></div>
  <div data-reveal style="--d:120ms"><p>Combino mi experiencia comercial en software B2B con una práctica de diseño gráfico y UX/UI. Me interesa transformar necesidades de negocio en identidades visuales claras, sistemas gráficos coherentes y experiencias digitales que sean comprensibles, útiles y tengan carácter propio.</p>
  <span class="mono muted">PROYECTOS CONCEPTUALES DESARROLLADOS CON ASISTENCIA DE IA.</span></div>
</section>

<section class="contact" id="contacto">
  <h2 class="lines"><span class="line"><span>Hablemos de</span></span><span class="line"><span>tu proyecto.</span></span></h2>
  <div><span class="mono">DISPONIBLE PARA PROYECTOS</span><p>Montevideo / Uruguay</p>${contactBtn}</div>
</section>
${foot.replace("</footer>", "</footer>").replace('<footer class="foot mono">', '<footer class="foot mono">')}`.replace("<div class=\"wrap\">", "<div class=\"wrap\">").replace(foot, `</div>${foot}`);
writeFileSync(OUT + "index.html", home);

projects.forEach((p, i) => {
  const next = projects[(i + 1) % projects.length];
  const h = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.name} — ${p.title} · B. Portfolio</title><meta name="description" content="${p.lead}">
<meta property="og:title" content="${p.name} — ${p.title}"><meta property="og:description" content="${p.lead}"><meta name="theme-color" content="${brands[p.slug].bg}">
<link rel="icon" href="../img/${brands[p.slug].iso}.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${caseFonts}" rel="stylesheet"><link rel="stylesheet" href="../case.css"><link rel="stylesheet" href="../motion.css"><script>document.documentElement.classList.add("js")</script></head>`;
  writeFileSync(OUT + `proyectos/${p.slug}.html`, casePage(p, next, h, p.type.name));
});

writeFileSync(OUT + "404.html", `${head("Página no encontrada · B.", site.description, "/")}<body><div class="wrap">${nav("/")}<section class="contact"><h2>Esta página<br>no existe.</h2><div><a class="btn btn-light" href="/">Volver al inicio</a></div></section></div>${foot}`);
console.log("ok");
