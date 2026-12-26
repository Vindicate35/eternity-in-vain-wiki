const UI = {
  tr: {
    pageTitle: "Eternity in Vain - Viki",
    eraLabel: "Çağ",
    era1026: "1026 • Kadim",
    era2026: "2026 • Modern",
    spoilerLabel: "Spoiler Kalkanı",
    spoilers: ["Önsöz & Temel (Güvenli)", "Perde I: Gece 1–3", "Perde I: Tamamı (Gece 1–7)"],
    tabs: [
      ["overview", "Genel & Mekanikler"],
      ["characters", "Karakterler"],
      ["locations", "Mekânlar"],
      ["factions", "Gruplar"],
      ["timeline", "Olay Çizelgesi"],
      ["comics", "Çizgi Romanlar"]
    ],
    searchPh: "Vikide ara (ör. Nyx, Örtü, Sarnıç)...",
    heroTitle: era => `Corvina • ${era === "1026" ? "1026 Kadim Çağ" : "2026 Modern Çağ"}`,
    badges: ["6 Çift Çağlı Mekân", "5 Grup", "3 Yetenek Dalı"],
    secStats: "Temel Göstergeler (HUD Mekanikleri)",
    secSkills: "Yetenek Ağacı (3 Dal • 15 Yetenek)",
    secCycle: "Gece Döngüsü",
    secChars: era => `Karakterler (${era})`,
    secLocs: era => `Corvina Mekânları (${era})`,
    secFacs: era => `Fraksiyonlar & Güç Dengesi (${era})`,
    secComics: "Çizgi Roman Arşivi",
    startLabel: "Başlangıç",
    threshLabel: "Eşik",
    indep: "Bağımsız",
    appear: "Görünüm",
    access: "Erişim",
    hub: "Merkez",
    leader: "Lider",
    faction: "Grup",
    district: "Bölge",
    hours: "Açık Saatler",
    era1026Title: "1026 • Kadim Çağ",
    era2026Title: "2026 • Modern Çağ",
    essence: "Öz",
    skillEffect: "Mekanik Etki",
    skillBranch: "Yetenek Dalı",
    skillTier: "Kademe",
    skillCost: "Maliyet",
    skillArc: "Açılış Perdesi",
    skillReq: "Ön Koşul",
    skillNone: "Yok (Başlangıç)",
    skillNext: "Sonraki Kademe",
    lockedSkill: "İleri perde yeteneği (Spoiler Kalkanı)",
    revealBtn: "Tekil Olarak Göster",
    openBtn: "Aç",
    openPdf: "PDF Olarak Aç / İndir",
    soon: "Yakında Eklenecek",
    pages: "Sayfa",
    noResult: "Aramaya uygun sonuç bulunamadı.",
    viewPage: "Sayfayı İncele →",
    backBtn: "← Listeye Dön",
    relatedChars: "İlgili Karakterler",
    relatedLocs: "Bağlı Mekânlar",
    residents: "Burada Bulunanlar",
    eventsTitle: "Olay Çizelgesi",
    homeLoc: "Ana Mekân",
    secTimeline: "Corvina Olay Çizelgesi (1026 ↔ 2026)",
    branchesTitle: "Kader Dalları & Alternatif Haller",
    momentsTitle: "Önemli Anlar & Sahneler (CG)",
    conditionLabel: "Varlık Koşulu",
    secLegacy: "Perde I Miras & Seçim Dalları (2026'yı Şekillendiren Kararlar)",
    spTag: lvl => lvl === 1 ? "Perde I • Gece 1–3 Spoiler'ı" : "Perde I • Gece 4–7 Spoiler'ı"
  },
  en: {
    pageTitle: "Eternity in Vain - Wiki",
    eraLabel: "Era",
    era1026: "1026 • Ancient",
    era2026: "2026 • Modern",
    spoilerLabel: "Spoiler Shield",
    spoilers: ["Prologue & Basics (Safe)", "Act I: Nights 1–3", "Act I: Full (Nights 1–7)"],
    tabs: [
      ["overview", "Overview & Mechanics"],
      ["characters", "Characters"],
      ["locations", "Locations"],
      ["factions", "Factions"],
      ["timeline", "Timeline"],
      ["comics", "Comics"]
    ],
    searchPh: "Search wiki (e.g. Nyx, Veil, Cistern)...",
    heroTitle: era => `Corvina • ${era === "1026" ? "1026 Ancient Era" : "2026 Modern Era"}`,
    badges: ["6 Dual-Era Locations", "5 Factions", "3 Skill Branches"],
    secStats: "Core Stats (HUD Mechanics)",
    secSkills: "Skill Tree (3 Branches • 15 Skills)",
    secCycle: "Night Cycle",
    secChars: era => `Characters (${era})`,
    secLocs: era => `Corvina Locations (${era})`,
    secFacs: era => `Factions & Power Balance (${era})`,
    secComics: "Comic Archive",
    startLabel: "Start",
    threshLabel: "Threshold",
    indep: "Independent",
    appear: "Appearance",
    access: "Access",
    hub: "Hub",
    leader: "Leader",
    faction: "Faction",
    district: "District",
    hours: "Open Hours",
    era1026Title: "1026 • Ancient Era",
    era2026Title: "2026 • Modern Era",
    essence: "Essence",
    skillEffect: "Mechanical Effect",
    skillBranch: "Skill Branch",
    skillTier: "Tier",
    skillCost: "Cost",
    skillArc: "Unlock Act",
    skillReq: "Prerequisite",
    skillNone: "None (Starting)",
    skillNext: "Next Tier",
    lockedSkill: "Later act skill (Spoiler Shield)",
    revealBtn: "Reveal Individually",
    openBtn: "Show",
    openPdf: "Open / Download PDF",
    soon: "Coming Soon",
    pages: "Pages",
    noResult: "No matching entries found.",
    viewPage: "View Page →",
    backBtn: "← Back to List",
    relatedChars: "Related Characters",
    relatedLocs: "Connected Locations",
    residents: "Key Residents",
    eventsTitle: "Timeline of Events",
    homeLoc: "Primary Location",
    secTimeline: "Corvina Timeline (1026 ↔ 2026)",
    branchesTitle: "Fate Branches & Alternate Forms",
    momentsTitle: "Key Moments & Scenes (CG)",
    conditionLabel: "Existence Condition",
    secLegacy: "Act I Legacy & Choice Branches (Decisions Shaping 2026)",
    spTag: lvl => lvl === 1 ? "Act I • Nights 1–3 Spoiler" : "Act I • Nights 4–7 Spoiler"
  }
};

