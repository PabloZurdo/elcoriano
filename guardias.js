window.GUARDIAS = {"fuente": "Colegio Oficial de Farmacéuticos de Sevilla", "fuente_url": "https://www.farmaceuticosdesevilla.es/ciudadanos/utilidades/localizador-de-farmacias/", "pdf": "https://servicios.farmaceuticosdesevilla.es/images/farmaciasguardia/T4/Aljarafe.pdf", "horario": {"dia": "9.30 a 22.00", "noche": "22.00 a 9.30"}, "actualizado": "2026-11-28", "dias": {"2026-11-28": {"dia": [{"dir": "Avd. Andalucía, 85", "tel": "954770068"}, {"dir": "Carretero, 178", "tel": "954771143"}], "noche": [{"dir": "Blanca Paloma, 9A", "tel": "954770682"}]}, "2026-11-29": {"dia": [{"dir": "Avd. Andalucía, 85", "tel": "954770068"}, {"dir": "Carretero, 178", "tel": "954771143"}], "noche": [{"dir": "Carretero, 178", "tel": "954771143"}]}, "2026-11-30": {"dia": [{"dir": "Avd. Andalucía, 85", "tel": "954770068"}, {"dir": "Carretero, 178", "tel": "954771143"}, {"dir": "Av. Primero de Mayo, 104", "tel": "954770479"}], "noche": [{"dir": "Av. Primero de Mayo, 104", "tel": "954770479"}]}, "2026-12-01": {"dia": [{"dir": "Avd. Andalucía, 85", "tel": "954770068"}, {"dir": "Carretero, 178", "tel": "954771143"}], "noche": [{"dir": "Avd. Andalucía, 85", "tel": "954770068"}]}, "2026-12-02": {"dia": [{"dir": "Avd. Andalucía, 85", "tel": "954770068"}, {"dir": "Carretero, 178", "tel": "954771143"}, {"dir": "Cantalobos, 8", "tel": "954778722"}], "noche": [{"dir": "Cantalobos, 8", "tel": "954778722"}]}, "2026-12-03": {"dia": [{"dir": "Avd. Andalucía, 85", "tel": "954770068"}, {"dir": "Carretero, 178", "tel": "954771143"}], "noche": [{"dir": "Cervantes, 70", "tel": "954770934"}]}, "2026-12-04": {"dia": [{"dir": "Zurbaran, 12", "tel": "954770170"}, {"dir": "Avd. Andalucía, 85", "tel": "954770068"}, {"dir": "Carretero, 178", "tel": "954771143"}], "noche": [{"dir": "Zurbaran, 12", "tel": "954770170"}]}, "2026-12-05": {"dia": [{"dir": "Avd. Andalucía, 85", "tel": "954770068"}, {"dir": "Carretero, 1", "tel": "954770069"}, {"dir": "Carretero, 178", "tel": "954771143"}], "noche": [{"dir": "Carretero, 1", "tel": "954770069"}]}}};
/*D29DATA*/window.D29DATA = {"actualizado":"2026-11-29T19:28:39+00:00","fuente":"Ministerio del Interior","ambitos":{"41":{"nombre":"Sevilla","censo":1563228,"mesas":2625,"avances":[{"hora":"14:00","pct":45.12,"pct23":42.77},{"hora":"18:00","pct":69.18,"pct23":53.33}],"escrutinio":null},"41004":{"nombre":"Alcalá de Guadaíra","censo":62454,"mesas":107,"avances":[{"hora":"14:00","pct":44.81,"pct23":42.26},{"hora":"18:00","pct":67.12,"pct23":51.58}],"escrutinio":null},"41034":{"nombre":"Coria del Río","censo":24795,"mesas":40,"avances":[{"hora":"14:00","pct":42.3,"pct23":39.03},{"hora":"18:00","pct":65.38,"pct23":49.46}],"escrutinio":null},"es":{"nombre":"España","censo":35953542,"mesas":61033,"avances":[{"hora":"14:00","pct":45.73,"pct23":40.48},{"hora":"18:00","pct":68.15,"pct23":53.13}],"escrutinio":null}},"sondeos":[{"empresa":"Sigma Dos","medio":"RTVE y FORTA","hora":"20:00","partidos":[{"s":"PP","min":129,"max":134,"pct":32.2},{"s":"PSOE","min":119,"max":124,"pct":28.8},{"s":"Vox","min":44,"max":48,"pct":16.2},{"s":"Frente Amplio","min":10,"max":11,"pct":5.7},{"s":"ERC","min":9,"max":10},{"s":"EH Bildu","min":7,"max":8},{"s":"Junts","min":4,"max":5},{"s":"Adelante Andalucía","min":4,"max":5},{"s":"Compromís","min":4,"max":4},{"s":"PNV","min":2,"max":3},{"s":"UPN-PP","min":2,"max":2},{"s":"BNG","min":2,"max":2},{"s":"CC","min":1,"max":1},{"s":"Unidad del Pueblo Canario","min":1,"max":1},{"s":"Podemos","min":0,"max":0,"pct":0.7}],"nota":"Otros sondeos de las 20:00: SocioMétrica (El Español) da al PP entre 131 y 141 escaños, al PSOE entre 111 y 120 y a Vox entre 48 y 57; SW Demoscopia sitúa al PSOE como primera fuerza, con entre 132 y 138."}]};/*D29FIN*/
/* D29 · Directo 29N (añadido el 29/11/2026; se puede quitar a partir del 1/12). Módulo en vivo con datos del Ministerio del Interior
   en las piezas 29n-escrutinio-directo y 29n-participacion-*. Los datos van en window.D29DATA, entre las marcas D29DATA y D29FIN,
   y los actualiza otra sesión cada 5 minutos. Las tareas que toquen guardias.js deben dejar este bloque como está. */
