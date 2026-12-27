
const SECTIONS = [
  ["portada", "Portada"], ["coria", "Coria"], ["sucesos", "Sucesos"], ["politica", "Política"], ["economia", "Economía y empleo"],
  ["cultura", "Cultura y planes"], ["hermandades", "Hermandades"], ["deportes", "Deportes"], ["rio", "El Río"], ["opinion", "Opinión"]
];
const EP = window.EP;
const A = EP.noticias;
const HOY = EP.meta.actualizado;
const AGENDA = EP.agenda.filter(x => x.hasta >= HOY);
const byId = Object.fromEntries(A.map(a => [a.id, a]));
const SITE = "https://elcoriano.es";
const MESES = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
A.forEach(a => { const [y, m, d] = a.iso.split("-").map(Number); a.date = `${d} ${MESES[m - 1]} ${y}`; });
const ORDER = A.map((a, i) => [a, i]).sort((x, y) => y[0].iso.localeCompare(x[0].iso) || x[1] - y[1]).map(x => x[0]);
const secName = id => SECTIONS.find(s => s[0] === id)[1];
const seoOf = a => { const [slug, title, desc, tags] = a.seo; return { slug, title, desc, tags, url: `${SITE}/n/${a.id}` }; };
const HOME_SEO = { title: "El Coriano | Noticias de Coria del Río", desc: "Diario digital de Coria del Río: actualidad local, el Guadalquivir, hermandades, política municipal, empleo, cultura, deportes y agenda.", url: SITE + "/" };

// Cumplimiento del artículo 50 del Reglamento europeo de IA. elaboracion: "ia" (por defecto), "ia_revisada" o "redaccion".
const IA_LABEL = { ia: "Elaborado con IA", ia_revisada: "Elaborado con ayuda de IA" };
const iaTag = a => { const t = IA_LABEL[a.elaboracion || "ia"]; return t ? ` · <span class="ia">${t}</span>` : ""; };
const firmaOf = a => a.sec === "opinion" ? a.autor : (a.firma || "Redacción El Coriano");