const state = {
  lang: localStorage.getItem("eiv_lang") || "tr",
  cache: {},
  era: localStorage.getItem("eiv_era") || "1026",
  spoiler: Number(localStorage.getItem("eiv_spoiler") || "0"),
  tab: "overview",
  detail: null, // { type: "character"|"location"|"faction"|"stat"|"skill", id: "..." }
  query: "",
  revealedIds: new Set()
};

const T = () => UI[state.lang];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const isLocked = (req, id) => req > state.spoiler && !state.revealedIds.has(id);
const matchQuery = txt => !state.query || txt.toLowerCase().includes(state.query.toLowerCase());

function wrapCard(id, color, reqSpoiler, body, navTarget = null) {
  const locked = isLocked(reqSpoiler, id);
  const navAttr = (!locked && navTarget) ? `data-open-type="${esc(navTarget.type)}" data-open-id="${esc(navTarget.id)}"` : "";
  return `
    <article class="card ${locked ? "spoiler-locked" : ""} ${(!locked && navTarget) ? "clickable" : ""}" ${navAttr}>
      <div class="card-accent" style="background:${esc(color || "var(--accent)")}"></div>
      <div class="card-body">
        ${body}
        ${(!locked && navTarget) ? `<span class="card-link-hint">${T().viewPage}</span>` : ""}
      </div>
      ${locked ? `<div class="spoiler-overlay"><span class="pill danger">${T().spTag(reqSpoiler)}</span><button type="button" class="btn" data-reveal="${esc(id)}">${T().revealBtn}</button></div>` : ""}
    </article>`;
}

function factionObj(fid) {
  const d = state.cache[state.lang];
  return fid ? d.factions.find(x => x.id === fid) : null;
}

function factionName(fid) {
  if (!fid) return T().indep;
  const f = factionObj(fid);
  if (!f) return fid;
  return state.era === "1026" ? f.name_1026 : f.name_2026;
}

function openDetail(type, id) {
  state.detail = { type, id };
  if (type === "character") state.tab = "characters";
  else if (type === "location") state.tab = "locations";
  else if (type === "faction") state.tab = "factions";
  else state.tab = "overview";
  window.location.hash = `#/${type}/${id}`;
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
}

