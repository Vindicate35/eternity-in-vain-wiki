const state = {
  data: null,
  era: localStorage.getItem("eiv_era") || "1026",
  spoiler: Number(localStorage.getItem("eiv_spoiler") || "0"),
  tab: "overview",
  query: "",
  revealedIds: new Set()
};

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function isLocked(requiredLevel, itemId) {
  return requiredLevel > state.spoiler && !state.revealedIds.has(itemId);
}

function spoilerLabel(level) {
  if (level === 1) return "Perde I • Gece 1–3 Spoiler'ı";
  if (level === 2) return "Perde I • Gece 4–7 Spoiler'ı";
  return "Spoiler İçeriği";
}

function wrapCard(id, accentColor, requiredSpoiler, innerHtml) {
  const locked = isLocked(requiredSpoiler, id);
  return `
    <article class="card ${locked ? "spoiler-locked" : ""}">
      <div class="card-accent" style="background:${esc(accentColor || "var(--accent)")}"></div>
      <div class="card-body">${innerHtml}</div>
      ${locked ? `
        <div class="spoiler-overlay">
          <span class="pill danger">${spoilerLabel(requiredSpoiler)}</span>
          <button type="button" class="btn" data-reveal="${esc(id)}">Tekil Olarak Göster</button>
        </div>
      ` : ""}
    </article>
  `;
}

function factionName(fid) {
  if (!fid) return "Bağımsız";
  const f = state.data.factions.find(x => x.id === fid);
  if (!f) return fid;
  return state.era === "1026" ? f.name_1026 : f.name_2026;
}

function matchQuery(text) {
  if (!state.query) return true;
  return text.toLowerCase().includes(state.query.toLowerCase());
}

function renderOverview() {
  const d = state.data;
  const stats = d.stats.filter(s => matchQuery(s.name + " " + s.desc + " " + s.danger));
  const slots = d.time_slots.filter(t => matchQuery(t.name + " " + t.desc));

  let html = `
    <section class="hero">
      <h2>Corvina • ${state.era === "1026" ? "1026 Kadim Çağ" : "2026 Modern Çağ"}</h2>
      <p>${esc(d.meta.summary)}</p>
      <div>
        <span class="pill accent">${esc(d.meta.studio)}</span>
        <span class="pill">${esc(d.meta.version)}</span>
        <span class="pill">6 Çift Çağlı Mekân</span>
        <span class="pill">5 Grup</span>
        <span class="pill">3 Yetenek Dalı</span>
      </div>
    </section>

    <h2 class="section-title">Temel Göstergeler (HUD Mekanikleri)</h2>
    <div class="grid">
      ${stats.map(s => wrapCard(`stat-${s.id}`, s.color, 0, `
        <div class="stat-head"><img class="stat-icon" src="assets/img/icon_${esc(s.id)}.webp" alt="${esc(s.name)}" loading="lazy" /><h3>${esc(s.name)}</h3></div>
        <div class="meta-line">Başlangıç: ${s.start}/100 • Eşik: ${esc(s.danger)}</div>
        <div class="stat-meter"><span style="width:${s.start}%;background:${esc(s.color)}"></span></div>
        <p>${esc(s.desc)}</p>
      `)).join("") || `<div class="empty-state">Aramaya uygun gösterge bulunamadı.</div>`}
    </div>

    <h2 class="section-title">Yetenek Ağacı (3 Dal • 15 Yetenek)</h2>
    <div class="grid">
      ${d.skill_branches.map(b => {
        const visibleSkills = b.skills.filter(sk => matchQuery(b.name + " " + sk.name + " " + sk.short));
        if (!visibleSkills.length) return "";
        return `
          <article class="card">
            <div class="card-accent" style="background:${esc(b.color)}"></div>
            <h3>${esc(b.name)}</h3>
            <div class="meta-line">${esc(b.desc)}</div>
            ${visibleSkills.map(sk => {
              const skId = `sk-${b.id}-${sk.tier}`;
              const hidden = isLocked(sk.spoiler, skId);
              return `
                <div class="skill-row">
                  <div class="skill-left">
                    <img class="skill-icon ${hidden ? "is-locked" : ""}" src="assets/img/skill_${esc(b.id)}_${sk.tier}.webp" alt="" loading="lazy" />
                    <div>
                      <strong>K${sk.tier} — ${hidden ? "???" : esc(sk.name)}</strong><br>
                      <span class="meta-line">${hidden ? "İleri perde yeteneği (Spoiler Kalkanı)" : esc(sk.short)}</span>
                    </div>
                  </div>
                  <div class="skill-cost">
                    ${sk.cost} Öz
                    ${hidden ? `<br><button type="button" class="btn" style="padding:2px 6px;margin-top:4px;font-size:10px" data-reveal="${skId}">Aç</button>` : ""}
                  </div>
                </div>
              `;
            }).join("")}
          </article>
        `;
      }).join("")}
    </div>

    <h2 class="section-title">Gece Döngüsü</h2>
    <div class="grid">
      ${slots.map((t, i) => wrapCard(`slot-${t.id}`, i === 4 ? "#D93848" : "var(--accent)", 0, `
        <h3>${i + 1}. ${esc(t.name)}</h3>
        <p>${esc(t.desc)}</p>
      `)).join("")}
    </div>
  `;
  return html;
}