function setMeta(attr, key, val) {
  let m = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!m) { m = document.createElement("meta"); m.setAttribute(attr, key); document.head.appendChild(m); }
  m.setAttribute("content", val);
}
function applySeo(a, pageTitle) {
  const s = a ? seoOf(a) : HOME_SEO;
  document.title = a ? `${s.title} | El Coriano` : (pageTitle || s.title);
  setMeta("name", "description", s.desc);
  setMeta("name", "keywords", a ? s.tags.join(", ") : "Coria del Río, noticias, Guadalquivir, Aljarafe, Sevilla");
  setMeta("name", "robots", "max-image-preview:large");
  setMeta("property", "og:type", a ? "article" : "website");
  setMeta("property", "og:site_name", "El Coriano");
  setMeta("property", "og:locale", "es_ES");
  setMeta("property", "og:title", a ? s.title : document.title);
  setMeta("property", "og:description", s.desc);
  setMeta("property", "og:url", s.url);
  setMeta("property", "og:image", a ? `${SITE}/fotos/${a.foto}` : `${SITE}/publi/logo-og.jpg`);
  setMeta("name", "twitter:card", "summary_large_image");
  if (a) { setMeta("property", "article:published_time", a.iso + "T08:00:00+02:00"); setMeta("property", "article:section", secName(a.sec)); }
  let c = document.head.querySelector('link[rel="canonical"]');
  if (!c) { c = document.createElement("link"); c.rel = "canonical"; document.head.appendChild(c); }
  c.href = s.url;
  let ld = document.getElementById("ld-json");
  if (!ld) { ld = document.createElement("script"); ld.type = "application/ld+json"; ld.id = "ld-json"; document.head.appendChild(ld); }
  const pub = { "@type": "NewsMediaOrganization", name: "El Coriano", url: SITE, logo: { "@type": "ImageObject", url: SITE + "/publi/icon-512.png" }, parentOrganization: { "@type": "Organization", name: "Producciones Viva Media S.L." } };
  ld.textContent = JSON.stringify(a ? {
    "@context": "https://schema.org", "@type": a.sec === "opinion" ? "OpinionNewsArticle" : "NewsArticle",
    headline: a.title, alternativeHeadline: a.sub, description: s.desc, image: [`${SITE}/fotos/${a.foto}`],
    abstract: (a.claves || []).join(" ") || undefined, isBasedOn: a.fuente_url || undefined,
    wordCount: a.body.join(" ").replace(/<[^>]+>/g, " ").replace(/## /g, " ").split(/\s+/).filter(Boolean).length,
    datePublished: a.iso + "T08:00:00+02:00", dateModified: HOY + "T08:00:00+02:00",
    articleSection: secName(a.sec), keywords: s.tags.join(", "), inLanguage: "es-ES",
    mainEntityOfPage: s.url, contentLocation: { "@type": "Place", name: "Coria del Río, Sevilla" },
    author: a.sec === "opinion" ? { "@type": "Person", name: a.autor } : { "@type": "Organization", name: firmaOf(a) },
    publisher: pub
  } : { "@context": "https://schema.org", ...pub, areaServed: "Coria del Río", publishingPrinciples: SITE + "/como-trabajamos" }, null, 2);
}
function seoBox(a) {
  const s = seoOf(a);
  const len = (t, max, min) => `<span class="cnt ${t.length > max || (min && t.length < min) ? "over" : ""}">${t.length}/${max}</span>`;
  return `<div class="tags" aria-label="Etiquetas">${s.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
  <details class="seo"><summary>Ficha SEO de esta noticia</summary>
    <dl>
      <dt>Título SEO ${len(s.title, 60)}</dt><dd>${s.title}</dd>
      <dt>Meta descripción ${len(s.desc, 155, 140)}</dt><dd>${s.desc}</dd>
      <dt>URL canónica</dt><dd class="mono">${s.url}</dd>
      <dt>Palabras clave</dt><dd>${s.tags.join(", ")}</dd>
      <dt>Marcado</dt><dd>${a.sec === "opinion" ? "OpinionNewsArticle" : "NewsArticle"} (schema.org), Open Graph y Twitter Card</dd>
    </dl>
    <div class="serp" aria-label="Vista previa en Google">
      <span class="serp-site">El Coriano · ${s.url.replace("https://", "").replace(/\//g, " › ")}</span>
      <span class="serp-title">${s.title} | El Coriano</span>
      <span class="serp-desc">${a.date} — ${s.desc}</span>
    </div>
  </details>`;
}
const initials = n => (n || "").split(/\s+/).filter(w => w.length > 2).slice(0, 2).map(w => w[0]).join("").toUpperCase();
const credOf = a => a.foto.startsWith("generica-") ? "" : ` · ${/^Gráfico/.test(a.fotocredito || "") ? a.fotocredito : "Foto: " + (a.fotocredito || a.src)}`;
function photo(a) {
  const e = a.foto.startsWith("generica-") ? "contain" : (a.encuadre || "center");
  const cred = ""; // sin rótulos sobre la foto: el crédito va en el pie, dentro de la noticia
  if (e === "contain") return `<div class="photo fit"><img class="bg" src="fotos/${a.foto}" alt="" aria-hidden="true" loading="lazy"><img src="fotos/${a.foto}" alt="${a.caption}" loading="lazy">${cred}</div>`;
  return `<div class="photo"><img src="fotos/${a.foto}" alt="${a.caption}" loading="lazy" style="object-position:${e}">${cred}</div>`;
}
const OWN_SRC = "El Coriano";
const extSrc = a => (a.src || "").split(/\s+y\s+|,\s*/).map(s => s.trim()).filter(s => s && s !== OWN_SRC).join(" y ");
const ownSrc = a => (a.src || "").split(/\s+y\s+|,\s*/).map(s => s.trim()).includes(OWN_SRC);
const byline = a => `<span class="byline"><b>${firmaOf(a)}</b> · ${a.date}</span>`;
function card(id, o = {}) {
  const a = byId[id]; const tag = o.h || "h3";
  return `<div class="story ${o.cls || ""}"><a href="#${a.id}">${o.photo ? photo(a) : ""}<span class="kicker">${a.kicker}</span><${tag}>${a.title}</${tag}></a>${o.sub ? `<p class="sub">${a.sub}</p>` : ""}${byline(a)}</div>`;
}


// ===== el tiempo (tiempo.js, AEMET) y farmacias de guardia (guardias.js, Colegio de Farmacéuticos) =====
const TI = window.TIEMPO, GU = window.GUARDIAS;
const TOWN = "Coria del Río", TOWN_SHORT = "Coria";
const isoLocal = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const HOY_REAL = isoLocal(new Date());
const DIAS_SEM = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const dObj = iso => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
const wxKind = c => { c = (c || "").toLowerCase(); if (/tormenta/.test(c)) return "storm"; if (/nieve/.test(c)) return "snow"; if (/lluvia|chubasco|llovizna/.test(c)) return "rain"; if (/niebla|bruma|calima/.test(c)) return "fog"; if (/cubierto|muy nuboso/.test(c)) return "cloud"; if (/despejado/.test(c)) return "sun"; return "partly"; };
const SUN = (cx, cy, r) => { let rays = ""; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, x1 = cx + Math.cos(a) * (r + 4), y1 = cy + Math.sin(a) * (r + 4), x2 = cx + Math.cos(a) * (r + 9), y2 = cy + Math.sin(a) * (r + 9); rays += `<line class="ray" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`; } return rays + `<circle class="sun" cx="${cx}" cy="${cy}" r="${r}"/>`; };
const CLOUD = (dx = 0, dy = 0) => `<path class="cloud" transform="translate(${dx} ${dy})" d="M18 46h28a10 10 0 0 0 1-20 14 14 0 0 0-27-4 11 11 0 0 0-2 24z"/>`;
const wxIcon = (kind, size = 48) => {
  const g = { sun: SUN(32, 32, 12),
    partly: SUN(24, 22, 9) + CLOUD(4, 4),
    cloud: CLOUD(-6, -6) + CLOUD(2, 2),
    rain: CLOUD(0, -6) + [16, 28, 40].map(x => `<line class="drop" x1="${x + 4}" y1="46" x2="${x}" y2="56"/>`).join(""),
    storm: CLOUD(0, -6) + `<polygon class="bolt" points="34,38 24,52 31,52 27,62 40,46 33,46 37,38"/>` + `<line class="drop" x1="20" y1="44" x2="16" y2="54"/><line class="drop" x1="48" y1="44" x2="44" y2="54"/>`,
    snow: CLOUD(0, -6) + [18, 32, 46].map(x => `<circle class="sun" cx="${x}" cy="52" r="2.6"/>`).join(""),
    fog: CLOUD(0, -10) + [42, 50, 58].map((y, i) => `<line class="fog" x1="${10 + i * 4}" y1="${y}" x2="${54 - i * 4}" y2="${y}"/>`).join("") }[kind];
  return `<svg class="wx-ico" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">${g}</svg>`;
};
const THERMO = `<svg width="16" height="26" viewBox="0 0 16 26" aria-hidden="true"><rect class="th-line" x="5" y="1.5" width="6" height="16" rx="3"/><circle class="th-fill" cx="8" cy="20" r="5"/><rect class="th-fill" x="6.5" y="8" width="3" height="12"/></svg>`;
const ARROW = up => `<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path class="th-fill" d="${up ? "M7 1 13 9H9v4H5V9H1z" : "M7 13 13 5H9V1H5v4H1z"}"/></svg>`;
function Weather() {
  if (!TI || !TI.dias) return "";
  const i = TI.dias.findIndex(d => d.fecha >= HOY_REAL);
  if (i < 0) return "";
  const t = TI.dias[i], prev = TI.dias[i - 1], next = TI.dias.slice(i + 1, i + 5);
  let trend = "";
  if (prev) { const df = t.max - prev.max; trend = df >= 2 ? `<div class="wx-trend up">${THERMO}${ARROW(true)}Suben las temperaturas: ${df} grados más que ayer</div>` : df <= -2 ? `<div class="wx-trend down">${THERMO}${ARROW(false)}Bajan las temperaturas: ${-df} grados menos que ayer</div>` : `<div class="wx-trend eq">${THERMO}Temperaturas parecidas a las de ayer</div>`; }
  const dia = dObj(t.fecha);
  return `<section class="wx" aria-label="El tiempo en ${TOWN_SHORT}"><p class="blk-label">El tiempo en ${TOWN_SHORT}</p>
    <div class="wx-today">${wxIcon(wxKind(t.cielo), 76)}<div><div class="wx-temps"><span class="mx">${t.max}°</span><span class="mn">${t.min}°</span></div>
    <div class="wx-desc"><b>${t.fecha === HOY_REAL ? "Hoy" : DIAS_SEM[dia.getDay()][0].toUpperCase() + DIAS_SEM[dia.getDay()].slice(1)}:</b> ${t.cielo.toLowerCase()}${t.lluvia ? `. Probabilidad de lluvia: ${t.lluvia} %` : ""}</div></div>${trend}</div>
    <div class="wx-days">${next.map(d => `<div><span class="d">${DIAS_SEM[dObj(d.fecha).getDay()].slice(0, 3)}</span>${wxIcon(wxKind(d.cielo), 36)}<span class="t">${d.max}° <span>${d.min}°</span></span><span class="p">${d.lluvia ? d.lluvia + " %" : ""}</span></div>`).join("")}</div>
    <p class="src">Previsión de <a href="${TI.fuente_url}" target="_blank" rel="noopener">AEMET</a> para ${TOWN}</p></section>`;
}
const CROSS = `<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><path fill="var(--wx-cross)" d="M10 1h10v9h9v10h-9v9H10v-9H1V10h9z"/></svg>`;
const telFmt = t => { const d = t.replace(/\D/g, ""); return d.length === 9 ? `${d.slice(0, 3)} ${d.slice(3, 5)} ${d.slice(5, 7)} ${d.slice(7)}` : t; };
const telLink = t => `<a class="fm-tel" href="tel:${t.replace(/\D/g, "")}">${telFmt(t)}</a>`;
const fmX = f => [f.titular, f.horario ? `de ${f.horario}` : "", telLink(f.tel)].filter(Boolean).join(" · ");
function Pharmacies() {
  if (!GU || !GU.dias || !GU.dias[HOY_REAL]) return "";
  const g = GU.dias[HOY_REAL], d = dObj(HOY_REAL);
  const night = g.noche.map(f => `<span class="n">${f.dir}</span><span class="x">${fmX(f)}</span>`).join("");
  return `<section class="fm" aria-label="Farmacias de guardia"><p class="blk-label">Farmacias de guardia</p>
    <span class="fm-day">Hoy, ${DIAS_SEM[d.getDay()]} ${d.getDate()}</span>
    ${g.noche.length ? `<div class="fm-night">${CROSS}<span class="when">Noche · de ${GU.horario.noche}</span>${night}</div>` : ""}
    ${g.dia.length ? `<p class="fm-h">De día · de ${GU.horario.dia}</p><ul class="fm-list">${g.dia.map(f => `<li><span class="n">${f.dir}</span><span class="x">${fmX(f)}</span></li>`).join("")}</ul>` : ""}
    <p class="src">Fuente: <a href="${GU.fuente_url}" target="_blank" rel="noopener">${GU.fuente}</a></p></section>`;
}
const Utilities = () => { const w = Weather(), f = Pharmacies(); return w || f ? `<div class="ag-util">${w}${f}</div>` : ""; };
const AgItem = x => `<li><span class="when">${x.cuando}</span>${x.noticia && byId[x.noticia] ? `<a class="que" href="#${x.noticia}">${x.que}</a>` : `<span class="que">${x.que}</span>`}<span class="where">${x.donde}</span></li>`;
const AgList = () => { const first = AGENDA.slice(0, 9), rest = AGENDA.slice(9); return `<ul class="ag3">${first.map(AgItem).join("")}</ul>${rest.length ? `<details class="ag-more"><summary><span class="mas">Ver toda la agenda (${AGENDA.length} citas)</span><span class="menos">Ver menos</span></summary><ul class="ag3">${rest.map(AgItem).join("")}</ul></details>` : ""}`; };

