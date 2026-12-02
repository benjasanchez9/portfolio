// Motion — revelados al hacer scroll, letras del nombre de marca y visor de imágenes
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Nombre de marca letra por letra
  document.querySelectorAll(".cword").forEach(function (el) {
    var t = el.textContent;
    el.setAttribute("aria-label", t);
    el.innerHTML = Array.from(t).map(function (c, i) {
      return '<span class="ch" aria-hidden="true" style="--d:' + (120 + i * 45) + 'ms">' + (c === " " ? "&nbsp;" : c) + "</span>";
    }).join("");
  });

  // Escalonado de grupos (tarjetas, filas, bloques)
  document.querySelectorAll("[data-stagger]").forEach(function (group) {
    var step = parseInt(group.getAttribute("data-stagger"), 10) || 60;
    Array.from(group.children).forEach(function (child, i) {
      if (!child.hasAttribute("data-reveal")) child.setAttribute("data-reveal", "");
      child.style.setProperty("--d", Math.min(i * step, 400) + "ms");
    });
  });
  document.querySelectorAll(".lines").forEach(function (el) {
    el.querySelectorAll(".line>span").forEach(function (s, i) { s.style.setProperty("--d", i * 70 + "ms"); });
  });
  document.querySelectorAll(".hero-collage>div").forEach(function (d, i) { d.style.setProperty("--d", 250 + i * 120 + "ms"); });

  var targets = document.querySelectorAll("[data-reveal],.lines,.hero-collage,.chero,.cbig");
  if (!("IntersectionObserver" in window)) {
    targets.forEach(function (t) { t.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach(function (t) { io.observe(t); });
  }

  // Visor de imágenes de la galería
  var gal = document.querySelector(".cgal");
  if (gal) {
    var lb = document.createElement("div");
    lb.className = "lb";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Imagen ampliada");
    lb.innerHTML = '<button type="button" aria-label="Cerrar">✕</button><img alt="">';
    document.body.appendChild(lb);
    var img = lb.querySelector("img"), btn = lb.querySelector("button"), last = null;
    var close = function () { lb.classList.remove("open"); document.documentElement.style.overflow = ""; if (last) last.focus(); };
    gal.querySelectorAll("figure").forEach(function (f) {
      f.tabIndex = 0;
      f.setAttribute("role", "button");
      var src = f.querySelector("img");
      f.setAttribute("aria-label", "Ampliar " + src.alt);
      var open = function () {
        last = f; img.src = src.currentSrc || src.src; img.alt = src.alt;
        lb.classList.add("open"); document.documentElement.style.overflow = "hidden"; btn.focus();
      };
      f.addEventListener("click", open);
      f.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target === img || e.target === btn) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && lb.classList.contains("open")) close(); });
  }
})();
