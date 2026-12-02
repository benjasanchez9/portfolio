import { story } from "./story.mjs";
// Páginas de caso con la identidad de cada marca (según sus brand books del Figma)
export const brands = {
  axis: {
    bg: "#171B30", fg: "#EFF1FA", acc: "#7768FF", alt: "#2A314A", light: "#EFF1FA", dark: "#171B30",
    font: "'Inter', sans-serif", w: 800, upper: false, radius: "14px",
    iso: "axis-iso-7768ff", isoLight: "axis-iso-7768ff",
    wordmark: "AXIS", sector: "OPERACIONES / B2B SOFTWARE",
    heroImg: "axis-dashboard", heroFit: "contain",
    big: ["Datos que se convierten", "en decisiones."], slogans: ["Menos fricción. Más control.", "Tu operación. Un solo lugar.", "De la alerta a la resolución."],
    gallery: [["axis-brandbook"], ["axis-inventario", "axis-dashboard"], ["axis-flujo"], ["axis-reposicion", "axis-registrada"]],
  },
  vanta: {
    bg: "#10110F", fg: "#F0EEE5", acc: "#CBFA43", alt: "#363A34", light: "#F0EEE5", dark: "#10110F",
    font: "'Space Grotesk', sans-serif", w: 700, upper: true, radius: "0px",
    iso: "vanta-iso-f0eee5", isoLight: "vanta-iso-10110f",
    wordmark: "VANTA", sector: "INDUMENTARIA INDEPENDIENTE / FW 26",
    heroImg: "vanta-campaign", heroFit: "cover", heroPos: "center 30%",
    big: ["Not made", "to fit."], slogans: ["Uniform for the undefined.", "Identity is not a uniform.", "Dress outside the system."],
    gallery: [["vanta-brandbook"], ["vanta-applications"], ["vanta-campaign", "vanta-mockup"]],
    apps: "Del feed a la calle.",
  },
  flux: {
    bg: "#F4F9F3", fg: "#163B36", acc: "#A8E6C8", alt: "#D9E9DC", light: "#F4F9F3", dark: "#163B36",
    font: "'Manrope', sans-serif", w: 800, upper: false, radius: "28px",
    iso: "flux-iso-163b36", isoLight: "flux-iso-f4f9f3",
    wordmark: "flux", sector: "FINANZAS PERSONALES / APP CONCEPT",
    heroImg: "flux-hero", heroFit: "cover",
    big: ["Tu dinero,", "en perspectiva."], slogans: ["Tu dinero. Tu ritmo.", "Pequeños pasos. Grandes metas.", "Menos ruido. Más claridad."],
    gallery: [["flux-brandbook"], ["flux-inicio", "flux-actividad", "flux-metas", "flux-nueva", "flux-creada"], ["flux-flujo"]],
  },
  noir27: {
    bg: "#181312", fg: "#E9D8C0", acc: "#BC9569", alt: "#392C27", light: "#E9D8C0", dark: "#181312",
    font: "'Bodoni Moda', serif", w: 400, upper: false, radius: "0px",
    iso: "noir27-iso-bc9569", isoLight: "noir27-iso-bc9569",
    wordmark: "NOIR/27", sector: "EAU DE PARFUM / 50 ML",
    heroImg: "noir27-campaign", heroFit: "cover", heroPos: "center 45%",
    big: ["Lo que no se ve", "permanece."], slogans: ["La belleza de lo invisible.", "Une mémoire sans mots.", "Ámbar. Humo. Madera."],
    gallery: [["noir27-brandbook"], ["noir27-applications"]],
  },
  forma: {
    bg: "#F1EDE3", fg: "#30332D", acc: "#BA5A3D", alt: "#C8C1B1", light: "#F1EDE3", dark: "#30332D",
    font: "'Space Grotesk', sans-serif", w: 500, upper: false, radius: "0px",
    iso: "forma-iso-30332d", isoLight: "forma-iso-f1ede3",
    wordmark: "forma", sector: "ARQUITECTURA CONTEMPORÁNEA / ESTUDIO",
    heroImg: "forma-campaign", heroFit: "cover", heroPos: "center 60%",
    big: ["Espacios para", "habitar."], slogans: ["La luz también es material.", "Habitar el vacío.", "Materia, luz y el acto de habitar."],
    gallery: [["forma-brandbook"], ["forma-applications"]],
    apps: "Del feed al espacio.",
  },
  distorsion: {
    bg: "#261B43", fg: "#F7F4EC", acc: "#E8FB3C", alt: "#E34E9A", light: "#F7F4EC", dark: "#261B43",
    font: "'Oswald', sans-serif", w: 700, upper: true, radius: "0px",
    iso: "distorsion-iso-e8fb3c", isoLight: "distorsion-iso-261b43",
    wordmark: "DISTORSIÓN", sector: "CULTURA / SONIDO / INTERFERENCIA",
    heroImg: "distorsion-campaign", heroFit: "cover", heroPos: "center 45%",
    big: ["Noise is", "not a crime."], slogans: ["El ruido también es lenguaje.", "3 actos. 1 frecuencia.", "Subí el volumen."],
    gallery: [["distorsion-brandbook"], ["distorsion-applications"]],
    apps: "Del feed a la puerta.",
  },
};

export const caseFonts =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;800&family=IBM+Plex+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;700&family=Manrope:wght@400;500;800&family=Bodoni+Moda:ital,wght@0,400;1,400&family=Oswald:wght@400;700&display=swap";

const esc = (s) => s;

