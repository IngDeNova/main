/* =====================================================================
   SCRIVANIA — il motore del sito.
   Non serve modificarlo: tutti i testi e i progetti stanno in contenuti.js.
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- lingua e testi dell'interfaccia ---------- */
  var L = "it";
  try { if ((localStorage.getItem("gt-lingua") || "") === "en") L = "en"; } catch (e) {}

  var UI = {
    m_chi: { it: "Chi sono", en: "About" },
    m_percorso: { it: "Percorso", en: "Career" },
    m_contatti: { it: "Contatti", en: "Contact" },
    aperti: { it: "aperti", en: "opened" },
    scrivania: { it: "Scrivania", en: "Desktop" },
    nota_t: { it: "NOTA", en: "NOTE" },
    nota: { it: "Apri le cartelle come sul computer.\nNel Cestino c'è una sorpresa.", en: "Open the folders like on a computer.\nThere is a surprise in the Bin." },
    leggimi: { it: "Leggimi.txt", en: "ReadMe.txt" },
    curriculum: { it: "Curriculum.pdf", en: "Resume.pdf" },
    tesi: { it: "Bivacco.dwg", en: "Bivouac.dwg" },
    referenze: { it: "Referenze", en: "References" },
    taccuino: { it: "Taccuino", en: "Notebook" },
    contatti: { it: "Contatti.vcf", en: "Contact.vcf" },
    cestino: { it: "Cestino", en: "Bin" },
    elementi: { it: "elementi", en: "items" },
    foto: { it: "foto", en: "photos" },
    documento: { it: "documento", en: "document" },
    nessuna_foto: { it: "Le foto di questo progetto arriveranno presto.", en: "Photos of this project are coming soon." },
    software: { it: "Strumenti", en: "Tools" },
    colleghi: { it: "Con", en: "With" },
    vedi_foto: { it: "Vedi le foto →", en: "See the photos →" },
    esperienze: { it: "Esperienze", en: "Experience" },
    formazione: { it: "Formazione e abilitazioni", en: "Education and licences" },
    lingue: { it: "Lingue", en: "Languages" },
    scarica_cv: { it: "Scarica il CV (PDF)", en: "Download CV (PDF)" },
    resp: { it: "Responsabile su LinkedIn", en: "Manager on LinkedIn" },
    azienda: { it: "Pagina aziendale", en: "Company page" },
    taccuino_vuoto: { it: "Cartella ancora vuota.\nQui arriveranno gli articoli: note dal cantiere, dallo studio e da quello che sto imparando.", en: "This folder is still empty.\nArticles will land here: notes from sites, the studio and what I'm learning." },
    scrivi: { it: "Scrivimi", en: "Write to me" },
    salva_contatto: { it: "Salva il contatto", en: "Save contact" },
    chiama: { it: "Chiama", en: "Call" },
    cestino_t: { it: "Il Cestino", en: "The Bin" },
    cestino_testo: { it: "Vuoto. In cantiere ho imparato a non buttare niente: neanche un container (vedi la tesi).\n\nHai aperto tutto? Allora scrivimi.", en: "Empty. On site I learned not to throw anything away: not even a shipping container (see the thesis).\n\nOpened everything? Then write to me." },
    benv_t: { it: "Benvenuto sulla mia scrivania", en: "Welcome to my desktop" },
    benv: { it: "Qui tengo cantieri, progetti e appunti. Apri le cartelle come faresti sul computer.", en: "This is where I keep sites, projects and notes. Open the folders as you would on a computer." },
    esploro: { it: "Esploro da solo", en: "I'll explore" },
    apri_leggimi: { it: "Apri Leggimi", en: "Open ReadMe" },
    chiudi: { it: "Chiudi", en: "Close" },
    riduci: { it: "Riduci", en: "Minimise" },
    progetti: { it: "progetti", en: "projects" },
    link: { it: "Collegamenti", en: "Links" },
    versione_classica: { it: "Versione classica del sito", en: "Classic version of the site" },
    apri_prog: { it: "Apri", en: "Open" },
    riservati: { it: "progetti riservati", en: "private projects" },
    riservati_t: { it: "Alcuni progetti sono riservati.", en: "Some projects are private." },
    password: { it: "Password", en: "Password" },
    sblocca: { it: "Sblocca", en: "Unlock" },
    sbagliata: { it: "Password non corretta.", en: "Wrong password." },
    blocca: { it: "Blocca di nuovo", en: "Lock again" }
  };
  function t(x) {
    if (x == null) return "";
    if (typeof x === "string") return x;
    return x[L] != null ? x[L] : (x.it != null ? x.it : "");
  }
  function u(k) { return t(UI[k]); }

  /* ---------- utilità ---------- */
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k === "style") n.setAttribute("style", v);
      else if (k.indexOf("on") === 0) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    });
    (kids || []).forEach(function (c) { if (c != null) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function g(n) { try { return new Function("return typeof " + n + " !== 'undefined' ? " + n + " : null")(); } catch (e) { return null; } }
  var OK = !!g("SITO");
  var IMG = (OK && SITO.cartellaImmagini) || "docs/";
  function fotoUrl(cartella, n) { return IMG + cartella + "/" + cartella + pad(n) + ".jpg"; }
  function cssUrl(s) { return 'url("' + String(s).replace(/"/g, "%22") + '")'; }
  function largo() { return window.matchMedia("(min-width: 761px)").matches; }

  var SEZ = g("SEZIONI") || [];
  var PRJ = g("PROGETTI") || [];
  var ESP = g("ESPERIENZE") || [];
  var FOR = g("FORMAZIONE") || [];
  var LIN = g("LINGUE") || [];
  var REF = g("REFERENZE") || [];
  var TAC = g("TACCUINO") || [];
  var CODICE = g("codiceTaccuino") || "";
  var sbloccato = false;
  try { sbloccato = sessionStorage.getItem("gt-taccuino") === CODICE && !!CODICE; } catch (e) {}
  var C = (OK && SITO.contatti) || {};
  var COLORI = ["#E07A3F", "#4C86C9", "#8FB07A", "#B79A3B", "#9C6BB0", "#3E9C9C"];

  function sezione(id) { for (var i = 0; i < SEZ.length; i++) if (SEZ[i].id === id) return { s: SEZ[i], i: i }; return null; }
  function progetto(c) { for (var i = 0; i < PRJ.length; i++) if (PRJ[i].cartella === c) return PRJ[i]; return null; }
  function coloreSez(id) { var x = sezione(id); return x ? COLORI[x.i % COLORI.length] : "#8FB07A"; }
  function tesi() { for (var i = 0; i < FOR.length; i++) if (FOR[i].nota) return FOR[i]; return null; }

  /* ---------- le icone del desktop ---------- */
  function iconeDesktop() {
    var a = [{ id: "leggimi", tipo: "file", ext: "TXT", c: "#5F6359", nome: u("leggimi") }];
    SEZ.forEach(function (s, i) { a.push({ id: "sez:" + s.id, tipo: "cartella", c: COLORI[i % COLORI.length], nome: t(s.titolo) }); });
    a.push({ id: "percorso", tipo: "file", ext: "PDF", c: "#C0392B", nome: u("curriculum") });
    if (tesi()) a.push({ id: "tesi", tipo: "file", ext: "DWG", c: "#B8461B", nome: u("tesi") });
    if (REF.length) a.push({ id: "referenze", tipo: "cartella", c: "#7D8A80", nome: u("referenze") });
    a.push({ id: "taccuino", tipo: "cartella", c: "#B79A3B", nome: u("taccuino") });
    a.push({ id: "contatti", tipo: "file", ext: "VCF", c: "#2F6B4F", nome: u("contatti") });
    a.push({ id: "cestino", tipo: "cestino", nome: u("cestino") });
    return a;
  }
  function disegnoIcona(i) {
    if (i.tipo === "cartella") return el("span", { class: "cartella", style: "--c:" + i.c, "aria-hidden": "true" });
    if (i.tipo === "cestino") return el("span", { class: "cestino", "aria-hidden": "true" });
    return el("span", { class: "file", style: "--c:" + i.c, "aria-hidden": "true" }, [el("span", { text: i.ext })]);
  }

  /* ---------- stato ---------- */
  var pila = [];          // finestre aperte, dall'ultima in fondo
  var nodi = {};          // id -> elemento finestra
  var posizioni = {};     // id -> {x, y} su computer
  var viste = {};         // icone già aperte
  try { viste = JSON.parse(localStorage.getItem("gt-viste") || "{}") || {}; } catch (e) { viste = {}; }

  /* ---------- contenuto delle finestre ---------- */
  function finestra(id) {
    var p, x;
    if (id === "leggimi") return {
      percorso: "~/" + u("leggimi"), titolo: SITO.nome,
      corpo: [
        el("p", { class: "meta", text: t(SITO.qualifica).replace(/\n/g, " · ") }),
        el("p", { text: t(SITO.presentazione) }),
        el("p", { class: "meta", text: t(SITO.sede).replace(/\n/g, " · ") }),
        el("div", { class: "bottoni" }, [
          el("button", { type: "button", class: "bottone pieno", onclick: function () { apri("percorso"); }, text: u("m_percorso") + " →" }),
          el("button", { type: "button", class: "bottone", onclick: function () { apri("contatti"); }, text: u("m_contatti") })
        ])
      ], stato: u("documento")
    };
    if (id.indexOf("sez:") === 0) {
      x = sezione(id.slice(4)); if (!x) return null;
      var lista = PRJ.filter(function (q) { return q.sezione === x.s.id; });
      var col = COLORI[x.i % COLORI.length];
      return {
        percorso: "~/" + t(x.s.titolo) + "/", titolo: t(x.s.titolo),
        corpo: [
          el("p", { text: t(x.s.sottotitolo) }),
          el("div", { class: "griglia" }, lista.map(function (q) {
            var ante = q.foto > 0
              ? el("span", { class: "anteprima" + (x.s.anteprime === "intere" ? " intera" : ""), style: "background-image:" + cssUrl(fotoUrl(q.cartella, q.copertina || 1)) })
              : el("span", { class: "cartella", style: "--c:" + col });
            return el("button", { type: "button", class: "elemento", onclick: function () { apri("p:" + q.cartella); } }, [
              ante,
              el("span", { class: "n", text: t(q.titolo) }),
              el("span", { class: "m", text: (q.periodo ? t(q.periodo) + " · " : "") + (q.foto > 0 ? q.foto + " " + u("foto") : "—") })
            ]);
          }))
        ], stato: lista.length + " " + u("progetti")
      };
    }
    if (id.indexOf("p:") === 0) {
      p = progetto(id.slice(2)); if (!p) return null;
      x = sezione(p.sezione);
      var intere = x && x.s.anteprime === "intere";
      var urls = []; for (var k = 1; k <= (p.foto || 0); k++) urls.push(fotoUrl(p.cartella, k));
      var schede = [];
      if (p.software) schede.push(el("span", { class: "scheda", text: u("software") + ": " + t(p.software) }));
      if (p.colleghi) schede.push(el("span", { class: "scheda", text: u("colleghi") + ": " + t(p.colleghi) }));
      return {
        percorso: "~/" + (x ? t(x.s.titolo) : "") + "/" + t(p.titolo) + "/", titolo: t(p.titolo),
        corpo: [
          p.periodo ? el("p", { class: "meta", text: t(p.periodo) }) : null,
          el("p", { text: t(p.descrizione) }),
          schede.length ? el("div", { class: "schede" }, schede) : null,
          p.link && p.link.length ? el("div", { class: "bottoni" }, p.link.map(function (l) {
            return el("a", { class: "bottone", href: l.url, target: "_blank", rel: "noopener", text: t(l.testo) + " ↗" });
          })) : null,
          urls.length
            ? el("div", { class: "griglia-foto" }, urls.map(function (src, j) {
                return el("button", { type: "button", class: "foto" + (intere ? " intera" : ""), "aria-label": t(p.titolo) + " — " + u("foto") + " " + (j + 1), style: "background-image:" + cssUrl(src), onclick: function () { apriFoto(urls, j); } });
              }))
            : el("div", { class: "vuoto", text: u("nessuna_foto") })
        ], stato: urls.length ? urls.length + " " + u("foto") : u("documento")
      };
    }
    if (id === "percorso") {
      return {
        percorso: "~/" + u("curriculum"), titolo: u("m_percorso"),
        corpo: [
          C.cvPdf ? el("div", { class: "bottoni" }, [el("a", { class: "bottone pieno", href: C.cvPdf, target: "_blank", rel: "noopener", text: u("scarica_cv") })]) : null,
          el("h2", { text: u("esperienze") }),
          el("div", { class: "righe" }, ESP.map(function (e) {
            var att = t(e.attivita);
            return el("div", { class: "riga" }, [
              el("div", { class: "q", text: t(e.periodo) }),
              el("div", { class: "t", text: t(e.ruolo) }),
              el("div", { class: "s", text: t(e.ente) + (e.luogo ? " · " + t(e.luogo) : "") }),
              att && att.length ? el("ul", null, att.map(function (a) { return el("li", { text: a }); })) : null,
              e.vedi && progetto(e.vedi) ? el("a", { class: "vedi", href: "#/p/" + e.vedi, onclick: function (ev) { ev.preventDefault(); apri("p:" + e.vedi); }, text: u("vedi_foto") }) : null
            ]);
          })),
          el("h2", { text: u("formazione") }),
          el("div", { class: "righe" }, FOR.map(function (f) {
            return el("div", { class: "riga" }, [
              el("div", { class: "q", text: t(f.periodo) }),
              el("div", { class: "t", text: t(f.titolo) }),
              el("div", { class: "s", text: t(f.ente) }),
              f.nota ? el("p", { text: t(f.nota) }) : null
            ]);
          })),
          LIN.length ? el("h2", { text: u("lingue") }) : null,
          LIN.length ? el("div", { class: "schede" }, LIN.map(function (l) { return el("span", { class: "scheda", text: t(l.lingua) + " · " + t(l.livello) }); })) : null
        ], stato: ESP.length + " " + u("esperienze").toLowerCase()
      };
    }
    if (id === "tesi") {
      var f = tesi();
      return { percorso: "~/" + u("tesi"), titolo: t(f.titolo), corpo: [el("p", { class: "meta", text: t(f.periodo) + " · " + t(f.ente) }), el("p", { text: t(f.nota) })], stato: u("documento") };
    }
    if (id === "referenze") return {
      percorso: "~/" + u("referenze") + "/", titolo: u("referenze"),
      corpo: [el("div", { class: "righe" }, REF.map(function (r) {
        return el("div", { class: "riga" }, [
          el("div", { class: "t", text: r.nome }),
          el("div", { class: "s", text: t(r.cosa) }),
          el("div", { class: "bottoni" }, [
            r.responsabile ? el("a", { class: "bottone", href: r.responsabile, target: "_blank", rel: "noopener", text: u("resp") + " ↗" }) : null,
            r.azienda ? el("a", { class: "bottone", href: r.azienda, target: "_blank", rel: "noopener", text: u("azienda") + " ↗" }) : null
          ])
        ]);
      }))], stato: REF.length + " " + u("elementi")
    };
    if (id === "taccuino") {
      var pubblici = TAC.filter(function (a) { return !a.protetto; });
      var riservati = TAC.filter(function (a) { return a.protetto; });
      var visibili = sbloccato ? TAC : pubblici;
      var voce = function (a) {
        return el("div", { class: "riga" }, [
          el("div", { class: "q", text: t(a.data) + (a.categoria ? " · " + t(a.categoria) : "") }),
          el("div", { class: "t", text: t(a.titolo) }),
          a.testo ? el("p", { text: t(a.testo) }) : null,
          a.link ? el("div", { class: "bottoni" }, [el("a", { class: "bottone pieno", href: a.link, target: "_blank", rel: "noopener", text: u("apri_prog") + " ↗" })]) : null
        ]);
      };
      var corpo = [];
      if (riservati.length && !sbloccato) {
        var msg = el("p", { class: "meta", style: "color:#b23a2c", text: "" });
        var campo = el("input", { type: "password", id: "pw-taccuino", autocomplete: "off", class: "campo", "aria-label": u("password") });
        var form = el("form", { class: "sblocco", onsubmit: function (e) {
          e.preventDefault();
          verifica(campo.value, function (ok) {
            if (ok) { sbloccato = true; try { sessionStorage.setItem("gt-taccuino", CODICE); } catch (x) {} ricostruisci("taccuino"); }
            else { msg.textContent = u("sbagliata"); campo.select(); }
          });
        } }, [
          el("span", { class: "lucchetto", "aria-hidden": "true" }),
          el("div", { class: "sblocco-testo" }, [
            el("strong", { text: u("riservati_t") }),
            el("span", { class: "meta", text: riservati.length + " " + u("riservati") })
          ]),
          el("label", { for: "pw-taccuino", class: "nascosto", text: u("password") }),
          campo,
          el("button", { type: "submit", class: "bottone pieno", text: u("sblocca") })
        ]);
        corpo.push(form, msg);
      }
      if (visibili.length) corpo.push(el("div", { class: "righe" }, visibili.map(voce)));
      else if (!riservati.length) corpo.push(el("div", { class: "vuoto", style: "white-space:pre-line", text: u("taccuino_vuoto") }));
      if (sbloccato && riservati.length) corpo.push(el("div", { class: "bottoni" }, [el("button", { type: "button", class: "bottone", onclick: function () { sbloccato = false; try { sessionStorage.removeItem("gt-taccuino"); } catch (x) {} ricostruisci("taccuino"); }, text: u("blocca") })]));
      return { percorso: "~/" + u("taccuino") + "/", titolo: u("taccuino"), corpo: corpo, stato: visibili.length + " " + u("elementi") };
    }
    if (id === "contatti") return {
      percorso: "~/" + u("contatti"), titolo: u("scrivi"),
      corpo: [
        el("p", { text: t(C.indirizzo) }),
        el("div", { class: "bottoni" }, [
          C.email ? el("a", { class: "bottone pieno", href: "mailto:" + C.email, text: C.email }) : null,
          C.telefono ? el("a", { class: "bottone", href: "tel:" + C.telefono.replace(/\s/g, ""), text: u("chiama") + " " + C.telefono }) : null,
          C.linkedin ? el("a", { class: "bottone", href: C.linkedin, target: "_blank", rel: "noopener", text: "LinkedIn ↗" }) : null,
          el("button", { type: "button", class: "bottone", onclick: scaricaVcf, text: u("salva_contatto") })
        ]),
        el("p", { class: "meta" }, [el("a", { href: "classico.html", text: u("versione_classica") })])
      ], stato: u("documento")
    };
    if (id === "cestino") return { percorso: "~/" + u("cestino") + "/", titolo: u("cestino_t"), corpo: [el("p", { text: u("cestino_testo") }), el("div", { class: "bottoni" }, [el("button", { type: "button", class: "bottone pieno", onclick: function () { apri("contatti"); }, text: u("scrivi") + " →" })])], stato: "0 " + u("elementi") };
    return null;
  }

  function scaricaVcf() {
    var nome = (SITO.nome || "").split(" ");
    var adr = t(C.indirizzo).split("\n");
    var v = ["BEGIN:VCARD", "VERSION:3.0",
      "N:" + (nome.slice(1).join(" ")) + ";" + nome[0] + ";;;", "FN:" + SITO.nome,
      "ORG:" + t(SITO.sede).split("\n")[0],
      C.email ? "EMAIL;TYPE=INTERNET:" + C.email : "",
      C.telefono ? "TEL;TYPE=CELL:" + C.telefono : "",
      C.linkedin ? "URL:" + C.linkedin : "",
      adr.length > 1 ? "ADR;TYPE=WORK:;;" + (adr[1] || "") + ";" + (adr[2] || "") + ";;;" : "",
      "END:VCARD"].filter(Boolean).join("\r\n");
    var a = el("a", { href: URL.createObjectURL(new Blob([v], { type: "text/vcard" })), download: (SITO.nome || "contatto").replace(/\s+/g, "_") + ".vcf" });
    document.body.appendChild(a); a.click(); a.remove();
  }

  function verifica(testo, fatto) {
    var v = String(testo || "").trim().toLowerCase();
    if (!window.crypto || !crypto.subtle || !window.TextEncoder) { fatto(false); return; }
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(v)).then(function (buf) {
      var h = Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
      fatto(h === CODICE);
    }, function () { fatto(false); });
  }
  function ricostruisci(id) {
    var vecchia = nodi[id], nuova = costruisci(id);
    if (vecchia && nuova) { box.replaceChild(nuova, vecchia); nodi[id] = nuova; disponi(); }
  }

  /* ---------- gestione finestre ---------- */
  var box = document.getElementById("finestre");
  function hashDi(id) { return "#/" + id.replace(":", "/"); }
  function idDaHash(h) {
    h = (h || "").replace(/^#\/?/, "");
    if (!h) return null;
    var m = /^s\/(.+)$/.exec(h); if (m) return "sez:" + decodeURIComponent(m[1]);
    m = /^(sez|p)\/(.+)$/.exec(h); if (m) return m[1] + ":" + decodeURIComponent(m[2]);
    return decodeURIComponent(h);
  }
  function maxFinestre() { return largo() ? 4 : 3; }

  function costruisci(id) {
    var d = finestra(id); if (!d) return null;
    var n = el("section", { class: "finestra", role: "dialog", "aria-label": d.titolo, "data-id": id });
    var barra = el("div", { class: "f-barra" }, [
      el("button", { type: "button", class: "f-btn", "aria-label": u("chiudi"), style: "--c:var(--rosso)", onclick: function (e) { e.stopPropagation(); chiudi(id); } }, [el("span")]),
      el("button", { type: "button", class: "f-btn", "aria-label": u("riduci"), style: "--c:var(--giallo)", onclick: function (e) { e.stopPropagation(); chiudi(id); } }, [el("span")]),
      el("span", { class: "f-percorso", text: d.percorso })
    ]);
    var corpo = el("div", { class: "f-corpo" }, [el("h1", { text: d.titolo })].concat(d.corpo));
    n.appendChild(barra); n.appendChild(corpo); n.appendChild(el("div", { class: "f-stato", text: d.stato }));
    n.addEventListener("pointerdown", function () { if (pila[pila.length - 1] !== id) porta(id); });
    trascina(n, barra, id);
    return n;
  }

  function trascina(n, barra, id) {
    var avvio = null;
    barra.addEventListener("pointerdown", function (e) {
      if (!largo() || e.target.closest("button")) return;
      var p = posizioni[id];
      avvio = { x: e.clientX, y: e.clientY, px: p.x, py: p.y };
      barra.setPointerCapture(e.pointerId); barra.style.cursor = "grabbing";
    });
    barra.addEventListener("pointermove", function (e) {
      if (!avvio) return;
      var x = Math.max(-200, Math.min(window.innerWidth - 120, avvio.px + e.clientX - avvio.x));
      var y = Math.max(38, Math.min(window.innerHeight - 60, avvio.py + e.clientY - avvio.y));
      posizioni[id] = { x: x, y: y }; n.style.left = x + "px"; n.style.top = y + "px";
    });
    function fine() { avvio = null; barra.style.cursor = ""; }
    barra.addEventListener("pointerup", fine); barra.addEventListener("pointercancel", fine);
  }

  function disponi() {
    pila.forEach(function (id, k) {
      var n = nodi[id]; if (!n) return;
      n.style.zIndex = 10 + k;
      n.classList.toggle("sopra", k === pila.length - 1);
      if (!posizioni[id]) posizioni[id] = { x: 250 + (k % 4) * 36, y: 56 + (k % 4) * 34 };
      n.style.left = posizioni[id].x + "px"; n.style.top = posizioni[id].y + "px";
      n.style.setProperty("--sfalsa-y", (k * 22) + "px");
    });
    var top = pila[pila.length - 1];
    var d = top && nodi[top];
    document.getElementById("menu-titolo").textContent = d ? d.getAttribute("aria-label") : u("scrivania");
    aggiornaIcone();
  }

  function apri(id, daStoria) {
    if (!nodi[id]) {
      var n = costruisci(id); if (!n) return;
      nodi[id] = n; box.appendChild(n);
    }
    pila = pila.filter(function (x) { return x !== id; }).concat(id);
    while (pila.length > maxFinestre()) { var via = pila.shift(); rimuovi(via); }
    var base = id.indexOf("p:") === 0 ? null : id;
    if (base) { viste[base] = true; try { localStorage.setItem("gt-viste", JSON.stringify(viste)); } catch (e) {} }
    chiudiBenvenuto();
    disponi();
    if (!daStoria) { try { history.pushState({ w: id }, "", hashDi(id)); } catch (e) {} }
    var c = nodi[id].querySelector(".f-corpo"); if (c && !largo()) c.scrollTop = 0;
  }
  function porta(id) { pila = pila.filter(function (x) { return x !== id; }).concat(id); disponi(); }
  function rimuovi(id) { if (nodi[id]) { nodi[id].remove(); delete nodi[id]; } delete posizioni[id]; }
  function chiudi(id) {
    pila = pila.filter(function (x) { return x !== id; });
    rimuovi(id); disponi();
    var top = pila[pila.length - 1];
    try { history.replaceState(top ? { w: top } : null, "", top ? hashDi(top) : location.pathname + location.search); } catch (e) {}
  }
  window.addEventListener("popstate", function () {
    var id = idDaHash(location.hash);
    if (id && finestra(id)) { apri(id, true); return; }
    var top = pila[pila.length - 1]; if (top) { pila.pop(); rimuovi(top); disponi(); }
  });

  /* ---------- desktop, dock, nota ---------- */
  function aggiornaIcone() {
    var ic = iconeDesktop();
    var top = pila[pila.length - 1];
    var box = document.getElementById("icone"); box.innerHTML = "";
    ic.forEach(function (i) {
      box.appendChild(el("button", { type: "button", class: "icona" + (top === i.id ? " attiva" : ""), onclick: function () { apri(i.id); } }, [disegnoIcona(i), el("span", { class: "nome", text: i.nome })]));
    });
    var n = ic.filter(function (i) { return viste[i.id]; }).length;
    document.getElementById("contatore").textContent = u("aperti") + " " + n + "/" + ic.length;

    var dock = document.getElementById("dock"); dock.innerHTML = "";
    var d = [{ id: "leggimi", ext: "TXT", c: "#5F6359", nome: u("leggimi") }];
    SEZ.slice(0, 3).forEach(function (s, i) { d.push({ id: "sez:" + s.id, ext: "DIR", c: COLORI[i % COLORI.length], nome: t(s.titolo) }); });
    d.push({ id: "percorso", ext: "PDF", c: "#C0392B", nome: u("curriculum") });
    d.push({ id: "contatti", ext: "VCF", c: "#2F6B4F", nome: u("contatti") });
    d.push({ id: "cestino", ext: "BIN", c: "#7D8580", nome: u("cestino") });
    d.forEach(function (x) {
      dock.appendChild(el("button", { type: "button", "aria-label": x.nome, title: x.nome, class: pila.indexOf(x.id) >= 0 ? "aperto" : "", onclick: function () { apri(x.id); } }, [
        x.id === "cestino" ? el("span", { class: "q q-cestino" }, [el("span", { class: "cestino", "aria-hidden": "true" })]) : el("span", { class: "q", style: "--c:" + x.c, text: x.ext }), el("span", { class: "punto" })
      ]));
    });
  }
  function testiFissi() {
    document.documentElement.lang = L;
    document.getElementById("lingua").textContent = L === "it" ? "EN" : "IT";
    Array.prototype.forEach.call(document.querySelectorAll("[data-t]"), function (b) { b.textContent = u(b.getAttribute("data-t")); });
    var nota = document.getElementById("nota"); nota.innerHTML = "";
    nota.appendChild(el("small", { text: u("nota_t") }));
    nota.appendChild(el("span", { style: "white-space:pre-line", text: (SITO.nome || "") + "\n" + u("nota") }));
  }
  function cambiaLingua() {
    L = L === "it" ? "en" : "it";
    try { localStorage.setItem("gt-lingua", L); } catch (e) {}
    testiFissi();
    var aperte = pila.slice();
    aperte.forEach(function (id) {
      var vecchia = nodi[id], nuova = costruisci(id);
      if (vecchia && nuova) { box.replaceChild(nuova, vecchia); nodi[id] = nuova; }
    });
    disponi();
  }

  /* ---------- benvenuto ---------- */
  var velo = null, dlg = null;
  function benvenuto() {
    velo = el("div", { class: "velo", onclick: chiudiBenvenuto });
    dlg = el("div", { class: "dialogo", role: "dialog", "aria-modal": "true", "aria-label": u("benv_t") }, [
      disegnoIcona({ tipo: "file", ext: "TXT", c: "#5F6359" }),
      el("h2", { text: u("benv_t") }),
      el("p", { text: u("benv") }),
      el("div", { class: "bottoni" }, [
        el("button", { type: "button", class: "bottone", onclick: chiudiBenvenuto, text: u("esploro") }),
        el("button", { type: "button", class: "bottone pieno", onclick: function () { apri("leggimi"); }, text: u("apri_leggimi") })
      ])
    ]);
    dlg.querySelector(".file").style.margin = "0 auto";
    var d = document.getElementById("desktop"); d.appendChild(velo); d.appendChild(dlg);
    setTimeout(function () { var b = dlg && dlg.querySelector(".pieno"); if (b) b.focus(); }, 50);
  }
  function chiudiBenvenuto() {
    if (velo) { velo.remove(); velo = null; }
    if (dlg) { dlg.remove(); dlg = null; try { localStorage.setItem("gt-benvenuto", "1"); } catch (e) {} }
  }

  /* ---------- foto a schermo intero ---------- */
  var sch = document.getElementById("schermo"), schImg = document.getElementById("schermo-img"), schConta = document.getElementById("schermo-conta");
  var fotoLista = [], fotoI = 0;
  function apriFoto(lista, i) { fotoLista = lista; fotoI = i; mostraFoto(); sch.hidden = false; document.getElementById("schermo-chiudi").focus(); }
  function mostraFoto() { schImg.src = fotoLista[fotoI]; schConta.textContent = (fotoI + 1) + " / " + fotoLista.length; }
  function sposta(d) { fotoI = (fotoI + d + fotoLista.length) % fotoLista.length; mostraFoto(); }
  function chiudiFoto() { sch.hidden = true; schImg.removeAttribute("src"); }
  document.getElementById("schermo-chiudi").addEventListener("click", chiudiFoto);
  document.getElementById("schermo-prec").addEventListener("click", function () { sposta(-1); });
  document.getElementById("schermo-succ").addEventListener("click", function () { sposta(1); });
  sch.addEventListener("click", function (e) { if (e.target === sch) chiudiFoto(); });
  var tx = null;
  sch.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  sch.addEventListener("touchend", function (e) { if (tx == null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) sposta(dx < 0 ? 1 : -1); tx = null; });

  document.addEventListener("keydown", function (e) {
    if (!sch.hidden) {
      if (e.key === "Escape") chiudiFoto();
      else if (e.key === "ArrowLeft") sposta(-1);
      else if (e.key === "ArrowRight") sposta(1);
      return;
    }
    if (e.key === "Escape") { if (dlg) chiudiBenvenuto(); else if (pila.length) chiudi(pila[pila.length - 1]); }
  });

  /* ---------- avvio ---------- */
  if (!OK) { document.body.innerHTML = '<p style="padding:20px;color:#fff;font-family:sans-serif">contenuti.js non è stato letto: controlla virgole e virgolette.</p>'; return; }
  var sf = SEZ[0] && SEZ[0].copertina;
  if (sf) document.getElementById("sfondo").style.backgroundImage = cssUrl(IMG + sf);
  document.getElementById("lingua").addEventListener("click", cambiaLingua);
  Array.prototype.forEach.call(document.querySelectorAll("[data-apri]"), function (b) { b.addEventListener("click", function () { apri(b.getAttribute("data-apri")); }); });
  testiFissi();
  aggiornaIcone();
  var iniziale = idDaHash(location.hash);
  if (iniziale && finestra(iniziale)) {
    if (iniziale.indexOf("p:") === 0) { var pr = progetto(iniziale.slice(2)); if (pr) apri("sez:" + pr.sezione, true); }
    apri(iniziale, true);
  } else {
    var gia = false; try { gia = localStorage.getItem("gt-benvenuto") === "1"; } catch (e) {}
    if (!gia) benvenuto();
  }
})();
