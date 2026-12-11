/* ==========================================================================
   魚類大鑑（Fish Atlas）— Main Application Logic
   ========================================================================== */

(function () {
  "use strict";

  const SPECIES = window.FISH_SPECIES || [];
  const CATEGORIES = window.FISH_CATEGORIES || [];
  const METHODS = window.FILLETING_METHODS || [];
  const ANATOMY = window.FISH_ANATOMY_PARTS || [];
  const REGIONS = window.SEA_REGIONS || [];
  const DEPTH_ZONES = window.DEPTH_ZONES || [];
  const TOOLS = window.KNIFE_TOOLS || [];
  const FRESHNESS = window.FRESHNESS_CHECKS || [];
  const SAFETY = window.SAFETY_GUIDES || [];
  const QUIZ_BANK = window.FISH_QUIZ_QUESTIONS || [];

  const METHOD_MAP = Object.fromEntries(METHODS.map((m) => [m.id, m]));
  const SPECIES_MAP = Object.fromEntries(SPECIES.map((s) => [s.id, s]));

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderStars(n) {
    const count = Math.max(1, Math.min(5, Number(n) || 1));
    return "★".repeat(count) + "☆".repeat(5 - count);
  }

  /* ========================================================================
     1. Data-Driven Custom SVG Fish Renderer (9 Shapes × Species Markings)
     ======================================================================== */
  function renderFishSvg(fish, uidSuffix) {
    const p = fish.palette || { back: "#3c5f78", mid: "#8ea8ba", belly: "#f0f4f5", fin: "#6a8496", pattern: "" };
    const gid = `fg-${fish.id}-${uidSuffix || "card"}`;

    let bodyMarkup = "";
    let patternMarkup = "";

    switch (fish.shape) {
      case "deep_bodied":
        bodyMarkup = `
          <path d="M 78 24 Q 108 8 150 22 L 146 36 L 78 34 Z" fill="${p.fin}" opacity="0.88"/>
          <path d="M 110 74 Q 134 86 150 72 L 144 64 L 112 66 Z" fill="${p.fin}" opacity="0.82"/>
          <path d="M 176 50 L 204 26 L 194 50 L 204 74 Z" fill="${p.fin}"/>
          <path d="M 22 50 C 44 18 118 14 176 46 C 180 50 180 50 176 54 C 118 86 44 82 22 50 Z" fill="url(#${gid})" stroke="#1c3448" stroke-width="1.6"/>
          <path d="M 60 36 C 68 48 68 58 58 68" fill="none" stroke="#1c3448" stroke-width="1.4" opacity="0.55"/>
          <path d="M 74 58 L 96 54 L 84 68 Z" fill="${p.fin}" opacity="0.85"/>
          <circle cx="44" cy="45" r="5.5" fill="${p.pattern === "golden_eye" ? "#f4c842" : "#ffffff"}" stroke="#1c3448" stroke-width="1.2"/>
          <circle cx="43.5" cy="45" r="2.7" fill="#12263a"/>
          <circle cx="42.5" cy="43.8" r="1" fill="#ffffff"/>
        `;
        break;

      case "flatfish_left":
      case "flatfish_right": {
        const flip = fish.shape === "flatfish_right" ? 'transform="translate(220,0) scale(-1,1)"' : "";
        bodyMarkup = `
          <g ${flip}>
            <path d="M 48 30 C 92 8 148 16 176 44 C 148 24 92 18 48 36 Z" fill="${p.fin}" opacity="0.85"/>
            <path d="M 48 70 C 92 92 148 84 176 56 C 148 76 92 82 48 64 Z" fill="${p.fin}" opacity="0.85"/>
            <path d="M 174 50 L 202 34 C 206 50 206 50 202 66 Z" fill="${p.fin}"/>
            <path d="M 22 50 C 44 18 124 14 178 46 L 178 54 C 124 86 44 82 22 50 Z" fill="url(#${gid})" stroke="#2f2a1e" stroke-width="1.5"/>
            <path d="M 52 50 C 86 46 130 48 172 50" fill="none" stroke="#2f2a1e" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.5"/>
            <circle cx="46" cy="40" r="4.2" fill="#e8e2c8" stroke="#2f2a1e" stroke-width="1.1"/>
            <circle cx="45.5" cy="40" r="2" fill="#12263a"/>
            <circle cx="42" cy="52" r="4.2" fill="#e8e2c8" stroke="#2f2a1e" stroke-width="1.1"/>
            <circle cx="41.5" cy="52" r="2" fill="#12263a"/>
            <circle cx="88" cy="42" r="4" fill="#4f4630" opacity="0.35"/>
            <circle cx="118" cy="58" r="5" fill="#4f4630" opacity="0.32"/>
            <circle cx="136" cy="39" r="3.8" fill="#4f4630" opacity="0.35"/>
            <circle cx="96" cy="63" r="3.2" fill="#4f4630" opacity="0.32"/>
            <circle cx="152" cy="52" r="3" fill="#4f4630" opacity="0.3"/>
          </g>
        `;
        break;
      }

      case "elongated":
        bodyMarkup = `
          <path d="M 122 36 L 160 32 L 156 42 Z" fill="${p.fin}" opacity="0.8"/>
          <path d="M 178 50 L 208 34 L 198 50 L 208 66 Z" fill="${p.fin}"/>
          <path d="M 14 50 C 44 34 132 34 182 47 L 182 53 C 132 66 44 66 14 50 Z" fill="url(#${gid})" stroke="#1c3448" stroke-width="1.4"/>
          <path d="M 50 42 C 56 49 56 54 50 60" fill="none" stroke="#1c3448" stroke-width="1.2" opacity="0.5"/>
          <circle cx="34" cy="47.5" r="4" fill="#ffffff" stroke="#1c3448" stroke-width="1.1"/>
          <circle cx="33.5" cy="47.5" r="2" fill="#12263a"/>
        `;
        break;

      case "eel":
        bodyMarkup = `
          <path d="M 20 50 C 56 34 94 34 128 48 C 158 60 184 56 206 46 C 188 66 156 70 124 58 C 92 46 56 46 20 56 Z" fill="${p.fin}" opacity="0.5"/>
          <path d="M 18 52 C 54 38 92 38 128 50 C 160 61 186 58 206 48 C 188 64 158 67 124 56 C 90 45 54 46 18 56 Z" fill="url(#${gid})" stroke="#1f292b" stroke-width="1.5"/>
          <circle cx="32" cy="49" r="3" fill="#e8e2c8" stroke="#1f292b" stroke-width="1"/>
          <circle cx="31.7" cy="49" r="1.4" fill="#111"/>
          ${p.pattern === "catfish_mottle" ? '<path d="M 22 54 Q 10 62 6 70 M 24 55 Q 14 66 14 74" fill="none" stroke="#3c4033" stroke-width="1.5" stroke-linecap="round"/>' : ""}
        `;
        break;

      case "bottom_spiny":
        bodyMarkup = `
          <path d="M 68 30 L 76 16 L 86 27 L 96 15 L 106 26 L 116 16 L 126 27 L 138 19 L 148 34 L 68 36 Z" fill="${p.fin}" stroke="#4a1e16" stroke-width="1"/>
          <path d="M 176 50 L 204 32 C 207 50 207 50 204 68 Z" fill="${p.fin}"/>
          <path d="M 20 52 C 36 26 116 24 176 45 L 176 56 C 116 78 40 78 20 52 Z" fill="url(#${gid})" stroke="#4a1e16" stroke-width="1.5"/>
          <path d="M 68 58 L 96 50 L 88 74 Z" fill="${p.fin}" opacity="0.9"/>
          <circle cx="44" cy="43" r="5.5" fill="#f7e8d4" stroke="#4a1e16" stroke-width="1.2"/>
          <circle cx="43.5" cy="43" r="2.7" fill="#1a1210"/>
          <circle cx="96" cy="44" r="7" fill="#70281c" opacity="0.28"/>
          <circle cx="132" cy="54" r="6" fill="#70281c" opacity="0.28"/>
          <circle cx="114" cy="60" r="4" fill="#f7e8d4" opacity="0.35"/>
        `;
        break;

      case "puffer":
        bodyMarkup = `
          <path d="M 132 28 L 154 20 L 152 38 Z" fill="${p.fin}"/>
          <path d="M 134 72 L 154 80 L 152 62 Z" fill="#f0f2f0" stroke="#7e8a91" stroke-width="0.8"/>
          <path d="M 176 50 L 204 34 L 202 66 Z" fill="${p.fin}"/>
          <path d="M 24 50 C 42 22 126 22 178 46 L 178 54 C 126 78 42 78 24 50 Z" fill="url(#${gid})" stroke="#293136" stroke-width="1.5"/>
          <circle cx="88" cy="46" r="7.5" fill="#1c2226" stroke="#f5f5f2" stroke-width="1.6"/>
          <circle cx="45" cy="44" r="4.6" fill="#ffffff" stroke="#293136" stroke-width="1.1"/>
          <circle cx="44.5" cy="44" r="2.2" fill="#12263a"/>
        `;
        break;

      case "angler":
        bodyMarkup = `
          <path d="M 38 36 Q 28 16 14 22" fill="none" stroke="#4d4131" stroke-width="1.6"/>
          <circle cx="13" cy="23" r="3" fill="#e8c86b"/>
          <path d="M 178 50 L 204 36 L 202 64 Z" fill="${p.fin}"/>
          <path d="M 20 56 C 36 28 96 28 134 40 L 180 47 L 180 54 L 134 62 C 92 76 34 78 20 56 Z" fill="url(#${gid})" stroke="#332b20" stroke-width="1.5"/>
          <path d="M 74 64 L 106 58 L 96 80 Z" fill="${p.fin}" opacity="0.85"/>
          <circle cx="48" cy="44" r="4.5" fill="#e8dfc8" stroke="#332b20" stroke-width="1.1"/>
          <circle cx="47.5" cy="44" r="2.2" fill="#1a1610"/>
        `;
        break;

      case "fusiform":
      default:
        bodyMarkup = `
          <path d="M 88 28 L 114 14 L 122 31 Z" fill="${p.fin}" opacity="0.88"/>
          <path d="M 134 32 L 154 23 L 156 36 Z" fill="${p.fin}" opacity="0.78"/>
          <path d="M 122 68 L 146 78 L 148 64 Z" fill="${p.fin}" opacity="0.78"/>
          <path d="M 174 50 L 206 24 L 194 50 L 206 76 Z" fill="${p.fin}"/>
          <path d="M 18 50 C 48 22 126 22 178 46 L 178 54 C 126 78 48 78 18 50 Z" fill="url(#${gid})" stroke="#1c3448" stroke-width="1.5"/>
          <path d="M 56 37 C 64 47 64 56 56 66" fill="none" stroke="#1c3448" stroke-width="1.3" opacity="0.5"/>
          <path d="M 70 57 L 94 53 L 82 67 Z" fill="${p.fin}" opacity="0.85"/>
          <circle cx="40" cy="46" r="4.8" fill="#ffffff" stroke="#1c3448" stroke-width="1.2"/>
          <circle cx="39.5" cy="46" r="2.4" fill="#12263a"/>
          <circle cx="38.5" cy="45" r="0.9" fill="#ffffff"/>
        `;
        break;
    }

    // Species-specific pattern overlays
    if (p.pattern === "zeigo") {
      patternMarkup = `<path d="M 118 50 L 124 47 L 128 53 L 134 47 L 138 53 L 144 47 L 148 53 L 154 48 L 160 52 L 168 50" fill="none" stroke="#1c3448" stroke-width="1.5" opacity="0.7"/>`;
    } else if (p.pattern === "mackerel_stripes") {
      patternMarkup = `<path d="M 74 34 Q 82 42 88 33 Q 96 42 104 31 Q 112 41 120 31 Q 128 42 136 33 Q 144 42 152 37" fill="none" stroke="#143747" stroke-width="2" stroke-linecap="round" opacity="0.75"/>`;
    } else if (p.pattern === "spots_row") {
      patternMarkup = [80, 94, 108, 122, 136, 150, 162]
        .map((x) => `<circle cx="${x}" cy="44" r="2.1" fill="#132c42" opacity="0.8"/>`)
        .join("");
    } else if (p.pattern === "belly_stripes") {
      patternMarkup = `
        <path d="M 76 58 Q 116 63 160 56" fill="none" stroke="#1e3d63" stroke-width="1.6" opacity="0.72"/>
        <path d="M 82 64 Q 118 69 154 61" fill="none" stroke="#1e3d63" stroke-width="1.6" opacity="0.65"/>
        <path d="M 92 69 Q 120 73 146 66" fill="none" stroke="#1e3d63" stroke-width="1.4" opacity="0.55"/>
      `;
    } else if (p.pattern === "yellow_stripe") {
      patternMarkup = `<path d="M 52 50 Q 114 48 172 50" fill="none" stroke="#d9c14a" stroke-width="3.6" opacity="0.82"/>`;
    } else if (p.pattern === "kanpachi_band") {
      patternMarkup = `<path d="M 28 48 L 46 38 L 68 28" fill="none" stroke="#423328" stroke-width="3.2" stroke-linecap="round" opacity="0.75"/>`;
    } else if (p.pattern === "blue_specks") {
      patternMarkup = `
        <circle cx="84" cy="36" r="1.8" fill="#3a89c9"/>
        <circle cx="102" cy="32" r="1.8" fill="#3a89c9"/>
        <circle cx="118" cy="36" r="1.8" fill="#3a89c9"/>
        <circle cx="134" cy="34" r="1.6" fill="#3a89c9"/>
        <circle cx="148" cy="40" r="1.6" fill="#3a89c9"/>
      `;
    } else if (p.pattern === "rainbow_trout") {
      patternMarkup = `<path d="M 56 50 Q 112 49 168 50" fill="none" stroke="#d96c85" stroke-width="5" opacity="0.52"/>`;
    } else if (p.pattern === "parr_marks") {
      patternMarkup = [76, 94, 112, 130, 148]
        .map((x) => `<ellipse cx="${x}" cy="50" rx="5.5" ry="9" fill="#2c4538" opacity="0.34"/>`)
        .join("");
    } else if (p.pattern === "white_spots") {
      patternMarkup = [78, 92, 108, 122, 138, 152]
        .map((x, i) => `<circle cx="${x}" cy="${i % 2 === 0 ? 44 : 52}" r="2.5" fill="#f5f2dc" opacity="0.72"/>`)
        .join("");
    } else if (p.pattern === "ayu_spot") {
      patternMarkup = `<ellipse cx="70" cy="49" rx="6" ry="4" fill="#e6c33c" opacity="0.9"/>`;
    } else if (p.pattern === "rockfish_bars" || p.pattern === "grouper_bars") {
      patternMarkup = `
        <path d="M 86 24 L 78 58 M 112 22 L 104 60 M 138 26 L 130 58" stroke="#2d261d" stroke-width="5" opacity="0.22" stroke-linecap="round"/>
      `;
    }

    return `
      <svg viewBox="0 0 220 100" role="img" aria-label="${esc(fish.name)}のイラスト図">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.back}"/>
            <stop offset="52%" stop-color="${p.mid}"/>
            <stop offset="100%" stop-color="${p.belly}"/>
          </linearGradient>
        </defs>
        ${bodyMarkup}
        ${patternMarkup}
      </svg>
    `;
  }

  /* ========================================================================
     2. Species Catalog Filtering, Rendering & Detail Modal
     ======================================================================== */
  const catalogState = {
    query: "",
    category: "all",
    habitat: "all",
    method: "all",
    sort: "default"
  };

  function initSpeciesCatalog() {
    const pillsWrap = document.getElementById("category-pills");
    const searchInput = document.getElementById("species-search");
    const habitatSel = document.getElementById("filter-habitat");
    const methodSel = document.getElementById("filter-method");
    const sortSel = document.getElementById("sort-species");
    const resetBtn = document.getElementById("reset-filters-btn");

    if (pillsWrap) {
      pillsWrap.innerHTML = CATEGORIES.map((cat) => {
        const cnt = cat.id === "all" ? SPECIES.length : SPECIES.filter((s) => s.category === cat.id).length;
        return `<button type="button" class="pill-btn ${cat.id === "all" ? "is-active" : ""}" data-cat-filter="${esc(cat.id)}">${esc(cat.label)} (${cnt})</button>`;
      }).join("");

      pillsWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-cat-filter]");
        if (!btn) return;
        catalogState.category = btn.dataset.catFilter;
        pillsWrap.querySelectorAll(".pill-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderSpeciesGrid();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        catalogState.query = searchInput.value.trim().toLowerCase();
        renderSpeciesGrid();
      });
    }

    if (habitatSel) {
      habitatSel.addEventListener("change", () => {
        catalogState.habitat = habitatSel.value;
        renderSpeciesGrid();
      });
    }

    if (methodSel) {
      methodSel.addEventListener("change", () => {
        catalogState.method = methodSel.value;
        renderSpeciesGrid();
      });
    }

    if (sortSel) {
      sortSel.addEventListener("change", () => {
        catalogState.sort = sortSel.value;
        renderSpeciesGrid();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        catalogState.query = "";
        catalogState.category = "all";
        catalogState.habitat = "all";
        catalogState.method = "all";
        catalogState.sort = "default";
        if (searchInput) searchInput.value = "";
        if (habitatSel) habitatSel.value = "all";
        if (methodSel) methodSel.value = "all";
        if (sortSel) sortSel.value = "default";
        if (pillsWrap) {
          pillsWrap.querySelectorAll(".pill-btn").forEach((b) =>
            b.classList.toggle("is-active", b.dataset.catFilter === "all")
          );
        }
        renderSpeciesGrid();
      });
    }

    renderSpeciesGrid();
  }

  function renderSpeciesGrid() {
    const grid = document.getElementById("species-grid");
    const countEl = document.getElementById("catalog-count");
    if (!grid) return;

    let list = SPECIES.filter((s) => {
      if (catalogState.category !== "all" && s.category !== catalogState.category) return false;
      if (catalogState.habitat !== "all" && s.habitatZone !== catalogState.habitat) return false;
      if (catalogState.method !== "all" && s.filletMethod !== catalogState.method) return false;
      if (catalogState.query) {
        const hay = [
          s.name,
          s.kanji,
          s.kana,
          s.english,
          s.scientific,
          s.categoryLabel,
          s.habitatLabel,
          s.distribution,
          s.seasonLabel,
          s.filletAlt,
          (METHOD_MAP[s.filletMethod] && METHOD_MAP[s.filletMethod].name) || "",
          ...(s.dishes || [])
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(catalogState.query)) return false;
      }
      return true;
    });

    if (catalogState.sort === "diff_asc") {
      list = [...list].sort((a, b) => a.difficulty - b.difficulty);
    } else if (catalogState.sort === "depth_desc") {
      list = [...list].sort((a, b) => b.depthMax - a.depthMax);
    } else if (catalogState.sort === "length_desc") {
      list = [...list].sort((a, b) => b.lengthCm - a.lengthCm);
    }

    if (countEl) {
      countEl.innerHTML = `表示中：<strong>${list.length}</strong> / ${SPECIES.length} 種`;
    }

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 8px; font-weight:600; color:var(--ink-primary);">条件に一致する魚種が見つかりませんでした</p>
          <p style="margin:0; font-size:0.88rem;">検索キーワードを変えるか、「条件をリセット」をお試しください。</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = list
      .map((fish) => {
        const methodName = (METHOD_MAP[fish.filletMethod] && METHOD_MAP[fish.filletMethod].name) || fish.filletMethod;
        return `
          <button type="button" class="fish-card" data-open-species="${esc(fish.id)}">
            <div class="fish-card-top">
              <span class="fish-card-category" data-cat="${esc(fish.category)}">${esc(fish.categoryLabel)}</span>
              <span class="fish-diff" title="捌き難易度 ${fish.difficulty}/5">難易度 ${renderStars(fish.difficulty)}</span>
            </div>

            <div class="fish-svg-stage">
              ${renderFishSvg(fish, "card")}
            </div>

            <div class="fish-card-head">
              <div class="fish-name-row">
                <h3 class="fish-name">${esc(fish.name)}</h3>
                <span class="fish-kanji">${esc(fish.kanji)}</span>
              </div>
              <p class="fish-sci">${esc(fish.scientific)}</p>
            </div>

            <div class="fish-specs">
              <div class="fish-spec-item">
                <span class="fish-spec-label">生息域・水深</span>
                <span class="fish-spec-val">${esc(fish.habitatLabel.split("（")[0])}（${fish.depthMin}〜${fish.depthMax}m）</span>
              </div>
              <div class="fish-spec-item">
                <span class="fish-spec-label">旬の時期</span>
                <span class="fish-spec-val">${esc(fish.seasonLabel)}</span>
              </div>
            </div>

            <div class="fish-card-footer">
              <span class="fish-fillet-tag">推奨：${esc(methodName)}</span>
              <span class="fish-more-link">詳細を見る →</span>
            </div>
          </button>
        `;
      })
      .join("");
  }

  /* Species Detail Modal */
  const modalEl = document.getElementById("species-modal");
  const modalTitle = document.getElementById("modal-fish-title");
  const modalCat = document.getElementById("modal-fish-category");
  const modalBody = document.getElementById("modal-body-content");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  function openSpeciesModal(speciesId) {
    const fish = SPECIES_MAP[speciesId];
    if (!fish || !modalEl || !modalBody) return;

    const methodObj = METHOD_MAP[fish.filletMethod];
    const methodName = methodObj ? methodObj.name : fish.filletMethod;

    if (modalCat) {
      modalCat.textContent = fish.categoryLabel;
      modalCat.dataset.cat = fish.category;
    }
    if (modalTitle) {
      modalTitle.textContent = `${fish.name}（${fish.kanji}）`;
    }

    const monthCells = Array.from({ length: 12 }, (_, idx) => {
      const m = idx + 1;
      const isPeak = (fish.seasons || []).includes(m);
      return `<div class="season-cell ${isPeak ? "is-peak" : ""}">${m}月</div>`;
    }).join("");

    const depthMaxScale = 800;
    const leftPct = Math.min(95, (fish.depthMin / depthMaxScale) * 100);
    const widthPct = Math.max(5, Math.min(100 - leftPct, ((fish.depthMax - fish.depthMin) / depthMaxScale) * 100));

    modalBody.innerHTML = `
      <div class="modal-hero-row">
        <div class="modal-svg-box">
          ${renderFishSvg(fish, "modal")}
        </div>
        <div class="modal-spec-grid">
          <div class="modal-spec-cell">
            <span>学名 / 英名</span>
            <strong>${esc(fish.scientific)}</strong><br/>
            <small style="color:var(--ink-muted);">${esc(fish.english)}</small>
          </div>
          <div class="modal-spec-cell">
            <span>標準体長 / 適水温</span>
            <strong>${esc(fish.lengthLabel)}</strong><br/>
            <small style="color:var(--ink-muted);">適水温 ${esc(fish.tempRange)}</small>
          </div>
          <div class="modal-spec-cell">
            <span>推奨の捌き方 / 難易度</span>
            <strong>${esc(methodName)}</strong><br/>
            <small style="color:var(--accent-amber);">${renderStars(fish.difficulty)}</small>
          </div>
          <div class="modal-spec-cell">
            <span>おすすめの包丁</span>
            <strong>${esc(fish.knife)}</strong>
          </div>
        </div>
      </div>

      <div class="modal-section-card">
        <h4>旬カレンダー（12ヶ月）— ${esc(fish.seasonLabel)}</h4>
        <div class="season-bar-12">${monthCells}</div>
        <p style="margin-top:10px;"><strong>身質・味わい：</strong>${esc(fish.fleshType)}</p>
      </div>

      <div class="modal-section-card">
        <h4>生息範囲・分布 ＆ 生息水深（${fish.depthMin}m 〜 ${fish.depthMax}m）</h4>
        <p>${esc(fish.distribution)}</p>
        <div style="margin-top:12px;">
          <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:var(--ink-muted); margin-bottom:4px;">
            <span>0m（表層・河川）</span><span>200m（大陸棚縁）</span><span>500m</span><span>800m+（深海）</span>
          </div>
          <div class="depth-bar-track">
            <div class="depth-bar-fill" style="left:${leftPct}%; width:${widthPct}%;"></div>
          </div>
        </div>
      </div>

      <div class="modal-section-card">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:8px;">
          <h4 style="margin:0;">捌き方のポイント（${esc(methodName)} ／ 他：${esc(fish.filletAlt)}）</h4>
          <button type="button" class="btn btn-coral btn-sm" data-jump-method="${esc(fish.filletMethod)}">
            捌き方ラボで手順図を見る →
          </button>
        </div>
        <p>${esc(fish.filletTip)}</p>
      </div>

      <div class="modal-section-card">
        <h4>見分け方 ＆ 鮮度の見極め</h4>
        <p><strong>見分け方：</strong>${esc(fish.identification)}</p>
        <p style="margin-top:6px;"><strong>鮮度チェック：</strong>${esc(fish.freshness)}</p>
      </div>

      <div class="modal-section-card">
        <h4>おすすめの料理・食べ方</h4>
        <div class="dish-tags">
          ${(fish.dishes || []).map((d) => `<span class="dish-tag">${esc(d)}</span>`).join("")}
        </div>
      </div>

      <div class="callout-box ${fish.id === "torafugu" ? "callout-danger" : "callout-warn"}">
        <strong>安全上の注意（寄生虫・毒・棘・鮮度管理）</strong>
        <span>${esc(fish.safety)}</span>
      </div>
    `;

    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeSpeciesModal() {
    if (!modalEl) return;
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ========================================================================
     3. Interactive Filleting Studio (7 Methods × Animated SVG Cut Diagrams)
     ======================================================================== */
  const filletState = {
    methodId: "sanmai",
    stepIdx: 0
  };

  function renderFilletStepDiagram(diagramType) {
    const baseFish = `
      <path d="M 185 68 L 240 42 L 260 72 Z" fill="#89a3b3" opacity="0.65"/>
      <path d="M 380 120 L 444 74 L 424 120 L 444 166 Z" fill="#89a3b3" opacity="0.8"/>
      <path d="M 52 120 C 110 56 286 52 388 112 L 388 128 C 286 188 110 184 52 120 Z" fill="#e5edf0" stroke="#12314d" stroke-width="2.2"/>
      <path d="M 134 84 C 150 108 150 132 132 156" fill="none" stroke="#12314d" stroke-width="1.8" opacity="0.55"/>
      <line x1="138" y1="120" x2="384" y2="120" stroke="#768b9c" stroke-width="2" stroke-dasharray="4 4"/>
      <circle cx="96" cy="108" r="8" fill="#ffffff" stroke="#12314d" stroke-width="1.8"/>
      <circle cx="95" cy="108" r="3.8" fill="#12314d"/>
    `;

    let overlay = "";
    let captionLeft = "頭側";
    let captionRight = "尾側";

    switch (diagramType) {
      case "prep_scales":
        overlay = `
          ${baseFish}
          <g stroke="#c94a38" stroke-width="2.6" fill="none" stroke-linecap="round">
            <path class="cut-line-anim" d="M 366 96 L 160 96"/>
            <path d="M 172 89 L 158 96 L 172 103"/>
            <path class="cut-line-anim" d="M 360 144 L 166 144"/>
            <path d="M 178 137 L 164 144 L 178 151"/>
          </g>
          <text x="260" y="34" text-anchor="middle" fill="#c94a38" font-size="13" font-weight="700">尾 → 頭へ向かってウロコを逆なで</text>
        `;
        break;

      case "prep_head":
        overlay = `
          ${baseFish}
          <path class="cut-line-anim" d="M 156 76 L 116 120 L 164 166" fill="none" stroke="#c94a38" stroke-width="3.6" stroke-linecap="round"/>
          <circle cx="136" cy="120" r="6" fill="#c94a38"/>
          <text x="250" y="34" text-anchor="middle" fill="#c94a38" font-size="13" font-weight="700">タスキ掛け（斜め切り）で頭を落とす</text>
        `;
        break;

      case "prep_gut":
        overlay = `
          ${baseFish}
          <ellipse cx="215" cy="146" rx="46" ry="18" fill="#d98c7a" opacity="0.45" stroke="#b54d38" stroke-width="1.4"/>
          <path class="cut-line-anim" d="M 270 166 L 146 162" fill="none" stroke="#c94a38" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M 158 155 L 144 162 L 158 169" fill="none" stroke="#c94a38" stroke-width="2.8" stroke-linecap="round"/>
          <text x="250" y="34" text-anchor="middle" fill="#c94a38" font-size="13" font-weight="700">肛門から頭へ刃先を浅く入れて腹を開く</text>
        `;
        break;

      case "prep_blood":
        overlay = `
          ${baseFish}
          <rect x="148" y="114" width="136" height="11" rx="5" fill="#9c241b" opacity="0.72"/>
          <path class="cut-line-anim" d="M 152 120 L 284 120" stroke="#ffffff" stroke-width="2.5"/>
          <text x="250" y="34" text-anchor="middle" fill="#c94a38" font-size="13" font-weight="700">背骨沿いの暗赤色「血合い」に切れ目→流水で掻き出す</text>
        `;
        break;

      case "prep_dry":
        overlay = `
          ${baseFish}
          <rect x="172" y="90" width="130" height="68" rx="10" fill="#ffffff" fill-opacity="0.88" stroke="#0f5c6e" stroke-width="2" stroke-dasharray="5 4"/>
          <text x="237" y="128" text-anchor="middle" fill="#0f5c6e" font-size="13" font-weight="700">ペーパーで腹腔まで完全拭き取り</text>
          <text x="250" y="34" text-anchor="middle" fill="#0f5c6e" font-size="13" font-weight="700">水分ゼロが臭み消し＆包丁ブレ防止の鍵</text>
        `;
        break;

      case "sanmai_1_belly":
        captionLeft = "尾側";
        captionRight = "頭側（落とした後）";
        overlay = `
          <g transform="translate(490,0) scale(-1,1)">
            <path d="M 146 72 C 216 56 320 62 388 112 L 388 128 C 320 178 216 184 146 168 Z" fill="#e5edf0" stroke="#12314d" stroke-width="2.2"/>
            <path d="M 380 120 L 444 74 L 424 120 L 444 166 Z" fill="#89a3b3" opacity="0.8"/>
            <line x1="148" y1="120" x2="386" y2="120" stroke="#768b9c" stroke-width="2" stroke-dasharray="4 4"/>
          </g>
          <path class="cut-line-anim" d="M 110 158 Q 220 178 340 166" fill="none" stroke="#c94a38" stroke-width="3.8" stroke-linecap="round"/>
          <path d="M 328 159 L 343 166 L 329 173" fill="none" stroke="#c94a38" stroke-width="3" stroke-linecap="round"/>
          <text x="245" y="34" text-anchor="middle" fill="#c94a38" font-size="13" font-weight="700">① 表・腹側：尾→頭へ中骨まで切り込む</text>
        `;
        break;

      case "sanmai_2_back":
        captionLeft = "頭側";
        captionRight = "尾側";
        overlay = `
          <path d="M 146 72 C 216 56 320 62 388 112 L 388 128 C 320 178 216 184 146 168 Z" fill="#e5edf0" stroke="#12314d" stroke-width="2.2"/>
          <path d="M 380 120 L 444 74 L 424 120 L 444 166 Z" fill="#89a3b3" opacity="0.8"/>
          <line x1="148" y1="120" x2="386" y2="120" stroke="#768b9c" stroke-width="2" stroke-dasharray="4 4"/>
          <path class="cut-line-anim" d="M 148 76 Q 254 58 380 108" fill="none" stroke="#c94a38" stroke-width="3.8" stroke-linecap="round"/>
          <path d="M 366 96 L 381 108 L 365 112" fill="none" stroke="#c94a38" stroke-width="3" stroke-linecap="round"/>
          <text x="245" y="34" text-anchor="middle" fill="#c94a38" font-size="13" font-weight="700">② 表・背側：頭→尾へ切り込み、尾から1枚目を切り離す</text>
        `;
        break;

      case "sanmai_3_back2":
        captionLeft = "尾側（裏返し）";
        captionRight = "頭側";
        overlay = `
          <g transform="translate(490,0) scale(-1,1)">
            <path d="M 146 72 C 216 56 320 62 388 112 L 388 128 C 320 178 216 184 146 168 Z" fill="#dce8ec" stroke="#12314d" stroke-width="2.2"/>
            <path d="M 380 120 L 444 74 L 424 120 L 444 166 Z" fill="#89a3b3" opacity="0.8"/>
            <line x1="148" y1="120" x2="386" y2="120" stroke="#768b9c" stroke-width="2.4"/>
          </g>
          <path class="cut-line-anim" d="M 108 110 Q 225 58 342 74" fill="none" stroke="#c94a38" stroke-width="3.8" stroke-linecap="round"/>
          <path d="M 329 66 L 344 74 L 328 80" fill="none" stroke="#c94a38" stroke-width="3" stroke-linecap="round"/>
          <text x="245" y="34" text-anchor="middle" fill="#c94a38" font-size="13" font-weight="700">③ 裏・背側：裏返して尾→頭へ背側から切り込む</text>
        `;
        break;

      case "sanmai_4_belly2":
        captionLeft = "左身・中骨・右身（3枚完成）";
        captionRight = "";
        overlay = `
          <g>
            <path d="M 46 82 C 110 58 210 60 278 96 L 46 96 Z" fill="#f0d9cf" stroke="#12314d" stroke-width="1.8"/>
            <text x="148" y="88" text-anchor="middle" fill="#12314d" font-size="11.5" font-weight="700">1枚目の身（上身）</text>

            <g stroke="#12314d" stroke-width="2">
              <line x1="60" y1="126" x2="392" y2="126"/>
              <line x1="100" y1="112" x2="112" y2="140"/>
              <line x1="145" y1="110" x2="157" y2="142"/>
              <line x1="190" y1="110" x2="202" y2="142"/>
              <line x1="235" y1="111" x2="247" y2="141"/>
              <line x1="280" y1="113" x2="292" y2="139"/>
              <line x1="325" y1="116" x2="336" y2="136"/>
            </g>
            <path d="M 390 126 L 434 98 L 420 126 L 434 154 Z" fill="#89a3b3"/>
            <text x="225" y="106" text-anchor="middle" fill="#52697a" font-size="11" font-weight="700">中骨（アラ・出汁に活用）</text>

            <path d="M 46 168 L 278 168 C 210 200 110 202 46 178 Z" fill="#f0d9cf" stroke="#12314d" stroke-width="1.8"/>
            <text x="148" y="188" text-anchor="middle" fill="#12314d" font-size="11.5" font-weight="700">2枚目の身（下身）</text>
          </g>
          <text x="245" y="34" text-anchor="middle" fill="#0f5c6e" font-size="13" font-weight="700">④ 裏・腹を切り離し「三枚おろし」完成！</text>
        `;
        break;

      case "sanmai_5_ribs":
        captionLeft = "半身（皮を下）";
        captionRight = "血合い骨抜き";
        overlay = `
          <path d="M 70 86 C 170 64 320 68 418 112 L 418 134 C 320 176 170 180 70 158 Z" fill="#f2dfd5" stroke="#12314d" stroke-width="2"/>
          <path d="M 74 128 C 122 124 166 134 196 164 L 74 156 Z" fill="#ffffff" fill-opacity="0.7" stroke="#c94a38" stroke-width="2.4" class="cut-line-anim"/>
          <g fill="#c94a38">
            <circle cx="164" cy="116" r="3"/><circle cx="186" cy="116" r="3"/><circle cx="208" cy="116" r="3"/><circle cx="230" cy="116" r="3"/><circle cx="252" cy="116" r="3"/>
          </g>
          <text x="132" y="150" text-anchor="middle" fill="#c94a38" font-size="11.5" font-weight="700">腹骨を薄くすき取る</text>
          <text x="230" y="102" text-anchor="middle" fill="#12314d" font-size="11.5" font-weight="700">血合い骨を頭側へ抜く ←</text>
          <text x="245" y="34" text-anchor="middle" fill="#c94a38" font-size="13" font-weight="700">⑤ 腹骨すき取り ＆ 中央の血合い骨抜き</text>
        `;
        break;

      case "daimyo_1_setup":
      case "daimyo_2_slice1":
      case "daimyo_3_slice2":
        overlay = `
          <path d="M 122 78 C 198 64 310 68 386 112 L 386 128 C 310 172 198 176 122 162 Z" fill="#e5edf0" stroke="#12314d" stroke-width="2.2"/>
          <path d="M 380 120 L 440 80 L 424 120 L 440 160 Z" fill="#89a3b3"/>
          <line x1="124" y1="120" x2="386" y2="120" stroke="#12314d" stroke-width="2.2" stroke-dasharray="4 4"/>
          <path class="cut-line-anim" d="M 118 112 L 386 112" stroke="#c94a38" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M 372 104 L 388 112 L 372 120" fill="none" stroke="#c94a38" stroke-width="3.2" stroke-linecap="round"/>
          <text x="245" y="34" text-anchor="middle" fill="#c94a38" font-size="13" font-weight="700">中骨の真上を水平に一気に引き切る（大名おろし）</text>
        `;
        break;

      case "gomai_1_prep":
      case "gomai_2_center":
      case "gomai_3_top":
      case "gomai_4_bottom":
        captionLeft = "ヒラメ・カレイ（平体）";
        captionRight = "表2枚＋裏2枚＋中骨";
        overlay = `
          <path d="M 52 120 C 98 42 290 38 386 112 L 386 128 C 290 202 98 198 52 120 Z" fill="${diagramType === "gomai_4_bottom" ? "#f7f5f0" : "#b8ab89"}" stroke="#3b3423" stroke-width="2.2"/>
          <path d="M 380 120 L 440 84 C 446 120 446 120 440 156 Z" fill="#8c8062"/>
          <!-- Engawa border -->
          <path d="M 118 64 C 216 44 316 56 376 106" fill="none" stroke="#0f5c6e" stroke-width="2.4" stroke-dasharray="5 4"/>
          <path d="M 118 176 C 216 196 316 184 376 134" fill="none" stroke="#0f5c6e" stroke-width="2.4" stroke-dasharray="5 4"/>
          <!-- Center cut -->
          <line class="cut-line-anim" x1="118" y1="120" x2="380" y2="120" stroke="#c94a38" stroke-width="3.8"/>
          ${
            diagramType === "gomai_3_top" || diagramType === "gomai_4_bottom"
              ? `<path d="M 245 112 L 245 72 M 237 82 L 245 70 L 253 82" fill="none" stroke="#c94a38" stroke-width="3" stroke-linecap="round"/>
                 <path d="M 245 128 L 245 168 M 237 158 L 245 170 L 253 158" fill="none" stroke="#c94a38" stroke-width="3" stroke-linecap="round"/>`
              : ""
          }
          <text x="245" y="28" text-anchor="middle" fill="#c94a38" font-size="13" font-weight="700">中央の側線から上下へ開き、エンガワを残して五枚おろし</text>
        `;
        break;

      case "hiraki_1_prep":
      case "hiraki_2_cut":
      case "hiraki_3_clean":
      case "hiraki_4_bone":
        captionLeft = "背開き（腹の皮を蝶番に残す）";
        captionRight = "干物・天ぷら・ウナギ";
        overlay =
          diagramType === "hiraki_3_clean" || diagramType === "hiraki_4_bone"
            ? `
              <path d="M 88 120 C 138 56 320 56 376 120 C 320 184 138 184 88 120 Z" fill="#f3e1d6" stroke="#12314d" stroke-width="2.2"/>
              <path d="M 374 120 L 432 88 L 418 120 L 432 152 Z" fill="#89a3b3"/>
              <line x1="94" y1="120" x2="376" y2="120" stroke="#0f5c6e" stroke-width="2.4" stroke-dasharray="5 4"/>
              <text x="232" y="102" text-anchor="middle" fill="#12314d" font-size="12" font-weight="700">本のように左右へ開いた状態</text>
              <text x="232" y="146" text-anchor="middle" fill="#0f5c6e" font-size="11.5" font-weight="700">中央は腹の皮1枚で繋がっている</text>
              <text x="245" y="34" text-anchor="middle" fill="#c94a38" font-size="13" font-weight="700">内臓・血合いを除去し、天ぷら用は中骨を外す</text>
            `
            : `
              ${baseFish}
              <path class="cut-line-anim" d="M 140 76 Q 260 58 380 108" fill="none" stroke="#c94a38" stroke-width="4" stroke-linecap="round"/>
              <path d="M 140 166 Q 260 182 378 134" fill="none" stroke="#0f5c6e" stroke-width="3.2"/>
              <text x="245" y="34" text-anchor="middle" fill="#c94a38" font-size="13" font-weight="700">背側から中骨の上を通り、腹の皮（青線）は切らずに残す</text>
            `;
        break;

      case "tebiraki_1_head":
      case "tebiraki_2_thumb":
      case "tebiraki_3_bone":
      case "tebiraki_4_skin":
        captionLeft = "親指の腹で中骨を辿る";
        captionRight = "包丁いらず";
        overlay = `
          <path d="M 118 82 C 194 64 312 68 384 112 L 384 128 C 312 172 194 176 118 158 Z" fill="#dde7ee" stroke="#12314d" stroke-width="2"/>
          <path d="M 380 120 L 434 86 L 420 120 L 434 154 Z" fill="#89a3b3"/>
          <line x1="120" y1="120" x2="380" y2="120" stroke="#12314d" stroke-width="2.5"/>
          <circle cx="218" cy="120" r="18" fill="#f2c4a2" stroke="#c94a38" stroke-width="2.4"/>
          <text x="218" y="124" text-anchor="middle" fill="#7d2317" font-size="11" font-weight="700">親指</text>
          <path class="cut-line-anim" d="M 242 120 L 364 120" stroke="#c94a38" stroke-width="3.6"/>
          <path d="M 352 112 L 368 120 L 352 128" fill="none" stroke="#c94a38" stroke-width="3"/>
          <text x="245" y="34" text-anchor="middle" fill="#c94a38" font-size="13" font-weight="700">背骨の上に親指の腹を当て、尾へ滑らせて開く</text>
        `;
        break;

      case "sashimi_1_saku":
      case "sashimi_skin":
      case "sashimi_hira":
      case "sashimi_sogi":
      default:
        captionLeft = "柵（サク）の仕上げ";
        captionRight = "一引きで断面を美しく";
        overlay =
          diagramType === "sashimi_skin"
            ? `
              <rect x="84" y="136" width="320" height="14" rx="4" fill="#3a5e78"/>
              <path d="M 104 92 L 398 92 C 406 92 406 136 398 136 L 104 136 Z" fill="#f2d5cb" stroke="#12314d" stroke-width="1.8"/>
              <line class="cut-line-anim" x1="112" y1="136" x2="404" y2="136" stroke="#c94a38" stroke-width="3.6"/>
              <path d="M 76 143 L 40 143 M 52 135 L 38 143 L 52 151" fill="none" stroke="#0f5c6e" stroke-width="3" stroke-linecap="round"/>
              <text x="245" y="34" text-anchor="middle" fill="#c94a38" font-size="13" font-weight="700">包丁は固定し、左手で皮を小刻みに引き抜く</text>
            `
            : diagramType === "sashimi_sogi"
            ? `
              <rect x="84" y="88" width="320" height="64" rx="10" fill="#f5e6de" stroke="#12314d" stroke-width="2"/>
              <g class="cut-line-anim" stroke="#c94a38" stroke-width="3">
                <line x1="140" y1="78" x2="106" y2="162"/>
                <line x1="196" y1="78" x2="162" y2="162"/>
                <line x1="252" y1="78" x2="218" y2="162"/>
                <line x1="308" y1="78" x2="274" y2="162"/>
              </g>
              <text x="245" y="34" text-anchor="middle" fill="#c94a38" font-size="13" font-weight="700">そぎ造り：刃を30〜45°寝かせ斜めに引き切る（白身魚）</text>
            `
            : `
              <rect x="84" y="88" width="320" height="64" rx="10" fill="#e89a90" stroke="#12314d" stroke-width="2"/>
              <g class="cut-line-anim" stroke="#ffffff" stroke-width="3">
                <line x1="346" y1="80" x2="346" y2="160"/>
                <line x1="300" y1="80" x2="300" y2="160"/>
                <line x1="254" y1="80" x2="254" y2="160"/>
                <line x1="208" y1="80" x2="208" y2="160"/>
              </g>
              <text x="245" y="34" text-anchor="middle" fill="#c94a38" font-size="13" font-weight="700">平造り：右端から刃を垂直に当て、手前へ一気に引き切る</text>
            `;
        break;
    }

    return `
      <svg viewBox="0 0 490 220" role="img" aria-label="捌き方手順図解">
        ${overlay}
        <text x="16" y="208" fill="#647687" font-size="11" font-weight="600">${esc(captionLeft)}</text>
        <text x="474" y="208" text-anchor="end" fill="#647687" font-size="11" font-weight="600">${esc(captionRight)}</text>
      </svg>
    `;
  }

  function initFilletingStudio() {
    const tabsEl = document.getElementById("method-tabs");
    const prevBtn = document.getElementById("step-prev-btn");
    const nextBtn = document.getElementById("step-next-btn");

    if (tabsEl) {
      tabsEl.innerHTML = METHODS.map(
        (m) => `
        <button type="button" class="method-tab ${m.id === filletState.methodId ? "is-active" : ""}" data-method-id="${esc(m.id)}" role="tab">
          <span>${esc(m.name)}</span>
          <small>${esc(m.difficultyLabel)}</small>
        </button>
      `
      ).join("");

      tabsEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-method-id]");
        if (!btn) return;
        selectFilletMethod(btn.dataset.methodId);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const m = METHOD_MAP[filletState.methodId];
        if (!m) return;
        filletState.stepIdx = (filletState.stepIdx - 1 + m.steps.length) % m.steps.length;
        renderFilletStudio();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const m = METHOD_MAP[filletState.methodId];
        if (!m) return;
        filletState.stepIdx = (filletState.stepIdx + 1) % m.steps.length;
        renderFilletStudio();
      });
    }

    renderFilletStudio();
  }

  function selectFilletMethod(methodId) {
    if (!METHOD_MAP[methodId]) return;
    filletState.methodId = methodId;
    filletState.stepIdx = 0;
    const tabsEl = document.getElementById("method-tabs");
    if (tabsEl) {
      tabsEl.querySelectorAll(".method-tab").forEach((b) =>
        b.classList.toggle("is-active", b.dataset.methodId === methodId)
      );
    }
    renderFilletStudio();
  }

  function renderFilletStudio() {
    const m = METHOD_MAP[filletState.methodId];
    if (!m) return;
    const step = m.steps[filletState.stepIdx] || m.steps[0];

    const titleEl = document.getElementById("fillet-title");
    const sumEl = document.getElementById("fillet-summary");
    const badgesEl = document.getElementById("fillet-badges");
    const canvasEl = document.getElementById("fillet-diagram-canvas");
    const angleEl = document.getElementById("fillet-blade-angle");
    const dotsEl = document.getElementById("step-dots");
    const headEl = document.getElementById("step-heading");
    const descEl = document.getElementById("step-desc");
    const tipEl = document.getElementById("step-tip");
    const mistakeEl = document.getElementById("step-mistake");
    const toolsEl = document.getElementById("fillet-tools-list");
    const targetsEl = document.getElementById("fillet-target-fish");

    if (titleEl) titleEl.textContent = `${m.name} — ${m.reading}`;
    if (sumEl) sumEl.textContent = m.summary;
    if (badgesEl) {
      badgesEl.innerHTML = `
        <span class="meta-chip">${esc(m.difficultyLabel)}</span>
        <span class="meta-chip">目安時間：${esc(m.timeEst)}</span>
        <span class="meta-chip">全 ${m.steps.length} ステップ</span>
      `;
    }
    if (canvasEl) canvasEl.innerHTML = renderFilletStepDiagram(step.diagramType);
    if (angleEl) angleEl.textContent = `包丁・手の角度：${step.bladeAngle}`;
    if (headEl) headEl.textContent = `Step ${filletState.stepIdx + 1} / ${m.steps.length}：${step.title}`;
    if (descEl) descEl.textContent = step.desc;
    if (tipEl) tipEl.textContent = step.tip;
    if (mistakeEl) mistakeEl.textContent = step.mistake;

    if (dotsEl) {
      dotsEl.innerHTML = m.steps
        .map(
          (_, i) =>
            `<button type="button" class="step-pill ${i === filletState.stepIdx ? "is-active" : ""}" data-step-idx="${i}">Step ${i + 1}</button>`
        )
        .join("");
      dotsEl.querySelectorAll("[data-step-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          filletState.stepIdx = Number(btn.dataset.stepIdx);
          renderFilletStudio();
        });
      });
    }

    if (toolsEl) {
      toolsEl.innerHTML = (m.recommendedTools || []).map((t) => `<span class="dish-tag">${esc(t)}</span>`).join("");
    }

    if (targetsEl) {
      targetsEl.innerHTML = (m.targetSpecies || [])
        .map((id) => SPECIES_MAP[id])
        .filter(Boolean)
        .map(
          (f) => `<button type="button" class="target-fish-chip" data-open-species="${esc(f.id)}">${esc(f.name)}</button>`
        )
        .join("");
    }
  }

  /* ========================================================================
     4. Interactive Fish Anatomy Explorer (10 Parts)
     ======================================================================== */
  let activeAnatomyId = ANATOMY[2] ? ANATOMY[2].id : "kama"; // Start with カマ

  function initAnatomyExplorer() {
    renderAnatomySvg();
    renderAnatomyPills();
    renderAnatomyDetail();
  }

  function renderAnatomySvg() {
    const wrap = document.getElementById("anatomy-svg-wrap");
    if (!wrap) return;

    const hotspots = ANATOMY.map((pt) => {
      const isActive = pt.id === activeAnatomyId;
      return `
        <g class="anatomy-hotspot ${isActive ? "is-active" : ""}" data-part-id="${esc(pt.id)}" tabindex="0" role="button" aria-label="${esc(pt.name)}">
          <circle class="ring" cx="${pt.x}" cy="${pt.y}" r="${isActive ? 15 : 11}"/>
          <circle class="core" cx="${pt.x}" cy="${pt.y}" r="4.5"/>
        </g>
      `;
    }).join("");

    wrap.innerHTML = `
      <svg viewBox="0 0 600 300" role="img" aria-label="魚体の主要10部位マップ">
        <defs>
          <linearGradient id="anatBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3c6682"/>
            <stop offset="50%" stop-color="#9cb9c9"/>
            <stop offset="100%" stop-color="#f2f5f6"/>
          </linearGradient>
        </defs>
        <!-- Dorsal & pelvic fins -->
        <path d="M 220 72 Q 305 26 392 78 L 376 96 L 222 92 Z" fill="#6b8ea3" opacity="0.82"/>
        <path d="M 326 226 Q 382 262 426 218 L 404 202 L 328 210 Z" fill="#6b8ea3" opacity="0.78"/>
        <path d="M 498 152 L 580 86 L 552 152 L 580 218 Z" fill="#5e8299"/>
        <!-- Body -->
        <path d="M 54 152 C 122 64 358 56 504 140 L 504 164 C 358 248 122 240 54 152 Z" fill="url(#anatBody)" stroke="#12314d" stroke-width="2.4"/>
        <!-- Gill cover & Pectoral fin -->
        <path d="M 164 102 C 186 136 186 174 160 206" fill="none" stroke="#12314d" stroke-width="2" opacity="0.6"/>
        <path d="M 192 178 L 248 164 L 224 204 Z" fill="#7c9eb2" opacity="0.85"/>
        <!-- Lateral line -->
        <path d="M 182 146 Q 338 134 494 152" fill="none" stroke="#12314d" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.5"/>
        <!-- Eye -->
        <circle cx="118" cy="138" r="11" fill="#ffffff" stroke="#12314d" stroke-width="1.8"/>
        <circle cx="117" cy="138" r="5.5" fill="#12314d"/>
        <circle cx="115" cy="135.5" r="2" fill="#ffffff"/>
        ${hotspots}
      </svg>
    `;

    wrap.querySelectorAll("[data-part-id]").forEach((el) => {
      const pick = () => {
        activeAnatomyId = el.dataset.partId;
        renderAnatomySvg();
        renderAnatomyPills();
        renderAnatomyDetail();
      };
      el.addEventListener("click", pick);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick();
        }
      });
    });
  }

  function renderAnatomyPills() {
    const wrap = document.getElementById("anatomy-part-pills");
    if (!wrap) return;
    wrap.innerHTML = ANATOMY.map(
      (pt) =>
        `<button type="button" class="pill-btn ${pt.id === activeAnatomyId ? "is-active" : ""}" data-part-pill="${esc(pt.id)}" style="padding:5px 11px; font-size:0.8rem;">${esc(pt.name.split("（")[0])}</button>`
    ).join("");
    wrap.querySelectorAll("[data-part-pill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeAnatomyId = btn.dataset.partPill;
        renderAnatomySvg();
        renderAnatomyPills();
        renderAnatomyDetail();
      });
    });
  }

  function renderAnatomyDetail() {
    const card = document.getElementById("anatomy-info-card");
    const part = ANATOMY.find((a) => a.id === activeAnatomyId) || ANATOMY[0];
    if (!card || !part) return;
    card.innerHTML = `
      <h3>${esc(part.name)}</h3>
      <span class="anatomy-fat-badge">${esc(part.fatLevel)}</span>
      <dl class="anatomy-dl">
        <div>
          <dt>味・食感の特徴</dt>
          <dd>${esc(part.taste)}</dd>
        </div>
        <div>
          <dt>捌き方・下処理のポイント</dt>
          <dd>${esc(part.handling)}</dd>
        </div>
        <div>
          <dt>おすすめの料理</dt>
          <dd>${esc(part.bestDishes)}</dd>
        </div>
      </dl>
    `;
  }

  /* ========================================================================
     5. Interactive Habitat: Japan Currents Map & Depth Profile Explorer
     ======================================================================== */
  let activeRegionId = "sanriku";
  let activeDepthZoneId = "coastal";

  function initHabitatAtlas() {
    // Sub-tabs (sea map vs depth map)
    document.querySelectorAll("[data-habitat-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.habitatTab;
        document.querySelectorAll("[data-habitat-tab]").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        document.getElementById("panel-sea-map")?.classList.toggle("is-active", target === "sea-map");
        document.getElementById("panel-depth-map")?.classList.toggle("is-active", target === "depth-map");
      });
    });

    // Japan Map Pins
    document.querySelectorAll("#map-region-pins [data-region]").forEach((pin) => {
      pin.addEventListener("click", () => {
        activeRegionId = pin.dataset.region;
        renderRegionView();
      });
    });

    // Region Pills
    const pillsEl = document.getElementById("region-pills");
    if (pillsEl) {
      pillsEl.innerHTML = REGIONS.map(
        (r) => `<button type="button" class="pill-btn" data-region-pill="${esc(r.id)}" style="padding:5px 11px; font-size:0.8rem;">${esc(r.name.split("（")[0])}</button>`
      ).join("");
      pillsEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-region-pill]");
        if (!btn) return;
        activeRegionId = btn.dataset.regionPill;
        renderRegionView();
      });
    }

    renderRegionView();
    initDepthExplorer();
  }

  function renderRegionView() {
    const region = REGIONS.find((r) => r.id === activeRegionId) || REGIONS[0];
    if (!region) return;

    document.querySelectorAll("#map-region-pins [data-region]").forEach((pin) =>
      pin.classList.toggle("is-active", pin.dataset.region === activeRegionId)
    );
    document.querySelectorAll("[data-region-pill]").forEach((btn) =>
      btn.classList.toggle("is-active", btn.dataset.regionPill === activeRegionId)
    );

    const matchingFish = SPECIES.filter((s) => (s.regions || []).includes(region.id));
    const bodyEl = document.getElementById("region-detail-body");
    if (!bodyEl) return;

    bodyEl.innerHTML = `
      <div class="region-detail-head">
        <h3>${esc(region.name)}</h3>
        <p style="margin:0; font-size:0.9rem; color:var(--ink-secondary);">${esc(region.feature)}</p>
      </div>

      <div class="region-meta-grid">
        <div class="region-meta-box">
          <span>主な海流・水系</span>
          <strong>${esc(region.current)}</strong>
        </div>
        <div class="region-meta-box">
          <span>水温の目安</span>
          <strong>${esc(region.temp)}</strong>
        </div>
      </div>

      <div class="region-meta-box" style="margin-bottom:14px;">
        <span>代表的な漁港・名産地・水域</span>
        <strong>${esc(region.famousPorts)}</strong>
      </div>

      <div>
        <strong style="font-size:0.86rem; color:var(--accent-indigo);">このエリアの主な生息魚種（${matchingFish.length}種・クリックで詳細）：</strong>
        <div class="region-fish-list">
          ${matchingFish
            .map(
              (f) => `<button type="button" class="target-fish-chip" data-open-species="${esc(f.id)}">${esc(f.name)}（${f.depthMin}〜${f.depthMax}m）</button>`
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function initDepthExplorer() {
    const listEl = document.getElementById("depth-zone-list");
    if (!listEl) return;
    listEl.innerHTML = DEPTH_ZONES.map(
      (z) => `
      <button type="button" class="depth-zone-btn ${z.id === activeDepthZoneId ? "is-active" : ""}" data-depth-zone="${esc(z.id)}" style="--zone-color:${esc(z.color)};">
        <strong>${esc(z.label)}</strong>
        <small>${esc(z.depthLabel)}</small>
      </button>
    `
    ).join("");

    listEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-depth-zone]");
      if (!btn) return;
      activeDepthZoneId = btn.dataset.depthZone;
      listEl.querySelectorAll(".depth-zone-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderDepthDetail();
    });

    renderDepthDetail();
  }

  function renderDepthDetail() {
    const detailEl = document.getElementById("depth-detail-card");
    const zone = DEPTH_ZONES.find((z) => z.id === activeDepthZoneId) || DEPTH_ZONES[0];
    if (!detailEl || !zone) return;

    const fishInZone = SPECIES.filter((s) => s.habitatZone === zone.id).sort((a, b) => a.depthMax - b.depthMax);
    const maxScale = Math.max(200, ...fishInZone.map((f) => f.depthMax));

    detailEl.innerHTML = `
      <p class="section-kicker" style="margin-bottom:4px;">${esc(zone.depthLabel)}</p>
      <h3 style="margin:0 0 8px; font-family:var(--font-serif); font-size:1.38rem;">${esc(zone.label)}</h3>
      <p style="margin:0 0 6px; font-size:0.86rem; color:var(--accent-teal); font-weight:600;">環境：${esc(zone.env)}</p>
      <p style="margin:0; font-size:0.9rem; color:var(--ink-secondary);">${esc(zone.desc)}</p>

      <div class="depth-fish-bars">
        <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:var(--ink-muted); padding:0 4px;">
          <span>生息魚種（クリックで図鑑詳細）</span>
          <span>生息水深レンジ（最大 ${maxScale}m スケール）</span>
        </div>
        ${fishInZone
          .map((f) => {
            const leftPct = Math.min(92, (f.depthMin / maxScale) * 100);
            const widthPct = Math.max(7, Math.min(100 - leftPct, ((f.depthMax - f.depthMin) / maxScale) * 100));
            return `
              <button type="button" class="depth-fish-row" data-open-species="${esc(f.id)}">
                <span class="depth-fish-name">${esc(f.name)}</span>
                <span class="depth-bar-track" aria-hidden="true">
                  <span class="depth-bar-fill" style="left:${leftPct}%; width:${widthPct}%;"></span>
                </span>
                <span class="depth-fish-val">${f.depthMin}〜${f.depthMax}m</span>
              </button>
            `;
          })
          .join("")}
      </div>
    `;
  }

  /* ========================================================================
     6. Tools, Freshness, Safety & 12-Month Seasonal Calendar
     ======================================================================== */
  function initToolsSafetyAndSeason() {
    const toolsEl = document.getElementById("tools-list");
    if (toolsEl) {
      toolsEl.innerHTML = TOOLS.map(
        (t) => `
        <article class="tool-card">
          <h3>${esc(t.name)}</h3>
          <span class="tool-role">${esc(t.role)}</span>
          <p>${esc(t.desc)}</p>
        </article>
      `
      ).join("");
    }

    const freshBody = document.getElementById("freshness-tbody");
    if (freshBody) {
      freshBody.innerHTML = FRESHNESS.map(
        (f) => `
        <tr>
          <td><strong>${esc(f.part)}</strong></td>
          <td><span class="good-mark">◎</span>${esc(f.good)}</td>
          <td><span class="bad-mark">×</span>${esc(f.bad)}</td>
        </tr>
      `
      ).join("");
    }

    const safetyGrid = document.getElementById("safety-grid");
    if (safetyGrid) {
      safetyGrid.innerHTML = SAFETY.map(
        (s) => `
        <article class="safety-card" data-level="${esc(s.level)}">
          <span class="safety-tag">${esc(s.tag)}</span>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.mechanism)}</p>
          <ul>
            ${(s.prevention || []).map((item) => `<li>${esc(item)}</li>`).join("")}
          </ul>
        </article>
      `
      ).join("");
    }

    // 12-month peak season calendar
    const monthPillsEl = document.getElementById("month-pills");
    const currentMonth = new Date().getMonth() + 1;
    let activeMonth = currentMonth >= 1 && currentMonth <= 12 ? currentMonth : 12;

    function renderSeasonMonth(m) {
      activeMonth = m;
      if (monthPillsEl) {
        monthPillsEl.querySelectorAll("[data-month]").forEach((b) =>
          b.classList.toggle("is-active", Number(b.dataset.month) === activeMonth)
        );
      }
      const grid = document.getElementById("season-fish-grid");
      if (!grid) return;
      const inSeason = SPECIES.filter((s) => (s.seasons || []).includes(activeMonth));
      grid.innerHTML = inSeason
        .map(
          (f) => `
          <button type="button" class="season-fish-chip" data-open-species="${esc(f.id)}">
            <strong>${esc(f.name)}</strong>
            <span>${esc(f.categoryLabel)} · ${esc(f.seasonLabel)}</span>
          </button>
        `
        )
        .join("");
    }

    if (monthPillsEl) {
      monthPillsEl.innerHTML = Array.from({ length: 12 }, (_, idx) => {
        const m = idx + 1;
        return `<button type="button" class="month-pill ${m === activeMonth ? "is-active" : ""}" data-month="${m}">${m}月</button>`;
      }).join("");

      monthPillsEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-month]");
        if (!btn) return;
        renderSeasonMonth(Number(btn.dataset.month));
      });
    }

    renderSeasonMonth(activeMonth);
  }

  /* ========================================================================
     7. Interactive Fish Quiz (24-Question Bank)
     ======================================================================== */
  const quizState = {
    mode: "all",
    questions: [],
    idx: 0,
    score: 0,
    answered: false
  };

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startQuiz(mode) {
    quizState.mode = mode || "all";
    const pool =
      quizState.mode === "all"
        ? shuffle(QUIZ_BANK).slice(0, 10)
        : shuffle(QUIZ_BANK.filter((q) => q.category === quizState.mode));
    quizState.questions = pool;
    quizState.idx = 0;
    quizState.score = 0;
    quizState.answered = false;

    document.querySelectorAll("[data-quiz-mode]").forEach((btn) =>
      btn.classList.toggle("is-active", btn.dataset.quizMode === quizState.mode)
    );
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const stage = document.getElementById("quiz-stage");
    const scoreBadge = document.getElementById("quiz-score-badge");
    const progressFill = document.getElementById("quiz-progress-fill");
    if (!stage) return;

    const total = quizState.questions.length;
    if (scoreBadge) scoreBadge.textContent = `スコア：${quizState.score} / ${total}`;

    if (quizState.idx >= total) {
      if (progressFill) progressFill.style.width = "100%";
      const ratio = total > 0 ? quizState.score / total : 0;
      let rank = "見習い魚屋";
      let msg = "図鑑や捌き方ラボで復習して再挑戦";
      if (ratio >= 0.9) {
        rank = "魚類大鑑マスター";
        msg = "高得点。魚の種類・捌き方・海流・安全知識を習得している";
      } else if (ratio >= 0.7) {
        rank = "市場の目利き職人";
        msg = "好成績。鮮魚店や釣り場で魚を選べる水準";
      } else if (ratio >= 0.5) {
        rank = "街の鮮魚アドバイザー";
        msg = "間違えた分野を見直すと得点が伸びる";
      }

      stage.innerHTML = `
        <div class="quiz-result-box">
          <span class="quiz-rank-badge">称号：${esc(rank)}</span>
          <h3 class="quiz-result-score">${quizState.score} / ${total} 問正解</h3>
          <p style="color:var(--ink-secondary); max-width:520px; margin:0 auto 20px;">${esc(msg)}</p>
          <button type="button" class="btn btn-primary" id="quiz-retry-btn">もう一度挑戦する</button>
        </div>
      `;
      document.getElementById("quiz-retry-btn")?.addEventListener("click", () => startQuiz(quizState.mode));
      return;
    }

    if (progressFill) progressFill.style.width = `${(quizState.idx / total) * 100}%`;
    const q = quizState.questions[quizState.idx];
    const letters = ["A", "B", "C", "D"];

    stage.innerHTML = `
      <div class="quiz-q-meta">
        <span>第 ${quizState.idx + 1} 問 / ${total}</span>
        <span>·</span>
        <span>${esc(q.categoryLabel)}</span>
      </div>
      <h3 class="quiz-q-text">${esc(q.question)}</h3>
      <div class="quiz-choices">
        ${q.choices
          .map(
            (c, i) => `
          <button type="button" class="quiz-choice-btn" data-choice-idx="${i}">
            <span class="quiz-choice-idx">${letters[i]}</span>
            <span>${esc(c)}</span>
          </button>
        `
          )
          .join("")}
      </div>
      <div id="quiz-feedback-slot"></div>
    `;

    stage.querySelectorAll("[data-choice-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (quizState.answered) return;
        quizState.answered = true;
        const picked = Number(btn.dataset.choiceIdx);
        const isCorrect = picked === q.answer;
        if (isCorrect) quizState.score += 1;

        stage.querySelectorAll("[data-choice-idx]").forEach((b) => {
          const i = Number(b.dataset.choiceIdx);
          b.disabled = true;
          if (i === q.answer) b.classList.add("is-correct");
          else if (i === picked && !isCorrect) b.classList.add("is-wrong");
        });

        if (scoreBadge) scoreBadge.textContent = `スコア：${quizState.score} / ${total}`;
        const fbSlot = document.getElementById("quiz-feedback-slot");
        if (fbSlot) {
          fbSlot.innerHTML = `
            <div class="quiz-feedback">
              <strong style="color:${isCorrect ? "#257a4d" : "var(--accent-coral)"};">
                ${isCorrect ? "◎ 正解！" : "× 残念！正解は「" + esc(q.choices[q.answer]) + "」"}
              </strong>
              <p style="margin:4px 0 14px; color:var(--ink-secondary);">${esc(q.explanation)}</p>
              <button type="button" class="btn btn-primary btn-sm" id="quiz-next-btn">
                ${quizState.idx + 1 < total ? "次の問題へ →" : "結果を見る →"}
              </button>
            </div>
          `;
          document.getElementById("quiz-next-btn")?.addEventListener("click", () => {
            quizState.idx += 1;
            quizState.answered = false;
            renderQuizQuestion();
          });
        }
      });
    });
  }

  function initQuiz() {
    document.getElementById("quiz-modes")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-quiz-mode]");
      if (!btn) return;
      startQuiz(btn.dataset.quizMode);
    });
    startQuiz("all");
  }

  /* ========================================================================
     8. Global Delegation, Navigation & Boot
     ======================================================================== */
  function initGlobalEvents() {
    // Open species modal from any card/chip across the site
    document.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-species]");
      if (openBtn) {
        openSpeciesModal(openBtn.dataset.openSpecies);
        return;
      }

      const jumpBtn = e.target.closest("[data-jump-method]");
      if (jumpBtn) {
        const methodId = jumpBtn.dataset.jumpMethod;
        closeSpeciesModal();
        selectFilletMethod(methodId);
        document.getElementById("filleting")?.scrollIntoView({ behavior: "smooth" });
        return;
      }
    });

    modalCloseBtn?.addEventListener("click", closeSpeciesModal);
    modalEl?.addEventListener("click", (e) => {
      if (e.target === modalEl) closeSpeciesModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalEl?.classList.contains("is-open")) {
        closeSpeciesModal();
      }
    });

    // Mobile nav drawer
    const navToggle = document.getElementById("mobile-nav-toggle");
    const mobileNav = document.getElementById("mobile-nav-drawer");
    if (navToggle && mobileNav) {
      navToggle.addEventListener("click", () => {
        const open = mobileNav.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(open));
      });
      mobileNav.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          mobileNav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  function initExplainerVideo() {
    const video = document.getElementById("explainer-video-player");
    const chapterWrap = document.getElementById("video-chapters");
    const playToggle = document.getElementById("video-play-toggle");
    if (!video || !chapterWrap) return;

    const chapterBtns = Array.from(chapterWrap.querySelectorAll("[data-video-seek]"));
    const chapterTimes = chapterBtns.map((btn) => parseFloat(btn.dataset.videoSeek) || 0);

    function setActiveByTime(cur) {
      let activeIdx = 0;
      for (let i = 0; i < chapterTimes.length; i++) {
        if (cur >= chapterTimes[i] - 0.15) activeIdx = i;
      }
      chapterBtns.forEach((btn, idx) => {
        btn.classList.toggle("is-active", idx === activeIdx);
      });
    }

    function syncPlayBtn() {
      if (!playToggle) return;
      playToggle.textContent = video.paused ? "▶ 動画を再生する" : "❚❚ 一時停止";
    }

    chapterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const sec = parseFloat(btn.dataset.videoSeek) || 0;
        const seekAndPlay = () => {
          video.currentTime = sec;
          setActiveByTime(sec);
          video.play().catch(() => {});
        };
        if (video.readyState >= 1) {
          seekAndPlay();
        } else {
          video.addEventListener("loadedmetadata", seekAndPlay, { once: true });
          video.load();
        }
      });
    });

    playToggle?.addEventListener("click", () => {
      if (video.paused) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });

    video.addEventListener("timeupdate", () => setActiveByTime(video.currentTime));
    video.addEventListener("play", syncPlayBtn);
    video.addEventListener("pause", syncPlayBtn);
    video.addEventListener("ended", syncPlayBtn);
    syncPlayBtn();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initExplainerVideo();
    initSpeciesCatalog();
    initFilletingStudio();
    initAnatomyExplorer();
    initHabitatAtlas();
    initToolsSafetyAndSeason();
    initQuiz();
    initGlobalEvents();

    if (typeof window.initFishVisitorCounter === "function") {
      window.initFishVisitorCounter();
    }
  });
})();