(function () {
  var MUNI = /coriano/i.test(location.hostname + document.title) ? "41034" : "41004";
  var DATA = window.D29DATA || null, LAST = DATA ? 1 : 0;
  var CSS = ".d29w{font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;color:var(--ink,#1a1a1a);margin:8px 0 26px;max-width:100%}" +
    ".d29w *{box-sizing:border-box}.d29-live{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;font-size:13px;padding:10px 12px;border:1px solid var(--rule,#e3ded6);border-radius:6px;background:var(--band,#faf8f4)}" +
    ".d29-dot{width:9px;height:9px;border-radius:50%;background:#d0021b;box-shadow:0 0 0 3px rgba(208,2,27,.18);animation:d29p 1.6s infinite}@keyframes d29p{50%{opacity:.35}}" +
    ".d29-live b{letter-spacing:.06em}.d29-prog{flex:1 1 160px;height:6px;border-radius:3px;background:var(--rule,#e9e4dc);overflow:hidden;min-width:120px}.d29-prog i{display:block;height:100%;background:var(--ink,#1a1a1a);border-radius:3px}" +
    ".d29-sec{margin-top:22px}.d29-h{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin:0 0 4px}.d29-note{font-size:12.5px;color:var(--muted,#6b665e);margin:2px 0 10px;line-height:1.4}" +
    ".d29-row{display:grid;grid-template-columns:118px 1fr 64px;align-items:center;gap:8px;font-size:13.5px;padding:4px 0}.d29-row .d29-lab{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.d29-row .d29-num{text-align:right;font-variant-numeric:tabular-nums}" +
    ".d29-bar{position:relative;height:12px}.d29-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:0 4px 4px 0;min-width:2px}.d29-bar i.d29-ant{top:auto;height:4px;bottom:-6px;background:var(--muted,#b9b3aa)}" +
    ".d29-res{display:grid;grid-template-columns:minmax(90px,1.3fr) 2.2fr 58px 46px;align-items:center;gap:6px 8px;font-size:13.5px}.d29-res .d29-hd{font-size:11px;color:var(--muted,#6b665e);text-transform:uppercase;letter-spacing:.05em}" +
    ".d29-res .d29-num{white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums}.d29-res .d29-sub{display:block;font-size:11.5px;color:var(--muted,#6b665e);font-weight:400}.d29-sw{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px;vertical-align:-1px}" +
    ".d29w{--d29c:var(--river,var(--kicker,#1d4f91));--d29t:color-mix(in srgb,var(--d29c) 40%,var(--paper,#fff));--d29up:#1b7a3a;--d29dn:#b3261e}:root[data-theme=dark] .d29w{--d29up:#4cc492;--d29dn:#f08a80}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .d29w{--d29up:#4cc492;--d29dn:#f08a80}}.d29-up{color:var(--d29up)}.d29-dn{color:var(--d29dn)}.d29-strip{display:flex;height:26px;gap:2px;margin:8px 0 4px;position:relative}.d29-strip i{height:100%;color:#fff;position:relative;overflow:hidden}.d29-in{position:absolute;left:6px;top:50%;transform:translateY(-50%);font-size:11px;white-space:nowrap;font-weight:700}.d29-strip i:first-child{border-radius:4px 0 0 4px}.d29-strip i:last-child{border-radius:0 4px 4px 0}" +
    ".d29-maj{position:absolute;left:50.28%;top:-5px;bottom:-5px;border-left:2px dashed var(--ink,#1a1a1a)}.d29-leg{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:12.5px;margin-top:6px}" +
    ".d29-rng{position:relative;height:14px;background:repeating-linear-gradient(90deg,transparent 0 calc(25% - 1px),var(--rule,#ece7df) calc(25% - 1px) 25%)}.d29-rng i{position:absolute;top:2px;bottom:2px;border-radius:4px;min-width:6px}" +
    ".d29-wait{font-size:14px;padding:14px;border:1px dashed var(--rule,#cfc8bd);border-radius:6px;color:var(--muted,#6b665e)}.d29-src{font-size:11.5px;color:var(--muted,#6b665e);margin-top:14px}" +
    "@media (max-width:560px){.d29-row{grid-template-columns:82px 1fr 58px;font-size:13px}.d29-res{grid-template-columns:minmax(84px,1.2fr) 1fr 60px 42px;gap:6px;font-size:12.5px}.d29-res .d29-sub{font-size:11px}}";

  function color(s) { return "var(--d29c)"; }
  function f(n, d) { return n == null || isNaN(n) ? "–" : Number(n).toLocaleString("es-ES", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function hora(iso) { try { return new Date(iso).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" }); } catch (e) { return ""; } }

  function live(a) {
    var e = a && a.escrutinio, p = e ? e.pct : 0;
    if (!e) return "<div class='d29-live' role='status'><span class='d29-dot' aria-hidden='true'></span><b>EN DIRECTO</b><span>Ministerio del Interior · actualizado a las " + hora(DATA.actualizado) + "</span><span>El escrutinio empieza a difundirse a las 21:00</span></div>";
    return "<div class='d29-live' role='status'><span class='d29-dot' aria-hidden='true'></span><b>EN DIRECTO</b><span>Ministerio del Interior · actualizado a las " + hora(DATA.actualizado) + "</span>" +
      "<span class='d29-prog' title='Mesas escrutadas: " + f(p, 2) + " %'><i style='width:" + Math.min(100, p) + "%'></i></span><span><b>" + f(p, 2) + " %</b> escrutado</span></div>";
  }
  function particip(a, nombre) {
    var rows = (a.avances || []).map(function (v) {
      return "<div class='d29-row' title='" + v.hora + ": " + f(v.pct, 2) + " % en 2026 y " + f(v.pct23, 2) + " % en 2023'><span class='d29-lab'>A las " + v.hora + "</span><span class='d29-bar'><i style='width:" + v.pct + "%;background:var(--d29c)'></i><i class='d29-ant' style='width:" + v.pct23 + "%'></i></span><span class='d29-num'><b>" + f(v.pct, 2) + " %</b></span></div>";
    });
    var e = a.escrutinio;
    if (e && e.participacion != null) rows.push("<div class='d29-row' title='Participación con el " + f(e.pct, 2) + " % escrutado'><span class='d29-lab'>Escrutinio</span><span class='d29-bar'><i style='width:" + e.participacion + "%;background:var(--d29c)'></i>" + (e.participacion23 != null ? "<i class='d29-ant' style='width:" + e.participacion23 + "%'></i>" : "") + "</span><span class='d29-num'><b>" + f(e.participacion, 2) + " %</b></span></div>");
    return "<div class='d29-sec'><div class='d29-h'>Participación en " + esc(nombre) + "</div><div class='d29-note'>Barra: 2026. Línea gris: elecciones generales de julio de 2023 a la misma hora.</div>" + rows.join("") + "</div>";
  }
  function resultados(a, nombre, conEsc) {
    var e = a.escrutinio;
    if (!e || !e.partidos || !e.partidos.length) return "<div class='d29-sec'><div class='d29-h'>Resultados en " + esc(nombre) + "</div><div class='d29-wait'>Interior empieza a difundir el escrutinio a las 21:00, cuando cierran los colegios de Canarias. Este módulo se actualiza solo.</div></div>";
    var ps = e.partidos.filter(function (x) { return x.pct >= 1 || x.esc > 0; }).slice(0, 12), max = Math.max.apply(null, ps.map(function (x) { return x.pct; })) || 1;
    var h = "<div class='d29-res'><span class='d29-hd'>Candidatura</span><span class='d29-hd'>% de votos</span><span class='d29-hd d29-num'>Votos</span><span class='d29-hd d29-num'>" + (conEsc ? "Esc." : "± pts") + "</span>";
    ps.forEach(function (x) {
      var d = x.pct23 != null ? x.pct - x.pct23 : null, dl = d == null ? "sin dato de 2023" : (d >= 0 ? "+" : "−") + f(Math.abs(d), 1) + " pts";
      var de = x.esc23 != null ? x.esc - x.esc23 : null;
      h += "<span class='d29-lab' title='" + esc(x.n || x.s) + "'><span class='d29-sw' style='background:" + color(x.s) + "'></span><b>" + esc(x.s) + "</b><span class='d29-sub'>" + (d == null ? dl : dl + " vs 2023") + "</span></span>" +
        "<span class='d29-bar' title='" + esc(x.s) + ": " + f(x.pct, 2) + " %'><i style='width:" + (x.pct / max * 100) + "%;background:" + color(x.s) + "'></i></span>" +
        "<span class='d29-num'>" + f(x.pct, 1) + " %<span class='d29-sub'>" + f(x.votos) + "</span></span>" +
        "<span class='d29-num'>" + (conEsc ? "<b>" + f(x.esc) + "</b>" + (de == null ? "" : "<span class='d29-sub " + (de > 0 ? "d29-up" : de < 0 ? "d29-dn" : "") + "'>" + (de > 0 ? "+" : de < 0 ? "−" : "=") + (de ? Math.abs(de) : "") + "</span>") : "<span class='" + (d > 0 ? "d29-up" : d < 0 ? "d29-dn" : "") + "'>" + (d == null ? "–" : (d >= 0 ? "+" : "−") + f(Math.abs(d), 1)) + "</span>") + "</span>";
    });
    h += "</div><div class='d29-note' style='margin-top:10px'>Votantes: " + f(e.votantes) + " · Abstención: " + f(e.abstencion, 2) + " % · Votos en blanco: " + f(e.blancos, 2) + " % · Nulos: " + f(e.nulos, 2) + " %</div>";
    return "<div class='d29-sec'><div class='d29-h'>Resultados en " + esc(nombre) + "</div><div class='d29-note'>Escrutinio provisional del Congreso con el " + f(e.pct, 2) + " % de las mesas contadas.</div>" + h + "</div>";
  }
  function hemiciclo(a, nombre, total, mayoria) {
    var e = a.escrutinio; if (!e || !e.partidos) return "";
    var ps = e.partidos.filter(function (x) { return x.esc > 0; }); if (!ps.length) return "";
    var op = function (i) { return i % 2 ? ";background:var(--d29t);color:var(--ink,#111)" : ""; };
    var seg = ps.map(function (x, i) { return "<i title='" + esc(x.s) + ": " + x.esc + " escaños' style='flex:" + x.esc + ";background:var(--d29c)" + op(i) + "'>" + (x.esc / total > .06 ? "<b class='d29-in'>" + esc(x.s) + " " + x.esc + "</b>" : "") + "</i>"; }).join("");
    var leg = ps.map(function (x, i) { return "<span><span class='d29-sw' style='background:var(--d29c)" + op(i) + "'></span>" + esc(x.s) + " <b>" + x.esc + "</b></span>"; }).join("");
    return "<div class='d29-sec'><div class='d29-h'>Reparto de escaños · " + esc(nombre) + "</div><div class='d29-note'>" + total + " escaños" + (mayoria ? "; la línea marca la mayoría absoluta (" + mayoria + ")" : "") + ". Reparto provisional según avanza el escrutinio.</div>" +
      "<div class='d29-strip'>" + seg + (mayoria ? "<span class='d29-maj' aria-hidden='true'></span>" : "") + "</div><div class='d29-leg'>" + leg + "</div></div>";
  }
  function sondeos() {
    var S = DATA.sondeos || []; if (!S.length) return "";
    return S.map(function (s) {
      var rows = s.partidos.map(function (x) {
        var l = x.min / 175 * 100, w = (x.max - x.min) / 175 * 100;
        return "<div class='d29-row' title='" + esc(x.s) + ": entre " + x.min + " y " + x.max + " escaños" + (x.pct ? " (" + f(x.pct, 1) + " %)" : "") + "'><span class='d29-lab'><span class='d29-sw' style='background:" + color(x.s) + "'></span>" + esc(x.s) + "</span><span class='d29-rng'><i style='left:" + l + "%;width:" + Math.max(w, 0.8) + "%;background:" + color(x.s) + "'></i></span><span class='d29-num'>" + (x.min === x.max ? x.min : x.min + "–" + x.max) + "</span></div>";
      }).join("");
      return "<div class='d29-sec'><div class='d29-h'>Sondeo a pie de urna · " + esc(s.empresa) + " para " + esc(s.medio) + "</div><div class='d29-note'>Horquilla de escaños estimada, difundida a las " + esc(s.hora) + ". Es una estimación, no un resultado. Escala de 0 a 175 escaños.</div>" + rows + (s.nota ? "<div class='d29-note'>" + esc(s.nota) + "</div>" : "") + "</div>";
    }).join("");
  }
  function build(el) {
    var tipo = el.getAttribute("data-a"), m = el.getAttribute("data-m"), A = DATA.ambitos || {}, h = "";
    var mu = A[m], pr = A["41"], es = A.es; if (!mu || !pr || !es) return "";
    if (tipo === "nacional") {
      h = live(es) + hemiciclo(es, "Congreso", 350, 176) + resultados(es, "España", true) + participacion(es, "España") + sondeos() + resultados(mu, mu.nombre, false) + hemiciclo(pr, "provincia de Sevilla", 12, 0);
    } else if (tipo === "part") {
      h = live(mu) + participacion(mu, mu.nombre) + participacion(pr, "la provincia de Sevilla") + participacion(es, "España");
    } else {
      h = live(mu) + resultados(mu, mu.nombre, false) + participacion(mu, mu.nombre) + hemiciclo(pr, "provincia de Sevilla", 12, 0) + resultados(pr, "la provincia de Sevilla", true) +
        hemiciclo(es, "Congreso", 350, 176) + resultados(es, "España", true) + participacion(es, "España") + sondeos();
    }
    return h + "<div class='d29-src'>Fuente: Ministerio del Interior, resultados provisionales (resultados.29neleccionesgenerales.es). Los datos de la noche electoral no son definitivos." + (tipo !== "part" ? " Sondeo: Sigma Dos para RTVE y FORTA." : "") + "</div>";
  }
  function participacion(a, n) { return particip(a, n); }
  function portada() {
    var a = document.querySelector("a[href*='29n-directo-espana']"); if (!a || !DATA || !DATA.ambitos || !DATA.ambitos.es) return;
    var box = a.closest("article,section,div") || a; if (box.querySelector(".d29m")) { var o = box.querySelector(".d29m"); if (o.__v === LAST) return; o.remove(); }
    var es = DATA.ambitos.es, e = es.escrutinio, m = document.createElement("div"); m.className = "d29w d29m"; m.__v = LAST;
    m.innerHTML = live(es) + (e && e.partidos ? "<div class='d29-strip' style='height:30px'>" + e.partidos.filter(function (x) { return x.esc > 0; }).map(function (x, i) { return "<i style='flex:" + x.esc + (i % 2 ? ";background:var(--d29t);color:var(--ink,#111)" : ";background:var(--d29c)") + "'>" + (x.esc / 350 > .06 ? "<b class='d29-in'>" + esc(x.s) + " " + x.esc + "</b>" : "") + "</i>"; }).join("") + "<span class='d29-maj'></span></div>" : "");
    var h = box.querySelector("h2,h1,h3"); (h && h.parentNode ? h.parentNode : box).appendChild(m);
  }
  function mount() {
    if (!DATA) return;
    try { if (!location.hash || location.hash === "#portada" || location.pathname === "/") portada(); } catch (e) { }
    var id = (location.hash || "").slice(1) || ((location.pathname.match(/^\/n\/([^\/]+)/) || [])[1] || "");
    var tipo = /^29n-directo-espana$/.test(id) ? "nacional" : /^29n-escrutinio-directo$/.test(id) ? "todo" : /^29n-participacion-/.test(id) ? "part" : "";
    var art = document.querySelector("article");
    if (tipo && art && !art.querySelector(".d29w")) {
      var w = document.createElement("div"); w.className = "d29w"; w.setAttribute("data-a", tipo); w.setAttribute("data-m", MUNI);
      var ref = art.querySelector(".ep-claves,aside.claves"), body = art.querySelector(".ep-body,.body,.art-body");
      if (ref) ref.parentNode.insertBefore(w, ref.nextSibling); else if (body) body.parentNode.insertBefore(w, body); else return;
    }
    document.querySelectorAll("div.d29w").forEach(function (w) { if (w.__v !== LAST) { w.innerHTML = build(w); w.__v = LAST; } });
  }
  function load() {
    fetch("/guardias.js?d29=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.text(); }).then(function (t) { var a = t.indexOf("/*D29DATA*/"), b = t.indexOf("/*D29FIN*/"); if (a < 0 || b < 0) return; var d = JSON.parse(t.slice(a + 11, b).replace(/^\s*window\.D29DATA\s*=\s*/, "").replace(/;\s*$/, "")); if (!DATA || d.actualizado !== DATA.actualizado) { DATA = d; LAST++; mount(); } }).catch(function () { });
  }
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  var T0 = 0; new MutationObserver(function (ms) { if (ms.every(function (m) { return m.target.closest && m.target.closest(".d29w"); })) return; clearTimeout(T0); T0 = setTimeout(mount, 250); }).observe(document.documentElement, { childList: true, subtree: true });
  mount(); load(); setInterval(load, 60000);
})();