function front() {
  const used = new Set();
  const take = (list, n) => { const out = list.filter(a => !used.has(a.id)).slice(0, n); out.forEach(a => used.add(a.id)); return out; };
  const news = ORDER.filter(a => a.sec !== "rio" && a.sec !== "opinion");
  const [L] = take(news, 1);
  // Jerarquía de la apertura: campo `peso` (2, 3 o 4 columnas de una rejilla de 4). Sin campo, 2.
  const P = [3, 4].includes(L.peso) ? L.peso : 2;
  const tags = new Set((L.seo && L.seo[3]) || []);
  const relPool = Array.isArray(L.rel) ? L.rel.map(id => byId[id]).filter(Boolean)
    : news.filter(a => a.id !== L.id && (a.sec === L.sec || ((a.seo && a.seo[3]) || []).some(t => tags.has(t))));
  const REL = P === 2 ? [] : take(relPool, P === 3 ? 3 : 4);
  const SEC = take(news, P === 3 ? 4 : 3);
  setTicker(P === 4 ? L : null);
  // Bloques de sección: siempre las dos noticias más recientes de cada sección (solo se excluye la apertura y sus relacionadas).
  const heroIds = new Set([L.id, ...REL.map(a => a.id)]);
  const BLOCKS = ["hermandades", "deportes", "cultura"].map(sec => [sec, news.filter(a => a.sec === sec && !heroIds.has(a.id)).slice(0, 2)]);
  const [m0, ...m4] = take(news, 5);
  const rio = ORDER.filter(a => a.sec === "rio").slice(0, 3);
  const ops = ORDER.filter(a => a.sec === "opinion").slice(0, 4);
  const shown = [L, ...REL, ...SEC, m0, ...m4].filter(Boolean);
  const lst = arr => `<ol>${arr.slice(0, 5).map((a, i) => `<li><a href="#${a.id}"><span class="n">${i + 1}</span><span><b>${a.title}</b><span class="sec">${secName(a.sec)}</span></span></a></li>`).join("")}</ol>`;
  const by = a => `<span class="byline"><b>${firmaOf(a)}</b></span>`;
  const pairStory = a => `<div class="story"><a href="#${a.id}">${photo(a)}<span class="kicker">${a.kicker}</span><h3>${a.title}</h3></a>${by(a)}</div>`;
  const mini = a => `<a class="mini" href="#${a.id}"><span><h3>${a.title}</h3><span class="sec">${secName(a.sec)}</span></span>${photo(a)}</a>`;
  const opBox = ops.length ? `<section aria-labelledby="op-h"><h2 class="op-head" id="op-h"><a href="#opinion">Opinión</a></h2><div class="op-list">${ops.map(o => `<a class="op" href="#${o.id}"><span><span class="who">${o.autor}</span><h3>${o.title}</h3>${o.ficticia ? `<span class="fict">Texto de prueba · firma ficticia</span>` : ""}</span><span class="av" aria-hidden="true">${initials(o.autor)}</span></a>`).join("")}</div></section>` : "";
  const rioCols = rio.length >= 3 ? "minmax(0,2fr) minmax(0,1fr) minmax(0,1fr)" : rio.length === 2 ? "minmax(0,2fr) minmax(0,1fr)" : "minmax(0,1fr)";
  const rioHtml = rio.map((a, i) => i === 0
    ? `<div class="story big"><a href="#${a.id}">${photo(a)}<span class="txt"><span class="kicker">${a.kicker}</span><h3>${a.title}</h3><p class="sub">${a.sub}</p></span></a></div>`
    : `<div class="story"><a href="#${a.id}"><span class="kicker">${a.kicker}</span><h3>${a.title}</h3></a></div>`).join("");
  const blocks = BLOCKS.filter(([, l]) => l.length).map(([sec, [b1, b2]]) => `<div class="blk"><p class="blk-label"><a href="#${sec}">${secName(sec)}</a></p>
      <div class="story"><a href="#${b1.id}">${photo(b1)}<h3>${b1.title}</h3></a></div>
      ${b2 ? `<a class="small" href="#${b2.id}"><h3>${b2.title}</h3>${photo(b2)}</a>` : ""}</div>`).join("");
  const kick = a => `<span class="kicker">${a.kicker}</span>`;
  const hora = a => a.hora ? `<span class="hora">${a.hora}</span>` : "";
  const txtItem = a => `<a class="tx" href="#${a.id}">${hora(a) || kick(a)}<h3>${a.title}</h3></a>`;
  const opNarrow = ops.slice(0, 3);
  const opBox3 = opNarrow.length ? `<section aria-labelledby="op-h"><h2 class="op-head" id="op-h"><a href="#opinion">Opinión</a></h2><div class="op-list">${opNarrow.map(o => `<a class="op" href="#${o.id}"><span><span class="who">${o.autor}</span><h3>${o.title}</h3>${o.ficticia ? `<span class="fict">Texto de prueba · firma ficticia</span>` : ""}</span><span class="av" aria-hidden="true">${initials(o.autor)}</span></a>`).join("")}</div></section>` : "";
  let top;
  if (P === 2) {
    const [a1, ...rest] = SEC;
    top = `<section class="ft ft2">
      <div class="c lead2"><a href="#${L.id}">${photo(L)}${kick(L)}<h2>${L.title}</h2></a><p class="sub">${L.sub}</p>${by(L)}</div>
      <div class="c secs">${a1 ? `<a class="s1" href="#${a1.id}">${photo(a1)}${kick(a1)}<h3>${a1.title}</h3></a>` : ""}${rest.map(txtItem).join("")}</div>
      <aside class="c side">${opBox3}${TEMP.length ? AD.temp(TEMP[0]) : AD.family()}</aside>
    </section>`;
  } else if (P === 3) {
    top = `<section class="ft ft3">
      <div class="c lead3"><a class="hd" href="#${L.id}">${kick(L)}<h2>${L.title}</h2></a>
        <div class="in"><a href="#${L.id}" aria-hidden="true" tabindex="-1">${photo(L)}</a>
          <div class="tx3"><p class="sub">${L.sub}</p>${by(L)}${REL.map(r => `<a class="rl" href="#${r.id}">${r.title}</a>`).join("")}</div></div></div>
      <aside class="c side">${opBox3}${TEMP.length ? AD.temp(TEMP[0]) : AD.family()}</aside>
    </section>
    <section class="frow4">${SEC.map(txtItem).join("")}</section>`;
  } else {
    const op1 = ops[0];
    top = `<section class="ft4">
      <a class="hd" href="#${L.id}"><span class="kicker red">${L.kicker}</span><h2>${L.title}</h2></a>
      <p class="sub">${L.sub}</p>
      <span class="byline"><b>${firmaOf(L)}</b>${L.hora ? ` · Actualizado ${L.hora}` : ""}</span>
      <a class="ph" href="#${L.id}" aria-hidden="true" tabindex="-1">${photo(L)}</a>
      ${REL.length ? `<div class="frow4 follow">${REL.map(txtItem).join("")}</div>` : ""}
    </section>
    <section class="frow4">${SEC.map(txtItem).join("")}${op1 ? `<a class="tx op4" href="#${op1.id}"><span class="who">Opinión · ${op1.autor}</span><h3>${op1.title}</h3>${op1.ficticia ? `<span class="fict">Texto de prueba · firma ficticia</span>` : ""}</a>` : ""}</section>
    ${TEMP.length ? AD.temp(TEMP[0], "ad-infeed") : AD.family("only-mob ad-infeed")}`;
  }
  return `<main class="fp">
    ${top}
    ${AD.mega()}
    <section class="fp-row">
      <div class="fp-main"><p class="blk-label">Actualidad</p>
        ${m0 ? `<div class="act-main"><a class="ph" href="#${m0.id}" aria-hidden="true" tabindex="-1">${photo(m0)}</a><div class="story"><a href="#${m0.id}"><span class="kicker">${m0.kicker}</span><h3>${m0.title}</h3></a>${by(m0)}</div></div>` : ""}
        <div class="act-list">${m4.map(mini).join("")}</div>
      </div>
      <aside class="fp-side"><div class="tabs">
        <div role="tablist" aria-label="Listas"><button role="tab" aria-selected="true" aria-controls="tab-leido" id="t-leido">Lo más leído</button><button role="tab" aria-selected="false" aria-controls="tab-reciente" id="t-reciente">Reciente</button></div>
        <div role="tabpanel" id="tab-leido" aria-labelledby="t-leido">${lst(shown)}</div>
        <div role="tabpanel" id="tab-reciente" aria-labelledby="t-reciente" hidden>${lst(ORDER.filter(a => a.sec !== "opinion"))}</div>
      </div></aside>
    </section>
    ${AD.tv("only-mob ad-infeed")}
    ${rio.length ? `<section class="band" aria-labelledby="band-h"><div class="inner">
      <div class="band-head"><h2 id="band-h"><a href="#rio">El Río</a></h2><p>El Guadalquivir y su orilla: el paseo, la barca, la pesca y las cucañas.</p></div>
      <div class="rio3" style="grid-template-columns:${rioCols}">${rioHtml}</div>
    </div></section>` : ""}
    <section class="blocks">${blocks}</section>
    <section class="fp-row">
      <div class="fp-main"><p class="blk-label">Agenda de Coria</p>${AgList()}${Utilities()}</div>
      <aside class="fp-side">${AD.halfpage()}${AD.tv("only-desk")}${AD.friend("only-mob")}</aside>
    </section>
  </main>`;
}