function parseHash() {
  const m = window.location.hash.match(/^#\/(character|location|faction|stat|skill|skill_item)\/([^/]+)$/);
  if (m) {
    state.detail = { type: m[1], id: m[2] };
    if (m[1] === "character") state.tab = "characters";
    else if (m[1] === "location") state.tab = "locations";
    else if (m[1] === "faction") state.tab = "factions";
    else state.tab = "overview";
  } else {
    state.detail = null;
  }
}

/* === LISTE GORUNUMLERI (SADE KARTLAR) === */
function renderOverview(d) {
  const stats = d.stats.filter(s => matchQuery(s.name + " " + s.desc + " " + s.danger));
  const slots = d.time_slots.filter(t => matchQuery(t.name + " " + t.desc));
  return `
    <section class="hero">
      <h2>${T().heroTitle(state.era)}</h2>
      <p>${esc(d.meta.summary)}</p>
      <div>
        <span class="pill accent">${esc(d.meta.studio)}</span>
        <span class="pill">${esc(d.meta.version)}</span>
        ${T().badges.map(b => `<span class="pill">${esc(b)}</span>`).join("")}
      </div>
    </section>

    <h2 class="section-title">${T().secStats}</h2>
    <div class="grid grid-stats">
      ${stats.map(s => wrapCard(`stat-${s.id}`, s.color, 0, `
        <div class="stat-head">
          <img class="stat-icon" src="assets/img/icon_${esc(s.id)}.webp" alt="${esc(s.name)}" loading="lazy" />
          <h3>${esc(s.name)}</h3>
        </div>
        <p>${esc(s.desc)}</p>
      `, { type: "stat", id: s.id })).join("") || `<div class="empty-state">${T().noResult}</div>`}
    </div>

    <h2 class="section-title">${T().secSkills}</h2>
    <div class="grid grid-skills">
      ${d.skill_branches.map(b => {
        const list = b.skills.filter(sk => matchQuery(b.name + " " + sk.name + " " + sk.short));
        if (!list.length) return "";
        return `
          <article class="card clickable" data-open-type="skill" data-open-id="${esc(b.id)}">
            <div class="card-accent" style="background:${esc(b.color)}"></div>
            <h3>${esc(b.name)}</h3>
            <div class="meta-line">${esc(b.desc)}</div>
            ${list.map(sk => {
              const skId = `sk-${b.id}-${sk.tier}`;
              const hidden = isLocked(sk.spoiler, skId);
              return `
                <div class="skill-row ${hidden ? "" : "clickable-skill"}" ${hidden ? "" : `data-open-type="skill_item" data-open-id="${esc(b.id)}_${sk.tier}"`}>
                  <div class="skill-left">
                    <img class="skill-icon ${hidden ? "is-locked" : ""}" src="assets/img/skill_${esc(b.id)}_${sk.tier}.webp" alt="" loading="lazy" />
                    <div>
                      <strong>K${sk.tier} — ${hidden ? "???" : esc(sk.name)}</strong><br>
                      <span class="meta-line">${hidden ? T().lockedSkill : esc(sk.short)}</span>
                    </div>
                  </div>
                  <div class="skill-cost">${sk.cost} ${T().essence}</div>
                </div>`;
            }).join("")}
            <span class="card-link-hint">${T().viewPage}</span>
          </article>`;
      }).join("")}
    </div>

    <h2 class="section-title">${T().secCycle}</h2>
    <div class="grid grid-cycle">
      ${slots.map((t, i) => wrapCard(`slot-${t.id}`, i === 4 ? "#D93848" : "var(--accent)", 0, `
        <h3>${i + 1}. ${esc(t.name)}</h3>
        <p>${esc(t.desc)}</p>
      `)).join("")}
    </div>`;
}

function renderCharacters(d) {
  const is1026 = state.era === "1026";
  const items = d.characters.filter(c => matchQuery(`${c.name} ${c.title_1026} ${c.title_2026} ${c.bio_1026} ${c.bio_2026} ${factionName(c.faction)}`));
  if (!items.length) return `<div class="empty-state">${T().noResult}</div>`;
  return `
    <h2 class="section-title">${T().secChars(state.era)}</h2>
    <div class="grid">
      ${items.map(c => {
        const img = is1026 ? c.img_1026 : c.img_2026;
        return wrapCard(`char-${c.id}`, c.color, c.spoiler, `
          ${img ? `<div class="char-portrait"><img src="${esc(img)}" alt="${esc(c.name)}" loading="lazy" /></div>` : ""}
          <h3>${esc(c.name)}</h3>
          <div class="meta-line">${esc(is1026 ? c.title_1026 : c.title_2026)}</div>
          <span class="pill accent">${esc(factionName(c.faction))}</span>
          <p>${esc(is1026 ? c.bio_1026 : c.bio_2026)}</p>
        `, { type: "character", id: c.id });
      }).join("")}
    </div>`;
}

function renderLocations(d) {
  const is1026 = state.era === "1026";
  const items = d.locations.filter(l => {
    const e = is1026 ? l.era_1026 : l.era_2026;
    return matchQuery(`${e.name} ${e.district} ${e.desc} ${factionName(l.faction)}`);
  });
  if (!items.length) return `<div class="empty-state">${T().noResult}</div>`;
  return `
    <h2 class="section-title">${T().secLocs(state.era)}</h2>
    <div class="grid">
      ${items.map(l => {
        const e = is1026 ? l.era_1026 : l.era_2026;
        return wrapCard(`loc-${l.id}`, "var(--accent)", l.spoiler, `
          <div class="loc-banner"><img src="assets/img/bg_${esc(l.id)}_${esc(state.era)}.webp" alt="${esc(e.name)}" loading="lazy" /></div>
          <h3>${esc(e.name)}</h3>
          <div class="meta-line">${esc(e.district)} • ${esc(factionName(l.faction))}</div>
          <p>${esc(e.desc)}</p>
        `, { type: "location", id: l.id });
      }).join("")}
    </div>`;
}

function renderFactions(d) {
  const is1026 = state.era === "1026";
  const items = d.factions.filter(f => matchQuery(`${f.name_1026} ${f.name_2026} ${f.leader} ${f.desc_1026} ${f.desc_2026}`));
  if (!items.length) return `<div class="empty-state">${T().noResult}</div>`;
  return `
    <h2 class="section-title">${T().secFacs(state.era)}</h2>
    <div class="grid">
      ${items.map(f => wrapCard(`fac-${f.id}`, f.color, f.spoiler, `
        <div class="faction-head">
          <img class="faction-emblem" src="assets/img/emblem_${esc(f.id)}.webp" alt="" loading="lazy" />
          <div>
            <h3>${esc(is1026 ? f.name_1026 : f.name_2026)}</h3>
            <div class="meta-line">${T().hub}: ${esc(is1026 ? f.hub_1026 : f.hub_2026)}</div>
          </div>
        </div>
        <p>${esc(is1026 ? f.desc_1026 : f.desc_2026)}</p>
      `, { type: "faction", id: f.id })).join("")}
    </div>`;
}


function renderEventRows(events, prefix) {
  if (!events || !events.length) return "";
  return `<div class="tl-list">${events.map((ev, i) => {
    const eid = `${prefix}-ev-${i}`;
    const hidden = isLocked(ev.spoiler || 0, eid);
    if (hidden) {
      return `<div class="tl-item tl-locked">
        <span><strong class="tl-night">${esc(ev.night || ev.era)}</strong> — ${T().spTag(ev.spoiler)}</span>
        <button type="button" class="btn" style="padding:3px 10px;font-size:12px" data-reveal="${eid}">${T().openBtn}</button>
      </div>`;
    }
    const locBtn = ev.location ? `<button class="inline-link" style="font-size:13px" data-open-type="location" data-open-id="${esc(ev.location)}">${T().viewPage}</button>` : "";
    return `<div class="tl-item">
      <div class="tl-head"><span class="tl-night">${esc(ev.night || ev.era)}</span>${locBtn}</div>
      <strong>${esc(ev.title)}</strong>
      <p style="margin:6px 0 0">${esc(ev.desc)}</p>
      ${ev.img ? `<img class="tl-thumb" src="${esc(ev.img)}" alt="${esc(ev.title)}" data-lightbox="${esc(ev.img)}" data-lb-cap="${esc(ev.title + " — " + ev.desc)}" loading="lazy" />` : ""}
    </div>`;
  }).join("")}</div>`;
}



function renderMoments(moments, cid) {
  if (!moments || !moments.length) return "";
  return `<div class="grid" style="margin-top:12px">${moments.map((m, i) => {
    const mid = `mom-${cid}-${m.id}`;
    return wrapCard(mid, "var(--accent)", m.spoiler || 0, `
      <div class="moment-img-wrap" data-lightbox="${esc(m.img)}" data-lb-cap="${esc(m.title + " — " + m.desc)}">
        <img src="${esc(m.img)}" alt="${esc(m.title)}" loading="lazy" />
      </div>
      <h3>${esc(m.title)}</h3>
      <p>${esc(m.desc)}</p>
    `);
  }).join("")}</div>`;
}

function renderBranches(branches, cid) {
  if (!branches || !branches.length) return "";
  return `<div class="grid" style="margin-top:12px">${branches.map((b, i) => {
    const bid = `br-${cid}-${i}`;
    return wrapCard(bid, "var(--accent)", b.spoiler || 2, `
      ${b.img ? `<div class="char-portrait"><img src="${esc(b.img)}" alt="${esc(b.title)}" loading="lazy" /></div>` : ""}
      <h3>${esc(b.title)}</h3>
      <p>${esc(b.desc)}</p>
    `);
  }).join("")}</div>`;
}

function renderTimeline(d) {
  const items = (d.timeline || []).filter(ev => matchQuery(`${ev.era} ${ev.title} ${ev.desc}`));
  if (!items.length) return `<div class="empty-state">${T().noResult}</div>`;
  const leg = (d.legacy_branches || []).map((lb, i) => wrapCard(`leg-${lb.id}`, "var(--accent)", lb.spoiler || 2, `<h3>${esc(lb.title)}</h3><ul style="margin:8px 0 0;padding-left:18px">${lb.options.map(o => `<li style="margin-bottom:5px">${esc(o)}</li>`).join("")}</ul>`)).join("");
  return `<h2 class="section-title">${T().secTimeline}</h2>${renderEventRows(items, "global-tl")}<h2 class="section-title" style="margin-top:32px">${T().secLegacy}</h2><div class="grid">${leg}</div>`;
}

function renderComics(d) {
  const items = d.comics.filter(c => matchQuery(`${c.issue} ${c.title} ${c.desc}`));
  return `
    <h2 class="section-title">${T().secComics}</h2>
    <div class="grid">
      ${items.map((c, idx) => wrapCard(`comic-${idx}`, idx === 0 ? "#D93848" : "var(--accent)", c.spoiler, `
        <h3>${esc(c.issue)}: ${esc(c.title)}</h3>
        <div class="meta-line">${esc(c.status)}${c.pages ? ` • ${c.pages} ${T().pages}` : ""}</div>
        <p>${esc(c.desc)}</p>
        ${c.file ? `<a class="btn" href="${esc(c.file)}" target="_blank" rel="noopener">${T().openPdf}</a>` : `<span class="btn disabled">${T().soon}</span>`}
      `)).join("")}
    </div>`;
}

/* === FANDOM TARZI OZEL DETAY SAYFALARI === */
function renderDetail(d) {
  const { type, id } = state.detail;
  const backBar = `<div class="wiki-breadcrumb"><button type="button" class="btn" id="backToList">${T().backBtn}</button></div>`;

  if (type === "character") {
    const c = d.characters.find(x => x.id === id);
    if (!c) return backBar + `<div class="empty-state">${T().noResult}</div>`;
    const is1026 = state.era === "1026";
    const img = is1026 ? c.img_1026 : c.img_2026;
    const fObj = factionObj(c.faction);
    const facHtml = fObj
      ? `<button class="inline-link" data-open-type="faction" data-open-id="${esc(fObj.id)}">${esc(factionName(c.faction))}</button>`
      : esc(factionName(c.faction));
    return `${backBar}
      <div class="wiki-page">
        <article class="wiki-article">
          <h1>${esc(c.name)}</h1>
          <div class="meta-line">${esc(is1026 ? c.title_1026 : c.title_2026)}</div>
          <h2>${T().era1026Title}</h2>
          <p>${esc(c.bio_1026)}</p>
          <h2>${T().era2026Title}</h2>
          <p>${esc(c.bio_2026)}</p>
          ${c.condition ? `<div class="tl-item" style="margin:14px 0"><strong class="tl-night">${T().conditionLabel}</strong><p style="margin:6px 0 0">${esc(c.condition)}</p></div>` : ""}
          <h2>${T().appear}</h2>
          <p>${esc(c.appearance)}</p>
          ${c.branches ? `<h2>${T().branchesTitle}</h2>${renderBranches(c.branches, c.id)}` : ""}
          ${c.moments && c.moments.length ? `<h2>${T().momentsTitle}</h2>${renderMoments(c.moments, c.id)}` : ""}
          ${c.timeline ? `<h2>${T().eventsTitle}</h2>${renderEventRows(c.timeline, "char-" + c.id)}` : ""}
        </article>
        <aside class="wiki-infobox">
          <div class="infobox-title">${esc(c.name)}</div>
          ${img ? `<div class="infobox-media"><img class="cover" src="${esc(img)}" alt="${esc(c.name)}" /></div>` : ""}
          <dl style="margin:0">
            <div class="infobox-row"><dt>${T().faction}</dt><dd>${facHtml}</dd></div>
            <div class="infobox-row"><dt>1026</dt><dd>${esc(c.title_1026)}</dd></div>
            <div class="infobox-row"><dt>2026</dt><dd>${esc(c.title_2026)}</dd></div>
          </dl>
        </aside>
      </div>`;
  }

  if (type === "location") {
    const l = d.locations.find(x => x.id === id);
    if (!l) return backBar + `<div class="empty-state">${T().noResult}</div>`;
    const is1026 = state.era === "1026";
    const e = is1026 ? l.era_1026 : l.era_2026;
    const fObj = factionObj(l.faction);
    const facHtml = fObj
      ? `<button class="inline-link" data-open-type="faction" data-open-id="${esc(fObj.id)}">${esc(factionName(l.faction))}</button>`
      : esc(T().indep);
    return `${backBar}
      <div class="wiki-page">
        <article class="wiki-article">
          <h1>${esc(e.name)}</h1>
          <div class="meta-line">${esc(e.district)}</div>
          <h2>${T().era1026Title} — ${esc(l.era_1026.name)}</h2>
          <p>${esc(l.era_1026.desc)}</p>
          <h2>${T().era2026Title} — ${esc(l.era_2026.name)}</h2>
          <p>${esc(l.era_2026.desc)}</p>
          <h2>${T().access}</h2>
          <p>${esc(l.unlock)}</p>
          ${l.residents && l.residents.length ? `<h2>${T().residents}</h2><p>${l.residents.map(rid => { const ch = d.characters.find(x => x.id === rid); return ch ? `<button class="inline-link" style="margin-right:14px" data-open-type="character" data-open-id="${esc(ch.id)}">${esc(ch.name)}</button>` : ""; }).join("")}</p>` : ""}
          ${l.events ? `<h2>${T().eventsTitle}</h2>${renderEventRows(l.events, "loc-" + l.id)}` : ""}
        </article>
        <aside class="wiki-infobox">
          <div class="infobox-title">${esc(e.name)}</div>
          <div class="infobox-media"><img class="cover" src="assets/img/bg_${esc(l.id)}_${esc(state.era)}.webp" alt="${esc(e.name)}" /></div>
          <dl style="margin:0">
            <div class="infobox-row"><dt>${T().district}</dt><dd>${esc(e.district)}</dd></div>
            <div class="infobox-row"><dt>${T().faction}</dt><dd>${facHtml}</dd></div>
            <div class="infobox-row"><dt>${T().hours}</dt><dd>${l.slots.map(s => `<span class="pill">${esc(s)}</span>`).join("")}</dd></div>
          </dl>
        </aside>
      </div>`;
  }

  if (type === "faction") {
    const f = d.factions.find(x => x.id === id);
    if (!f) return backBar + `<div class="empty-state">${T().noResult}</div>`;
    const is1026 = state.era === "1026";
    const relChars = d.characters.filter(c => c.faction === f.id);
    const relLocs = d.locations.filter(l => l.faction === f.id);
    return `${backBar}
      <div class="wiki-page">
        <article class="wiki-article">
          <h1>${esc(is1026 ? f.name_1026 : f.name_2026)}</h1>
          <h2>${T().era1026Title} — ${esc(f.name_1026)}</h2>
          <p>${esc(f.desc_1026)}</p>
          <h2>${T().era2026Title} — ${esc(f.name_2026)}</h2>
          <p>${esc(f.desc_2026)}</p>
          ${relChars.length ? `<h2>${T().relatedChars}</h2><p>${relChars.map(c => `<button class="inline-link" style="margin-right:14px" data-open-type="character" data-open-id="${esc(c.id)}">${esc(c.name)}</button>`).join("")}</p>` : ""}
          ${relLocs.length ? `<h2>${T().relatedLocs}</h2><p>${relLocs.map(l => `<button class="inline-link" style="margin-right:14px" data-open-type="location" data-open-id="${esc(l.id)}">${esc(is1026 ? l.era_1026.name : l.era_2026.name)}</button>`).join("")}</p>` : ""}
        </article>
        <aside class="wiki-infobox">
          <div class="infobox-title">${esc(is1026 ? f.name_1026 : f.name_2026)}</div>
          <div class="infobox-media"><img class="icon-lg" src="assets/img/emblem_${esc(f.id)}.webp" alt="" /></div>
          <dl style="margin:0">
            <div class="infobox-row"><dt>${T().leader}</dt><dd>${esc(f.leader)}</dd></div>
            <div class="infobox-row"><dt>1026 ${T().hub}</dt><dd>${esc(f.hub_1026)}</dd></div>
            <div class="infobox-row"><dt>2026 ${T().hub}</dt><dd>${esc(f.hub_2026)}</dd></div>
          </dl>
        </aside>
      </div>`;
  }

  if (type === "stat") {
    const s = d.stats.find(x => x.id === id);
    if (!s) return backBar + `<div class="empty-state">${T().noResult}</div>`;
    return `${backBar}
      <div class="wiki-page">
        <article class="wiki-article">
          <h1>${esc(s.name)}</h1>
          <p>${esc(s.desc)}</p>
          <h2>${T().threshLabel}</h2>
          <p>${esc(s.danger)}</p>
        </article>
        <aside class="wiki-infobox">
          <div class="infobox-title">${esc(s.name)}</div>
          <div class="infobox-media"><img class="icon-lg" src="assets/img/icon_${esc(s.id)}.webp" alt="${esc(s.name)}" /></div>
          <dl style="margin:0">
            <div class="infobox-row"><dt>${T().startLabel}</dt><dd>${s.start} / 100</dd></div>
            <div class="infobox-row"><dt>${T().threshLabel}</dt><dd>${esc(s.danger)}</dd></div>
          </dl>
        </aside>
      </div>`;
  }

  
  if (type === "skill_item") {
    let branch = null, sk = null;
    for (const b of d.skill_branches || []) {
      const found = b.skills.find(x => (x.id || `${b.id}_${x.tier}`) === id);
      if (found) { branch = b; sk = found; break; }
    }
    if (!branch || !sk) return backBar + `<div class="empty-state">${T().noResult}</div>`;
    const reqSk = sk.requires ? branch.skills.find(x => (x.id || `${branch.id}_${x.tier}`) === sk.requires) : null;
    const nextSk = branch.skills.find(x => x.tier === sk.tier + 1);
    const reqHtml = reqSk
      ? `<button class="inline-link" data-open-type="skill_item" data-open-id="${esc(branch.id)}_${reqSk.tier}">K${reqSk.tier} — ${esc(reqSk.name)}</button>`
      : esc(T().skillNone);
    const nextHtml = nextSk
      ? `<button class="inline-link" data-open-type="skill_item" data-open-id="${esc(branch.id)}_${nextSk.tier}">K${nextSk.tier} — ${esc(nextSk.name)} →</button>`
      : "";
    return `${backBar}
      <div class="wiki-page">
        <article class="wiki-article">
          <h1>${esc(sk.name)}</h1>
          <div class="meta-line">
            <button class="inline-link" data-open-type="skill" data-open-id="${esc(branch.id)}">${esc(branch.name)}</button>
            • K${sk.tier}${sk.pir ? " (PİR)" : ""}
          </div>
          <p style="margin-top:14px"><strong>${esc(sk.short)}</strong></p>
          <h2>${T().skillEffect}</h2>
          <p>${esc(sk.effect || sk.short)}</p>
          ${nextHtml ? `<h2>${T().skillNext}</h2><p>${nextHtml}</p>` : ""}
        </article>
        <aside class="wiki-infobox">
          <div class="infobox-title">${esc(sk.name)}</div>
          <div class="infobox-media"><img class="icon-lg" src="assets/img/skill_${esc(branch.id)}_${sk.tier}.webp" alt="${esc(sk.name)}" /></div>
          <dl style="margin:0">
            <div class="infobox-row"><dt>${T().skillBranch}</dt><dd><button class="inline-link" data-open-type="skill" data-open-id="${esc(branch.id)}">${esc(branch.name)}</button></dd></div>
            <div class="infobox-row"><dt>${T().skillTier}</dt><dd>K${sk.tier}${sk.pir ? " • PİR" : ""}</dd></div>
            <div class="infobox-row"><dt>${T().skillCost}</dt><dd>${sk.cost} ${T().essence}</dd></div>
            <div class="infobox-row"><dt>${T().skillArc}</dt><dd>${esc(sk.min_arc || "Perde I")}</dd></div>
            <div class="infobox-row"><dt>${T().skillReq}</dt><dd>${reqHtml}</dd></div>
          </dl>
        </aside>
      </div>`;
  }

  if (type === "skill") {
    const b = d.skill_branches.find(x => x.id === id);
    if (!b) return backBar + `<div class="empty-state">${T().noResult}</div>`;
    return `${backBar}
      <div class="wiki-page">
        <article class="wiki-article">
          <h1>${esc(b.name)}</h1>
          <p>${esc(b.desc)}</p>
          ${b.skills.map(sk => {
            const skId = `sk-${b.id}-${sk.tier}`;
            const hidden = isLocked(sk.spoiler, skId);
            return `
              <div class="skill-row ${hidden ? "" : "clickable-skill"}" ${hidden ? "" : `data-open-type="skill_item" data-open-id="${esc(b.id)}_${sk.tier}"`}>
                <div class="skill-left">
                  <img class="skill-icon ${hidden ? "is-locked" : ""}" src="assets/img/skill_${esc(b.id)}_${sk.tier}.webp" alt="" />
                  <div>
                    <strong>K${sk.tier} — ${hidden ? "???" : esc(sk.name)}</strong><br>
                    <span class="meta-line">${hidden ? T().lockedSkill : esc(sk.short)}</span>
                  </div>
                </div>
                <div class="skill-cost">
                  ${sk.cost} ${T().essence}
                  ${hidden ? `<br><button type="button" class="btn" style="padding:2px 8px;margin-top:4px;font-size:12px" data-reveal="${skId}">${T().openBtn}</button>` : ""}
                </div>
              </div>`;
          }).join("")}
        </article>
        <aside class="wiki-infobox">
          <div class="infobox-title">${esc(b.name)}</div>
          <div class="infobox-media"><img class="icon-lg" src="assets/img/skill_${esc(b.id)}_1.webp" alt="" /></div>
          <dl style="margin:0">
            <div class="infobox-row"><dt>Kademeler</dt><dd>K1 – K5 (5 Yetenek)</dd></div>
          </dl>
        </aside>
      </div>`;
  }
  return backBar;
}

function render() {
  const d = state.cache[state.lang];
  if (!d) return;
  document.title = T().pageTitle;
  document.documentElement.lang = state.lang;
  document.documentElement.setAttribute("data-era", state.era);

  document.getElementById("eraLabel").textContent = T().eraLabel;
  document.getElementById("eraBtn1026").textContent = T().era1026;
  document.getElementById("eraBtn2026").textContent = T().era2026;
  document.getElementById("spoilerLabel").textContent = T().spoilerLabel;
  document.getElementById("searchInput").placeholder = T().searchPh;
  document.getElementById("eraTagline").textContent = state.era === "1026" ? d.meta.tagline_1026 : d.meta.tagline_2026;

  const sel = document.getElementById("spoilerSelect");
  sel.innerHTML = T().spoilers.map((lbl, i) => `<option value="${i}">${esc(lbl)}</option>`).join("");
  sel.value = String(state.spoiler);

  document.getElementById("sideNav").innerHTML = T().tabs.map(([id, lbl]) =>
    `<button class="tab ${state.tab === id ? "active" : ""}" data-tab="${id}">${esc(lbl)}</button>`
  ).join("");

  document.querySelectorAll("[data-lang-btn]").forEach(b => b.classList.toggle("active", b.dataset.langBtn === state.lang));
  document.querySelectorAll("[data-era-btn]").forEach(b => b.classList.toggle("active", b.dataset.eraBtn === state.era));

  const area = document.getElementById("contentArea");
  if (state.detail) { area.innerHTML = renderDetail(d); return; }
  if (state.tab === "overview") area.innerHTML = renderOverview(d);
  else if (state.tab === "characters") area.innerHTML = renderCharacters(d);
  else if (state.tab === "locations") area.innerHTML = renderLocations(d);
  else if (state.tab === "factions") area.innerHTML = renderFactions(d);
  else if (state.tab === "timeline") area.innerHTML = renderTimeline(d);
  else if (state.tab === "comics") area.innerHTML = renderComics(d);
}

function loadLang(lang) {
  state.lang = lang;
  localStorage.setItem("eiv_lang", lang);
  if (state.cache[lang]) { render(); return; }
  const file = lang === "en" ? "data/lore_data_en.json" : "data/lore_data.json";
  fetch(file).then(r => r.json()).then(json => { state.cache[lang] = json; render(); });
}

document.addEventListener("click", e => {
  if (e.target.closest("#backToList")) {
    state.detail = null;
    window.location.hash = "";
    render();
    return;
  }
  const rev = e.target.closest("[data-reveal]");
  if (rev) { e.stopPropagation(); state.revealedIds.add(rev.dataset.reveal); render(); return; }
  const lBtn = e.target.closest("[data-lang-btn]");
  if (lBtn) { loadLang(lBtn.dataset.langBtn); return; }
  const eBtn = e.target.closest("[data-era-btn]");
  if (eBtn) { state.era = eBtn.dataset.eraBtn; localStorage.setItem("eiv_era", state.era); render(); return; }
  const tBtn = e.target.closest("[data-tab]");
  if (tBtn) { state.tab = tBtn.dataset.tab; state.detail = null; window.location.hash = ""; render(); return; }
  const openEl = e.target.closest("[data-open-type]");
  if (openEl) { openDetail(openEl.dataset.openType, openEl.dataset.openId); }
});

document.getElementById("spoilerSelect").addEventListener("change", e => {
  state.spoiler = Number(e.target.value);
  state.revealedIds.clear();
  localStorage.setItem("eiv_spoiler", String(state.spoiler));
  render();
});

document.getElementById("searchInput").addEventListener("input", e => {
  state.query = e.target.value.trim();
  state.detail = null;
  render();
});

window.addEventListener("hashchange", () => { parseHash(); render(); });
parseHash();
loadLang(state.lang);


document.addEventListener("click", e => {
  const lb = e.target.closest("[data-lightbox]");
  if (lb) {
    e.stopPropagation();
    const ov = document.createElement("div");
    ov.className = "eiv-lightbox";
    ov.innerHTML = `<img src="${esc(lb.dataset.lightbox)}" alt="" /><div class="eiv-lightbox-cap">${esc(lb.dataset.lbCap || "")}</div>`;
    ov.addEventListener("click", () => ov.remove());
    document.body.appendChild(ov);
  }
});
