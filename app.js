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
    essence: "Öz",
    lockedSkill: "İleri perde yeteneği (Spoiler Kalkanı)",
    revealBtn: "Tekil Olarak Göster",
    openBtn: "Aç",
    openPdf: "PDF Olarak Aç / İndir",
    soon: "Yakında Eklenecek",
    pages: "Sayfa",
    noResult: "Aramaya uygun sonuç bulunamadı.",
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
    essence: "Essence",
    lockedSkill: "Later act skill (Spoiler Shield)",
    revealBtn: "Reveal Individually",
    openBtn: "Show",
    openPdf: "Open / Download PDF",
    soon: "Coming Soon",
    pages: "Pages",
    noResult: "No matching entries found.",
    spTag: lvl => lvl === 1 ? "Act I • Nights 1–3 Spoiler" : "Act I • Nights 4–7 Spoiler"
  }
};

const state = {
  lang: localStorage.getItem("eiv_lang") || "tr",
  cache: {},
  era: localStorage.getItem("eiv_era") || "1026",
  spoiler: Number(localStorage.getItem("eiv_spoiler") || "0"),
  tab: "overview",
  query: "",
  revealedIds: new Set()
};

const T = () => UI[state.lang];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const isLocked = (req, id) => req > state.spoiler && !state.revealedIds.has(id);
const matchQuery = txt => !state.query || txt.toLowerCase().includes(state.query.toLowerCase());

function wrapCard(id, color, reqSpoiler, body) {
  const locked = isLocked(reqSpoiler, id);
  return `
    <article class="card ${locked ? "spoiler-locked" : ""}">
      <div class="card-accent" style="background:${esc(color || "var(--accent)")}"></div>
      <div class="card-body">${body}</div>
      ${locked ? `<div class="spoiler-overlay"><span class="pill danger">${T().spTag(reqSpoiler)}</span><button type="button" class="btn" data-reveal="${esc(id)}">${T().revealBtn}</button></div>` : ""}
    </article>`;
}

function factionName(fid) {
  const d = state.cache[state.lang];
  if (!fid) return T().indep;
  const f = d.factions.find(x => x.id === fid);
  if (!f) return fid;
  return state.era === "1026" ? f.name_1026 : f.name_2026;
}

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
        <div class="meta-line">${T().startLabel}: ${s.start}/100 • ${T().threshLabel}: ${esc(s.danger)}</div>
        <p>${esc(s.desc)}</p>
      `)).join("") || `<div class="empty-state">${T().noResult}</div>`}
    </div>

    <h2 class="section-title">${T().secSkills}</h2>
    <div class="grid grid-skills">
      ${d.skill_branches.map(b => {
        const list = b.skills.filter(sk => matchQuery(b.name + " " + sk.name + " " + sk.short));
        if (!list.length) return "";
        return `
          <article class="card">
            <div class="card-accent" style="background:${esc(b.color)}"></div>
            <h3>${esc(b.name)}</h3>
            <div class="meta-line">${esc(b.desc)}</div>
            ${list.map(sk => {
              const skId = `sk-${b.id}-${sk.tier}`;
              const hidden = isLocked(sk.spoiler, skId);
              return `
                <div class="skill-row">
                  <div class="skill-left">
                    <img class="skill-icon ${hidden ? "is-locked" : ""}" src="assets/img/skill_${esc(b.id)}_${sk.tier}.webp" alt="" loading="lazy" />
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
  const items = d.characters.filter(c => matchQuery(`${c.name} ${c.title_1026} ${c.title_2026} ${c.appearance} ${c.bio_1026} ${c.bio_2026} ${factionName(c.faction)}`));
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
          <p class="meta-line"><strong>${T().appear}:</strong> ${esc(c.appearance)}</p>
        `);
      }).join("")}
    </div>`;
}

function renderLocations(d) {
  const is1026 = state.era === "1026";
  const items = d.locations.filter(l => {
    const e = is1026 ? l.era_1026 : l.era_2026;
    return matchQuery(`${e.name} ${e.district} ${e.desc} ${factionName(l.faction)} ${l.unlock}`);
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
          <p class="meta-line"><strong>${T().access}:</strong> ${esc(l.unlock)}</p>
          <div>${l.slots.map(s => `<span class="pill">${esc(s)}</span>`).join("")}</div>
        `);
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
        <span class="pill accent">${T().leader}: ${esc(f.leader)}</span>
        <p>${esc(is1026 ? f.desc_1026 : f.desc_2026)}</p>
      `)).join("")}
    </div>`;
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
  if (state.tab === "overview") area.innerHTML = renderOverview(d);
  else if (state.tab === "characters") area.innerHTML = renderCharacters(d);
  else if (state.tab === "locations") area.innerHTML = renderLocations(d);
  else if (state.tab === "factions") area.innerHTML = renderFactions(d);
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
  const lBtn = e.target.closest("[data-lang-btn]");
  if (lBtn) { loadLang(lBtn.dataset.langBtn); return; }
  const eBtn = e.target.closest("[data-era-btn]");
  if (eBtn) { state.era = eBtn.dataset.eraBtn; localStorage.setItem("eiv_era", state.era); render(); return; }
  const tBtn = e.target.closest("[data-tab]");
  if (tBtn) { state.tab = tBtn.dataset.tab; render(); return; }
  const rev = e.target.closest("[data-reveal]");
  if (rev) { state.revealedIds.add(rev.dataset.reveal); render(); }
});

document.getElementById("spoilerSelect").addEventListener("change", e => {
  state.spoiler = Number(e.target.value);
  state.revealedIds.clear();
  localStorage.setItem("eiv_spoiler", String(state.spoiler));
  render();
});

document.getElementById("searchInput").addEventListener("input", e => {
  state.query = e.target.value.trim();
  render();
});

loadLang(state.lang);