function latest() {
  const list = ORDER.filter(a => a.sec !== "opinion");
  return `<main class="front">
    <div class="sec-head"><h1>Últimas noticias</h1><span class="sec-count">${list.length} noticias · últimos 30 días</span></div>
    <div class="latest-list">${list.map(a => `<a class="mini" href="#${a.id}"><span><h3>${a.title}</h3><span class="sec">${secName(a.sec)} · <time datetime="${a.iso}">${a.date}</time></span></span>${photo(a)}</a>`).join("")}</div>
    ${AD.mega()}
  </main>`;
}

function section(sec) {
  const name = secName(sec);
  const list = ORDER.filter(a => a.sec === sec);
  if (!list.length) return `<main class="front"><div class="sec-head"><h1>${name}</h1></div><p>Todavía no hay noticias en esta sección.</p></main>`;
  if (sec === "opinion") return `<main class="front">
    <div class="sec-head"><h1>${name}</h1><span class="sec-count">${list.length} ${list.length === 1 ? "columna" : "columnas"}</span></div>
    <div class="op-box" style="max-width:740px">${list.map(o => `<a class="op" href="#${o.id}"><span class="av" aria-hidden="true">${initials(o.autor)}</span><span><span class="who">${o.autor}</span><h3>${o.title}</h3><p class="byline" style="margin:4px 0">${o.sub}</p><span class="byline">${o.date}</span>${o.ficticia ? ` <span class="fict">Texto de prueba · firma ficticia</span>` : ""}</span></a>`).join("")}</div>
    ${AD.mega()}
  </main>`;
  const [first, ...more] = list;
  const cards = more.map(a => card(a.id, { photo: true, sub: true }));
  if (cards.length > 5) cards.splice(5, 0, AD.tv()); else cards.push(AD.tv());
  return `<main class="front">
    <div class="sec-head"><h1>${name}</h1><span class="sec-count">${list.length} ${list.length === 1 ? "noticia" : "noticias"} · últimos 30 días</span></div>
    <section class="sec-lead">${card(first.id, { h: "h2", photo: true, sub: true })}</section>
    ${AD.mega()}
    <div class="sec-list">${cards.join("")}</div>
  </main>`;
}