function renderCharacters() {
  const is1026 = state.era === "1026";
  const items = state.data.characters.filter(c =>
    matchQuery(`${c.name} ${c.title_1026} ${c.title_2026} ${c.appearance} ${c.bio_1026} ${c.bio_2026} ${factionName(c.faction)}`)
  );
  if (!items.length) return `<div class="empty-state">Aramaya uygun karakter bulunamadı.</div>`;
  return `
    <h2 class="section-title">Karakterler (${state.era})</h2>
    <div class="grid">
      ${items.map(c => {
        const img = is1026 ? c.img_1026 : c.img_2026;
        return wrapCard(`char-${c.id}`, c.color, c.spoiler, `
        ${img ? `<div class="char-portrait"><img src="${esc(img)}" alt="${esc(c.name)}" loading="lazy" /></div>` : ""}
        <h3>${esc(c.name)}</h3>
        <div class="meta-line">${esc(is1026 ? c.title_1026 : c.title_2026)}</div>
        <span class="pill accent">${esc(factionName(c.faction))}</span>
        <p>${esc(is1026 ? c.bio_1026 : c.bio_2026)}</p>
        <p class="meta-line"><strong>Görünüm:</strong> ${esc(c.appearance)}</p>
      `);
      }).join("")}
    </div>
  `;
}

function renderLocations() {
  const is1026 = state.era === "1026";
  const items = state.data.locations.filter(l => {
    const e = is1026 ? l.era_1026 : l.era_2026;
    return matchQuery(`${e.name} ${e.district} ${e.desc} ${factionName(l.faction)} ${l.unlock}`);
  });
  if (!items.length) return `<div class="empty-state">Aramaya uygun mekân bulunamadı.</div>`;
  return `
    <h2 class="section-title">Corvina Mekânları (${state.era})</h2>
    <div class="grid">
      ${items.map(l => {
        const e = is1026 ? l.era_1026 : l.era_2026;
        return wrapCard(`loc-${l.id}`, "var(--accent)", l.spoiler, `
          <div class="loc-banner"><img src="assets/img/bg_${esc(l.id)}_${esc(state.era)}.webp" alt="${esc(e.name)}" loading="lazy" /></div>
          <h3>${esc(e.name)}</h3>
          <div class="meta-line">${esc(e.district)} • ${esc(factionName(l.faction))}</div>
          <p>${esc(e.desc)}</p>
          <p class="meta-line"><strong>Erişim:</strong> ${esc(l.unlock)}</p>
          <div>${l.slots.map(s => `<span class="pill">${esc(s)}</span>`).join("")}</div>
        `);
      }).join("")}
    </div>
  `;
}

