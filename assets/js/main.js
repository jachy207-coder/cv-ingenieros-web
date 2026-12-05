/* ==========================================================================
   César Vallejo Ingenieros — interacción de la landing
   (No necesitas editar este archivo: los datos están en config.js
    e ingresantes.js)
   ========================================================================== */
(function () {
  "use strict";

  var CFG = window.CV_CONFIG || {};
  var SEDES = CFG.sedes || {};
  var $ = function (s, ctx) { return (ctx || document).querySelector(s); };
  var $$ = function (s, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); };

  var waLink = function (num, text) {
    return "https://wa.me/" + num + (text ? "?text=" + encodeURIComponent(text) : "");
  };
  var SALUDO = "Hola, vengo de la página web de César Vallejo Ingenieros y quisiera información sobre la Matrícula 2027.";

  /* ---------- Año del pie de página ---------- */
  var y = $("#year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Enlaces de WhatsApp desde config ---------- */
  $$("[data-wa]").forEach(function (a) {
    var sede = SEDES[a.getAttribute("data-wa")];
    if (sede && sede.whatsapp) a.href = waLink(sede.whatsapp, SALUDO);
  });

  /* ---------- Correos por sede (solo si están configurados) ---------- */
  $$("[data-mail]").forEach(function (p) {
    var sede = SEDES[p.getAttribute("data-mail")];
    if (sede && sede.correo) {
      p.innerHTML = "✉️ <a href=\"mailto:" + sede.correo + "\">" + sede.correo + "</a>";
      p.hidden = false;
    }
  });

  /* ---------- Redes sociales del pie ---------- */
  var ICONS = {
    facebook: '<path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.6V4.4a22 22 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.4H7.6V14h2.7v8h3.2Z"/>',
    instagram: '<path d="M12 7a5 5 0 1 0 5 5 5 5 0 0 0-5-5Zm0 8.2A3.2 3.2 0 1 1 15.2 12 3.2 3.2 0 0 1 12 15.2ZM17.3 5.5a1.2 1.2 0 1 0 1.2 1.2 1.2 1.2 0 0 0-1.2-1.2ZM21.9 7a6 6 0 0 0-1.6-4.2A6 6 0 0 0 16.1 1.2C14.4 1.1 9.6 1.1 7.9 1.2A6 6 0 0 0 3.7 2.8 6 6 0 0 0 2.1 7c-.1 1.7-.1 6.5 0 8.2a6 6 0 0 0 1.6 4.2 6 6 0 0 0 4.2 1.6c1.7.1 6.5.1 8.2 0a6 6 0 0 0 4.2-1.6 6 6 0 0 0 1.6-4.2c.1-1.7.1-6.5 0-8.2Zm-2.2 10a3.3 3.3 0 0 1-1.9 1.9c-1.3.5-4.4.4-5.8.4s-4.5.1-5.8-.4a3.3 3.3 0 0 1-1.9-1.9c-.5-1.3-.4-4.4-.4-5.8s-.1-4.5.4-5.8a3.3 3.3 0 0 1 1.9-1.9c1.3-.5 4.4-.4 5.8-.4s4.5-.1 5.8.4a3.3 3.3 0 0 1 1.9 1.9c.5 1.3.4 4.4.4 5.8s.1 4.5-.4 5.8Z"/>',
    tiktok: '<path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6 2.5 2.5 0 0 1 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6Z"/>',
    youtube: '<path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15V9l5.8 3-5.8 3Z"/>'
  };
  var social = $("#footerSocial");
  if (social && CFG.redes) {
    Object.keys(ICONS).forEach(function (k) {
      var url = CFG.redes[k];
      if (!url) return;
      var a = document.createElement("a");
      a.href = url; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("aria-label", k);
      a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[k] + "</svg>";
      social.appendChild(a);
    });
  }

  /* ---------- Cabecera: sombra al hacer scroll + menú móvil ---------- */
  var header = $("#header");
  var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 10); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var nav = $("#nav"), toggle = $("#navToggle");
  var closeNav = function () { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); };
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  $$("a, button", nav).forEach(function (el) { el.addEventListener("click", closeNav); });

  /* ---------- Resaltar sección activa en el menú ---------- */
  var navLinks = $$('.nav a[href^="#"]');
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(function (l) { var s = $(l.getAttribute("href")); if (s) spy.observe(s); });
  }

  /* ---------- Animación de aparición ---------- */
  var revealAll = function () { $$(".reveal").forEach(function (el) { el.classList.add("is-visible"); }); };
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else { revealAll(); }

  /* ---------- Muro de ingresantes ---------- */
  var DATA = window.CV_INGRESANTES || [];
  var UNIS = window.CV_UNIVERSIDADES || {};
  var wall = $("#ingWall"), filters = $("#ingFilters");

  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); };

  var renderWall = function (filtro) {
    wall.innerHTML = DATA
      .filter(function (d) { return !filtro || d.universidad === filtro; })
      .map(function (d) {
        return '<article class="ing">' +
          '<div class="ing__photo"><img src="' + esc(d.foto) + '" alt="' + esc(d.nombre) + ', ingresante ' + esc(d.universidad) + " " + esc(d.anio) + '" loading="lazy" width="320" height="400">' +
          '<span class="ing__uni" title="' + esc(UNIS[d.universidad] || d.universidad) + '">' + esc(d.universidad) + " " + esc(d.anio) + "</span></div>" +
          '<div class="ing__body"><h3>' + esc(d.nombre) + "</h3><p>" + esc(d.carrera) + "</p></div></article>";
      }).join("");
  };

  if (wall && filters) {
    var unis = DATA.map(function (d) { return d.universidad; }).filter(function (u, i, a) { return a.indexOf(u) === i; });
    var opts = [{ v: "", t: "Todos" }].concat(unis.map(function (u) { return { v: u, t: u }; }));
    opts.forEach(function (o, i) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = o.t; b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      if (o.v) b.title = UNIS[o.v] || o.v;
      b.addEventListener("click", function () {
        $$("button", filters).forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        renderWall(o.v);
      });
      filters.appendChild(b);
    });
    if (unis.length < 2) filters.hidden = true;
    renderWall("");
  }

  /* ---------- WhatsApp flotante (elige sede) ---------- */
  var waMenu = $("#waMenu"), waBtn = $(".wa-float__btn");
  var setWa = function (open) {
    waMenu.hidden = !open;
    waBtn.setAttribute("aria-expanded", String(open));
  };
  $$(".js-open-wa").forEach(function (b) {
    b.addEventListener("click", function (ev) { ev.stopPropagation(); setWa(waMenu.hidden); });
  });
  document.addEventListener("click", function (ev) {
    if (!waMenu.hidden && !ev.target.closest("#waFloat")) setWa(false);
  });

  /* ---------- Modal de intranet ---------- */
  var modal = $("#intranetModal");
  var lastFocus = null;
  var INTRA = CFG.intranet || {};
  var setAccess = function (el, url) {
    if (url) { el.href = url; el.target = "_blank"; el.rel = "noopener"; }
    else { el.addEventListener("click", function (e) { e.preventDefault(); $("#intranetSoon").hidden = false; }); }
  };
  setAccess($("#accessEstudiante"), INTRA.estudiante);
  setAccess($("#accessAdmin"), INTRA.administrador);

  var openModal = function () {
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    $(".modal__close", modal).focus();
  };
  var closeModal = function () {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    $("#intranetSoon").hidden = true;
    if (lastFocus) lastFocus.focus();
  };
  $$(".js-open-intranet").forEach(function (b) { b.addEventListener("click", openModal); });
  $$("[data-close]", modal).forEach(function (b) { b.addEventListener("click", closeModal); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (!modal.hidden) closeModal();
      if (!waMenu.hidden) setWa(false);
    }
  });
  // Abrir la intranet directamente con cesarvallejoingenieros.com/#intranet
  if (location.hash === "#intranet") openModal();

  /* ---------- Galería con visor ---------- */
  var lb = $("#lightbox");
  var items = $$("#gallery a");
  var idx = 0, lbLast = null;
  var showLb = function (i) {
    idx = (i + items.length) % items.length;
    var a = items[idx], img = $("img", a);
    $("#lightboxImg").src = a.getAttribute("href");
    $("#lightboxImg").alt = img.alt;
    $("#lightboxCap").textContent = img.alt;
  };
  var closeLb = function () { lb.hidden = true; document.body.classList.remove("modal-open"); if (lbLast) lbLast.focus(); };
  if (lb && items.length) {
    items.forEach(function (a, i) {
      a.addEventListener("click", function (e) {
        e.preventDefault(); lbLast = a; showLb(i);
        lb.hidden = false; document.body.classList.add("modal-open"); $(".lightbox__close", lb).focus();
      });
    });
    $(".lightbox__prev", lb).addEventListener("click", function () { showLb(idx - 1); });
    $(".lightbox__next", lb).addEventListener("click", function () { showLb(idx + 1); });
    $(".lightbox__close", lb).addEventListener("click", closeLb);
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") showLb(idx - 1);
      if (e.key === "ArrowRight") showLb(idx + 1);
    });
  }

  /* ---------- Formulario de admisión → WhatsApp ---------- */
  var form = $("#admisionForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      $$("[required]", form).forEach(function (f) {
        var bad = !f.value.trim() || (f.pattern && !new RegExp("^(?:" + f.pattern + ")$").test(f.value.trim()));
        f.classList.toggle("is-invalid", bad);
        if (bad) ok = false;
      });
      $("#formError").hidden = ok;
      if (!ok) { var first = $(".is-invalid", form); if (first) first.focus(); return; }

      var v = function (n) { return form.elements[n].value.trim(); };
      var sede = SEDES[v("sede")] || {};
      var msg = [
        "Hola, quisiera información sobre la *Matrícula 2027* 🎓",
        "",
        "• Apoderado: " + v("apoderado"),
        "• Celular: " + v("celular"),
        "• Estudiante: " + v("estudiante"),
        "• Grado 2027: " + v("grado"),
        "• Sede: " + (sede.nombre || v("sede")),
        v("procedencia") ? "• Colegio de procedencia: " + v("procedencia") : "",
        v("mensaje") ? "• Consulta: " + v("mensaje") : "",
        "",
        "(Enviado desde la web cesarvallejoingenieros.com)"
      ].filter(function (l, i, a) { return l !== "" || (a[i - 1] !== "" && i > 0); }).join("\n");

      window.open(waLink(sede.whatsapp || "51915156667", msg), "_blank", "noopener");
    });
    $$("input, select, textarea", form).forEach(function (f) {
      f.addEventListener("input", function () { f.classList.remove("is-invalid"); });
    });
  }
})();