function article(a) {
  const body = a.body.map(p => p.startsWith("<span class='howto'>") ? `<p class="howto">${p.replace(/^<span class='howto'>|<\/span>$/g, "")}</p>` : p.startsWith("## ") ? `<h3 class="ladillo">${p.slice(3)}</h3>` : `<p>${p}</p>`);
  const tmp = TEMP.length ? TEMP[A.indexOf(a) % TEMP.length] : null;
  const rot = [AD.family, AD.tv, tmp ? (() => AD.temp(tmp)) : AD.friend][A.indexOf(a) % 3]();
  const li = a.body.findIndex(p => p.startsWith("## ")); const pos = li > 1 ? li : 2;
  if (body.length > pos) body.splice(pos, 0, rot); else body.push(rot);
  const rel = ORDER.filter(x => x.id !== a.id && x.sec === a.sec).concat(ORDER.filter(x => x.id !== a.id && x.sec !== a.sec && x.sec !== "opinion")).slice(0, 3);
  const claves = a.claves && a.claves.length ? `<aside class="claves" aria-label="Claves"><p class="section-label">Claves</p><ul>${a.claves.map(c => `<li>${c}</li>`).join("")}</ul></aside>` : "";
  const fuente = a.fuente_url && !ownSrc(a) && extSrc(a) ? `<p class="fuente">Fuente original: <a href="${a.fuente_url}" target="_blank" rel="noopener">${extSrc(a)}</a></p>` : "";
  if (a.sec === "opinion") return `<article class="full opinion-art">
    <a class="back" href="#opinion">← Opinión</a>
    ${a.ficticia ? `<span class="fict">Texto de prueba · firma ficticia</span>` : ""}
    <span class="kicker">${a.kicker}</span>
    <h1>${a.title}</h1>
    <p class="sub">${a.sub}</p>
    <div class="meta"><span class="firma"><span class="av" aria-hidden="true">${initials(a.autor)}</span><span><b>${a.autor}</b><span>${a.autor_cargo || ""}</span></span></span><span style="margin-left:auto">${a.date}${iaTag(a)}</span></div>
    <div class="body">${body.join("")}</div>
    ${seoBox(a)}
  </article><div class="after-article">${AD.mega()}</div>`;
  return `<article class="full">
    <a class="back" href="#${a.sec}">← ${secName(a.sec)}</a>
    <span class="kicker">${a.kicker}</span>
    <h1>${a.title}</h1>
    <p class="sub">${a.sub}</p>
    <div class="meta"><b>${firmaOf(a)}</b><span>Coria del Río</span><span>${a.date}${iaTag(a)}</span></div>
    <figure>${photo(a)}<figcaption>${a.caption}${credOf(a)}</figcaption></figure>
    ${claves}
    <div class="body">${body.join("")}</div>
    ${fuente}
    ${seoBox(a)}
    <div class="related"><p class="section-label" style="margin:0">Más en El Coriano</p>
      <ul>${rel.map(r => `<li><a href="#${r.id}"><span class="kicker">${r.kicker}</span><h3>${r.title}</h3></a></li>`).join("")}</ul>
    </div>
  </article><div class="after-article">${AD.mega()}</div>`;
}

function howWeWork() {
  return `<article class="full"><a class="back" href="#portada">← Portada</a><span class="kicker">El Coriano</span><h1>Cómo trabajamos</h1>
    <div class="body">
    <p>El Coriano es el periódico digital de Coria del Río que edita Producciones Viva Media S.L. En él conviven dos formas de trabajo. Los periodistas de Producciones Viva Media S.L. y de Coriavisión escriben y firman sus propias piezas. Además, una parte de la información se elabora con un sistema de inteligencia artificial a partir de fuentes públicas: notas del Ayuntamiento y de otras instituciones y boletines oficiales, que se citan y se enlazan en cada pieza. Cuando un hecho lo ha adelantado otro medio, primero se busca la nota o el documento oficial. Si no existe, solo se publica cuando al menos dos medios distintos lo han contado, y se redacta con información propia, sin copiar sus textos ni usar sus fotos. Lo que publica un solo medio y no se puede contrastar no se publica. Los reportajes de Coriavisión los hacen periodistas de Producciones Viva Media S.L. y son información propia del periódico.</p>
    <p>Todos los textos siguen las mismas normas: no se inventan datos, nombres ni declaraciones; las valoraciones se atribuyen a quien las hace; cuando dos fuentes no coinciden se cuenta, y lo que no se ha podido comprobar se deja fuera o se dice.</p>
    <h3 class="ladillo">Qué significa cada firma</h3>
    <p><b>«Elaborado con IA».</b> El texto lo ha redactado un sistema de inteligencia artificial y se ha publicado sin revisión humana previa.</p>
    <p><b>«Elaborado con ayuda de IA».</b> Un periodista de la redacción ha revisado y comprobado el texto antes de publicarlo y asume la responsabilidad editorial.</p>
    <p><b>Sin indicación.</b> La pieza la ha escrito un periodista de la redacción.</p>
    <p>La indicación aparece en la línea de la firma de cada noticia, junto a la fecha. El artículo 50 del Reglamento europeo de Inteligencia Artificial obliga a avisar cuando un texto sobre asuntos de interés público se ha generado con inteligencia artificial y se publica sin revisión humana.</p>
    <h3 class="ladillo">Opinión y publicidad</h3>
    <p>La sección de Opinión solo publica columnas firmadas por personas con nombre y apellidos. La publicidad se identifica siempre con el rótulo «Publicidad» y no condiciona la información.</p>
    <p>Si detecta un error, escríbanos a redaccion@elcoriano.es y lo corregiremos.</p>
    </div></article>`;
}

