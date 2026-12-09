/* Folien-Steuerung und Grafik-Helfer für UNI-GrundlagenMakro.
   Bedienung: → / Leertaste = nächster Schritt, ← = zurück, Pos1/Ende = erste/letzte Folie.
   Schritte: Elemente mit data-s="n" (auch in Grafiken: "s": n) erscheinen ab Schritt n der Folie.
   Grafik: <div class="graph" data-spec='{…}'></div>, Koordinaten 0…10 (x nach rechts, y nach oben).
     x, y          Achsenbeschriftung; "ohneAchsen": true für Schemabilder
     elemente      Liste von:
       {"typ":"linie","p":[[x,y],[x,y],…],"farbe":"is|lm|z|akzent|leise","label":"IS","s":2,"gestrichelt":true}
       {"typ":"funktion","f":"10-0.8*x","von":0,"bis":10,"farbe":"lm","label":"LM"}   (f in x, JavaScript)
       {"typ":"punkt","p":[x,y],"label":"A","lot":true,"xl":"Y*","yl":"i*"}           (lot = gestrichelt zu den Achsen)
       {"typ":"pfeil","von":[x,y],"nach":[x,y]}
       {"typ":"text","p":[x,y],"t":"…"}
*/
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var B = 440, H = 320, L = 44, U = 36, O = 14, R = 62;          // Bildgröße und Ränder
  function px(x) { return L + x / 10 * (B - L - R); }
  function py(y) { return H - U - y / 10 * (H - U - O); }
  function el(name, attr, text) {
    var e = document.createElementNS(NS, name);
    for (var k in attr) { e.setAttribute(k, attr[k]); }
    if (text !== undefined) { e.textContent = text; }
    return e;
  }
  function farbe(f) { return f ? (/^#|^rgb/.test(f) ? f : "var(--" + f + ")") : "var(--text)"; }
  function pfeilspitze(svg) {
    var defs = el("defs", {});
    var m = el("marker", { id: "spitze", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "8", markerHeight: "8", orient: "auto-start-reverse" });
    m.appendChild(el("path", { d: "M0,0 L10,5 L0,10 z", style: "fill:var(--text)" }));
    defs.appendChild(m);
    svg.appendChild(defs);
  }
  function zeichne(div) {
    var spec = JSON.parse(div.getAttribute("data-spec"));
    var svg = el("svg", { viewBox: "0 0 " + B + " " + H, role: "img" });
    pfeilspitze(svg);
    if (!spec.ohneAchsen) {
      svg.appendChild(el("path", { class: "achse", d: "M" + px(0) + "," + py(10.4) + " L" + px(0) + "," + py(0) + " L" + px(10.4) + "," + py(0), "marker-start": "url(#spitze)", "marker-end": "url(#spitze)" }));
      svg.appendChild(el("text", { class: "achsentext", x: px(10.4) - 4, y: py(0) + 24, "text-anchor": "end" }, spec.x || "x"));
      svg.appendChild(el("text", { class: "achsentext", x: px(0) - 10, y: py(10.4) + 4, "text-anchor": "end" }, spec.y || "y"));
    }
    (spec.elemente || []).forEach(function (e) {
      var g = el("g", {});
      if (e.s) { g.setAttribute("data-s", e.s); }
      var c = farbe(e.farbe);
      if (e.typ === "linie" || e.typ === "funktion") {
        var p = e.p;
        if (e.typ === "funktion") {
          var f = new Function("x", "return " + e.f + ";"), von = e.von || 0, bis = e.bis === undefined ? 10 : e.bis;
          p = [];
          for (var i = 0; i <= 60; i++) { var x = von + (bis - von) * i / 60, y = f(x); if (y >= -0.2 && y <= 10.4) { p.push([x, y]); } }
        }
        var d = p.map(function (q, i) { return (i ? "L" : "M") + px(q[0]).toFixed(1) + "," + py(q[1]).toFixed(1); }).join(" ");
        g.appendChild(el("path", { class: "kurve", d: d, style: "stroke:" + c, "stroke-dasharray": e.gestrichelt ? "8 6" : "none" }));
        if (e.label) {
          var z = e.labelbei ? e.labelbei : p[p.length - 1];
          g.appendChild(el("text", { class: "label", x: px(z[0]) + 5, y: py(z[1]) - 6, style: "fill:" + c }, e.label));
        }
      } else if (e.typ === "punkt") {
        if (e.lot) {
          g.appendChild(el("path", { class: "hilfslinie", d: "M" + px(e.p[0]) + "," + py(0) + " L" + px(e.p[0]) + "," + py(e.p[1]) + " L" + px(0) + "," + py(e.p[1]) }));
          if (e.xl) { g.appendChild(el("text", { class: "wert", x: px(e.p[0]), y: py(0) + 18, "text-anchor": "middle" }, e.xl)); }
          if (e.yl) { g.appendChild(el("text", { class: "wert", x: px(0) - 6, y: py(e.p[1]) + 4, "text-anchor": "end" }, e.yl)); }
        }
        g.appendChild(el("circle", { class: "punkt", cx: px(e.p[0]), cy: py(e.p[1]), r: 5.5, style: "fill:" + c }));
        if (e.label) { g.appendChild(el("text", { class: "label", x: px(e.p[0]) + 8, y: py(e.p[1]) - 8, style: "fill:" + c }, e.label)); }
      } else if (e.typ === "pfeil") {
        g.appendChild(el("path", { class: "pfeil", d: "M" + px(e.von[0]) + "," + py(e.von[1]) + " L" + px(e.nach[0]) + "," + py(e.nach[1]), "marker-end": "url(#spitze)", style: "stroke:" + c }));
      } else if (e.typ === "text") {
        g.appendChild(el("text", { class: e.klein ? "wert" : "label", x: px(e.p[0]), y: py(e.p[1]), style: "fill:" + c, "text-anchor": e.anker || "start" }, e.t));
      }
      svg.appendChild(g);
    });
    div.appendChild(svg);
  }

  var folien, nr = 0, schritt = 0;
  function maxSchritt(f) {
    var m = 0;
    f.querySelectorAll("[data-s]").forEach(function (e) { m = Math.max(m, +e.getAttribute("data-s")); });
    return m;
  }
  function zeige(neu) {
    folien.forEach(function (f, i) { f.classList.toggle("aktiv", i === nr); });
    var f = folien[nr];
    f.querySelectorAll("[data-s]").forEach(function (e) {
      var s = +e.getAttribute("data-s");
      var war = !e.classList.contains("verdeckt");
      e.classList.toggle("verdeckt", s > schritt);
      e.classList.remove("neu");
      if (neu && s === schritt && !war && e.tagName.toLowerCase() !== "g") { void e.offsetWidth; e.classList.add("neu"); }
    });
    document.getElementById("zaehler").textContent = "Folie " + (nr + 1) + " / " + folien.length +
      (maxSchritt(f) ? " · Schritt " + schritt + " / " + maxSchritt(f) : "");
    try { history.replaceState(null, "", "#" + (nr + 1)); } catch (e) { /* eingebettet: Adresse nicht änderbar */ }
  }
  function weiter() {
    if (schritt < maxSchritt(folien[nr])) { schritt++; zeige(true); }
    else if (nr < folien.length - 1) { nr++; schritt = 0; zeige(false); window.scrollTo(0, 0); }
  }
  function zurueck() {
    if (schritt > 0) { schritt--; zeige(false); }
    else if (nr > 0) { nr--; schritt = maxSchritt(folien[nr]); zeige(false); window.scrollTo(0, 0); }
  }
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".graph[data-spec]").forEach(zeichne);
    if (window.renderMathInElement) {
      renderMathInElement(document.body, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "\\(", right: "\\)", display: false }], throwOnError: false });
    }
    folien = Array.prototype.slice.call(document.querySelectorAll("section.folie"));
    var m = location.hash.match(/^#(\d+)$/);
    if (m) { nr = Math.min(folien.length - 1, Math.max(0, +m[1] - 1)); }
    document.getElementById("vor").addEventListener("click", weiter);
    document.getElementById("zurueck").addEventListener("click", zurueck);
    document.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); weiter(); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); zurueck(); }
      else if (e.key === "Home") { nr = 0; schritt = 0; zeige(false); }
      else if (e.key === "End") { nr = folien.length - 1; schritt = maxSchritt(folien[nr]); zeige(false); }
    });
    window.addEventListener("beforeprint", function () { schritt = 99; folien.forEach(function (f) { f.querySelectorAll("[data-s]").forEach(function (e) { e.classList.remove("verdeckt"); }); }); });
    zeige(false);
  });
})();
