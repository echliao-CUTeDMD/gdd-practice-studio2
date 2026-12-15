/**
 * GDD 遊戲企劃實戰研究室 PRO — 互動控制器、內建設計工具與多格式匯出引擎
 */

(function () {
  const STORAGE_KEY = 'gdd_practice_studio_pro_v1';
  const CHAPTERS = window.GDD_CHAPTERS;
  const EXAMPLES = window.GDD_EXAMPLES;
  const CHECKLIST = window.GDD_CHECKLIST;
  const MEDIA_LIB = window.GDD_MEDIA_LIBRARY;

  const chMap = {};
  CHAPTERS.forEach(c => { chMap[c.id] = c; });
  const exMap = {};
  EXAMPLES.forEach(e => { exMap[e.id] = e; });

  // ===================== STATE =====================
  function defaultDraft() {
    return {
      version: 1,
      gameTitle: '',
      team: '',
      fields: {},          // { c01_pitch: '...', ... }
      images: {},          // { concept: [{ dataUrl, caption, name }], ... }
      references: '',
      learned: [],         // ['concept', 'audience', ...]
      checked: [],         // ['chk1', ...]
      quizAnswered: {},    // { concept: 1, ... }
      loopNodes: ['觀察光錐節奏', '趁轉身潛行移動', '抵達信箱投遞', '更新進度規劃下段'],
      palette: {
        c60: '#253042', l60: '背景地板牆面',
        c30: '#5c5248', l30: '課桌花圃掩體',
        c10: '#f2c14e', l10: '主角與危險光錐'
      }
    };
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultDraft();
      return Object.assign(defaultDraft(), JSON.parse(raw));
    } catch {
      return defaultDraft();
    }
  }

  const state = {
    view: 'home',
    chapterId: 'concept',
    exampleId: 'yexiao',
    routeChoice: 'short',
    labSilhouette: false,
    labGrayscale: false,
    draft: loadDraft()
  };

  function saveDraft() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.draft));
    } catch (e) {
      showToast('⚠️ 瀏覽器儲存空間不足，建議減少單章大圖或先下載 JSON 備份');
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function countFilledFields() {
    let n = 0;
    CHAPTERS.forEach(c => c.fields.forEach(f => {
      if ((state.draft.fields[f.key] || '').trim().length > 0) n++;
    }));
    return n;
  }

  function countChapterFilled(ch) {
    return ch.fields.filter(f => (state.draft.fields[f.key] || '').trim().length > 0).length;
  }

  // ===================== ROUTING =====================
  function navigate(view, chId) {
    state.view = view;
    if (chId && chMap[chId]) state.chapterId = chId;
    const hash = (view === 'learn' || view === 'workshop') ? `#${view}/${state.chapterId}` : `#${view}`;
    if (window.location.hash !== hash) {
      window.history.replaceState(null, '', hash);
    }
    renderAll();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function parseHash() {
    const raw = (window.location.hash || '#home').slice(1);
    const [v, c] = raw.split('/');
    if (['home', 'learn', 'workshop', 'review'].includes(v)) state.view = v;
    if (c && chMap[c]) state.chapterId = c;
  }

  window.addEventListener('hashchange', () => {
    parseHash();
    renderAll();
  });

  // ===================== SHARED INTERACTIVE ROUTE SVG =====================
  function buildRouteSVGHTML(activeChoice) {
    const isShort = activeChoice === 'short';
    return `
      <div class="route-demo-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div>
            <span class="pill-tag teal">互動關卡動線範例</span>
            <h3 style="margin-top:4px;font-size:1.15rem;">用一個岔路選擇，看懂規則、角色與關卡如何連動</h3>
          </div>
          <div class="btn-row">
            <button class="btn btn-sm ${isShort ? 'btn-pink' : ''}" data-route="short" aria-pressed="${isShort}">⚡ 看短路：巡邏穿堂（高風險）</button>
            <button class="btn btn-sm ${!isShort ? 'btn-green' : ''}" data-route="long" aria-pressed="${!isShort}">🌿 看長路：花圃繞道（安全）</button>
          </div>
        </div>
        <div class="route-svg-wrap">
          <svg viewBox="0 0 820 230" width="100%" style="max-height:220px;display:block;">
            <defs>
              <marker id="arrDark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#233c39" />
              </marker>
            </defs>
            <!-- S -> A -->
            <line x1="125" y1="115" x2="185" y2="115" stroke="#233c39" stroke-width="3" marker-end="url(#arrDark)" />
            <!-- A -> Short -> B -->
            <path d="M 305 95 L 365 55 L 555 55 L 610 95" fill="none"
                  stroke="${isShort ? '#b84638' : '#c9cbb6'}" stroke-width="${isShort ? '5' : '2.5'}" stroke-dasharray="${isShort ? '' : '6 6'}" />
            <!-- A -> Long -> B -->
            <path d="M 305 135 L 365 178 L 555 178 L 610 135" fill="none"
                  stroke="${!isShort ? '#25644a' : '#c9cbb6'}" stroke-width="${!isShort ? '5' : '2.5'}" stroke-dasharray="${!isShort ? '' : '6 6'}" />
            <!-- B -> G -->
            <line x1="705" y1="115" x2="735" y2="115" stroke="#233c39" stroke-width="3" marker-end="url(#arrDark)" />

            <!-- Nodes -->
            <rect x="18" y="80" width="105" height="70" rx="12" fill="#d8e5d5" stroke="#233c39" stroke-width="2.2"/>
            <text x="70" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#233c39">S 校門起點</text>
            <text x="70" y="130" text-anchor="middle" font-size="11" fill="#53655c">起：安全練蹲行</text>

            <rect x="190" y="80" width="115" height="70" rx="12" fill="#fbf0c8" stroke="#233c39" stroke-width="2.2"/>
            <text x="247" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#233c39">A 中庭岔路</text>
            <text x="247" y="130" text-anchor="middle" font-size="11" fill="#53655c">直視雙路線</text>

            <rect x="365" y="20" width="190" height="66" rx="12" fill="${isShort ? '#edc6b9' : '#fffdf3'}" stroke="${isShort ? '#9c3828' : '#c9cbb6'}" stroke-width="${isShort ? '3' : '2'}"/>
            <text x="460" y="46" text-anchor="middle" font-size="13" font-weight="800" fill="#233c39">R1 短路：巡邏穿堂</text>
            <text x="460" y="68" text-anchor="middle" font-size="11" fill="#53655c">省 15 秒・須閃光錐</text>

            <rect x="365" y="144" width="190" height="66" rx="12" fill="${!isShort ? '#d8e5d5' : '#fffdf3'}" stroke="${!isShort ? '#25644a' : '#c9cbb6'}" stroke-width="${!isShort ? '3' : '2'}"/>
            <text x="460" y="170" text-anchor="middle" font-size="13" font-weight="800" fill="#233c39">R2 長路：安全花圃</text>
            <text x="460" y="192" text-anchor="middle" font-size="11" fill="#53655c">多遮蔽・慢 20 秒</text>

            <rect x="612" y="80" width="92" height="70" rx="12" fill="#fbf0c8" stroke="#233c39" stroke-width="2.2"/>
            <text x="658" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#233c39">B 存檔點</text>
            <text x="658" y="130" text-anchor="middle" font-size="11" fill="#53655c">轉：雙巡邏</text>

            <rect x="738" y="80" width="72" height="70" rx="12" fill="#d8e5d5" stroke="#233c39" stroke-width="2.2"/>
            <text x="774" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#233c39">G 終點</text>
            <text x="774" y="130" text-anchor="middle" font-size="11" fill="#53655c">導師室</text>
          </svg>
        </div>
        <div class="route-caption">
          ${isShort
            ? '⚡ <strong>短路（巡邏穿堂）連動解析</strong>：對應「時間限制（規則）」與「無反擊能力（角色限制）」——只要看準巡邏轉身空隙衝過，就能省下 15 秒並撿捷徑鑰匙，但失誤會扣時 10 秒退回起點！'
            : '🌿 <strong>長路（花圃繞道）連動解析</strong>：對應「蹲下潛行（核心動詞）」與「低挫敗容錯（目標玩家）」——整段充滿清晰框線掩體，零被抓風險，代價是耗時較長，考驗你是否還趕得上熄燈倒數！'}
        </div>
      </div>
    `;
  }

  // ===================== RENDER: HOME =====================
  function renderHome() {
    const activeFilter = state.exampleFilter || 'all';
    const filterWrap = document.getElementById('homeExampleFilters');
    const filterDefs = [
      { id: 'all', label: `全部範例（${EXAMPLES.length}）` },
      { id: 'tga2026', label: `🏆 TGA 2026 獨立趨勢（${EXAMPLES.filter(e => e.kind.includes('TGA 2026')).length}）` },
      { id: 'commercial', label: `商業經典分析（${EXAMPLES.filter(e => e.kind.includes('商業')).length}）` },
      { id: 'original', label: `學生原創示範（${EXAMPLES.filter(e => e.kind.includes('原創')).length}）` }
    ];
    if (filterWrap) {
      filterWrap.innerHTML = filterDefs.map(f => `
        <button class="btn btn-sm ${activeFilter === f.id ? 'btn-primary' : ''}" data-ex-filter="${f.id}">${f.label}</button>
      `).join('');
      filterWrap.querySelectorAll('[data-ex-filter]').forEach(b => {
        b.addEventListener('click', () => {
          state.exampleFilter = b.dataset.exFilter;
          renderHome();
        });
      });
    }

    const filteredExamples = EXAMPLES.filter(ex => {
      if (activeFilter === 'tga2026') return ex.kind.includes('TGA 2026');
      if (activeFilter === 'commercial') return ex.kind.includes('商業');
      if (activeFilter === 'original') return ex.kind.includes('原創');
      return true;
    });

    const pillClsFor = (kind) => {
      if (kind.includes('得獎')) return '';
      if (kind.includes('入圍')) return 'pink';
      if (kind.includes('原創')) return 'green';
      return 'teal';
    };

    const exGrid = document.getElementById('homeExampleGrid');
    exGrid.innerHTML = filteredExamples.map(ex => `
      <article class="example-card">
        <img src="${ex.coverImg}" alt="${esc(ex.name)} 官方實機參考畫面" loading="lazy" />
        <div class="example-card-body">
          <span class="pill-tag ${pillClsFor(ex.kind)}" style="align-self:flex-start;">${esc(ex.kind)}</span>
          <h3>${esc(ex.name)}</h3>
          <p><strong>${esc(ex.genre)}</strong><br/>${esc(ex.tagline)}</p>
          <div class="btn-row" style="margin-top:auto;padding-top:8px;">
            <button class="btn btn-sm btn-yellow" data-open-ex="${ex.id}">看九章解析</button>
            <button class="btn btn-sm" data-load-ex="${ex.id}">載入編輯</button>
          </div>
        </div>
      </article>
    `).join('');

    exGrid.querySelectorAll('[data-open-ex]').forEach(b => {
      b.addEventListener('click', () => {
        state.exampleId = b.dataset.openEx;
        navigate('learn', 'concept');
      });
    });
    exGrid.querySelectorAll('[data-load-ex]').forEach(b => {
      b.addEventListener('click', () => confirmLoadExample(b.dataset.loadEx));
    });

    const chGrid = document.getElementById('homeChapterGrid');
    chGrid.innerHTML = CHAPTERS.map(ch => `
      <button class="chapter-index-btn" data-jump-learn="${ch.id}">
        <span class="chapter-num-chip">CH ${ch.num}</span>
        <div style="font-size:1.05rem;font-weight:800;margin-bottom:4px;">${esc(ch.title)}</div>
        <div style="font-size:0.84rem;color:var(--muted);line-height:1.55;">${esc(ch.shortDesc)}</div>
      </button>
    `).join('');
    chGrid.querySelectorAll('[data-jump-learn]').forEach(b => {
      b.addEventListener('click', () => navigate('learn', b.dataset.jumpLearn));
    });

    const routeWrap = document.getElementById('homeRouteDemo');
    routeWrap.innerHTML = buildRouteSVGHTML(state.routeChoice);
    routeWrap.querySelectorAll('[data-route]').forEach(b => {
      b.addEventListener('click', () => {
        state.routeChoice = b.dataset.route;
        renderHome();
      });
    });
  }

  // ===================== RENDER: LEARN =====================
  function renderLearn() {
    const sel = document.getElementById('learnExampleSelect');
    sel.innerHTML = EXAMPLES.map(e => `<option value="${e.id}" ${e.id === state.exampleId ? 'selected' : ''}>${esc(e.name)}｜${esc(e.genre)}（${esc(e.kind)}）</option>`).join('');
    const ex = exMap[state.exampleId] || EXAMPLES[0];
    document.getElementById('learnExampleMeta').textContent = `${ex.tagline}｜切換範例僅更新教學參考，不會覆蓋你在「我的企劃書」寫的內容。`;

    // Sidebar
    const sb = document.getElementById('learnSidebar');
    const learnedSet = new Set(state.draft.learned);
    sb.innerHTML = CHAPTERS.map(c => `
      <button class="ch-nav-btn ${c.id === state.chapterId ? 'active' : ''}" data-ch="${c.id}">
        <span><span class="ch-nav-meta">${c.num}</span> ${esc(c.title)}</span>
        <span>${learnedSet.has(c.id) ? '✓' : ''}</span>
      </button>
    `).join('') + `
      <div class="sidebar-progress-box">
        <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:800;">
          <span>學習進度</span>
          <span>${learnedSet.size} / ${CHAPTERS.length} 章</span>
        </div>
        <div class="prog-track"><div class="prog-fill" style="width:${Math.round(learnedSet.size / CHAPTERS.length * 100)}%"></div></div>
      </div>
    `;
    sb.querySelectorAll('[data-ch]').forEach(b => {
      b.addEventListener('click', () => navigate('learn', b.dataset.ch));
    });

    // Main chapter content
    const ch = chMap[state.chapterId] || CHAPTERS[0];
    const isLearned = learnedSet.has(ch.id);
    const chIdx = CHAPTERS.findIndex(c => c.id === ch.id);
    const prevCh = CHAPTERS[chIdx - 1];
    const nextCh = CHAPTERS[chIdx + 1];

    // Interactive Special Labs
    let labHTML = '';
    if (ch.interactiveLab === 'silhouette') {
      labHTML = `
        <div class="interactive-lab">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
            <div>
              <span class="pill-tag">互動實驗室 · 0.5 秒純黑剪影測試</span>
              <h4 style="margin-top:4px;font-size:1.05rem;">把真實角色塗成純黑，光看外輪廓還認得出來嗎？</h4>
            </div>
            <button class="btn btn-sm ${state.labSilhouette ? 'btn-primary' : 'btn-yellow'}" id="btnToggleSilhouette">
              ${state.labSilhouette ? '🎨 切換回官方原圖' : '🖤 一鍵轉成純黑剪影測試'}
            </button>
          </div>
          <div class="grid-2">
            <div class="media-case-card">
              <div class="media-stage cutout-bg">
                <img src="./assets/games/link_cutout.png" alt="林克官方角色圖" class="${state.labSilhouette ? 'fx-silhouette' : ''}" />
              </div>
              <div class="media-case-body">
                <h4>林克 Link（王國之淚）</h4>
                <p>尖耳、披布、斜背劍鞘與張開的佐納烏右臂，塗黑後 0.5 秒依然一眼辨識！</p>
              </div>
            </div>
            <div class="media-case-card">
              <div class="media-stage cutout-bg">
                <img src="./assets/games/samus_cutout.png" alt="薩姆斯官方角色圖" class="${state.labSilhouette ? 'fx-silhouette' : ''}" />
              </div>
              <div class="media-case-body">
                <h4>薩姆斯 Samus（密特羅德）</h4>
                <p>巨大球形雙肩甲與單側發光臂砲，在 2D 橫向遠鏡頭下朝向與剪影辨識度滿分！</p>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (ch.interactiveLab === 'grayscale') {
      labHTML = `
        <div class="interactive-lab">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
            <div>
              <span class="pill-tag">互動實驗室 · 黑白灰階可讀性實測</span>
              <h4 style="margin-top:4px;font-size:1.05rem;">抽掉畫面全部色彩，檢驗主角、地板與危險還跳不跳得出來！</h4>
            </div>
            <button class="btn btn-sm ${state.labGrayscale ? 'btn-primary' : 'btn-yellow'}" id="btnToggleGrayscale">
              ${state.labGrayscale ? '🌈 切換回彩色實機畫面' : '⬛ 一鍵轉黑白灰階實測'}
            </button>
          </div>
          <div class="grid-2">
            <div class="media-case-card">
              <div class="media-stage">
                <img src="./assets/games/hollow_knight_combat.jpg" alt="空洞騎士實機戰鬥畫面" class="${state.labGrayscale ? 'fx-grayscale' : ''}" />
              </div>
              <div class="media-case-body">
                <h4>《空洞騎士》灰階測試</h4>
                <p>背景低對比退後，純白小騎士與高明度攻擊火花在黑白模式下依然 0.3 秒鎖定！</p>
              </div>
            </div>
            <div class="media-case-card">
              <div class="media-stage">
                <img src="./assets/games/cuphead.jpg" alt="茶杯頭實機 Boss 戰畫面" class="${state.labGrayscale ? 'fx-grayscale' : ''}" />
              </div>
              <div class="media-case-body">
                <h4>《茶杯頭》灰階測試</h4>
                <p>無黑邊水彩背景 vs. 粗黑輪廓線前景角色，抽掉顏色依然層次分明絕不眼花！</p>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (ch.interactiveLab === 'route') {
      labHTML = buildRouteSVGHTML(state.routeChoice);
    }

    const ansIdx = state.draft.quizAnswered[ch.id];

    const main = document.getElementById('learnMain');
    main.innerHTML = `
      <div class="chapter-header-row">
        <div>
          <span class="chapter-num-chip">${ch.num} / 09</span>
          <h2 class="section-title" style="margin-bottom:4px;">${esc(ch.title)}</h2>
          <p style="color:var(--muted);">${esc(ch.shortDesc)}</p>
        </div>
        <div class="btn-row">
          <button class="btn btn-sm ${isLearned ? 'btn-green' : ''}" id="btnMarkLearned">
            ${isLearned ? '已標記學習完成 ✓' : '標記已學習'}
          </button>
          <button class="btn btn-sm btn-primary" id="btnGoWriteChapter">✍️ 去寫這一章</button>
        </div>
      </div>

      <div class="formula-banner">
        <strong>✨ 本章黃金寫作句型</strong>
        <p>${esc(ch.formula)}</p>
      </div>

      <div class="card-flat" style="margin-bottom:16px;">
        <h3 style="font-size:1rem;margin-bottom:8px;">📌 這一章要寫清楚哪 3 件事？</h3>
        <ul style="padding-left:20px;line-height:1.85;font-size:0.94rem;">
          ${ch.checklist.map(x => `<li>${esc(x)}</li>`).join('')}
        </ul>
      </div>

      <div class="contrast-grid">
        <div class="contrast-ng">
          <span class="contrast-label">✘ 還太模糊（常見地雷）</span>
          <p style="font-size:0.9rem;">${esc(ch.ng)}</p>
        </div>
        <div class="contrast-ok">
          <span class="contrast-label">✔ 補上具體設計（專業寫法）</span>
          <p style="font-size:0.9rem;">${esc(ch.ok)}</p>
        </div>
      </div>

      <!-- 實機畫面 ＋ 內嵌官方 YouTube 實機影片 -->
      <div class="media-showcase">
        <div class="media-showcase-head">
          <div>
            <span class="pill-tag teal">🎬 官方實機畫面 × YouTube 實機影片拆解</span>
            <h3 style="font-size:1.12rem;margin-top:4px;">看真實大作如何落實「${esc(ch.title)}」</h3>
          </div>
          <span style="font-size:0.82rem;color:var(--muted);">點擊畫面右下角按鈕可直接在站內播放官方影片</span>
        </div>
        <div class="media-case-grid">
          ${ch.mediaCases.map((mc, idx) => `
            <article class="media-case-card">
              <div class="media-stage" id="mediaStage_${idx}">
                <img src="${mc.img}" alt="${esc(mc.game)} 官方實機畫面" loading="lazy" />
                <button class="play-overlay-btn" data-play-yt="${mc.videoId}" data-stage="mediaStage_${idx}">▶ 播放官方實機影片</button>
              </div>
              <div class="media-case-body">
                <span class="pill-tag" style="align-self:flex-start;">${esc(mc.tag)}</span>
                <h4>${esc(mc.game)}</h4>
                <p>${esc(mc.analysis)}</p>
                <div class="watch-tip"><strong>👀 影片觀察重點：</strong>${esc(mc.watchTip)}</div>
                <div style="margin-top:auto;padding-top:4px;font-size:0.8rem;">
                  <a href="https://www.youtube.com/watch?v=${mc.videoId}" target="_blank" rel="noopener" style="color:var(--teal);font-weight:700;">↗ 在 YouTube 開啟：${esc(mc.videoTitle)}</a>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>

      ${labHTML}

      <!-- 當前選擇的完整範例對照段落 -->
      <div class="sample-fields-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <span class="pill-tag green">完整範例示範 · ${esc(ex.name)}</span>
            <h3 style="font-size:1.1rem;margin-top:4px;">看看《${esc(ex.name)}》的「${esc(ch.title)}」怎麼寫</h3>
          </div>
          <button class="btn btn-sm btn-yellow" id="btnLearnLoadEx">📥 載入整套《${esc(ex.name)}》到工作坊</button>
        </div>
        ${ch.fields.map(f => `
          <div class="sample-field-item">
            <h5>${esc(f.label)}</h5>
            <p style="font-size:0.92rem;white-space:pre-wrap;">${esc(ex.fields[f.key] || '')}</p>
          </div>
        `).join('')}
        <p style="font-size:0.84rem;color:var(--muted);margin-top:10px;">💡 <strong>寫作提醒：</strong>${esc(ch.tip)}</p>
      </div>

      <!-- 互動理解練習題 -->
      <div class="quiz-box">
        <span class="pill-tag">🧠 理解練習（即時回饋）</span>
        <h3 style="font-size:1.05rem;margin-top:6px;">${esc(ch.quiz.question)}</h3>
        <div class="quiz-options">
          ${ch.quiz.options.map((opt, oi) => {
            let cls = '';
            if (ansIdx === oi) cls = opt.correct ? 'correct' : 'wrong';
            return `<button class="quiz-opt-btn ${cls}" data-quiz-opt="${oi}">${esc(opt.text)}</button>`;
          }).join('')}
        </div>
        <div class="quiz-feedback ${ansIdx !== undefined ? 'show' : ''}" id="quizFeedback">
          ${ansIdx !== undefined ? esc(ch.quiz.options[ansIdx].feedback) : ''}
        </div>
      </div>

      <div class="btn-row" style="justify-content:space-between;margin-top:24px;padding-top:16px;border-top:2px dashed var(--line);">
        ${prevCh ? `<button class="btn" id="btnPrevLearn">← 上一章：${prevCh.num} ${esc(prevCh.title)}</button>` : '<span></span>'}
        ${nextCh ? `<button class="btn btn-primary" id="btnNextLearn">下一章：${nextCh.num} ${esc(nextCh.title)} →</button>` : `<button class="btn btn-primary" id="btnGoWorkshopEnd">✍️ 開始寫我的企劃書 →</button>`}
      </div>
    `;

    // Wire events in Learn view
    main.querySelectorAll('[data-play-yt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const vid = btn.dataset.playYt;
        const stage = document.getElementById(btn.dataset.stage);
        stage.innerHTML = `<iframe src="https://www.youtube.com/embed/${vid}?autoplay=1&rel=0" title="官方實機影片" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      });
    });

    const silBtn = document.getElementById('btnToggleSilhouette');
    if (silBtn) silBtn.addEventListener('click', () => { state.labSilhouette = !state.labSilhouette; renderLearn(); });

    const grayBtn = document.getElementById('btnToggleGrayscale');
    if (grayBtn) grayBtn.addEventListener('click', () => { state.labGrayscale = !state.labGrayscale; renderLearn(); });

    main.querySelectorAll('[data-route]').forEach(b => {
      b.addEventListener('click', () => { state.routeChoice = b.dataset.route; renderLearn(); });
    });

    document.getElementById('btnMarkLearned').addEventListener('click', () => {
      const idx = state.draft.learned.indexOf(ch.id);
      if (idx >= 0) state.draft.learned.splice(idx, 1);
      else state.draft.learned.push(ch.id);
      saveDraft();
      renderLearn();
      showToast(idx >= 0 ? '已取消本章學習標記' : `✓ 已標記完成學習：${ch.num} ${ch.title}`);
    });

    document.getElementById('btnGoWriteChapter').addEventListener('click', () => navigate('workshop', ch.id));
    document.getElementById('btnLearnLoadEx').addEventListener('click', () => confirmLoadExample(ex.id));

    main.querySelectorAll('[data-quiz-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const oi = parseInt(btn.dataset.quizOpt, 10);
        state.draft.quizAnswered[ch.id] = oi;
        if (ch.quiz.options[oi].correct && !state.draft.learned.includes(ch.id)) {
          state.draft.learned.push(ch.id);
        }
        saveDraft();
        renderLearn();
      });
    });

    const prevB = document.getElementById('btnPrevLearn');
    if (prevB) prevB.addEventListener('click', () => navigate('learn', prevCh.id));
    const nextB = document.getElementById('btnNextLearn');
    if (nextB) nextB.addEventListener('click', () => navigate('learn', nextCh.id));
    const endB = document.getElementById('btnGoWorkshopEnd');
    if (endB) endB.addEventListener('click', () => navigate('workshop', 'concept'));
  }

  // ===================== RENDER: WORKSHOP =====================
  function renderWorkshop() {
    const sel = document.getElementById('wsExampleSelect');
    sel.innerHTML = EXAMPLES.map(e => `<option value="${e.id}" ${e.id === state.exampleId ? 'selected' : ''}>${esc(e.name)}｜${esc(e.genre)}</option>`).join('');

    const filled = countFilledFields();
    document.getElementById('wsTopProgressText').textContent = `填寫進度：${filled} / 27 個欄位（自動本機儲存）`;
    document.getElementById('wsTopProgressBar').style.width = `${Math.round(filled / 27 * 100)}%`;

    // Sidebar
    const sb = document.getElementById('wsSidebar');
    sb.innerHTML = CHAPTERS.map(c => {
      const cnt = countChapterFilled(c);
      return `
        <button class="ch-nav-btn ${c.id === state.chapterId ? 'active' : ''}" data-ch="${c.id}">
          <span><span class="ch-nav-meta">${c.num}</span> ${esc(c.title)}</span>
          <span class="ch-nav-meta">${cnt}/3</span>
        </button>
      `;
    }).join('') + `
      <div class="sidebar-progress-box">
        <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:800;">
          <span>總欄位完成</span>
          <span>${filled} / 27</span>
        </div>
        <div class="prog-track"><div class="prog-fill" style="width:${Math.round(filled / 27 * 100)}%"></div></div>
      </div>
    `;
    sb.querySelectorAll('[data-ch]').forEach(b => {
      b.addEventListener('click', () => navigate('workshop', b.dataset.ch));
    });

    const ch = chMap[state.chapterId] || CHAPTERS[0];
    const ex = exMap[state.exampleId] || EXAMPLES[0];
    const chImgs = state.draft.images[ch.id] || [];
    const chIdx = CHAPTERS.findIndex(c => c.id === ch.id);
    const prevCh = CHAPTERS[chIdx - 1];
    const nextCh = CHAPTERS[chIdx + 1];

    // Special Built-in Interactive Mini-Tools per Chapter!
    let toolHTML = '';
    if (ch.id === 'core') {
      const ln = state.draft.loopNodes;
      toolHTML = `
        <div class="tool-widget">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <span class="pill-tag">🛠️ 內建教具 · 4 節點核心循環圖產生器</span>
              <h4 style="margin-top:4px;">填寫四個步驟，即時生成可附在企劃書裡的核心循環圖！</h4>
            </div>
            <button class="btn btn-sm btn-yellow" id="btnSaveLoopImg">📷 存成圖片附在本章</button>
          </div>
          <div class="loop-inputs-grid">
            ${ln.map((val, i) => `
              <div>
                <label style="font-size:0.78rem;font-weight:800;">步驟 ${i + 1}</label>
                <input type="text" data-loop-idx="${i}" value="${esc(val)}" maxlength="16" />
              </div>
            `).join('')}
          </div>
          <div id="loopSvgHost" style="background:#fffdf3;border:2px solid var(--ink);border-radius:12px;padding:12px;"></div>
        </div>
      `;
    } else if (ch.id === 'art') {
      const p = state.draft.palette;
      toolHTML = `
        <div class="tool-widget">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <span class="pill-tag">🎨 內建教具 · 60-30-10 色票規劃器</span>
              <h4 style="margin-top:4px;">挑選背景／中景／互動強調色，一鍵寫入配色欄位！</h4>
            </div>
            <button class="btn btn-sm btn-yellow" id="btnApplyPalette">📋 一鍵填入「60-30-10 配色計畫」</button>
          </div>
          <div class="palette-bar" id="paletteBarPreview">
            <div class="palette-seg" style="flex:6;background:${p.c60}">60% ${esc(p.l60)} (${p.c60})</div>
            <div class="palette-seg" style="flex:3;background:${p.c30}">30% ${esc(p.l30)}</div>
            <div class="palette-seg" style="flex:1.4;background:${p.c10}">10%</div>
          </div>
          <div class="grid-3" style="margin-bottom:0;">
            <div class="card-flat" style="padding:10px;">
              <label style="font-size:0.78rem;font-weight:800;">60% 背景主色</label>
              <div style="display:flex;gap:8px;margin-top:4px;align-items:center;">
                <input type="color" id="palC60" value="${p.c60}" style="width:44px;height:36px;padding:2px;cursor:pointer;" />
                <input type="text" id="palL60" value="${esc(p.l60)}" placeholder="用途" />
              </div>
            </div>
            <div class="card-flat" style="padding:10px;">
              <label style="font-size:0.78rem;font-weight:800;">30% 中景物件色</label>
              <div style="display:flex;gap:8px;margin-top:4px;align-items:center;">
                <input type="color" id="palC30" value="${p.c30}" style="width:44px;height:36px;padding:2px;cursor:pointer;" />
                <input type="text" id="palL30" value="${esc(p.l30)}" placeholder="用途" />
              </div>
            </div>
            <div class="card-flat" style="padding:10px;">
              <label style="font-size:0.78rem;font-weight:800;">10% 主角／危險色</label>
              <div style="display:flex;gap:8px;margin-top:4px;align-items:center;">
                <input type="color" id="palC10" value="${p.c10}" style="width:44px;height:36px;padding:2px;cursor:pointer;" />
                <input type="text" id="palL10" value="${esc(p.l10)}" placeholder="用途" />
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (ch.id === 'levels') {
      toolHTML = `
        <div class="tool-widget">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <div>
              <span class="pill-tag">✏️ 內建教具 · 2D 關卡草圖畫板</span>
              <h4 style="margin-top:4px;">不用開外部軟體！直接用色筆畫出起終點、動線與危險區，一鍵存進本章附圖！</h4>
            </div>
            <div class="btn-row">
              <button class="btn btn-sm" id="btnClearSketch">🗑 清空畫板</button>
              <button class="btn btn-sm btn-yellow" id="btnSaveSketch">📷 存成草圖附在本章</button>
            </div>
          </div>
          <div class="btn-row" style="margin-bottom:8px;">
            <button class="btn btn-sm brush-btn btn-green" data-brush="#25644a" data-size="5">🟢 起點／安全區</button>
            <button class="btn btn-sm brush-btn" data-brush="#25708a" data-size="4">🔵 主動線／岔路</button>
            <button class="btn btn-sm brush-btn" data-brush="#b84638" data-size="5">🔴 巡邏／危險</button>
            <button class="btn btn-sm brush-btn" data-brush="#5c5248" data-size="7">🟤 牆壁／遮蔽</button>
            <button class="btn btn-sm brush-btn" data-brush="#d99616" data-size="6">🟡 存檔／終點獎勵</button>
            <button class="btn btn-sm brush-btn" data-brush="#fffdf3" data-size="16">⬜ 橡皮擦</button>
          </div>
          <div class="sketch-canvas-wrap">
            <canvas id="levelSketchCanvas" width="840" height="300"></canvas>
          </div>
        </div>
      `;
    }

    const main = document.getElementById('wsMain');
    main.innerHTML = `
      <div class="meta-inputs-grid">
        <div>
          <label for="metaGameTitle" style="font-size:0.84rem;font-weight:800;">遊戲名稱</label>
          <input id="metaGameTitle" type="text" value="${esc(state.draft.gameTitle)}" placeholder="例如：夜校送信員" />
        </div>
        <div>
          <label for="metaTeam" style="font-size:0.84rem;font-weight:800;">組員（1～2 人）</label>
          <input id="metaTeam" type="text" value="${esc(state.draft.team)}" placeholder="姓名或組別" />
        </div>
      </div>

      <div class="chapter-header-row">
        <div>
          <span class="chapter-num-chip">${ch.num} / 09</span>
          <h2 class="section-title" style="margin-bottom:4px;">${esc(ch.title)}</h2>
          <p style="color:var(--muted);">${esc(ch.shortDesc)}</p>
        </div>
        <button class="btn btn-sm btn-yellow" id="btnOpenPreviewInline">📄 預覽整份企劃書</button>
      </div>

      <details class="ref-drawer">
        <summary>💡 展開本章寫作句型、範例《${esc(ex.name)}》與快速插入骨架</summary>
        <div style="margin-top:12px;">
          <p style="font-weight:800;margin-bottom:8px;">黃金句型：${esc(ch.formula)}</p>
          ${ch.fields.map(f => `
            <div class="sample-field-item">
              <h5>${esc(f.label)}（《${esc(ex.name)}》示範）</h5>
              <p style="font-size:0.88rem;">${esc(ex.fields[f.key] || '')}</p>
            </div>
          `).join('')}
          <div class="btn-row" style="margin-top:12px;">
            <button class="btn btn-sm btn-green" id="btnCopyExampleCh">📋 複製本章範例文字到空白欄</button>
            <button class="btn btn-sm" id="btnJumpFullLearn">📖 查看完整影音教學</button>
          </div>
        </div>
      </details>

      ${ch.fields.map(f => `
        <div class="field-group">
          <div class="field-label-row">
            <label for="inp_${f.key}">${esc(f.label)}</label>
            <span class="field-hint">${esc(f.hint)}</span>
          </div>
          <textarea id="inp_${f.key}" data-field="${f.key}" placeholder="${esc(f.placeholder)}">${esc(state.draft.fields[f.key] || '')}</textarea>
        </div>
      `).join('')}

      ${toolHTML}

      <!-- 本章圖片與設計稿上傳區 -->
      <div class="image-upload-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <h4 style="font-size:0.98rem;">🖼️ 本章圖片與設計稿（${chImgs.length} / 6 張）</h4>
            <p style="font-size:0.82rem;color:var(--muted);">可上傳手繪草圖、參考情緒板、流程圖或遊戲截圖（自動壓縮存入本機）。</p>
          </div>
          <label class="btn btn-sm btn-green" style="cursor:pointer;">
            ＋ 加入本章圖片
            <input type="file" id="chImgUpload" accept="image/png,image/jpeg,image/webp" multiple style="display:none;" />
          </label>
        </div>
        <div class="uploaded-img-grid" id="chImgGrid">
          ${chImgs.map((im, ii) => `
            <div class="uploaded-img-card">
              <img src="${im.dataUrl}" alt="${esc(im.caption || im.name)}" />
              <input type="text" data-img-cap="${ii}" value="${esc(im.caption || '')}" placeholder="輸入圖片 ${ii + 1} 圖說或來源..." style="padding:6px 9px;font-size:0.84rem;" />
              <button class="btn btn-sm btn-pink" data-del-img="${ii}">🗑 移除圖片 ${ii + 1}</button>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 全文件共用參考來源 -->
      <div class="field-group" style="padding-top:12px;border-top:2px dashed var(--line);">
        <div class="field-label-row">
          <label for="inp_references">參考來源與待確認事項（全文件共用）</label>
          <span class="field-hint">標註參考的遊戲版本、官方資料網址，或尚未驗證的設計假設。</span>
        </div>
        <textarea id="inp_references" placeholder="例如：參考《空洞騎士》灰階明度層級、《傳送門 2》無文字視線引導；待白盒試玩訪談驗證 180 秒倒數是否過短。">${esc(state.draft.references)}</textarea>
      </div>

      <div class="btn-row" style="justify-content:space-between;margin-top:20px;">
        ${prevCh ? `<button class="btn" id="btnPrevWs">← 上一章：${prevCh.num} ${esc(prevCh.title)}</button>` : '<span></span>'}
        ${nextCh ? `<button class="btn btn-primary" id="btnNextWs">下一章：${nextCh.num} ${esc(nextCh.title)} →</button>` : `<button class="btn btn-primary" id="btnGoReviewEnd">✅ 前往交件檢查與匯出 →</button>`}
      </div>
    `;

    // Bind Workshop inputs
    document.getElementById('metaGameTitle').addEventListener('input', (e) => {
      state.draft.gameTitle = e.target.value; saveDraft();
    });
    document.getElementById('metaTeam').addEventListener('input', (e) => {
      state.draft.team = e.target.value; saveDraft();
    });
    document.getElementById('inp_references').addEventListener('input', (e) => {
      state.draft.references = e.target.value; saveDraft();
    });

    main.querySelectorAll('[data-field]').forEach(ta => {
      ta.addEventListener('input', () => {
        state.draft.fields[ta.dataset.field] = ta.value;
        saveDraft();
        const cnt = countFilledFields();
        document.getElementById('wsTopProgressText').textContent = `填寫進度：${cnt} / 27 個欄位（自動本機儲存）`;
        document.getElementById('wsTopProgressBar').style.width = `${Math.round(cnt / 27 * 100)}%`;
      });
    });

    document.getElementById('btnOpenPreviewInline').addEventListener('click', openPreviewModal);
    document.getElementById('btnJumpFullLearn').addEventListener('click', () => navigate('learn', ch.id));
    document.getElementById('btnCopyExampleCh').addEventListener('click', () => {
      let copied = 0;
      ch.fields.forEach(f => {
        if (!(state.draft.fields[f.key] || '').trim()) {
          state.draft.fields[f.key] = ex.fields[f.key] || '';
          copied++;
        }
      });
      saveDraft();
      renderWorkshop();
      showToast(copied > 0 ? `已帶入《${ex.name}》本章示範至空白欄位` : '本章三個欄位皆已有內容（不覆蓋你的原稿）');
    });

    // Image upload with client-side resize
    document.getElementById('chImgUpload').addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []);
      const cur = state.draft.images[ch.id] || [];
      const room = Math.max(0, 6 - cur.length);
      files.slice(0, room).forEach(file => {
        compressImageFile(file, (dataUrl) => {
          if (!state.draft.images[ch.id]) state.draft.images[ch.id] = [];
          state.draft.images[ch.id].push({ dataUrl, caption: file.name.replace(/\.[^.]+$/, ''), name: file.name });
          saveDraft();
          renderWorkshop();
          showToast(`已附加圖片：${file.name}`);
        });
      });
      e.target.value = '';
    });

    main.querySelectorAll('[data-img-cap]').forEach(inp => {
      inp.addEventListener('input', () => {
        const idx = parseInt(inp.dataset.imgCap, 10);
        if (state.draft.images[ch.id] && state.draft.images[ch.id][idx]) {
          state.draft.images[ch.id][idx].caption = inp.value;
          saveDraft();
        }
      });
    });

    main.querySelectorAll('[data-del-img]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.delImg, 10);
        state.draft.images[ch.id].splice(idx, 1);
        saveDraft();
        renderWorkshop();
        showToast('已移除圖片');
      });
    });

    // Bind Mini-Tools
    if (ch.id === 'core') initLoopTool(ch.id);
    if (ch.id === 'art') initPaletteTool();
    if (ch.id === 'levels') initSketchpadTool(ch.id);

    const prevB = document.getElementById('btnPrevWs');
    if (prevB) prevB.addEventListener('click', () => navigate('workshop', prevCh.id));
    const nextB = document.getElementById('btnNextWs');
    if (nextB) nextB.addEventListener('click', () => navigate('workshop', nextCh.id));
    const revB = document.getElementById('btnGoReviewEnd');
    if (revB) revB.addEventListener('click', () => navigate('review'));
  }

  // ===================== MINI-TOOL 1: CORE LOOP SVG BUILDER =====================
  function buildLoopSVGString(nodes) {
    const n = nodes.map(x => esc(x || '步驟'));
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 210" width="760" height="210" style="width:100%;height:auto;display:block;">
      <rect width="760" height="210" fill="#fffdf3"/>
      <text x="380" y="28" text-anchor="middle" font-family="Microsoft JhengHei, sans-serif" font-size="16" font-weight="bold" fill="#233c39">30 秒核心玩法循環圖（Core Loop）</text>
      <defs>
        <marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#25708a"/>
        </marker>
      </defs>
      <line x1="175" y1="95" x2="205" y2="95" stroke="#25708a" stroke-width="3" marker-end="url(#ar)"/>
      <line x1="360" y1="95" x2="390" y2="95" stroke="#25708a" stroke-width="3" marker-end="url(#ar)"/>
      <line x1="545" y1="95" x2="575" y2="95" stroke="#25708a" stroke-width="3" marker-end="url(#ar)"/>
      <path d="M 655 130 L 655 178 L 100 178 L 100 136" fill="none" stroke="#b84638" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#ar)"/>
      <text x="380" y="198" text-anchor="middle" font-family="Microsoft JhengHei, sans-serif" font-size="13" font-weight="bold" fill="#b84638">回饋與狀態更新，推動下一次更有深度的決策 ↺</text>
      <rect x="25" y="60" width="150" height="70" rx="14" fill="#ddeef3" stroke="#233c39" stroke-width="2.5"/>
      <text x="100" y="99" text-anchor="middle" font-family="Microsoft JhengHei, sans-serif" font-size="13" font-weight="bold" fill="#233c39">① ${n[0]}</text>
      <rect x="210" y="60" width="150" height="70" rx="14" fill="#d8e5d5" stroke="#233c39" stroke-width="2.5"/>
      <text x="285" y="99" text-anchor="middle" font-family="Microsoft JhengHei, sans-serif" font-size="13" font-weight="bold" fill="#233c39">② ${n[1]}</text>
      <rect x="395" y="60" width="150" height="70" rx="14" fill="#fbf0c8" stroke="#233c39" stroke-width="2.5"/>
      <text x="470" y="99" text-anchor="middle" font-family="Microsoft JhengHei, sans-serif" font-size="13" font-weight="bold" fill="#233c39">③ ${n[2]}</text>
      <rect x="580" y="60" width="150" height="70" rx="14" fill="#edc6b9" stroke="#233c39" stroke-width="2.5"/>
      <text x="655" y="99" text-anchor="middle" font-family="Microsoft JhengHei, sans-serif" font-size="13" font-weight="bold" fill="#233c39">④ ${n[3]}</text>
    </svg>`;
  }

  function initLoopTool(chId) {
    const host = document.getElementById('loopSvgHost');
    const draw = () => { host.innerHTML = buildLoopSVGString(state.draft.loopNodes); };
    draw();

    document.querySelectorAll('[data-loop-idx]').forEach(inp => {
      inp.addEventListener('input', () => {
        state.draft.loopNodes[parseInt(inp.dataset.loopIdx, 10)] = inp.value;
        saveDraft();
        draw();
      });
    });

    document.getElementById('btnSaveLoopImg').addEventListener('click', () => {
      const svgStr = buildLoopSVGString(state.draft.loopNodes);
      const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        const cv = document.createElement('canvas');
        cv.width = 760; cv.height = 210;
        cv.getContext('2d').drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        const dataUrl = cv.toDataURL('image/png');
        if (!state.draft.images[chId]) state.draft.images[chId] = [];
        if (state.draft.images[chId].length >= 6) {
          showToast('本章已達 6 張圖片上限，請先移除一張'); return;
        }
        state.draft.images[chId].push({ dataUrl, caption: '自製 30 秒核心玩法循環圖（Core Loop）', name: 'core_loop.png' });
        saveDraft();
        renderWorkshop();
        showToast('✅ 已將核心循環圖存成圖片附在第 04 章！');
      };
      img.src = url;
    });
  }

  // ===================== MINI-TOOL 2: 60-30-10 PALETTE PLANNER =====================
  function initPaletteTool() {
    const update = () => {
      const p = state.draft.palette;
      p.c60 = document.getElementById('palC60').value;
      p.l60 = document.getElementById('palL60').value;
      p.c30 = document.getElementById('palC30').value;
      p.l30 = document.getElementById('palL30').value;
      p.c10 = document.getElementById('palC10').value;
      p.l10 = document.getElementById('palL10').value;
      saveDraft();
      document.getElementById('paletteBarPreview').innerHTML = `
        <div class="palette-seg" style="flex:6;background:${p.c60}">60% ${esc(p.l60)} (${p.c60})</div>
        <div class="palette-seg" style="flex:3;background:${p.c30}">30% ${esc(p.l30)}</div>
        <div class="palette-seg" style="flex:1.4;background:${p.c10}">10%</div>
      `;
    };
    ['palC60', 'palL60', 'palC30', 'palL30', 'palC10', 'palL10'].forEach(id => {
      document.getElementById(id).addEventListener('input', update);
    });
    document.getElementById('btnApplyPalette').addEventListener('click', () => {
      const p = state.draft.palette;
      const line = `60-30-10 色彩計畫：60% ${p.l60}（${p.c60}）／30% ${p.l30}（${p.c30}）／10% ${p.l10}（${p.c10}）。`;
      const ta = document.getElementById('inp_c08_color');
      ta.value = ta.value.trim() ? `${ta.value.trim()}\n${line}` : line;
      state.draft.fields.c08_color = ta.value;
      saveDraft();
      showToast('🎨 已將 60-30-10 色票寫入「配色計畫」欄位！');
    });
  }

  // ===================== MINI-TOOL 3: 2D LEVEL SKETCHPAD =====================
  function initSketchpadTool(chId) {
    const cv = document.getElementById('levelSketchCanvas');
    const ctx = cv.getContext('2d');
    let brushColor = '#25644a';
    let brushSize = 5;
    let drawing = false;

    function drawGridBg() {
      ctx.fillStyle = '#fffdf3';
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.strokeStyle = 'rgba(35, 60, 57, 0.1)';
      ctx.lineWidth = 1;
      for (let x = 28; x < cv.width; x += 28) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, cv.height); ctx.stroke();
      }
      for (let y = 28; y < cv.height; y += 28) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cv.width, y); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(83, 101, 92, 0.55)';
      ctx.font = 'bold 13px "Microsoft JhengHei", sans-serif';
      ctx.fillText('2D 關卡平面草圖區（請標出：S 起點 / G 終點 / 岔路動線 / 危險區 / 遮蔽 / 存檔點）', 14, 22);
    }
    drawGridBg();

    function getPt(e) {
      const r = cv.getBoundingClientRect();
      return {
        x: (e.clientX - r.left) * (cv.width / r.width),
        y: (e.clientY - r.top) * (cv.height / r.height)
      };
    }

    cv.addEventListener('pointerdown', (e) => {
      drawing = true;
      cv.setPointerCapture(e.pointerId);
      const p = getPt(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.strokeStyle = brushColor;
      ctx.lineWidth = brushSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    });

    cv.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      const p = getPt(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });

    cv.addEventListener('pointerup', () => { drawing = false; });

    document.querySelectorAll('.brush-btn').forEach(b => {
      b.addEventListener('click', () => {
        brushColor = b.dataset.brush;
        brushSize = parseInt(b.dataset.size, 10);
        document.querySelectorAll('.brush-btn').forEach(x => x.classList.remove('btn-green'));
        b.classList.add('btn-green');
      });
    });

    document.getElementById('btnClearSketch').addEventListener('click', () => {
      drawGridBg();
      showToast('已清空草圖畫板');
    });

    document.getElementById('btnSaveSketch').addEventListener('click', () => {
      if (!state.draft.images[chId]) state.draft.images[chId] = [];
      if (state.draft.images[chId].length >= 6) {
        showToast('本章已達 6 張圖片上限，請先移除一張'); return;
      }
      const dataUrl = cv.toDataURL('image/jpeg', 0.86);
      state.draft.images[chId].push({ dataUrl, caption: '手繪 2D 代表關卡平面草圖', name: 'level_sketch.jpg' });
      saveDraft();
      renderWorkshop();
      showToast('✅ 已將 2D 關卡草圖加入第 09 章附圖！');
    });
  }

  function compressImageFile(file, cb) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 960;
        const scale = Math.min(1, maxW / img.width);
        const cv = document.createElement('canvas');
        cv.width = Math.round(img.width * scale);
        cv.height = Math.round(img.height * scale);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        cb(cv.toDataURL('image/jpeg', 0.8));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  // ===================== RENDER: REVIEW =====================
  function renderReview() {
    const checkedSet = new Set(state.draft.checked);
    document.getElementById('reviewCheckCount').textContent = `${checkedSet.size} / ${CHECKLIST.length} 項已確認`;

    const cl = document.getElementById('reviewChecklist');
    cl.innerHTML = CHECKLIST.map(item => `
      <label class="check-item">
        <input type="checkbox" data-chk="${item.id}" ${checkedSet.has(item.id) ? 'checked' : ''} />
        <div>
          <div style="font-weight:800;font-size:0.95rem;">${esc(item.title)}</div>
          <div style="font-size:0.84rem;color:var(--muted);">${esc(item.desc)}</div>
        </div>
      </label>
    `).join('');

    cl.querySelectorAll('[data-chk]').forEach(cb => {
      cb.addEventListener('change', () => {
        const id = cb.dataset.chk;
        if (cb.checked) {
          if (!state.draft.checked.includes(id)) state.draft.checked.push(id);
        } else {
          state.draft.checked = state.draft.checked.filter(x => x !== id);
        }
        saveDraft();
        renderReview();
      });
    });

    // Summary sidebar
    const filled = countFilledFields();
    const pct = Math.round(filled / 27 * 100);
    document.getElementById('revTitle').textContent = state.draft.gameTitle.trim() || '（尚未命名遊戲企劃書）';
    document.getElementById('revTeam').textContent = state.draft.team.trim() ? `組員：${state.draft.team}` : '組員：未填寫';
    document.getElementById('revPctText').textContent = `${pct}%（${filled} / 27 欄位，此為填寫比例非品質評分）`;
    document.getElementById('revProgBar').style.width = `${pct}%`;

    const stList = document.getElementById('revChapterList');
    stList.innerHTML = CHAPTERS.map(c => {
      const cnt = countChapterFilled(c);
      const imgCnt = (state.draft.images[c.id] || []).length;
      return `
        <div class="chapter-status-row" data-go-ws="${c.id}">
          <span>${c.num} ${esc(c.title)}</span>
          <span style="font-family:var(--font-mono);color:${cnt === 3 ? 'var(--green-dark)' : 'var(--muted)'};">
            ${cnt}/3 欄 ${imgCnt ? `· ${imgCnt}圖` : ''}
          </span>
        </div>
      `;
    }).join('');
    stList.querySelectorAll('[data-go-ws]').forEach(r => {
      r.addEventListener('click', () => navigate('workshop', r.dataset.goWs));
    });

    // Media Library Index
    const lib = document.getElementById('reviewMediaLibrary');
    lib.innerHTML = MEDIA_LIB.map(m => `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 0;border-bottom:1px dashed var(--line);font-size:0.86rem;">
        <div><strong>${esc(m.game)}</strong> <span style="color:var(--muted);">— ${esc(m.focus)}</span></div>
        <div style="display:flex;gap:10px;">
          <a href="${m.yt}" target="_blank" rel="noopener" style="color:var(--pink-dark);font-weight:700;">▶ YouTube 實機</a>
          <a href="${m.official}" target="_blank" rel="noopener" style="color:var(--teal);font-weight:700;">↗ 官方頁面</a>
        </div>
      </div>
    `).join('');
  }

  // ===================== PREVIEW MODAL & EXPORTS =====================
  function buildDocumentHTML() {
    const title = state.draft.gameTitle.trim() || '未命名數位遊戲企劃書';
    const team = state.draft.team.trim() || '未填寫';
    const checkedSet = new Set(state.draft.checked);

    const chaptersHTML = CHAPTERS.map(c => {
      const imgs = state.draft.images[c.id] || [];
      return `
        <section class="preview-chapter">
          <h3>${c.num}｜${esc(c.title)}</h3>
          ${c.fields.map(f => `
            <div class="preview-field">
              <strong>${esc(f.label)}</strong>
              <p>${esc(state.draft.fields[f.key] || '（尚未填寫）')}</p>
            </div>
          `).join('')}
          ${imgs.length ? `
            <div class="preview-imgs">
              ${imgs.map(im => `
                <figure>
                  <img src="${im.dataUrl}" alt="${esc(im.caption)}" />
                  <figcaption>${esc(im.caption || im.name)}</figcaption>
                </figure>
              `).join('')}
            </div>
          ` : ''}
        </section>
      `;
    }).join('');

    return `
      <div class="preview-doc">
        <h2>${esc(title)} — 遊戲企劃書（GDD）</h2>
        <p style="color:#53655c;font-size:0.9rem;margin-bottom:12px;">
          組員：${esc(team)}　｜　產出日期：${new Date().toLocaleDateString('zh-TW')}　｜　自我檢核：${checkedSet.size} / ${CHECKLIST.length} 項
        </p>
        ${chaptersHTML}
        <section class="preview-chapter">
          <h3>參考來源與待確認事項</h3>
          <p style="white-space:pre-wrap;">${esc(state.draft.references || '（無）')}</p>
        </section>
        <section class="preview-chapter">
          <h3>交稿自我檢核狀態</h3>
          <ul style="list-style:none;padding:0;font-size:0.88rem;line-height:1.8;">
            ${CHECKLIST.map(it => `<li>${checkedSet.has(it.id) ? '☑' : '☐'} ${esc(it.title)}</li>`).join('')}
          </ul>
        </section>
      </div>
    `;
  }

  function openPreviewModal() {
    document.getElementById('previewContent').innerHTML = buildDocumentHTML();
    document.getElementById('previewDialog').showModal();
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }

  async function exportWordDocx() {
    if (!window.GDDDocxExporter) {
      showToast('❌ Word 匯出模組未載入');
      return;
    }
    showToast('⏳ 正在產生 Word（.docx）企劃書與內嵌圖片…');
    try {
      const title = state.draft.gameTitle.trim() || '我的遊戲企劃書';
      const blob = await window.GDDDocxExporter.buildDocxBlob(state.draft, CHAPTERS, CHECKLIST);
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${title}_遊戲企劃書.docx`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      showToast('📘 已下載可編輯 Word（.docx）企劃書！');
    } catch (err) {
      console.error(err);
      showToast('❌ Word 匯出發生錯誤，請稍後再試');
    }
  }

  function exportStandaloneHTML() {
    const title = state.draft.gameTitle.trim() || '我的遊戲企劃書';
    const docBody = buildDocumentHTML();
    const html = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="UTF-8"><title>${esc(title)} - GDD</title>
      <style>body{font-family:"Microsoft JhengHei",sans-serif;max-width:860px;margin:28px auto;padding:0 20px;line-height:1.8;color:#1e2926;background:#fffdf8;}
      h2{border-bottom:3px solid #233c39;padding-bottom:8px;} h3{color:#25708a;margin-top:24px;border-top:1px dashed #ccc;padding-top:12px;}
      .preview-field strong{display:block;margin-top:8px;} .preview-imgs{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;}
      figure{margin:0;border:1px solid #ccc;padding:8px;background:#fff;} img{max-width:100%;} figcaption{font-size:12px;color:#555;margin-top:4px;}</style>
      </head><body>${docBody}</body></html>`;
    downloadFile(`${title}_遊戲企劃書.html`, html, 'text/html;charset=utf-8');
    showToast('📄 已下載獨立 HTML 企劃書！');
  }

  function exportMarkdown() {
    const title = state.draft.gameTitle.trim() || '未命名遊戲企劃書';
    const lines = [`# ${title} — 遊戲企劃書（GDD）`, '', `- 組員：${state.draft.team || '未填寫'}`, `- 產出日期：${new Date().toLocaleDateString('zh-TW')}`, ''];
    CHAPTERS.forEach(c => {
      lines.push(`## ${c.num}｜${c.title}`, '');
      c.fields.forEach(f => {
        lines.push(`### ${f.label}`, state.draft.fields[f.key] || '（尚未填寫）', '');
      });
      (state.draft.images[c.id] || []).forEach((im, idx) => {
        lines.push(`![${im.caption || `圖片 ${idx + 1}`}](${im.dataUrl})`, `*圖說：${im.caption || im.name}*`, '');
      });
    });
    lines.push('## 參考來源與待確認事項', state.draft.references || '（無）', '');
    downloadFile(`${title}_遊戲企劃書.md`, lines.join('\n'), 'text/markdown;charset=utf-8');
    showToast('📝 已下載 Markdown 企劃書！');
  }

  function triggerPrintPDF() {
    document.getElementById('printArea').innerHTML = buildDocumentHTML();
    window.print();
  }

  // ===================== LOAD FULL EXAMPLE MODAL =====================
  let pendingLoadExId = null;
  function confirmLoadExample(exId) {
    pendingLoadExId = exId;
    const ex = exMap[exId] || EXAMPLES[0];
    document.getElementById('loadExDesc').textContent = `將把《${ex.name}（${ex.genre}）》的完整 9 章 27 個欄位與代表實機參考圖載入你的工作坊，方便直接閱讀或改寫練習。注意：這會覆蓋你目前工作坊的文字草稿。`;
    document.getElementById('loadExDialog').showModal();
  }

  document.getElementById('btnConfirmLoadEx').addEventListener('click', () => {
    const ex = exMap[pendingLoadExId];
    if (ex) {
      state.exampleId = ex.id;
      state.draft.gameTitle = ex.name;
      state.draft.team = ex.team;
      state.draft.fields = Object.assign({}, ex.fields);
      state.draft.references = ex.references;
      state.draft.images = { concept: [{ dataUrl: ex.coverImg, caption: `${ex.name} 代表參考畫面`, name: 'cover.jpg' }] };
      saveDraft();
      document.getElementById('loadExDialog').close();
      navigate('workshop', 'concept');
      showToast(`✅ 已載入完整示範：《${ex.name}》（27 / 27 欄位）`);
    }
  });

  // ===================== GLOBAL RENDER & WIRING =====================
  function renderAll() {
    document.querySelectorAll('.nav-link[data-nav]').forEach(a => {
      a.classList.toggle('active', a.dataset.nav === state.view);
    });
    document.querySelectorAll('.view-section').forEach(sec => {
      sec.classList.toggle('active', sec.id === `view-${state.view}`);
    });

    if (state.view === 'home') renderHome();
    else if (state.view === 'learn') renderLearn();
    else if (state.view === 'workshop') renderWorkshop();
    else if (state.view === 'review') renderReview();
  }

  // Top nav & static buttons
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.dataset.nav);
    });
  });

  document.getElementById('learnExampleSelect').addEventListener('change', (e) => {
    state.exampleId = e.target.value;
    renderLearn();
  });

  document.getElementById('wsExampleSelect').addEventListener('change', (e) => {
    state.exampleId = e.target.value;
    renderWorkshop();
  });

  document.getElementById('btnWsLoadFull').addEventListener('click', () => {
    confirmLoadExample(document.getElementById('wsExampleSelect').value);
  });

  document.getElementById('btnWsPreviewTop').addEventListener('click', openPreviewModal);
  document.getElementById('btnClosePreview').addEventListener('click', () => document.getElementById('previewDialog').close());
  document.getElementById('btnPreviewDocx').addEventListener('click', exportWordDocx);
  document.getElementById('btnPreviewPrint').addEventListener('click', () => {
    document.getElementById('previewDialog').close();
    triggerPrintPDF();
  });
  document.getElementById('btnCancelLoadEx').addEventListener('click', () => document.getElementById('loadExDialog').close());

  // Review export & backup buttons
  document.getElementById('btnRevPreview').addEventListener('click', openPreviewModal);
  document.getElementById('btnExportDOCX').addEventListener('click', exportWordDocx);
  document.getElementById('btnExportHTML').addEventListener('click', exportStandaloneHTML);
  document.getElementById('btnExportMD').addEventListener('click', exportMarkdown);
  document.getElementById('btnExportPDF').addEventListener('click', triggerPrintPDF);

  document.getElementById('btnExportJSON').addEventListener('click', () => {
    const title = state.draft.gameTitle.trim() || 'gdd_draft';
    downloadFile(`${title}_備份.json`, JSON.stringify(state.draft, null, 2), 'application/json');
    showToast('💾 已下載 JSON 草稿備份！');
  });

  document.getElementById('btnImportJSON').addEventListener('click', () => document.getElementById('importJsonInput').click());
  document.getElementById('importJsonInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state.draft = Object.assign(defaultDraft(), parsed);
        saveDraft();
        renderAll();
        showToast('✅ 已成功匯入 JSON 企劃書草稿！');
      } catch {
        showToast('❌ JSON 格式錯誤，請選擇正確的備份檔');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // ===================== WORD (.DOCX) UPLOAD & SMART IMPORT =====================
  let pendingWordParsed = null;
  const wordDialog = document.getElementById('wordImportDialog');
  const wordDropZone = document.getElementById('wordDropZone');
  const wordFileInput = document.getElementById('importWordInput');
  const wordParseStatus = document.getElementById('wordParseStatus');
  const wordPreviewPanel = document.getElementById('wordPreviewPanel');
  const wordSummaryBox = document.getElementById('wordSummaryBox');
  const wordUnmappedBox = document.getElementById('wordUnmappedBox');
  const wordUnmappedTitle = document.getElementById('wordUnmappedTitle');
  const wordUnmappedPreview = document.getElementById('wordUnmappedPreview');
  const wordUnmappedTarget = document.getElementById('wordUnmappedTarget');
  const wordMappedList = document.getElementById('wordMappedList');
  const btnConfirmWordImport = document.getElementById('btnConfirmWordImport');

  function openWordImportModal() {
    pendingWordParsed = null;
    wordFileInput.value = '';
    wordParseStatus.innerHTML = '';
    wordPreviewPanel.style.display = 'none';
    wordUnmappedBox.style.display = 'none';
    btnConfirmWordImport.disabled = true;
    const overwriteRadio = wordDialog.querySelector('input[name="wordImportMode"][value="overwrite"]');
    if (overwriteRadio) overwriteRadio.checked = true;
    wordDialog.showModal();
  }

  function renderWordParsedPreview(parsed) {
    const modeTag = parsed.stats.isRoundTrip
      ? '<span class="pill-tag green">✅ 偵測為本網站匯出檔（完整無損還原）</span>'
      : '<span class="pill-tag teal">✨ 已自動辨識外部 Word 章節與欄位</span>';

    wordParseStatus.innerHTML = `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">${modeTag}<span style="font-size:0.84rem;color:var(--muted);">檔案：${esc(parsed.fileName)}</span></div>`;

    wordSummaryBox.innerHTML = `
      <div class="word-stat-item"><div class="word-stat-label">偵測企劃標題</div><div class="word-stat-val">${esc(parsed.gameTitle || '未命名')}</div></div>
      <div class="word-stat-item"><div class="word-stat-label">偵測組員</div><div class="word-stat-val">${esc(parsed.team || '（未填寫）')}</div></div>
      <div class="word-stat-item"><div class="word-stat-label">對應欄位</div><div class="word-stat-val" style="color:var(--teal);">${parsed.stats.matchedFieldCount} / 27 欄</div></div>
      <div class="word-stat-item"><div class="word-stat-label">擷取圖片 / 檢核</div><div class="word-stat-val">${parsed.stats.imageCount} 張圖 · ${parsed.stats.checkedCount} 項檢核</div></div>
    `;

    if (parsed.unmappedParagraphs.length > 0) {
      wordUnmappedBox.style.display = 'block';
      wordUnmappedTitle.textContent = `💡 另有 ${parsed.unmappedParagraphs.length} 段未自動歸類文字，要放到哪裡？`;
      wordUnmappedPreview.textContent = parsed.unmappedParagraphs.join('\n');
    } else {
      wordUnmappedBox.style.display = 'none';
    }

    const rows = [];
    CHAPTERS.forEach(ch => {
      ch.fields.forEach(f => {
        const val = (parsed.fields[f.key] || '').trim();
        if (val) {
          const snippet = val.length > 95 ? `${val.slice(0, 95)}…` : val;
          rows.push(`<div class="word-mapped-row"><span class="pill-tag" style="padding:1px 7px;font-size:0.72rem;margin-right:6px;">CH ${ch.num}</span><strong>${esc(f.label)}</strong><div style="color:var(--muted);margin-top:2px;">${esc(snippet)}</div></div>`);
        }
      });
      const chImgs = parsed.images[ch.id] || [];
      if (chImgs.length > 0) {
        rows.push(`<div class="word-mapped-row"><span class="pill-tag green" style="padding:1px 7px;font-size:0.72rem;margin-right:6px;">CH ${ch.num} 圖片</span><span>擷取 ${chImgs.length} 張圖片（${chImgs.map(im => esc(im.caption || im.name)).join('、')}）</span></div>`);
      }
    });
    if ((parsed.references || '').trim()) {
      const refSnip = parsed.references.length > 95 ? `${parsed.references.slice(0, 95)}…` : parsed.references;
      rows.push(`<div class="word-mapped-row"><span class="pill-tag teal" style="padding:1px 7px;font-size:0.72rem;margin-right:6px;">參考來源</span><div style="color:var(--muted);margin-top:2px;">${esc(refSnip)}</div></div>`);
    }

    wordMappedList.innerHTML = rows.length > 0
      ? rows.join('')
      : '<div style="font-size:0.86rem;color:var(--muted);padding:6px;">尚未比對到標準章節標題；確認匯入時可將上方未歸類文字一併帶入工作坊再分段整理！</div>';

    wordPreviewPanel.style.display = 'block';
    btnConfirmWordImport.disabled = false;
  }

  async function handleWordFileSelection(file) {
    if (!file) return;
    if (/\.doc$/i.test(file.name)) {
      pendingWordParsed = null;
      wordPreviewPanel.style.display = 'none';
      btnConfirmWordImport.disabled = true;
      wordParseStatus.innerHTML = '<div class="card-yellow" style="padding:10px 12px;font-size:0.86rem;">⚠️ 偵測到舊版 <code>.doc</code> 二進位格式，請先用 Microsoft Word 或 Google 文件開啟後「另存為 <strong>.docx</strong>」再上傳！</div>';
      return;
    }
    if (!window.GDDDocxImporter) {
      wordParseStatus.innerHTML = '<div style="color:#9c3828;font-weight:700;">❌ Word 解析模組未載入</div>';
      return;
    }

    wordParseStatus.innerHTML = '<div style="font-size:0.88rem;color:var(--teal);font-weight:700;">⏳ 正在瀏覽器內解析 Word（.docx）文字、表格與圖片…</div>';
    btnConfirmWordImport.disabled = true;
    try {
      const parsed = await window.GDDDocxImporter.parseDocxFile(file, CHAPTERS, CHECKLIST);
      pendingWordParsed = parsed;
      renderWordParsedPreview(parsed);
    } catch (err) {
      console.error(err);
      pendingWordParsed = null;
      wordPreviewPanel.style.display = 'none';
      wordParseStatus.innerHTML = `<div style="background:#edc6b9;border:1.5px solid #9c3828;border-radius:10px;padding:10px 12px;font-size:0.86rem;color:#233c39;">❌ 解析失敗：${esc(err.message || '請確認為標準 .docx Word 檔案')}</div>`;
    }
  }

  document.getElementById('btnWsImportWord').addEventListener('click', openWordImportModal);
  document.getElementById('btnReviewImportWord').addEventListener('click', openWordImportModal);
  document.getElementById('btnCloseWordImport').addEventListener('click', () => wordDialog.close());
  document.getElementById('btnCancelWordImport').addEventListener('click', () => wordDialog.close());

  wordDropZone.addEventListener('click', () => wordFileInput.click());
  wordDropZone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); wordFileInput.click(); }
  });
  wordDropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    wordDropZone.classList.add('dragover');
  });
  wordDropZone.addEventListener('dragleave', () => wordDropZone.classList.remove('dragover'));
  wordDropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    wordDropZone.classList.remove('dragover');
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) handleWordFileSelection(file);
  });
  wordFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) handleWordFileSelection(file);
    e.target.value = '';
  });

  btnConfirmWordImport.addEventListener('click', () => {
    if (!pendingWordParsed) return;
    const p = pendingWordParsed;
    const modeEl = wordDialog.querySelector('input[name="wordImportMode"]:checked');
    const mode = modeEl ? modeEl.value : 'overwrite';
    const unmappedDest = wordUnmappedTarget.value || 'references';
    const unmappedText = p.unmappedParagraphs.join('\n').trim();

    if (mode === 'overwrite') {
      const fresh = defaultDraft();
      // Preserve learning progress & quiz records
      fresh.learned = state.draft.learned || [];
      fresh.quizAnswered = state.draft.quizAnswered || {};
      fresh.gameTitle = p.gameTitle || '';
      fresh.team = p.team || '';
      fresh.fields = Object.assign({}, p.fields);
      fresh.references = p.references || '';
      fresh.images = JSON.parse(JSON.stringify(p.images || {}));
      fresh.checked = [...(p.checked || [])];
      state.draft = fresh;
    } else {
      if (!state.draft.gameTitle.trim() && p.gameTitle) state.draft.gameTitle = p.gameTitle;
      if (!state.draft.team.trim() && p.team) state.draft.team = p.team;
      Object.entries(p.fields).forEach(([k, v]) => {
        if (!(state.draft.fields[k] || '').trim() && v && v.trim()) {
          state.draft.fields[k] = v;
        }
      });
      if (!state.draft.references.trim() && p.references) state.draft.references = p.references;
      Object.entries(p.images || {}).forEach(([chId, imgs]) => {
        if (!state.draft.images[chId]) state.draft.images[chId] = [];
        imgs.forEach(im => {
          if (state.draft.images[chId].length < 4) state.draft.images[chId].push(im);
        });
      });
      const chkSet = new Set([...(state.draft.checked || []), ...(p.checked || [])]);
      state.draft.checked = [...chkSet];
    }

    if (unmappedText && unmappedDest !== 'skip') {
      if (unmappedDest === 'references') {
        state.draft.references = state.draft.references
          ? `${state.draft.references}\n\n【Word 未歸類文字】\n${unmappedText}`
          : unmappedText;
      } else if (unmappedDest === 'c01_pitch') {
        state.draft.fields.c01_pitch = state.draft.fields.c01_pitch
          ? `${state.draft.fields.c01_pitch}\n${unmappedText}`
          : unmappedText;
      }
    }

    saveDraft();
    wordDialog.close();
    const firstPopulatedCh = CHAPTERS.find(c => c.fields.some(f => (state.draft.fields[f.key] || '').trim()));
    navigate('workshop', (firstPopulatedCh && firstPopulatedCh.id) || 'concept');
    showToast(`📘 已匯入 Word《${state.draft.gameTitle || '企劃書'}》（對應 ${p.stats.matchedFieldCount} 欄位、${p.stats.imageCount} 張圖）！`);
  });

  document.getElementById('btnResetAll').addEventListener('click', () => {
    if (!confirm('確定要清空本機所有企劃書內容、圖片與學習紀錄嗎？此操作無法復原。')) return;
    state.draft = defaultDraft();
    saveDraft();
    renderAll();
    showToast('已清空本機企劃書與學習紀錄');
  });

  document.getElementById('btnOpenStorageInfo').addEventListener('click', () => document.getElementById('storageDialog').showModal());
  document.getElementById('btnCloseStorageInfo').addEventListener('click', () => document.getElementById('storageDialog').close());

  // Bootstrap
  parseHash();
  renderAll();
})();