function renderFactions() {
  const is1026 = state.era === "1026";
  const items = state.data.factions.filter(f =>
    matchQuery(`${f.name_1026} ${f.name_2026} ${f.leader} ${f.desc_1026} ${f.desc_2026}`)
  );
  if (!items.length) return `<div class="empty-state">Aramaya uygun grup bulunamadı.</div>`;
  return `
    <h2 class="section-title">Fraksiyonlar & Güç Dengesi (${state.era})</h2>
    <div class="grid">
      ${items.map(f => wrapCard(`fac-${f.id}`, f.color, f.spoiler, `
        <div class="faction-head">
          <img class="faction-emblem" src="assets/img/emblem_${esc(f.id)}.webp" alt="" loading="lazy" />
          <div>
            <h3>${esc(is1026 ? f.name_1026 : f.name_2026)}</h3>
            <div class="meta-line">Merkez: ${esc(is1026 ? f.hub_1026 : f.hub_2026)}</div>
          </div>
        </div>
        <span class="pill accent">Lider: ${esc(f.leader)}</span>
        <p>${esc(is1026 ? f.desc_1026 : f.desc_2026)}</p>
      `)).join("")}
    </div>
  `;
}

function renderComics() {
  const items = state.data.comics.filter(c => matchQuery(`${c.issue} ${c.title} ${c.desc}`));
  return `
    <h2 class="section-title">Çizgi Roman Arşivi</h2>
    <div class="grid">
      ${items.map((c, idx) => wrapCard(`comic-${idx}`, idx === 0 ? "#D93848" : "var(--accent)", c.spoiler, `
        <h3>${esc(c.issue)}: ${esc(c.title)}</h3>
        <div class="meta-line">${esc(c.status)}${c.pages ? ` • ${c.pages} Sayfa` : ""}</div>
        <p>${esc(c.desc)}</p>
        ${c.file
          ? `<a class="btn" href="${esc(c.file)}" target="_blank" rel="noopener">PDF Olarak Aç / İndir</a>`
          : `<span class="btn disabled">Yakında Eklenecek</span>`}
      `)).join("")}
    </div>
    <p class="meta-line" style="margin-top:16px">
      Not: Sayı 1 PDF'ini repodaki <code>assets/comics/sayi1.pdf</code> yoluna bıraktığında üstteki buton doğrudan çalışır.
    </p>
  `;
}

function render() {
  if (!state.data) return;
  document.documentElement.setAttribute("data-era", state.era);
  document.getElementById("eraTagline").textContent =
    state.era === "1026" ? state.data.meta.tagline_1026 : state.data.meta.tagline_2026;

  document.querySelectorAll("[data-era-btn]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.eraBtn === state.era);
  });
  document.querySelectorAll("[data-tab]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === state.tab);
  });
  document.getElementById("spoilerSelect").value = String(state.spoiler);

  const area = document.getElementById("contentArea");
  if (state.tab === "overview") area.innerHTML = renderOverview();
  else if (state.tab === "characters") area.innerHTML = renderCharacters();
  else if (state.tab === "locations") area.innerHTML = renderLocations();
  else if (state.tab === "factions") area.innerHTML = renderFactions();
  else if (state.tab === "comics") area.innerHTML = renderComics();
}

document.addEventListener("click", e => {
  const eraBtn = e.target.closest("[data-era-btn]");
  if (eraBtn) {
    state.era = eraBtn.dataset.eraBtn;
    localStorage.setItem("eiv_era", state.era);
    render();
    return;
  }
  const tabBtn = e.target.closest("[data-tab]");
  if (tabBtn) {
    state.tab = tabBtn.dataset.tab;
    render();
    return;
  }
  const rev = e.target.closest("[data-reveal]");
  if (rev) {
    state.revealedIds.add(rev.dataset.reveal);
    render();
  }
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

fetch("data/lore_data.json")
  .then(r => r.json())
  .then(json => {
    state.data = json;
    render();
  })
  .catch(err => {
    document.getElementById("contentArea").innerHTML =
      `<div class="empty-state">Veri yüklenemedi (<code>data/lore_data.json</code>). Yerelde açarken Live Server veya GitHub Pages üzerinden çalıştır.</div>`;
    console.error(err);
  });