/* ===== Publicidad Vivamóvil (animada, mismo motor que El Panadero: publi/animacion.js) ===== */
const V = window.VMDATA, T = V.tarifas, PR = V.promos;
const VM = V.fuente;
// ofertas temporales vigentes (desde ≤ hoy ≤ hasta, hora de Madrid); caducan solas sin tocar anuncios.js
const HOY_VM = (() => { try { return new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Madrid" }); } catch (e) { return new Date().toISOString().slice(0, 10); } })();
const TEMP = (PR.temporales || []).filter(o => o && o.antetitulo && o.grande && (!o.desde || o.desde <= HOY_VM) && o.hasta && o.hasta >= HOY_VM);
const LOGO = "publi/logo-vivamovil.svg";
const ad = (cls, inner, extra = "", href = VM, attrs = "") => `<div class="ad-slot ${extra}"><span class="ad-label">Publicidad</span><a class="vm vmx ${cls}" href="${href}" target="_blank" rel="sponsored noopener" aria-label="Anuncio de Vivamóvil"${attrs ? " " + attrs : ""}>${inner}</a></div>`;
// el contador baja desde 50 hasta el precio; con precios de 50 € o más, el precio entra sin contador
const PRICE_FROM = 50;
const Price = (val, unit, cls = "") => { const n = parseFloat(String(val).replace(",", ".")); return `<span class="price ${cls}">${n < PRICE_FROM ? `<span class="cnt" data-from="${PRICE_FROM}" data-to="${val}">${val}</span>` : val}<small>${unit}</small></span>`; };
// tarjetas a pantalla completa: logotipo al empezar cada pase y teléfono después del precio
const PHONE_ICO = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>`;
const LogoCard = (tin = 0, tout = 1400) => `<span class="card c-logo" data-in="${tin}" data-out="${tout}" aria-hidden="true"><img src="${LOGO}" alt=""></span>`;
const TelCard = (tin, tout = tin + 2000) => `<span class="card c-tel" data-in="${tin}" data-out="${tout}" aria-hidden="true">${PHONE_ICO}<span class="tx"><span class="lbl">Llama gratis</span><span class="num">${V.telefono}</span></span></span>`;
const [EX1, EX2 = ""] = String(T.basica.extras).split(" · ");
const AD = {
  // 970×90 · tres mensajes que se relevan, precio con contador y botón con brillo; queda el anuncio completo
  leaderboard: () => ad("vm-lb", `${LogoCard()}${TelCard(8400)}<span class="logo-box"><img src="${LOGO}" alt="Vivamóvil"></span>
    <span class="msg"><span class="ln big kx l k1 ko3 tmp"><b>Fibra óptica de ${T.basica.fibra}</b><span>en Coria del Río</span></span>
    <span class="ln big kx k3 ko5 tmp"><b>${EX1}</b>${EX2 ? `<span>${EX2}</span>` : ""}</span>
    <span class="ln kx k5"><b>Fibra de ${T.basica.fibra} en Coria del Río</b><span>${T.basica.nombre} · ${T.basica.extras}</span></span></span>
    ${Price(T.basica.precio, "€/mes", "kx pop k2")}<span class="cta kx r k4">Consulta cobertura</span>`, "only-desk", T.basica.url, `data-steps="1500,2400,4600,5000,7200" data-dur="11800" data-loops="2"`),
  // 320×100 · móvil
  mobileTop: () => ad("vm-mb", `${LogoCard()}${TelCard(7400)}<span class="left"><img src="${LOGO}" alt="Vivamóvil"><span class="lns">
    <b class="kx l k1 ko3 tmp">Fibra óptica de ${T.basica.fibra}</b><b class="kx k3 ko5 tmp">${EX2 || EX1}</b><b class="kx k5">Fibra ${T.basica.fibra} con alta gratis</b></span></span>
    <span class="right">${Price(T.basica.precio, "€", "kx pop k2")}<span class="kx k4">al mes</span></span>`, "only-mob", T.basica.url, `data-steps="1500,2200,4200,4500,6300" data-dur="10800" data-loops="2"`),
  // 300×250 · Family: cortinilla, la lista entra punto a punto, precio con contador
  family: (extra = "") => ad("vm-mr", `${LogoCard()}${TelCard(5100)}<span class="wipe"></span><span class="logo-box"><img src="${LOGO}" alt="Vivamóvil"></span>
    <span class="body"><span class="eyebrow kx l k1">${T.family.nombre}</span><h4 class="kx k2">Todo en casa con una sola factura</h4>
    <ul><li class="kx l k3">Fibra + ${T.family.tv}</li><li class="kx l k4">${T.family.lineas}</li><li class="kx l k5">${T.family.datos}</li></ul>
    <span class="row">${Price(T.family.precio, "€/mes", "kx pop k6")}<span class="cta kx r k6">Lo quiero</span></span></span>`, extra, T.family.url, `data-steps="1750,2200,2700,2950,3200,3900" data-dur="8800" data-loops="2"`),
  // 300×250 · TV local: foto de los presentadores al fondo con movimiento lento y canales que se encienden uno a uno
  tv: (extra = "") => ad("vm-mr vm-tv", `${LogoCard()}${TelCard(5200)}<span class="wipe"></span><span class="logo-box"><img src="${LOGO}" alt="Vivamóvil"></span>
    <span class="body"><span class="bgpic kb"><img src="publi/fotos-vm/presentadores.jpg" alt="" loading="lazy"></span>
    <span class="eyebrow kx l k1">Televisión local</span><h4 class="kx k2">Mira Coriavisión solo con Vivamóvil</h4>
    <span class="chan">${PR.canales_locales.map((c, i) => `<span class="kx pop k${3 + Math.min(i, 2)}${/Coria/.test(c) ? " me" : ""}">${c}</span>`).join("")}</span>
    <span class="row"><span class="fine kx k6">Plenos, hermandades, deporte y toda la actualidad de Coria</span><span class="cta kx r k6">Contratar TV</span></span></span>`, extra, PR.coriavision_url, `data-steps="1750,2200,2800,3050,3300,4000" data-dur="8900" data-loops="2"`),
  // 300×250 · Plan Amigo: el número de meses cuenta hacia arriba
  friend: (extra = "") => ad("vm-mr vm-friend", `${LogoCard()}${TelCard(5100)}<span class="wipe"></span><span class="logo-box"><img src="${LOGO}" alt="Vivamóvil"></span>
    <span class="body"><span class="eyebrow kx l k1">Plan Amigo</span><span class="big kx pop k2"><span class="cnt" data-to="${PR.amigo.total_meses}">${PR.amigo.total_meses}</span> meses</span><h4 class="kx k3">gratis por traer a un amigo</h4>
    <ul><li class="kx l k4">${PR.amigo.meses_cliente} meses para ti y ${PR.amigo.meses_amigo} para él</li></ul>
    <span class="row"><span class="fine kx k5">Consulta condiciones</span><span class="cta kx r k5">Infórmate</span></span></span>`, extra, VM, `data-steps="1750,2200,2800,3300,3900" data-dur="8600" data-loops="2"`),
  // 300×250 · oferta temporal del correo de Vivamóvil (promos.temporales): mismo formato que Plan Amigo
  temp: (o, extra = "") => ad(`vm-mr vm-friend vm-temp ${o.tema || ""}`, `${LogoCard()}${TelCard(5100)}<span class="wipe"></span><span class="logo-box"><img src="${LOGO}" alt="Vivamóvil"></span>
    <span class="body"><span class="eyebrow kx l k1">${o.antetitulo}</span><span class="big kx pop k2">${o.grande}</span><h4 class="kx k3">${o.titular}</h4>
    ${o.linea ? `<ul><li class="kx l k4">${o.linea}</li></ul>` : ""}
    <span class="row"><span class="fine kx k5">${o.letra_pequena}</span><span class="cta kx r k5">${o.cta || "Infórmate"}</span></span></span>`, extra, VM, `data-steps="1750,2200,2800,3300,3900" data-dur="8600" data-loops="2"`),
  // 300×600 · Tándem: primero foto a pantalla (cambia de una pareja de fotos a otra) y luego la ficha completa
  halfpage: () => ad("vm-hp", `${LogoCard()}${TelCard(10700)}<span class="logo-box"><img src="${LOGO}" alt="Vivamóvil"></span><span class="slides">
    <span class="sl s-photo" data-steps="1550,2100,3200,3900" data-dur="6900">
      <span class="pic kb"><img src="publi/fotos-vm/chico.jpg" alt="Cliente de Vivamóvil con su móvil" loading="lazy"><img class="kx fade k3" src="publi/fotos-vm/promo-amigo.jpg" alt="Dos clientes de Vivamóvil" loading="lazy"></span>
      <span class="cap"><span class="eyebrow kx l k1">${T.tandem.nombre}</span><h4 class="kx k2">Fibra y dos móviles para la pareja</h4>${Price(T.tandem.precio, "€/mes", "kx pop k4")}</span></span>
    <span class="sl body act" data-steps="200,500,900,1100,1300,1500,2100,2600" data-dur="7400">
      <span class="eyebrow kx l k1">${T.tandem.nombre}</span><h4 class="kx k2">Fibra y dos móviles para la pareja</h4>
      <ul><li class="kx l k3">${T.tandem.lineas}</li><li class="kx l k4">${T.tandem.datos}</li><li class="kx l k5">${T.tandem.tv}</li><li class="kx l k6">Alta y cuota de línea gratis</li></ul>
      ${Price(T.tandem.precio, "€/mes", "kx pop k7")}<span class="cta kx k7">Llama gratis al ${V.telefono}</span>
      <span class="office kx k8">Oficina de Coria del Río: ${V.oficina_coria}</span>
      <span class="fine kx k8">${V.condiciones}</span></span></span>`, "only-desk", T.tandem.url, `data-loops="2" data-end="1"`),
  mega: () => `<div class="ad-mega">${AD.leaderboard()}${AD.mobileTop()}</div>`,
  // 320×50 · barra anclada en móvil
  sticky: () => `<a class="vm vmx vm-an" href="${T.basica.url}" target="_blank" rel="sponsored noopener" aria-label="Anuncio de Vivamóvil" data-steps="1500,4000,6400" data-dur="10600" data-loops="2">${LogoCard()}${TelCard(7300)}<span class="logo-box"><img src="${LOGO}" alt="Vivamóvil"></span>
    <span class="msg"><span class="ln big kx l k1 ko2 tmp"><b>Fibra desde ${T.basica.precio} €/mes</b></span><span class="ln big kx k2 ko3 tmp"><b>Llama gratis</b><span>${V.telefono}</span></span>
    <span class="ln kx k3"><b>Fibra desde ${T.basica.precio} €/mes</b><span>Llama gratis: ${V.telefono}</span></span></span><span class="cta">Ver</span></a>`
};
function mountStaticAds() {
  const st = document.getElementById("ad-sticky");
  let closed = false; try { closed = sessionStorage.getItem("vm-sticky") === "0"; } catch (e) {}
  if (closed) return;
  st.innerHTML = `<button class="close" type="button" aria-label="Cerrar anuncio">×</button><span class="ad-label" style="position:absolute;left:max(16px, env(safe-area-inset-left, 0px));top:-18px;background:var(--paper);padding:2px 6px">Publicidad</span>${AD.sticky()}`;
  st.classList.add("on");
  if (window.VMAnim) VMAnim.scan(st);
  st.querySelector(".close").addEventListener("click", () => { st.classList.remove("on"); st.innerHTML = ""; try { sessionStorage.setItem("vm-sticky", "0"); } catch (e) {} });
}
// laterales 450×1000: cada uno alterna sus dos ofertas (con su foto) durante 30 s como máximo y se para en la que toca en esta página
const skySlide = (cls, photo, alt, inner, href = VM) => `<span class="sl ${cls}" data-href="${href}"><span class="wipe"></span><span class="pic kb"><img src="publi/fotos-vm/${photo}.jpg" alt="${alt}"></span><span class="txt">${inner}</span></span>`;
const skyAd = (slides, end) => `<span class="ad-label">Publicidad</span><div class="sky-wrap"><a class="vm vmx vm-sky" href="${VM}" target="_blank" rel="sponsored noopener" aria-label="Anuncio de Vivamóvil" data-steps="300,800,1300,1900,2600" data-dur="7200" data-loops="2" data-end="${end}">${LogoCard()}${TelCard(12200)}<span class="logo-box"><img src="${LOGO}" alt="Vivamóvil"></span><span class="slides">${slides.map((sl, i) => (i === 0 ? sl.replace('<span class="sl ', '<span data-steps="1600,2100,2600,3200,3900" data-dur="8400" class="sl ') : sl)).map((sl, i) => i === end ? sl.replace('class="sl ', 'class="sl act ') : sl).join("")}</span></a></div>`;
const RAILS = {
  left: [
    () => skySlide("", "chico", "Cliente de Vivamóvil con su móvil", `<span class="eyebrow kx l k1">${T.tandem.nombre}</span><h4 class="kx k2">Fibra y dos móviles ilimitados</h4><p class="kx k3">${T.tandem.datos} y ${T.tandem.tv}</p>${Price(T.tandem.precio, "€/mes", "kx pop k4")}<span class="cta kx k5">Lo quiero</span>`, T.tandem.url),
    () => skySlide("lime", "promo-amigo", "Dos clientes de Vivamóvil", `<span class="eyebrow kx l k1">Plan Amigo</span><h4 class="kx k2"><span class="cnt" data-to="${PR.amigo.total_meses}">${PR.amigo.total_meses}</span> meses gratis entre los dos</h4><p class="kx k3">Trae a un amigo: ${PR.amigo.meses_cliente} meses para ti y ${PR.amigo.meses_amigo} para él</p><span class="cta kx k5" style="margin-top:auto">Infórmate</span>`)
  ],
  right: [
    () => skySlide("", "presentadores", "Presentadores de las televisiones locales de Vivamóvil", `<span class="eyebrow kx l k1">Coriavisión</span><h4 class="kx k2">La tele de Coria, solo en Vivamóvil</h4><p class="kx k3">Con ${T.family.nombre}: fibra, ${T.family.tv} y móviles ilimitados</p>${Price(T.family.precio, "€/mes", "kx pop k4")}<span class="cta kx k5">Ver tarifa</span>`, PR.coriavision_url),
    () => skySlide("white", "xiaomi", "Productos Xiaomi", `<span class="eyebrow kx l k1">Regala Xiaomi</span><h4 class="kx k2">Un ${PR.xiaomi.descuento} de descuento para clientes</h4><p class="kx k3">Móviles, robots aspiradores, patinetes y más</p><span class="cta kx k5" style="margin-top:auto">Ver catálogo</span>`, PR.xiaomi.url)
  ]
};
let railTurn = 0;
function mountRails() {
  const i = railTurn++ % 2;
  document.getElementById("rail-l").innerHTML = skyAd(RAILS.left.map(f => f()), i);
  document.getElementById("rail-r").innerHTML = skyAd(RAILS.right.map(f => f()), i);
  fitRails();
}
// Laterales 450x1000 anclados justo debajo de la línea de secciones; se escalan si no caben y se ocultan si el hueco es menor de 160 px.
const SKY_W = 450, SKY_H = 1000, COL = 1180, GAP = 24;
function fitRails() {
  const vw = document.documentElement.clientWidth, vh = window.innerHeight;
  const side = (vw - COL) / 2 - GAP * 2;
  const nav = document.querySelector("nav.sections").getBoundingClientRect();
  const top = Math.max(nav.bottom, 0) + 14;
  const w = Math.min(SKY_W, side, (vh - top - 34) * SKY_W / SKY_H);
  ["rail-l", "rail-r"].forEach(id => {
    const el = document.getElementById(id);
    if (w < 160) { el.classList.remove("on"); return; }
    el.classList.add("on");
    const s = w / SKY_W, wrap = el.querySelector(".sky-wrap"), a = el.querySelector(".vm-sky");
    wrap.style.width = w + "px"; wrap.style.height = SKY_H * s + "px";
    a.style.transform = `scale(${s})`;
    el.style[id === "rail-l" ? "left" : "right"] = `calc(50% - ${COL / 2 + GAP}px - ${w}px)`;
    el.style.top = top + "px";
  });
}
window.addEventListener("resize", fitRails);
window.addEventListener("scroll", fitRails, { passive: true });

function render() {
  /* La Mesa solo funciona dentro de Claude */
  const h = (location.hash || "#portada").slice(1);
  const app = document.getElementById("app");
  let current = "portada";
  if (h === "como-trabajamos") { app.innerHTML = howWeWork(); applySeo(null, "Cómo trabajamos | El Coriano"); current = ""; }
  else if (byId[h]) { app.innerHTML = article(byId[h]); current = byId[h].sec; applySeo(byId[h]); }
  else if (h === "ultimas") { app.innerHTML = latest(); current = "ultimas"; applySeo(null, "Últimas noticias de Coria del Río | El Coriano"); }
  else if (SECTIONS.some(s => s[0] === h) && h !== "portada") { app.innerHTML = section(h); current = h; applySeo(null, `${secName(h)} en Coria del Río | El Coriano`); }
  else { app.innerHTML = front(); applySeo(null); }
  document.getElementById("nav").innerHTML = SECTIONS.map(([id, n]) => `<a href="#${id}" ${id === current ? 'aria-current="page"' : ""}>${n}</a>`).join("") + `<a class="latest" href="#ultimas" ${current === "ultimas" ? 'aria-current="page"' : ""}>Últimas noticias</a>`;
  document.getElementById("ticker-bar").hidden = current !== "portada";
  mountRails();
  window.scrollTo(0, 0);
  if (window.VMAnim) VMAnim.scan(document);
  document.documentElement.classList.add("listo");
}
// «Hoy es noticia»: temas concretos. Campo opcional `tema`; si falta, la primera etiqueta SEO.
const temaOf = a => a.tema || (a.seo && a.seo[3] && a.seo[3][0]) || a.kicker;
// Con una apertura de peso 4 y el campo `ultima_hora` ({hora, texto}), el cintillo «Última hora» sustituye a «Hoy es noticia».
function setTicker(L) {
  const t = document.getElementById("ticker"), bar = document.getElementById("ticker-bar");
  const u = L && L.ultima_hora;
  bar.classList.toggle("breaking", !!u);
  t.innerHTML = u ? `<b class="uh">Última hora</b>${u.hora ? `<span class="uh-h">${u.hora}</span>` : ""}<a href="#${L.id}">${u.texto}</a>`
    : `<b>Hoy es noticia</b>` + ORDER.filter(a => a.sec !== "opinion").filter((a, i, arr) => arr.findIndex(x => temaOf(x) === temaOf(a)) === i).slice(0, 7).map(a => `<a href="#${a.id}">${temaOf(a)}</a>`).join("");
}
setTicker(null);
document.getElementById("app").addEventListener("click", e => {
  const b = e.target.closest('.tabs [role="tab"]'); if (!b) return;
  const box = b.closest(".tabs");
  box.querySelectorAll('[role="tab"]').forEach(t => { const on = t === b; t.setAttribute("aria-selected", on); box.querySelector("#" + t.getAttribute("aria-controls")).hidden = !on; });
});
window.addEventListener("hashchange", render);
document.getElementById("today").textContent = (() => { const [y, m, d] = HOY.split("-").map(Number); const t = new Date(y, m - 1, d).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); return t.charAt(0).toUpperCase() + t.slice(1); })();
mountStaticAds();
/* Visitas por noticia. Cloudflare Web Analytics solo distingue páginas por la ruta y solo cuenta
   cambios hechos con pushState (no los de «#» ni los de «?»). Cada noticia lleva su propia ruta,
   /n/<id>#<id>; la web sigue mostrando lo que indica el «#». Las rutas /n/<id> existen de verdad:
   construir.py crea n/<id>.html con la vista previa de la noticia, que redirige a /#<id>. */
(function () {
  try { const r = sessionStorage.getItem("ec-ref"); if (r !== null) { sessionStorage.removeItem("ec-ref"); Object.defineProperty(document, "referrer", { get: () => r }); } } catch (e) {}
  if (!window.history || !history.pushState) return;
  const dePath = () => { const m = location.pathname.match(/^\/n\/([^\/]+)/); return m ? decodeURIComponent(m[1]) : ""; };
  const actual = () => (location.hash || "").slice(1) || dePath() || "portada";
  const dir = h => byId[h] ? "/n/" + encodeURIComponent(h) + "#" + h : "/#" + (h || "portada");
  // Al entrar: la dirección se ajusta antes de que cargue el contador, sin crear historial.
  try { history.replaceState(history.state, "", dir(actual())); } catch (e) {}
  document.addEventListener("click", e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.target) return;
    const h = a.getAttribute("href").slice(1);
    if (!h) return;
    e.preventDefault();
    if (h !== actual()) history.pushState(null, "", dir(h));
    render();
  });
  window.addEventListener("popstate", render);
})();
render();