function appsSection(p, b) {
  const f = (k, cap) => `<figure data-reveal="clip"><img src="../img/${p.slug}-${k}.webp" alt="${p.name} — ${cap}" loading="lazy" decoding="async"><figcaption>${cap}</figcaption></figure>`;
  return `<section class="capp">
  <div class="capp-h" data-stagger="90"><span class="cmono">Aplicaciones / Redes sociales + cartelería</span><h2 class="cdisplay">${b.apps}</h2><p>El sistema llevado a Instagram (post, carrusel y stories), LinkedIn, afiche 50×70 y roll-up para punto de venta.</p></div>
  <div class="capp-g capp-3">${f("mock-story", "Instagram Story")}${f("mock-poster", "Afiche 50×70")}${f("mock-pos", "Roll-up punto de venta")}</div>
  <span class="cmono capp-l">Instagram — post + carrusel</span>
  <div class="capp-g capp-4">${f("ig-post", "Post 4:5")}${f("carousel-1", "Carrusel 01")}${f("carousel-2", "Carrusel 02")}${f("carousel-3", "Carrusel 03")}</div>
  <span class="cmono capp-l">LinkedIn + piezas planas</span>
  <div class="capp-g capp-1">${f("linkedin-banner", "LinkedIn — banner de página")}</div>
  <div class="capp-g capp-4 capp-flat">${f("linkedin-post", "LinkedIn — post 1:1")}${f("story", "Story — diseño")}${f("poster", "Afiche — diseño")}${f("pos", "Roll-up — diseño")}</div>
</section>`;
}

export function casePage(p, next, head, typeName) {
  const b = brands[p.slug];
  const vars = `--bg:${b.bg};--fg:${b.fg};--acc:${b.acc};--alt:${b.alt};--light:${b.light};--dark:${b.dark};--bf:${b.font};--bw:${b.w};--bt:${b.upper ? "uppercase" : "none"};--r:${b.radius}`;
  const im = (n, alt, lazy = true) => `<img src="../img/${n}.webp" alt="${alt}"${lazy ? ' loading="lazy"' : ""} decoding="async">`;
  const gal = b.gallery
    .map((row) => `<div class="cg cg${row.length}">${row.map((n) => `<figure data-reveal="clip">${im(n, `${p.name} — ${n.split("-").slice(1).join(" ")}`)}</figure>`).join("")}</div>`)
    .join("");
  return `${head}<body class="case b-${p.slug}" style="${vars}">
<div class="cprogress" aria-hidden="true"></div>
<header class="cbar"><a href="../" class="cback">B.</a><span class="cmono">WORK / ${p.num} — ${p.name}</span><a href="../#proyectos" class="cmono clink">Todos los proyectos</a></header>

<section class="chero">
  <div class="chero-id">
    <img class="ciso" src="../img/${b.iso}.png" alt="Isotipo ${p.name}">
    <h1 class="cword">${b.wordmark}</h1>
    <span class="cmono">${b.sector}</span>
  </div>
  <div class="chero-media fit-${b.heroFit}">${im(b.heroImg, p.name, false).replace("<img", `<img style="object-position:${b.heroPos || "center"}"`)}</div>
</section>

<section class="cintro" data-stagger="90">
  <span class="cmono">${p.category} · 2026</span>
  <h2 class="cdisplay">${p.title}</h2>
  <p>${p.lead}</p>
</section>

<section class="cinfo cstory" data-stagger="90">
  <div class="ci"><span class="cmono">01 / La necesidad</span><p>${story[p.slug].need}</p></div>
  <div class="ci"><span class="cmono">02 / El estudio</span><p>${story[p.slug].study}</p></div>
  <div class="ci"><span class="cmono">03 / La solución</span><p>${story[p.slug].solution}</p></div>
</section>

<section class="cbig"><p class="cdisplay">${b.big[0]}<br><span>${b.big[1]}</span></p></section>

<section class="cid">
  <div class="cid-mark" data-reveal><img src="../img/${b.isoLight}.png" alt=""><p>${p.mark}</p></div>
  <div class="cid-side" data-reveal style="--d:120ms">
    <div class="cpal">${[b.bg, b.fg, b.acc, b.alt].map((c) => `<div style="background:${c}"><span>${c}</span></div>`).join("")}</div>
    <div class="ctype"><span class="cdisplay">Aa Bb Cc 0123</span><span class="cmono">${typeName}</span></div>
  </div>
</section>

<section class="cdec" data-stagger="120">
  <div><span class="cmono">Decisiones de diseño</span><ol>${p.decisions.map((d, k) => `<li><span class="cmono">0${k + 1}</span>${d}</li>`).join("")}</ol></div>
  <div class="cdec-r">
    ${p.flow ? `<span class="cmono">Recorrido principal</span><div class="cflow">${p.flow.map((f, k) => `<div><span class="cmono">0${k + 1}</span>${f}</div>`).join("")}</div>` : ""}
    <span class="cmono">Disciplinas</span><p>${p.disciplines}</p>
  </div>
</section>

<section class="cgal">${gal}</section>

${b.apps ? appsSection(p, b) : ""}

<section class="cslog" data-stagger="110">${b.slogans.map((s) => `<p class="cdisplay">${s}</p>`).join("")}</section>

<section class="cres" data-reveal><span class="cmono">Entregables</span><p>${story[p.slug].outcome}</p></section>

<a class="cnext" href="${next.slug}.html"><span class="cmono">Siguiente proyecto</span><b>${next.name} →</b></a>
<footer class="cfoot cmono"><a href="../">B. / Portfolio 2026</a><span>Diseño gráfico + UX/UI · Montevideo</span></footer>
<script src="../motion.js" defer></script>
</body></html>`;
}
