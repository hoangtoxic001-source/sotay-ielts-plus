/* ==========================================================================
   SỔ TAY IELTS PLUS v2.0 • CORE APPLICATION ENGINE (TRÌNH ĐỘ A1 → A1+)
   - Multi-Topic State Manager (School & Education + Changing Plans)
   - Stationery Bento Dashboard & 7-Day Roadmap
   - 3D Flashcards + Spaced Repetition + Starred & Mistake Notebook
   - 6 Interactive Mini-Games (Speed, Match, Scramble, Sentence Builder, Paraphrase, Audio)
   - Expanded Question Hub (84+50 MCQ Bank, Active Cloze, 7-Day IELTS Readings)
   - Lexical Field Explorer, Paraphrase Dictionary & JSON/CSV Backup
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'sotay_ielts_plus_v2_a1plus';

  const DAILY_MISSIONS = [
    { id: 'm_fc',     icon: '🃏', label: 'Ôn tập hoặc đánh dấu thuộc 5 thẻ từ vựng', reward: 5 },
    { id: 'm_game',   icon: '🎮', label: 'Chơi 1 ván Mini Game từ vựng / xếp chữ', reward: 5 },
    { id: 'm_quiz',   icon: '📝', label: 'Trả lời đúng 5 câu hỏi Từ vựng & Giới từ A1+', reward: 5 },
    { id: 'm_read',   icon: '📖', label: 'Hoàn thành 1 bài đọc IELTS 7 ngày', reward: 5 },
    { id: 'm_listen', icon: '🎧', label: 'Luyện 1 bài Nghe hội thoại, Biểu mẫu hoặc Bắt bẫy', reward: 5 }
  ];

  const QUOTES = [
    { en: 'Small daily steps build unstoppable IELTS confidence.', vi: 'Từng bước nhỏ mỗi ngày tạo nên sự tự tin IELTS vững chắc.' },
    { en: 'Learn collocations in chunks, not isolated words.', vi: 'Học theo cụm từ tự nhiên giúp bạn nhớ lâu và không bị ngợp.' },
    { en: 'Every listening replay sharpens your ear a little more.', vi: 'Mỗi lần nghe lại giúp đôi tai bạn nhạy bén thêm một chút.' },
    { en: 'Mistakes today are your easiest points on exam day.', vi: 'Lỗi sai hôm nay chính là điểm số chắc chắn nhất vào ngày thi.' }
  ];

  const state = {
    learnerName: 'Hoàng',
    topic: 'school', // Mặc định mở chủ đề School mới
    hearts: 0,
    streak: 1,
    lastVisitDate: '',
    sfx: true,
    learnedIds: [],
    starredIds: [],
    customWords: [],
    questionResults: {}, // { qId: true / false }
    mistakeQuestionIds: [],
    completedDialogues: [],
    completedForms: [],
    completedTraps: [],
    completedReadings: [],
    dictationBest: {},
    missionsDone: {},
    missionDate: '',
    bestGameScore: 0,
    fcReviewedToday: 0,
    quizRightToday: 0
  };

  window.AppState = state;

  /* ------------------------------------------------------------------------
      UTILITIES & DATA ACCESSORS
     ------------------------------------------------------------------------ */
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[.,!?;:'"()\-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function toast(msg, tone = 'mint') {
    const box = document.getElementById('toast-container');
    if (!box) return;
    const palette = {
      mint: 'bg-[#1B6542] text-white border-ink',
      coral: 'bg-[#B23A1D] text-white border-ink',
      butter: 'bg-[#FEF7DC] text-ink border-ink',
      sky: 'bg-[#185899] text-white border-ink'
    };
    const el = document.createElement('div');
    el.className = `px-4 py-2.5 rounded-2xl border-[1.5px] shadow-[0_3px_0_#25283D] text-xs sm:text-sm font-extrabold animate-pop ${palette[tone] || palette.mint}`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 2900);
  }

  window.AppUI = { toast };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        Object.assign(state, parsed);
      }
    } catch (e) {
      // ignore corrupted storage
    }
    const td = todayStr();
    if (state.lastVisitDate && state.lastVisitDate !== td) {
      const prev = new Date(state.lastVisitDate);
      const cur = new Date(td);
      const diffDays = Math.round((cur - prev) / 86400000);
      if (diffDays === 1) state.streak = (state.streak || 1) + 1;
      else if (diffDays > 1) state.streak = 1;
    }
    state.lastVisitDate = td;
    if (state.missionDate !== td) {
      state.missionDate = td;
      state.missionsDone = {};
      state.fcReviewedToday = 0;
      state.quizRightToday = 0;
    }
    window.AudioStudio.setSfx(state.sfx !== false);
    saveState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore quota error
    }
  }

  function getAllFields() {
    const s = window.SCHOOL_FIELDS || [];
    const p = window.PLANS_FIELDS || [];
    if (state.topic === 'school') return s;
    if (state.topic === 'plans') return p;
    return [...s, ...p];
  }

  function getFieldMeta(fieldId) {
    const all = [...(window.SCHOOL_FIELDS || []), ...(window.PLANS_FIELDS || [])];
    return all.find(f => f.id === fieldId) || all[0] || { id: 'default', name: 'Từ vựng', icon: '📌', bg: '#EFEBFD', border: '#D4CAFA', text: '#4A35A8' };
  }

  function renderArtSvg(artKey) {
    const allArts = { ...(window.PLANS_SVG_ARTS || {}), ...(window.SCHOOL_SVG_ARTS || {}) };
    return allArts[artKey] || (window.SCHOOL_SVG_ARTS && window.SCHOOL_SVG_ARTS.sch_places) || '';
  }

  function getAllVocab() {
    const base = [
      ...(window.SCHOOL_VOCAB || []),
      ...(window.PLANS_VOCAB || []),
      ...(state.customWords || [])
    ];
    if (state.topic === 'school') return base.filter(v => v.topic === 'school');
    if (state.topic === 'plans') return base.filter(v => v.topic === 'plans');
    return base;
  }

  function getAllQuestions() {
    const base = [
      ...(window.SCHOOL_QUESTIONS || []),
      ...(window.PLANS_QUESTIONS || [])
    ];
    if (state.topic === 'school') return base.filter(q => q.topic === 'school');
    if (state.topic === 'plans') return base.filter(q => q.topic === 'plans');
    return base;
  }

  function getAllParaphrases() {
    const base = [
      ...(window.SCHOOL_PARAPHRASES || []),
      ...(window.PLANS_PARAPHRASES || [])
    ];
    if (state.topic === 'school') return base.filter(p => p.topic === 'school');
    if (state.topic === 'plans') return base.filter(p => p.topic === 'plans');
    return base;
  }

  function getAllBuilders() {
    const base = [
      ...(window.SCHOOL_SENTENCE_BUILDERS || []),
      ...(window.PLANS_SENTENCE_BUILDERS || [])
    ];
    if (state.topic === 'school') return base.filter(b => b.topic === 'school');
    if (state.topic === 'plans') return base.filter(b => b.topic === 'plans');
    return base;
  }

  function rewardHearts(amount, message) {
    state.hearts = (state.hearts || 0) + amount;
    saveState();
    updateHeaderBadges();
    if (message) toast(`${message} (+${amount} ♡)`, 'mint');
  }

  function completeMission(missionId) {
    if (!state.missionsDone[missionId]) {
      state.missionsDone[missionId] = true;
      const m = DAILY_MISSIONS.find(x => x.id === missionId);
      state.hearts = (state.hearts || 0) + (m ? m.reward : 5);
      saveState();
      updateHeaderBadges();
      if (m) toast(`🎯 Hoàn thành nhiệm vụ: ${m.label} (+${m.reward} ♡)`, 'mint');
      if (activeTab === 'today') renderChecklist();
    }
  }

  function recordHighscore(score) {
    if (score > (state.bestGameScore || 0)) {
      state.bestGameScore = score;
      saveState();
      const el = document.getElementById('games-global-best');
      if (el) el.textContent = state.bestGameScore;
    }
  }

  window.AppActions = {
    save: saveState,
    getAllVocab,
    rewardHearts,
    completeMission,
    refreshDashboard: () => {
      updateHeaderBadges();
      if (activeTab === 'today') renderDashboard();
    }
  };

  /* ------------------------------------------------------------------------
     HEADER & TAB NAVIGATION
     ------------------------------------------------------------------------ */
  let activeTab = 'today';

  function updateHeaderBadges() {
    document.getElementById('header-greeting').textContent = `Chào ${state.learnerName || 'Hoàng'}`;
    document.getElementById('header-hearts').textContent = state.hearts || 0;
    document.getElementById('header-streak').textContent = state.streak || 1;
    document.getElementById('sfx-toggle-btn').textContent = state.sfx !== false ? '🔔' : '🔕';
    const switcher = document.getElementById('topic-switcher');
    if (switcher && switcher.value !== state.topic) switcher.value = state.topic;

    const totalWords = getAllVocab().length;
    const topicLabel = state.topic === 'school'
      ? `Chủ đề School (${totalWords} từ • A1+)`
      : state.topic === 'plans'
        ? `Changing Plans (${totalWords} từ • A1+)`
        : `Tổng hợp 2 chủ đề (${totalWords} từ • A1+)`;
    document.getElementById('header-subtitle').textContent = topicLabel;
  }

  function populateFieldDropdowns() {
    const fields = getAllFields();
    const optsHtml = `<option value="all">🌿 Tất cả nhánh từ (${fields.length})</option>` +
      fields.map(f => `<option value="${esc(f.id)}">${esc(f.icon)} ${esc(f.name)}</option>`).join('');

    ['fc-filter-field', 'sq-field', 'bank-filter-field'].forEach(id => {
      const sel = document.getElementById(id);
      if (sel) sel.innerHTML = optsHtml;
    });

    const addSel = document.getElementById('add-word-field-select');
    if (addSel) {
      const allF = [...(window.SCHOOL_FIELDS || []), ...(window.PLANS_FIELDS || [])];
      addSel.innerHTML = allF.map(f => `<option value="${esc(f.id)}">${esc(f.icon)} ${esc(f.name)}</option>`).join('');
    }
  }

  function switchTab(tabId) {
    activeTab = tabId;
    window.AudioStudio.stopAll();
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
    const panel = document.getElementById(`tab-${tabId}`);
    if (panel) panel.classList.remove('hidden');

    document.querySelectorAll('.nav-tab').forEach(btn => {
      const on = btn.dataset.tab === tabId;
      btn.className = `nav-tab px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 ${
        on ? 'bg-[#FEF7DC] text-ink border-[1.5px] border-ink shadow-[0_2px_0_#25283D]' : 'text-ink/75 hover:text-ink hover:bg-white/60'
      }`;
    });

    document.querySelectorAll('.nav-tab-mobile').forEach(btn => {
      const on = btn.dataset.tab === tabId;
      btn.className = `nav-tab-mobile py-1.5 rounded-xl flex flex-col items-center justify-center text-[10px] font-extrabold transition ${
        on ? 'bg-butterSoft text-ink border border-ink' : 'text-muted'
      }`;
    });

    if (tabId === 'today') renderDashboard();
    if (tabId === 'flashcards') { applyFcFilters(); renderFlashcard(); }
    if (tabId === 'games') switchGame(activeGame);
    if (tabId === 'questions') switchQuestionSubTab(activeQSubTab);
    if (tabId === 'listening') window.ListeningLab.refresh();
    if (tabId === 'bank') renderBank();
  }

  /* ------------------------------------------------------------------------
     TAB 1: DASHBOARD (HÔM NAY)
     ------------------------------------------------------------------------ */
  let wotdItem = null;
  let quick3Items = [];

  function renderDashboard() {
    updateHeaderBadges();
    const vocab = getAllVocab();
    const questions = getAllQuestions();
    const dialogues = state.topic === 'school'
      ? (window.SCHOOL_DIALOGUES || [])
      : state.topic === 'plans'
        ? (window.PLANS_DIALOGUES || [])
        : [...(window.SCHOOL_DIALOGUES || []), ...(window.PLANS_DIALOGUES || [])];
    const formsCount = state.topic === 'plans' ? 0 : (window.LISTENING_FORMS || []).length;

    const learnedCount = vocab.filter(v => state.learnedIds.includes(v.id)).length;
    const starredCount = vocab.filter(v => state.starredIds.includes(v.id)).length;
    const unlearnedCount = vocab.length - learnedCount;

    const qCorrectCount = questions.filter(q => state.questionResults[q.id] === true).length;
    const qWrongCount = questions.filter(q => state.questionResults[q.id] === false).length;

    const listenDone = dialogues.filter(d => state.completedDialogues.includes(d.id)).length +
      (state.topic === 'plans' ? 0 : (state.completedForms || []).length);
    const listenTotal = dialogues.length + formsCount;

    const vPct = vocab.length ? Math.round((learnedCount / vocab.length) * 100) : 0;
    const qPct = questions.length ? Math.round((qCorrectCount / questions.length) * 100) : 0;
    const lPct = listenTotal ? Math.round((listenDone / listenTotal) * 100) : 0;
    const overall = Math.round((vPct + qPct + lPct) / 3);

    // Hero Texts
    const pill = document.getElementById('dash-topic-pill');
    const title = document.getElementById('dash-hero-title');
    const desc = document.getElementById('dash-hero-desc');
    if (state.topic === 'school') {
      pill.textContent = '🏫 Chủ đề School • Chuẩn trình độ A1 → A1+';
      title.textContent = 'Lộ trình 7 Ngày Từ vựng, Đọc & Nghe Chủ đề Trường Học';
      desc.textContent = 'Toàn bộ câu hỏi, 6 mini-game và 4 chế độ luyện nghe đều được tinh chỉnh vừa sức A1+ (câu ngắn gọn, có gợi ý tiếng Việt, không bị ngợp).';
    } else if (state.topic === 'plans') {
      pill.textContent = '📅 Chủ đề Changing Plans • Trình độ A1 → A1+';
      title.textContent = 'Ôn tập Từ vựng & Hội thoại Chủ đề Thay Đổi Kế Hoạch';
      desc.textContent = 'Kết hợp 8 nhánh từ vựng, collocations giao tiếp tự nhiên và các bài hội thoại xử lý tình huống đổi lịch.';
    } else {
      pill.textContent = '📚 Tổng hợp 2 Chủ đề • IELTS Foundation A1+';
      title.textContent = 'Sổ tay Tổng hợp: School & Changing Plans';
      desc.textContent = 'Ôn luyện chéo toàn bộ kho từ vựng, câu hỏi trắc nghiệm và bài nghe của cả 2 chủ đề ở mức độ A1+ nhẹ nhàng.';
    }

    document.getElementById('dash-overall-pct').textContent = `${overall}%`;
    document.getElementById('dash-vocab-stat').textContent = `${learnedCount} / ${vocab.length} từ (${vPct}%)`;
    document.getElementById('dash-vocab-bar').style.width = `${vPct}%`;
    document.getElementById('dash-quiz-stat').textContent = `${qCorrectCount} / ${questions.length} câu (${qPct}%)`;
    document.getElementById('dash-quiz-bar').style.width = `${qPct}%`;
    document.getElementById('dash-listen-stat').textContent = `${listenDone} / ${listenTotal} bài (${lPct}%)`;
    document.getElementById('dash-listen-bar').style.width = `${lPct}%`;

    // 4 Tiles
    document.getElementById('tile-starred-count').textContent = starredCount || unlearnedCount;
    document.getElementById('tile-new-count').textContent = unlearnedCount;
    document.getElementById('tile-mistake-count').textContent = qWrongCount;
    document.getElementById('tile-best-score').textContent = state.bestGameScore || 0;

    // Calendar Widget
    const now = new Date();
    const weekdays = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    document.getElementById('cal-month').textContent = `THÁNG ${now.getMonth() + 1}`;
    document.getElementById('cal-day-num').textContent = now.getDate();
    document.getElementById('cal-weekday').textContent = weekdays[now.getDay()];
    const qObj = QUOTES[now.getDate() % QUOTES.length];
    document.getElementById('cal-quote-en').textContent = `"${qObj.en}"`;
    document.getElementById('cal-quote-vi').textContent = qObj.vi;

    // 7-Day Roadmap (for School & All)
    const rmCard = document.getElementById('roadmap-strip-card');
    if (state.topic === 'plans') {
      rmCard.classList.add('hidden');
    } else {
      rmCard.classList.remove('hidden');
      const rmGrid = document.getElementById('dash-roadmap-grid');
      rmGrid.innerHTML = (window.SCHOOL_ROADMAP || []).map((r, idx) => {
        const rdDone = (state.completedReadings || []).includes(`sr${idx + 1}`);
        return `
          <div class="p-3 rounded-2xl bg-canvas border-[1.5px] border-ink/20 flex flex-col justify-between space-y-2">
            <div>
              <div class="flex items-center justify-between text-[11px] font-black">
                <span class="text-lavenderDeep">${esc(r.icon)} ${esc(r.day)}</span>
                ${rdDone ? '<span class="text-mintDeep">✓ Đã đọc</span>' : ''}
              </div>
              <div class="font-display font-black text-xs text-ink mt-1 leading-snug">${esc(r.vi)}</div>
              <div class="text-[10px] text-muted mt-0.5">${esc(r.grammar)}</div>
            </div>
            <div class="flex flex-wrap gap-1 pt-1">
              <button type="button" data-rm-fc="${esc(r.day)}" class="px-2 py-0.5 rounded-lg bg-white border border-ink/20 text-[10px] font-extrabold hover:bg-butterSoft">🃏 Từ</button>
              <button type="button" data-rm-rd="${idx}" class="px-2 py-0.5 rounded-lg bg-skySoft text-skyDeep text-[10px] font-extrabold hover:opacity-85">📖 Đọc</button>
              <button type="button" data-rm-ls="${esc(r.day)}" class="px-2 py-0.5 rounded-lg bg-lavenderSoft text-lavenderDeep text-[10px] font-extrabold hover:opacity-85">🎧 Nghe</button>
            </div>
          </div>`;
      }).join('');

      rmGrid.querySelectorAll('[data-rm-fc]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.getElementById('fc-filter-day').value = btn.dataset.rmFc;
          switchTab('flashcards');
        });
      });
      rmGrid.querySelectorAll('[data-rm-rd]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeReadingIdx = Number(btn.dataset.rmRd);
          activeQSubTab = 'reading';
          switchTab('questions');
        });
      });
      rmGrid.querySelectorAll('[data-rm-ls]').forEach(btn => {
        btn.addEventListener('click', () => {
          switchTab('listening');
          window.ListeningLab.openDayListening(btn.dataset.rmLs);
        });
      });
    }

    // Word of the Day
    if (!wotdItem || !vocab.some(v => v.id === wotdItem.id)) {
      wotdItem = vocab[Math.floor(Math.random() * vocab.length)];
    }
    renderWotd();
    renderChecklist();
    if (!quick3Items.length || !quick3Items.every(it => vocab.some(v => v.id === it.id))) {
      pickQuick3();
    }
    renderQuick3();
    renderLexicalFieldsProgress(vocab);
  }

  function renderWotd() {
    if (!wotdItem) return;
    const f = getFieldMeta(wotdItem.field);
    document.getElementById('wotd-field-badge').textContent = `${f.icon} ${f.name}`;
    document.getElementById('wotd-pos-badge').textContent = wotdItem.pos;
    document.getElementById('wotd-svg').innerHTML = renderArtSvg(wotdItem.art || f.art);
    document.getElementById('wotd-term').textContent = wotdItem.term;
    document.getElementById('wotd-ipa').textContent = wotdItem.ipa;
    document.getElementById('wotd-vi').textContent = wotdItem.vi;
    document.getElementById('wotd-example').textContent = wotdItem.example;
    document.getElementById('wotd-example-vi').textContent = wotdItem.exampleVi;
    document.getElementById('wotd-tip').textContent = `💡 ${wotdItem.tip}`;
  }

  function renderChecklist() {
    const list = document.getElementById('daily-checklist-list');
    const doneCount = DAILY_MISSIONS.filter(m => state.missionsDone[m.id]).length;
    document.getElementById('checklist-progress-badge').textContent = `${doneCount}/${DAILY_MISSIONS.length}`;

    list.innerHTML = DAILY_MISSIONS.map(m => {
      const done = !!state.missionsDone[m.id];
      return `
        <button type="button" data-mission="${m.id}" class="w-full p-2.5 rounded-xl border-[1.5px] text-left flex items-center gap-2.5 transition ${
          done ? 'bg-mintSoft/80 border-mint text-mintDeep' : 'bg-white/90 border-ink/20 hover:border-ink text-ink'
        }">
          <span class="w-5 h-5 rounded-md border-[1.5px] border-ink flex items-center justify-center text-xs font-black ${done ? 'bg-mint text-white' : 'bg-canvas'}">${done ? '✓' : ''}</span>
          <span class="text-base">${m.icon}</span>
          <span class="flex-1 text-xs font-bold ${done ? 'line-through opacity-80' : ''}">${esc(m.label)}</span>
          <span class="text-[11px] font-black text-roseDeep">+${m.reward}♡</span>
        </button>`;
    }).join('');

    list.querySelectorAll('[data-mission]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.mission;
        if (state.missionsDone[id]) {
          delete state.missionsDone[id];
          saveState();
          renderChecklist();
        } else {
          completeMission(id);
        }
      });
    });
  }

  function pickQuick3() {
    const pool = [...getAllVocab()].sort(() => Math.random() - 0.5);
    quick3Items = pool.slice(0, 3);
  }

  function renderQuick3() {
    const grid = document.getElementById('quick3-grid');
    const bgs = ['bg-[#FEF7DC]', 'bg-[#FCE8F1]', 'bg-[#E5F1FD]'];
    grid.innerHTML = quick3Items.map((it, idx) => `
      <div data-q3="${idx}" class="mini-flip-card p-3 rounded-2xl border-[1.5px] border-ink ${bgs[idx % 3]} cursor-pointer text-center flex flex-col justify-between min-h-[116px]">
        <div class="q3-front space-y-1 my-auto">
          <div class="font-display font-black text-sm text-ink leading-snug">${esc(it.term)}</div>
          <div class="text-[11px] font-mono-ipa text-muted">${esc(it.ipa)}</div>
          <div class="text-[10px] font-bold text-ink/60 pt-1">chạm xem nghĩa</div>
        </div>
        <div class="q3-back hidden space-y-1 my-auto">
          <div class="font-display font-black text-xs sm:text-sm text-mintDeep leading-snug">${esc(it.vi)}</div>
          <div class="text-[10px] font-bold text-ink/75">${esc(it.day)}</div>
        </div>
      </div>`).join('');

    grid.querySelectorAll('[data-q3]').forEach(card => {
      card.addEventListener('click', () => {
        const it = quick3Items[Number(card.dataset.q3)];
        card.querySelector('.q3-front').classList.toggle('hidden');
        card.querySelector('.q3-back').classList.toggle('hidden');
        window.AudioStudio.playSfx('flip');
        if (it) window.AudioStudio.speak(it.term);
      });
    });
  }

  function renderLexicalFieldsProgress(vocab) {
    const fields = getAllFields();
    const grid = document.getElementById('dash-fields-grid');
    grid.innerHTML = fields.map(f => {
      const items = vocab.filter(v => v.field === f.id);
      const done = items.filter(v => state.learnedIds.includes(v.id)).length;
      const pct = items.length ? Math.round((done / items.length) * 100) : 0;
      return `
        <button type="button" data-open-field="${esc(f.id)}" class="p-3.5 rounded-2xl border-[1.5px] border-ink/25 hover:border-ink bg-white text-left transition space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="font-display font-black text-xs sm:text-sm text-ink">${esc(f.icon)} ${esc(f.name)}</span>
            <span class="text-xs font-black" style="color:${f.text}">${done}/${items.length}</span>
          </div>
          <div class="w-full h-2 rounded-full bg-canvas overflow-hidden border border-ink/10">
            <div class="h-full rounded-full transition-all duration-500" style="width:${pct}%; background:${f.text}"></div>
          </div>
        </button>`;
    }).join('');

    grid.querySelectorAll('[data-open-field]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('fc-filter-field').value = btn.dataset.openField;
        document.getElementById('fc-filter-day').value = 'all';
        document.getElementById('fc-filter-status').value = 'all';
        switchTab('flashcards');
      });
    });
  }

  /* ------------------------------------------------------------------------
     TAB 2: 3D FLASHCARDS & SPACED REPETITION
     ------------------------------------------------------------------------ */
  let fcDeck = [];
  let fcIdx = 0;

  function applyFcFilters() {
    const dayVal = document.getElementById('fc-filter-day').value;
    const typeVal = document.getElementById('fc-filter-type').value;
    const fieldVal = document.getElementById('fc-filter-field').value;
    const statusVal = document.getElementById('fc-filter-status').value;

    fcDeck = getAllVocab().filter(v => {
      if (dayVal !== 'all' && !(v.day || '').includes(dayVal)) return false;
      if (typeVal !== 'all' && v.type !== typeVal) return false;
      if (fieldVal !== 'all' && v.field !== fieldVal) return false;
      if (statusVal === 'learned' && !state.learnedIds.includes(v.id)) return false;
      if (statusVal === 'unlearned' && state.learnedIds.includes(v.id)) return false;
      if (statusVal === 'starred' && !state.starredIds.includes(v.id)) return false;
      return true;
    });
    fcIdx = 0;
  }

  function renderFlashcard() {
    const emptyBox = document.getElementById('fc-empty-box');
    const stage = document.getElementById('fc-stage');
    if (!fcDeck.length) {
      emptyBox.classList.remove('hidden');
      stage.classList.add('hidden');
      return;
    }
    emptyBox.classList.add('hidden');
    stage.classList.remove('hidden');

    if (fcIdx >= fcDeck.length) fcIdx = 0;
    if (fcIdx < 0) fcIdx = fcDeck.length - 1;

    const item = fcDeck[fcIdx];
    const f = getFieldMeta(item.field);
    const isKnown = state.learnedIds.includes(item.id);
    const isStar = state.starredIds.includes(item.id);

    document.getElementById('fc-card-inner').classList.remove('is-flipped');
    document.getElementById('fc-counter').textContent = `${fcIdx + 1} / ${fcDeck.length}`;
    document.getElementById('fc-topic-tag').textContent = item.topic === 'school' ? '🏫 School A1+' : '📅 Changing Plans A1+';

    const stPill = document.getElementById('fc-status-pill');
    stPill.textContent = isKnown ? '✓ Đã thuộc' : isStar ? '⭐ Cần ôn kỹ' : '🌱 Đang học';
    stPill.className = `px-3 py-1 rounded-full text-xs font-extrabold ${
      isKnown ? 'bg-mintSoft text-mintDeep' : isStar ? 'bg-butterSoft text-butterDeep' : 'bg-lavenderSoft text-lavenderDeep'
    }`;

    const starBtn = document.getElementById('fc-star-btn');
    starBtn.textContent = isStar ? '★' : '☆';
    starBtn.className = `w-9 h-9 rounded-xl border-[1.5px] border-ink flex items-center justify-center text-base transition ${
      isStar ? 'bg-butter text-ink' : 'bg-white text-muted hover:bg-butterSoft'
    }`;

    const typePill = document.getElementById('fc-type-pill');
    typePill.textContent = item.type === 'collocation' ? '🔗 Collocation' : '🔑 Key Word';
    typePill.className = `px-3 py-1 rounded-full text-xs font-extrabold ${
      item.type === 'collocation' ? 'bg-mintSoft text-mintDeep' : 'bg-skySoft text-skyDeep'
    }`;

    const fieldPill = document.getElementById('fc-field-pill');
    fieldPill.textContent = `${f.icon} ${f.name}`;
    fieldPill.style.backgroundColor = f.bg;
    fieldPill.style.borderColor = f.border;
    fieldPill.style.color = f.text;

    document.getElementById('fc-day-pill').textContent = item.day || 'A1+';
    document.getElementById('fc-svg-box').innerHTML = renderArtSvg(item.art || f.art);
    document.getElementById('fc-term').textContent = item.term;
    document.getElementById('fc-pos-ipa').textContent = `${item.pos} • ${item.ipa}`;

    // Back side
    document.getElementById('fc-vi').textContent = item.vi;
    document.getElementById('fc-back-term').textContent = `${item.term} (${item.ipa})`;
    document.getElementById('fc-related-list').innerHTML = (item.related || []).map(r =>
      `<span class="px-2.5 py-1 rounded-lg bg-lavenderSoft text-lavenderDeep text-xs font-bold">${esc(r)}</span>`
    ).join('');
    document.getElementById('fc-example-en').textContent = item.example;
    document.getElementById('fc-example-vi').textContent = item.exampleVi;
    document.getElementById('fc-tip').textContent = item.tip;

    if (document.getElementById('fc-autospeak').checked) {
      window.AudioStudio.speak(item.term);
    }
  }

  function markCardStatus(mode) {
    if (!fcDeck.length) return;
    const item = fcDeck[fcIdx];
    if (mode === 'known') {
      if (!state.learnedIds.includes(item.id)) state.learnedIds.push(item.id);
      state.starredIds = state.starredIds.filter(x => x !== item.id);
      window.AudioStudio.playSfx('correct');
    } else if (mode === 'star') {
      if (!state.starredIds.includes(item.id)) state.starredIds.push(item.id);
      state.learnedIds = state.learnedIds.filter(x => x !== item.id);
    } else {
      state.learnedIds = state.learnedIds.filter(x => x !== item.id);
    }
    state.fcReviewedToday = (state.fcReviewedToday || 0) + 1;
    if (state.fcReviewedToday >= 5) completeMission('m_fc');
    saveState();
    updateHeaderBadges();
    fcIdx = (fcIdx + 1) % fcDeck.length;
    renderFlashcard();
  }

  /* ------------------------------------------------------------------------
     TAB 3: 6 INTERACTIVE MINI-GAMES (CALIBRATED FOR A1 → A1+)
     ------------------------------------------------------------------------ */
  let activeGame = 'speed';

  function switchGame(gameId) {
    activeGame = gameId;
    stopSprintTimer();
    stopMatchTimer();
    document.querySelectorAll('.game-panel').forEach(p => p.classList.add('hidden'));
    const panel = document.getElementById(`game-panel-${gameId}`);
    if (panel) panel.classList.remove('hidden');

    document.querySelectorAll('.game-tab-btn').forEach(btn => {
      const on = btn.dataset.game === gameId;
      btn.className = `game-tab-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition ${
        on ? 'bg-ink text-white shadow-sm' : 'bg-canvas text-ink border border-ink/15 hover:bg-butterSoft'
      }`;
    });

    document.getElementById('games-global-best').textContent = state.bestGameScore || 0;

    if (gameId === 'speed') nextSpeedQuestion();
    if (gameId === 'match') startMatchGame();
    if (gameId === 'scramble') nextScrambleWord();
    if (gameId === 'builder') renderBuilderRound();
    if (gameId === 'paraphrase') nextParaphraseRound();
    if (gameId === 'audio') nextAudioGameRound();
  }

  // --- GAME 1: SPEED QUIZ ---
  let sqScore = 0;
  let sqStreak = 0;
  let sqCurrent = null;
  let sqSprintSec = 0;
  let sqSprintInterval = null;

  function stopSprintTimer() {
    if (sqSprintInterval) clearInterval(sqSprintInterval);
    sqSprintInterval = null;
    const pill = document.getElementById('sq-timer-pill');
    if (pill) pill.classList.add('hidden');
  }

  function startSprint60s() {
    stopSprintTimer();
    sqScore = 0;
    sqStreak = 0;
    sqSprintSec = 60;
    document.getElementById('sq-score').textContent = '0';
    document.getElementById('sq-streak').textContent = '0';
    const pill = document.getElementById('sq-timer-pill');
    pill.classList.remove('hidden');
    pill.textContent = '⏱️ 60s';
    nextSpeedQuestion();

    sqSprintInterval = setInterval(() => {
      sqSprintSec--;
      pill.textContent = `⏱️ ${sqSprintSec}s`;
      if (sqSprintSec <= 0) {
        stopSprintTimer();
        toast(`⏱️ Hết 60 giây! Bạn ghi được ${sqScore} điểm!`, 'butter');
        recordHighscore(sqScore);
        completeMission('m_game');
      }
    }, 1000);
  }

  function nextSpeedQuestion() {
    const fieldVal = document.getElementById('sq-field').value;
    let pool = getAllVocab().filter(v => fieldVal === 'all' || v.field === fieldVal);
    if (pool.length < 4) pool = getAllVocab();
    sqCurrent = pool[Math.floor(Math.random() * pool.length)];

    const dirSetting = document.getElementById('sq-direction').value;
    const mode = dirSetting === 'mixed' ? (Math.random() < 0.6 ? 'en-vi' : 'vi-en') : dirSetting;

    document.getElementById('sq-feedback').classList.add('hidden');
    document.getElementById('sq-badge').textContent = mode === 'en-vi' ? '🇬🇧 Chọn nghĩa tiếng Việt' : '🇻🇳 Chọn từ tiếng Anh đúng';
    document.getElementById('sq-prompt').textContent = mode === 'en-vi' ? `"${sqCurrent.term}" có nghĩa là gì?` : `Từ nào mang nghĩa: "${sqCurrent.vi}"?`;
    document.getElementById('sq-meta').textContent = mode === 'en-vi' ? `${sqCurrent.pos} • ${sqCurrent.ipa}` : `Nhánh: ${getFieldMeta(sqCurrent.field).name}`;

    const distractors = pool.filter(v => v.id !== sqCurrent.id).sort(() => Math.random() - 0.5).slice(0, 3);
    const choices = [sqCurrent, ...distractors].sort(() => Math.random() - 0.5);

    const optBox = document.getElementById('sq-options');
    optBox.innerHTML = choices.map(c => `
      <button type="button" data-sq-id="${esc(c.id)}" class="btn-tactile p-3.5 rounded-2xl bg-white text-left text-xs sm:text-sm font-extrabold text-ink hover:bg-butterSoft/60">
        ${esc(mode === 'en-vi' ? c.vi : c.term)}
      </button>`).join('');

    optBox.querySelectorAll('[data-sq-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pickedId = btn.dataset.sqId;
        const ok = pickedId === sqCurrent.id;
        optBox.querySelectorAll('button').forEach(b => {
          b.disabled = true;
          if (b.dataset.sqId === sqCurrent.id) b.classList.add('!bg-mintSoft', '!border-mint', '!text-mintDeep');
          else if (b === btn && !ok) b.classList.add('!bg-coralSoft', '!border-coral', '!text-coralDeep');
        });

        if (ok) {
          sqStreak++;
          sqScore += 10 + Math.min(20, sqStreak * 2);
          window.AudioStudio.playSfx('correct');
          recordHighscore(sqScore);
          if (sqStreak === 3) completeMission('m_game');
          if (sqSprintInterval) {
            setTimeout(nextSpeedQuestion, 380);
          }
        } else {
          sqStreak = 0;
          window.AudioStudio.playSfx('wrong');
        }

        document.getElementById('sq-score').textContent = sqScore;
        document.getElementById('sq-streak').textContent = sqStreak;

        if (!sqSprintInterval) {
          const fb = document.getElementById('sq-feedback');
          fb.classList.remove('hidden');
          fb.className = `rounded-2xl p-4 space-y-2 animate-pop border-[1.5px] ${ok ? 'bg-mintSoft border-mint' : 'bg-coralSoft border-coral'}`;
          document.getElementById('sq-fb-title').textContent = ok ? '🎉 Chính xác!' : `✕ Đáp án đúng: ${sqCurrent.term} = ${sqCurrent.vi}`;
          document.getElementById('sq-fb-tip').textContent = `💡 ${sqCurrent.tip}`;
        }
      });
    });
  }

  // --- GAME 2: MATCHING BOARD ---
  let mmPairs = [];
  let mmLeftPick = null;
  let mmRightPick = null;
  let mmMatchedIds = [];
  let mmMoves = 0;
  let mmSeconds = 0;
  let mmTimer = null;

  function stopMatchTimer() {
    if (mmTimer) clearInterval(mmTimer);
    mmTimer = null;
  }

  function startMatchGame() {
    stopMatchTimer();
    const count = Number(document.getElementById('mm-size').value) || 6;
    const pool = [...getAllVocab()].sort(() => Math.random() - 0.5);
    mmPairs = pool.slice(0, count);
    mmLeftPick = null;
    mmRightPick = null;
    mmMatchedIds = [];
    mmMoves = 0;
    mmSeconds = 0;

    document.getElementById('mm-moves').textContent = '0';
    document.getElementById('mm-found').textContent = '0';
    document.getElementById('mm-total').textContent = String(mmPairs.length);
    document.getElementById('mm-timer').textContent = '00:00';
    document.getElementById('mm-win-box').classList.add('hidden');

    const leftItems = [...mmPairs].sort(() => Math.random() - 0.5);
    const rightItems = [...mmPairs].sort(() => Math.random() - 0.5);

    document.getElementById('mm-left').innerHTML = leftItems.map(it =>
      `<button type="button" data-mml="${esc(it.id)}" class="w-full p-3 rounded-xl border-[1.5px] border-ink/30 bg-white text-left text-xs sm:text-sm font-extrabold text-ink transition hover:bg-skySoft/50">${esc(it.term)}</button>`
    ).join('');

    document.getElementById('mm-right').innerHTML = rightItems.map(it =>
      `<button type="button" data-mmr="${esc(it.id)}" class="w-full p-3 rounded-xl border-[1.5px] border-ink/30 bg-white text-left text-xs sm:text-sm font-bold text-ink transition hover:bg-butterSoft/60">${esc(it.vi)}</button>`
    ).join('');

    mmTimer = setInterval(() => {
      mmSeconds++;
      const m = String(Math.floor(mmSeconds / 60)).padStart(2, '0');
      const s = String(mmSeconds % 60).padStart(2, '0');
      document.getElementById('mm-timer').textContent = `${m}:${s}`;
    }, 1000);

    document.querySelectorAll('[data-mml]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (mmMatchedIds.includes(btn.dataset.mml)) return;
        mmLeftPick = btn.dataset.mml;
        window.AudioStudio.speak(btn.textContent, { rate: 0.92 });
        highlightMatchSelections();
        checkMatchAttempt();
      });
    });

    document.querySelectorAll('[data-mmr]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (mmMatchedIds.includes(btn.dataset.mmr)) return;
        mmRightPick = btn.dataset.mmr;
        highlightMatchSelections();
        checkMatchAttempt();
      });
    });
  }

  function highlightMatchSelections() {
    document.querySelectorAll('[data-mml]').forEach(b => {
      if (mmMatchedIds.includes(b.dataset.mml)) return;
      b.className = `w-full p-3 rounded-xl border-[1.5px] text-left text-xs sm:text-sm font-extrabold transition ${
        b.dataset.mml === mmLeftPick ? 'bg-skySoft border-ink shadow-[0_2px_0_#25283D]' : 'bg-white border-ink/30'
      }`;
    });
    document.querySelectorAll('[data-mmr]').forEach(b => {
      if (mmMatchedIds.includes(b.dataset.mmr)) return;
      b.className = `w-full p-3 rounded-xl border-[1.5px] text-left text-xs sm:text-sm font-bold transition ${
        b.dataset.mmr === mmRightPick ? 'bg-butterSoft border-ink shadow-[0_2px_0_#25283D]' : 'bg-white border-ink/30'
      }`;
    });
  }

  function checkMatchAttempt() {
    if (!mmLeftPick || !mmRightPick) return;
    mmMoves++;
    document.getElementById('mm-moves').textContent = mmMoves;
    const lBtn = document.querySelector(`[data-mml="${mmLeftPick}"]`);
    const rBtn = document.querySelector(`[data-mmr="${mmRightPick}"]`);

    if (mmLeftPick === mmRightPick) {
      mmMatchedIds.push(mmLeftPick);
      window.AudioStudio.playSfx('correct');
      [lBtn, rBtn].forEach(b => {
        b.disabled = true;
        b.className = 'w-full p-3 rounded-xl border-[1.5px] border-mint bg-mintSoft text-mintDeep text-left text-xs sm:text-sm font-extrabold opacity-75';
      });
      document.getElementById('mm-found').textContent = mmMatchedIds.length;
      mmLeftPick = null;
      mmRightPick = null;

      if (mmMatchedIds.length === mmPairs.length) {
        stopMatchTimer();
        const pts = Math.max(20, mmPairs.length * 15 - mmSeconds);
        recordHighscore(pts);
        rewardHearts(4, 'Ghép cặp thành công!');
        completeMission('m_game');
        document.getElementById('mm-win-box').classList.remove('hidden');
        document.getElementById('mm-win-text').textContent = `Hoàn thành ${mmPairs.length} cặp trong ${mmSeconds} giây với ${mmMoves} lượt chọn (+${pts} điểm)!`;
      }
    } else {
      window.AudioStudio.playSfx('wrong');
      [lBtn, rBtn].forEach(b => b.classList.add('animate-shake', '!bg-coralSoft'));
      mmLeftPick = null;
      mmRightPick = null;
      setTimeout(() => {
        [lBtn, rBtn].forEach(b => b.classList.remove('animate-shake', '!bg-coralSoft'));
        highlightMatchSelections();
      }, 380);
    }
  }

  // --- GAME 3: WORD SCRAMBLE & SPELLING BEE (A1+ SINGLE WORDS) ---
  let scItem = null;
  let scTargetChars = [];
  let scPoolTiles = [];
  let scPickedIndices = [];
  let scScore = 0;
  let scStreak = 0;

  function nextScrambleWord() {
    // Chỉ chọn các từ đơn từ 4–11 ký tự để thân thiện A1+ không bị quá dài
    const candidates = getAllVocab().filter(v => /^[a-zA-Z]{4,11}$/.test(v.term.trim()));
    const pool = candidates.length ? candidates : getAllVocab().filter(v => v.term.length <= 12);
    scItem = pool[Math.floor(Math.random() * pool.length)];
    const cleanWord = scItem.term.trim().toLowerCase();
    scTargetChars = cleanWord.split('');

    const indices = scTargetChars.map((_, i) => i).sort(() => Math.random() - 0.5);
    if (indices.every((v, i) => v === i) && indices.length > 1) indices.reverse();
    scPoolTiles = indices.map((origIdx, tileId) => ({ tileId, ch: scTargetChars[origIdx] }));
    scPickedIndices = [];

    const f = getFieldMeta(scItem.field);
    document.getElementById('sc-field-badge').textContent = `${f.icon} ${f.name} • ${scItem.pos}`;
    document.getElementById('sc-meaning').textContent = scItem.vi;
    document.getElementById('sc-ipa').textContent = `${scItem.ipa} (${scTargetChars.length} chữ cái)`;
    document.getElementById('sc-feedback').classList.add('hidden');
    renderScrambleTiles();
  }

  function renderScrambleTiles() {
    const slotsEl = document.getElementById('sc-answer-slots');
    const poolEl = document.getElementById('sc-letter-pool');

    slotsEl.innerHTML = scTargetChars.map((_, idx) => {
      const tileId = scPickedIndices[idx];
      const tile = tileId !== undefined ? scPoolTiles.find(t => t.tileId === tileId) : null;
      if (tile) {
        return `<button type="button" data-sc-unpick="${idx}" class="w-10 h-11 rounded-xl bg-butterSoft border-2 border-ink font-mono-ipa font-black text-lg uppercase text-ink shadow-[0_2px_0_#25283D]">${esc(tile.ch)}</button>`;
      }
      return `<div class="w-10 h-11 rounded-xl bg-white border-[1.5px] border-dashed border-ink/30 flex items-center justify-center text-xs text-muted font-bold">${idx + 1}</div>`;
    }).join('');

    poolEl.innerHTML = scPoolTiles.map(t => {
      const used = scPickedIndices.includes(t.tileId);
      return `<button type="button" data-sc-pick="${t.tileId}" ${used ? 'disabled' : ''} class="btn-tactile w-10 h-11 rounded-xl font-mono-ipa font-black text-lg uppercase ${
        used ? 'bg-canvas text-muted opacity-35' : 'bg-white text-ink hover:bg-skySoft'
      }">${esc(t.ch)}</button>`;
    }).join('');

    slotsEl.querySelectorAll('[data-sc-unpick]').forEach(btn => {
      btn.addEventListener('click', () => {
        scPickedIndices.splice(Number(btn.dataset.scUnpick), 1);
        renderScrambleTiles();
      });
    });

    poolEl.querySelectorAll('[data-sc-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.scPick);
        if (!scPickedIndices.includes(id) && scPickedIndices.length < scTargetChars.length) {
          scPickedIndices.push(id);
          window.AudioStudio.playSfx('flip');
          renderScrambleTiles();
        }
      });
    });
  }

  function checkScrambleWord() {
    if (!scItem) return;
    const built = scPickedIndices.map(id => scPoolTiles.find(t => t.tileId === id)?.ch || '').join('');
    const target = scTargetChars.join('');
    const ok = built === target;
    const fb = document.getElementById('sc-feedback');
    fb.classList.remove('hidden');

    if (ok) {
      scStreak++;
      scScore += 15;
      recordHighscore(scScore);
      window.AudioStudio.playSfx('correct');
      window.AudioStudio.speak(scItem.term);
      rewardHearts(2, `Đánh vần chính xác "${scItem.term}"!`);
      completeMission('m_game');
      fb.className = 'rounded-2xl p-4 text-left space-y-1.5 border-[1.5px] bg-mintSoft border-mint animate-pop';
      fb.innerHTML = `<div class="font-display font-black text-mintDeep">🎉 Chuẩn chính tả: ${esc(scItem.term)} ${esc(scItem.ipa)}</div>
        <div class="text-xs text-ink">${esc(scItem.example)}</div>
        <button type="button" id="sc-next-inline" class="btn-tactile mt-2 px-4 py-1.5 rounded-xl bg-ink text-white text-xs font-extrabold">Từ tiếp theo →</button>`;
      document.getElementById('sc-next-inline').addEventListener('click', nextScrambleWord);
    } else {
      scStreak = 0;
      window.AudioStudio.playSfx('wrong');
      fb.className = 'rounded-2xl p-4 text-left space-y-1.5 border-[1.5px] bg-coralSoft border-coral animate-pop';
      fb.innerHTML = `<div class="font-display font-black text-coralDeep">✕ Chưa khớp! Từ đúng là: <u>${esc(scItem.term)}</u></div>
        <div class="text-xs text-ink">💡 ${esc(scItem.tip)}</div>`;
    }
    document.getElementById('sc-score').textContent = scScore;
    document.getElementById('sc-streak').textContent = scStreak;
  }

  // --- GAME 4: COLLOCATION & SENTENCE BUILDER ---
  let sbPos = 0;
  let sbScore = 0;
  let sbPool = [];
  let sbPicked = [];

  function renderBuilderRound() {
    const list = getAllBuilders();
    if (!list.length) return;
    if (sbPos >= list.length) sbPos = 0;
    const item = list[sbPos];

    document.getElementById('sb-progress').textContent = `${sbPos + 1}/${list.length}`;
    document.getElementById('sb-tag').textContent = `${item.day} • ${item.tag}`;
    document.getElementById('sb-vi-prompt').textContent = item.vi;
    document.getElementById('sb-feedback').classList.add('hidden');

    sbPicked = [];
    sbPool = item.words.map((w, idx) => ({ idx, w })).sort(() => Math.random() - 0.5);
    if (sbPool.every((x, i) => x.idx === i) && sbPool.length > 1) sbPool.reverse();
    renderBuilderBlocks();
  }

  function renderBuilderBlocks() {
    const zone = document.getElementById('sb-built-zone');
    const bank = document.getElementById('sb-word-bank');

    if (!sbPicked.length) {
      zone.innerHTML = `<span class="text-xs text-muted italic">Chạm các mảnh từ bên dưới để ghép thành câu tiếng Anh hoàn chỉnh...</span>`;
    } else {
      zone.innerHTML = sbPicked.map((p, i) =>
        `<button type="button" data-sb-unpick="${i}" class="px-3 py-1.5 rounded-xl bg-butterSoft border-[1.5px] border-ink text-xs sm:text-sm font-extrabold text-ink shadow-[0_2px_0_#25283D]">${esc(p.w)}</button>`
      ).join('');
    }

    bank.innerHTML = sbPool.map((p, i) =>
      `<button type="button" data-sb-pick="${i}" class="btn-tactile px-3 py-1.5 rounded-xl bg-white text-xs sm:text-sm font-bold text-ink hover:bg-skySoft">${esc(p.w)}</button>`
    ).join('');

    zone.querySelectorAll('[data-sb-unpick]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [rem] = sbPicked.splice(Number(btn.dataset.sbUnpick), 1);
        sbPool.push(rem);
        renderBuilderBlocks();
      });
    });

    bank.querySelectorAll('[data-sb-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [ch] = sbPool.splice(Number(btn.dataset.sbPick), 1);
        sbPicked.push(ch);
        window.AudioStudio.playSfx('flip');
        renderBuilderBlocks();
      });
    });
  }

  function checkBuilderSentence() {
    const list = getAllBuilders();
    const item = list[sbPos];
    if (!item) return;
    const builtStr = sbPicked.map(x => x.w).join(' ');
    const targetStr = item.words.join(' ');
    const ok = norm(builtStr) === norm(targetStr);

    const fb = document.getElementById('sb-feedback');
    fb.classList.remove('hidden');
    if (ok) {
      sbScore += 15;
      document.getElementById('sb-score').textContent = sbScore;
      recordHighscore(sbScore);
      window.AudioStudio.playSfx('correct');
      window.AudioStudio.speak(targetStr);
      rewardHearts(3, 'Đặt câu chuẩn ngữ pháp A1+!');
      completeMission('m_game');
      fb.className = 'rounded-2xl p-4 space-y-1.5 border-[1.5px] bg-mintSoft border-mint animate-pop';
      fb.innerHTML = `<div class="font-display font-black text-mintDeep">🎉 Chính xác: "${esc(targetStr)}"</div>
        <div class="text-xs text-ink">💡 ${esc(item.tip)}</div>`;
    } else {
      window.AudioStudio.playSfx('wrong');
      fb.className = 'rounded-2xl p-4 space-y-1.5 border-[1.5px] bg-coralSoft border-coral animate-pop';
      fb.innerHTML = `<div class="font-display font-black text-coralDeep">✕ Trật tự câu chuẩn là: "${esc(targetStr)}"</div>
        <div class="text-xs text-ink">💡 ${esc(item.tip)}</div>`;
    }
  }

  // --- GAME 5: IELTS PARAPHRASE HUNTER ---
  let phCurrent = null;
  let phScore = 0;
  let phStreak = 0;

  function nextParaphraseRound() {
    const pool = getAllParaphrases();
    if (!pool.length) return;
    phCurrent = pool[Math.floor(Math.random() * pool.length)];
    document.getElementById('ph-source-term').textContent = phCurrent.source;
    document.getElementById('ph-source-hint').textContent = `Nghĩa: ${phCurrent.vi} (${phCurrent.day})`;
    document.getElementById('ph-feedback').classList.add('hidden');

    const others = pool.filter(p => p.id !== phCurrent.id).sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [phCurrent, ...others].sort(() => Math.random() - 0.5);

    const optEl = document.getElementById('ph-options');
    optEl.innerHTML = options.map(o => `
      <button type="button" data-ph-id="${esc(o.id)}" class="btn-tactile p-3.5 rounded-2xl bg-white text-left text-xs sm:text-sm font-extrabold text-ink hover:bg-lavenderSoft">
        ${esc(o.target)}
      </button>`).join('');

    optEl.querySelectorAll('[data-ph-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ok = btn.dataset.phId === phCurrent.id;
        optEl.querySelectorAll('button').forEach(b => {
          b.disabled = true;
          if (b.dataset.phId === phCurrent.id) b.classList.add('!bg-mintSoft', '!border-mint', '!text-mintDeep');
          else if (b === btn && !ok) b.classList.add('!bg-coralSoft', '!border-coral', '!text-coralDeep');
        });

        const fb = document.getElementById('ph-feedback');
        fb.classList.remove('hidden');
        if (ok) {
          phStreak++;
          phScore += 15;
          recordHighscore(phScore);
          window.AudioStudio.playSfx('correct');
          completeMission('m_game');
          fb.className = 'rounded-2xl p-4 space-y-2 border-[1.5px] bg-mintSoft border-mint animate-pop';
          fb.innerHTML = `<div class="font-display font-black text-mintDeep">🎉 Chuẩn IELTS Paraphrase: "${esc(phCurrent.source)}" = "${esc(phCurrent.target)}"</div>
            <div class="text-xs text-ink">${esc(phCurrent.note)}</div>
            <button type="button" id="ph-next-btn" class="btn-tactile px-4 py-1.5 rounded-xl bg-ink text-white text-xs font-extrabold">Cặp tiếp theo →</button>`;
        } else {
          phStreak = 0;
          window.AudioStudio.playSfx('wrong');
          fb.className = 'rounded-2xl p-4 space-y-2 border-[1.5px] bg-coralSoft border-coral animate-pop';
          fb.innerHTML = `<div class="font-display font-black text-coralDeep">✕ Đáp án đúng là: "${esc(phCurrent.target)}"</div>
            <div class="text-xs text-ink">${esc(phCurrent.note)}</div>
            <button type="button" id="ph-next-btn" class="btn-tactile px-4 py-1.5 rounded-xl bg-ink text-white text-xs font-extrabold">Cặp tiếp theo →</button>`;
        }
        document.getElementById('ph-score').textContent = phScore;
        document.getElementById('ph-streak').textContent = phStreak;
        document.getElementById('ph-next-btn').addEventListener('click', nextParaphraseRound);
      });
    });
  }

  // --- GAME 6: AUDIO REFLEX & SPELLING ---
  let aqMode = 'choice';
  let aqItem = null;
  let aqScore = 0;
  let aqStreak = 0;

  function nextAudioGameRound() {
    const pool = getAllVocab();
    aqItem = pool[Math.floor(Math.random() * pool.length)];
    document.getElementById('aq-feedback').classList.add('hidden');

    const choiceBox = document.getElementById('aq-choice-box');
    const typeBox = document.getElementById('aq-type-box');

    if (aqMode === 'choice') {
      choiceBox.classList.remove('hidden');
      typeBox.classList.add('hidden');
      const others = pool.filter(v => v.id !== aqItem.id).sort(() => Math.random() - 0.5).slice(0, 3);
      const opts = [aqItem, ...others].sort(() => Math.random() - 0.5);
      choiceBox.innerHTML = opts.map(o => `
        <button type="button" data-aq-id="${esc(o.id)}" class="btn-tactile p-3.5 rounded-2xl bg-white text-left text-xs sm:text-sm font-extrabold text-ink hover:bg-skySoft/60">
          ${esc(o.vi)}
        </button>`).join('');

      choiceBox.querySelectorAll('[data-aq-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const ok = btn.dataset.aqId === aqItem.id;
          choiceBox.querySelectorAll('button').forEach(b => {
            b.disabled = true;
            if (b.dataset.aqId === aqItem.id) b.classList.add('!bg-mintSoft', '!border-mint');
          });
          showAudioGameFeedback(ok);
        });
      });
    } else {
      choiceBox.classList.add('hidden');
      typeBox.classList.remove('hidden');
      document.getElementById('aq-type-clue').textContent = `🇻🇳 Gợi ý nghĩa: "${aqItem.vi}" (${aqItem.pos})`;
      document.getElementById('aq-type-input').value = '';
    }

    window.AudioStudio.speak(aqItem.term);
  }

  function showAudioGameFeedback(ok) {
    if (ok) {
      aqStreak++;
      aqScore += 12;
      recordHighscore(aqScore);
      window.AudioStudio.playSfx('correct');
      completeMission('m_game');
    } else {
      aqStreak = 0;
      window.AudioStudio.playSfx('wrong');
    }
    document.getElementById('aq-score').textContent = aqScore;
    document.getElementById('aq-streak').textContent = aqStreak;

    const fb = document.getElementById('aq-feedback');
    fb.classList.remove('hidden');
    fb.className = `rounded-2xl p-4 text-left space-y-2 border-[1.5px] animate-pop ${ok ? 'bg-mintSoft border-mint' : 'bg-coralSoft border-coral'}`;
    fb.innerHTML = `
      <div class="font-display font-black ${ok ? 'text-mintDeep' : 'text-coralDeep'}">
        ${ok ? '🎉 Tai cực chuẩn!' : '✕ Từ vừa phát là:'} ${esc(aqItem.term)} <span class="font-mono-ipa text-xs text-muted">${esc(aqItem.ipa)}</span> — ${esc(aqItem.vi)}
      </div>
      <div class="text-xs text-ink">💬 ${esc(aqItem.example)}</div>
      <button type="button" id="aq-next-btn" class="btn-tactile px-4 py-1.5 rounded-xl bg-ink text-white text-xs font-extrabold">Từ tiếp theo →</button>`;
    document.getElementById('aq-next-btn').addEventListener('click', nextAudioGameRound);
  }

  /* ------------------------------------------------------------------------
     TAB 4: EXPANDED QUESTION HUB (MCQ BANK + CLOZE + 7-DAY READING)
     ------------------------------------------------------------------------ */
  let activeQSubTab = 'mcq';
  let qbCat = 'all';
  let qbDay = 'all';
  let qbFiltered = [];
  let qbPos = 0;

  let activeClozeIdx = 0;
  let selectedClozeChip = '';

  let activeReadingIdx = 0;
  let showReadingClues = false;


  // --- Personal reading annotations (stored separately for each topic + reading) ---
  let readingNoteItems = [];
  let readingNotesStorageKey = '';
  let readingNotesVisible = true;
  let pendingReadingSelection = null;
  let editingReadingNoteId = '';
  let selectedReadingNoteColor = 'yellow';

  function getActiveReading() {
    return (window.SCHOOL_READINGS || [])[activeReadingIdx] || null;
  }

  function getReadingNotesKey(rd) {
    return 'sotay_ielts_reading_notes_v1:' + encodeURIComponent(state.topic || 'school') + ':' + encodeURIComponent(rd.id);
  }

  function getReadingNotesVisibilityKey(rd) {
    return getReadingNotesKey(rd) + ':visibility';
  }

  function loadReadingNotes(rd) {
    readingNotesStorageKey = getReadingNotesKey(rd);
    try {
      const saved = JSON.parse(localStorage.getItem(readingNotesStorageKey) || '[]');
      readingNoteItems = Array.isArray(saved) ? saved : [];
      readingNotesVisible = localStorage.getItem(getReadingNotesVisibilityKey(rd)) !== 'hidden';
    } catch (e) {
      readingNoteItems = [];
      readingNotesVisible = true;
    }
    updateReadingNotesToggle();
  }

  function saveReadingNotes() {
    if (!readingNotesStorageKey) return;
    try {
      localStorage.setItem(readingNotesStorageKey, JSON.stringify(readingNoteItems));
    } catch (e) {
      toast('Không thể lưu ghi chú. Bộ nhớ trình duyệt có thể đã đầy.', 'coral');
    }
  }

  function updateReadingNotesToggle() {
    const body = document.getElementById('rd-passage-body');
    const button = document.getElementById('reading-toggle-notes');
    if (body) body.classList.toggle('reading-notes-hidden', !readingNotesVisible);
    if (button) {
      button.textContent = readingNotesVisible ? '🙈 Ẩn ghi chú (Tự kiểm tra)' : '👁️ Hiện ghi chú';
      button.setAttribute('aria-pressed', String(!readingNotesVisible));
      button.title = readingNotesVisible ? 'Ẩn nghĩa để tự kiểm tra' : 'Hiện lại các ghi chú';
    }
  }

  function updateReadingNoteColorUI() {
    document.querySelectorAll('#rd-note-colors [data-note-color]').forEach(button => {
      const active = button.dataset.noteColor === selectedReadingNoteColor;
      button.classList.toggle('is-selected', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function positionReadingNotePopup(anchorRect) {
    const popup = document.getElementById('rd-note-popup');
    popup.classList.remove('hidden');
    popup.style.transform = 'translate(-50%, -100%)';
    const popupRect = popup.getBoundingClientRect();
    const margin = 12;
    const centerX = anchorRect.left + (anchorRect.width / 2);
    const left = Math.max(margin + popupRect.width / 2, Math.min(window.innerWidth - margin - popupRect.width / 2, centerX));
    const canPlaceAbove = anchorRect.top > popupRect.height + 22;
    const top = canPlaceAbove ? anchorRect.top - 10 : Math.min(window.innerHeight - popupRect.height - margin, anchorRect.bottom + 10);
    popup.style.left = left + 'px';
    popup.style.top = Math.max(margin, top) + 'px';
    popup.style.transform = canPlaceAbove ? 'translate(-50%, -100%)' : 'translate(-50%, 0)';
  }

  function openReadingNotePopup(anchorRect, note) {
    const popup = document.getElementById('rd-note-popup');
    const input = document.getElementById('rd-note-input');
    editingReadingNoteId = note ? String(note.id) : '';
    if (!note) selectedReadingNoteColor = 'yellow';
    else selectedReadingNoteColor = note.color || 'yellow';

    document.getElementById('rd-note-popup-title').textContent = note ? 'Sửa ghi chú' : 'Thêm ghi chú';
    input.value = note ? (note.note || '') : '';
    document.getElementById('rd-note-delete').classList.toggle('hidden', !note);
    document.getElementById('rd-note-save').textContent = note ? 'Lưu thay đổi' : 'Lưu';
    updateReadingNoteColorUI();
    positionReadingNotePopup(anchorRect);
    input.focus({ preventScroll: true });
  }

  function closeReadingNotePopup() {
    const popup = document.getElementById('rd-note-popup');
    if (popup) popup.classList.add('hidden');
    pendingReadingSelection = null;
    editingReadingNoteId = '';
  }

  function getReadingTextOffset(root, targetNode, targetOffset) {
    if (!targetNode) return -1;

    const point = document.createRange();
    try {
      point.setStart(targetNode, targetOffset);
      point.collapse(true);
    } catch (e) {
      return -1;
    }

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let total = 0;
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement && node.parentElement.closest('.reading-note-annotation')) continue;
      if (node === targetNode) return total + Math.max(0, Math.min(targetOffset, node.nodeValue.length));

      const textRange = document.createRange();
      textRange.selectNodeContents(node);
      const relation = textRange.comparePoint(targetNode, targetOffset);
      if (relation === -1) return total;
      if (relation === 0) {
        const textEnd = document.createRange();
        textEnd.setStart(node, node.nodeValue.length);
        textEnd.collapse(true);
        return point.compareBoundaryPoints(Range.START_TO_START, textEnd) <= 0
          ? total
          : total + node.nodeValue.length;
      }
      total += node.nodeValue.length;
    }
    return total;
  }
  function getReadingBoundaryAtOffset(root, target, preferNext) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let total = 0;
    let last = null;
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement && node.parentElement.closest('.reading-note-annotation')) continue;
      last = node;
      const next = total + node.nodeValue.length;
      if (target < next || (!preferNext && target === next)) {
        return { node: node, offset: Math.max(0, target - total) };
      }
      total = next;
    }
    return last && target === total ? { node: last, offset: last.nodeValue.length } : null;
  }

  function getReadingTextWithoutNotes(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let result = '';
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement && node.parentElement.closest('.reading-note-annotation')) continue;
      result += node.nodeValue;
    }
    return result;
  }

  function applyReadingNoteToParagraph(root, note) {
    const fullText = getReadingTextWithoutNotes(root);
    if (!Number.isInteger(note.start) || !Number.isInteger(note.end) || note.start < 0 || note.end <= note.start || note.end > fullText.length) return;
    if (note.text && fullText.slice(note.start, note.end) !== note.text) return;

    const start = getReadingBoundaryAtOffset(root, note.start, true);
    const end = getReadingBoundaryAtOffset(root, note.end, false);
    if (!start || !end) return;

    const range = document.createRange();
    range.setStart(start.node, start.offset);
    range.setEnd(end.node, end.offset);

    const blocked = Array.from(root.querySelectorAll('.reading-vocab-chip, .reading-note-ruby'));
    if (blocked.some(element => range.intersectsNode(element))) return;

    const fragment = range.extractContents();
    const ruby = document.createElement('ruby');
    ruby.className = 'reading-note-ruby';
    ruby.dataset.rdNoteId = String(note.id);
    ruby.dataset.noteColor = note.color || 'yellow';
    ruby.setAttribute('tabindex', '0');
    ruby.setAttribute('role', 'button');
    ruby.setAttribute('aria-label', 'Ghi chú: ' + (note.note || note.text || 'từ đã đánh dấu'));

    const base = document.createElement('span');
    base.className = 'reading-note-base';
    base.appendChild(fragment);

    const annotation = document.createElement('rt');
    annotation.className = 'reading-note-annotation';
    annotation.textContent = note.note || '';
    ruby.appendChild(base);
    ruby.appendChild(annotation);
    range.insertNode(ruby);
  }

  let readingSelectionCheckTimer = null;

  function scheduleReadingNoteSelectionCheck() {
    if (readingSelectionCheckTimer) window.clearTimeout(readingSelectionCheckTimer);
    readingSelectionCheckTimer = window.setTimeout(() => {
      const popup = document.getElementById('rd-note-popup');
      if (popup && !popup.classList.contains('hidden')) return;
      const body = document.getElementById('rd-passage-body');
      const selection = window.getSelection();
      if (!body || !selection || selection.isCollapsed || !selection.anchorNode || !selection.focusNode) return;
      if (!body.contains(selection.anchorNode) || !body.contains(selection.focusNode)) return;
      openReadingNoteForSelection();
    }, 60);
  }

  function openReadingNoteForSelection() {
    const body = document.getElementById('rd-passage-body');
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || !selection.rangeCount) return;

    const range = selection.getRangeAt(0).cloneRange();
    const startNode = range.startContainer;
    const endNode = range.endContainer;
    const startElement = startNode.nodeType === Node.ELEMENT_NODE ? startNode : startNode.parentElement;
    const endElement = endNode.nodeType === Node.ELEMENT_NODE ? endNode : endNode.parentElement;
    const startParagraph = startElement && startElement.closest('[data-rd-paragraph-text]');
    const endParagraph = endElement && endElement.closest('[data-rd-paragraph-text]');

    if (!startParagraph || startParagraph !== endParagraph || !body.contains(startParagraph)) return;

    const blocked = Array.from(startParagraph.querySelectorAll('.reading-vocab-chip, .reading-note-ruby'));
    if (blocked.some(element => range.intersectsNode(element))) return;

    const rawText = range.toString();
    const trimmedText = rawText.trim();
    if (!trimmedText) return;

    let start = getReadingTextOffset(startParagraph, startNode, range.startOffset);
    let end = getReadingTextOffset(startParagraph, endNode, range.endOffset);
    if (start < 0 || end < 0) return;

    start += rawText.length - rawText.trimStart().length;
    end -= rawText.length - rawText.trimEnd().length;
    if (end <= start) return;

    pendingReadingSelection = {
      paragraphIndex: Number(startParagraph.dataset.rdParagraphText),
      start: start,
      end: end,
      text: trimmedText
    };
    openReadingNotePopup(range.getBoundingClientRect(), null);
  }

  function saveReadingNote() {
    const noteText = document.getElementById('rd-note-input').value.trim();
    if (editingReadingNoteId) {
      const existing = readingNoteItems.find(item => String(item.id) === editingReadingNoteId);
      if (existing) {
        existing.note = noteText;
        existing.color = selectedReadingNoteColor;
      }
    } else {
      if (!pendingReadingSelection) return;
      readingNoteItems.push({
        id: 'rn-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7),
        paragraphIndex: pendingReadingSelection.paragraphIndex,
        start: pendingReadingSelection.start,
        end: pendingReadingSelection.end,
        text: pendingReadingSelection.text,
        note: noteText,
        color: selectedReadingNoteColor
      });
    }

    saveReadingNotes();
    closeReadingNotePopup();
    const selection = window.getSelection();
    if (selection) selection.removeAllRanges();
    const rd = getActiveReading();
    if (rd) renderReadingPassageText(rd);
  }

  function deleteReadingNote() {
    if (!editingReadingNoteId) return;
    readingNoteItems = readingNoteItems.filter(item => String(item.id) !== editingReadingNoteId);
    saveReadingNotes();
    closeReadingNotePopup();
    const selection = window.getSelection();
    if (selection) selection.removeAllRanges();
    const rd = getActiveReading();
    if (rd) renderReadingPassageText(rd);
  }


  const QCAT_META = {
    vocab:       { label: '🔤 Từ vựng ngữ cảnh', cls: 'bg-skySoft text-skyDeep' },
    collocation: { label: '🔗 Collocation',     cls: 'bg-mintSoft text-mintDeep' },
    preposition: { label: '🎯 Giới từ & Bẫy',   cls: 'bg-butterSoft text-butterDeep' },
    paraphrase:  { label: '🔄 Paraphrase IELTS',cls: 'bg-roseSoft text-roseDeep' },
    grammar:     { label: '📘 Ngữ pháp A1+',    cls: 'bg-lavenderSoft text-lavenderDeep' }
  };

  function switchQuestionSubTab(subId) {
    activeQSubTab = subId;
    document.querySelectorAll('.qhub-panel').forEach(p => p.classList.add('hidden'));
    const target = document.getElementById(`qhub-panel-${subId}`);
    if (target) target.classList.remove('hidden');

    document.querySelectorAll('.qhub-tab-btn').forEach(btn => {
      const on = btn.dataset.qtab === subId;
      btn.className = `qhub-tab-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition ${
        on ? 'bg-ink text-white shadow-sm' : 'bg-canvas text-ink border border-ink/15 hover:bg-butterSoft'
      }`;
    });

    const allQ = getAllQuestions();
    document.getElementById('qhub-summary-badge').textContent = `Chuẩn A1+ • ${allQ.length} câu trắc nghiệm • 7 bài đọc`;

    if (subId === 'mcq') { applyQbFilters(); renderQbQuestion(); }
    if (subId === 'cloze') renderClozeSection();
    if (subId === 'reading') renderReadingWorkbook();
  }

  function applyQbFilters(keepId = null) {
    const all = getAllQuestions();
    qbFiltered = all.filter(q => {
      if (qbDay !== 'all' && q.day !== qbDay) return false;
      if (qbCat === 'mistakes') return state.questionResults[q.id] !== true;
      if (qbCat !== 'all' && q.cat !== qbCat) return false;
      return true;
    });

    document.querySelectorAll('.qb-cat-btn').forEach(btn => {
      const on = btn.dataset.qcat === qbCat;
      btn.className = `qb-cat-btn px-3 py-1.5 rounded-full text-xs font-extrabold transition ${
        on ? 'bg-ink text-white' : 'bg-canvas border border-ink/20 text-ink hover:bg-butterSoft'
      }`;
    });

    if (keepId) {
      const idx = qbFiltered.findIndex(q => q.id === keepId);
      if (idx >= 0) qbPos = idx;
    }
    if (qbPos >= qbFiltered.length) qbPos = 0;
    renderQbStatsAndMap(all);
  }

  function renderQbStatsAndMap(all) {
    let done = 0;
    let right = 0;
    let wrong = 0;
    all.forEach(q => {
      if (state.questionResults[q.id] === true) { done++; right++; }
      else if (state.questionResults[q.id] === false) { done++; wrong++; }
    });
    const acc = done ? Math.round((right / done) * 100) : 0;
    const pct = all.length ? Math.round((right / all.length) * 100) : 0;

    document.getElementById('qb-stats-line').textContent = `Đã làm: ${done} / ${all.length} câu • Đúng: ${right} • Sai: ${wrong}`;
    document.getElementById('qb-acc-line').textContent = `Độ chính xác: ${acc}%`;
    document.getElementById('qb-progress-bar').style.width = `${pct}%`;

    const mapEl = document.getElementById('qb-map-grid');
    const currentId = qbFiltered[qbPos]?.id;
    mapEl.innerHTML = qbFiltered.map((q, idx) => {
      const res = state.questionResults[q.id];
      const cls = res === true
        ? 'bg-mint text-white border-ink'
        : res === false
          ? 'bg-coral text-white border-ink'
          : 'bg-canvas text-ink border-ink/25';
      const ring = q.id === currentId ? 'ring-2 ring-ink scale-105' : '';
      return `<button type="button" data-qb-jump="${idx}" class="h-8 rounded-lg border text-xs font-black transition ${cls} ${ring}">${idx + 1}</button>`;
    }).join('');

    mapEl.querySelectorAll('[data-qb-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        qbPos = Number(btn.dataset.qbJump);
        renderQbQuestion();
      });
    });
  }

  function renderQbQuestion() {
    const emptyBox = document.getElementById('qb-empty-box');
    const card = document.getElementById('qb-card');
    if (!qbFiltered.length) {
      emptyBox.classList.remove('hidden');
      card.classList.add('hidden');
      return;
    }
    emptyBox.classList.add('hidden');
    card.classList.remove('hidden');

    const q = qbFiltered[qbPos];
    const meta = QCAT_META[q.cat] || QCAT_META.vocab;
    const saved = state.questionResults[q.id];

    document.getElementById('qb-num-pill').textContent = `Câu ${qbPos + 1} / ${qbFiltered.length}`;
    const catPill = document.getElementById('qb-cat-pill');
    catPill.textContent = meta.label;
    catPill.className = `px-3 py-1 rounded-full text-xs font-extrabold ${meta.cls}`;
    document.getElementById('qb-tag-pill').textContent = q.tag || 'A1+';
    document.getElementById('qb-day-label').textContent = q.day || '';

    document.getElementById('qb-question-text').textContent = q.q;
    document.getElementById('qb-hint-text').textContent = q.hint || '';

    const letters = ['A', 'B', 'C', 'D'];
    const optGrid = document.getElementById('qb-options-grid');
    optGrid.innerHTML = q.options.map((opt, oi) => {
      let style = 'bg-white border-ink/30 text-ink hover:bg-butterSoft/50';
      if (saved !== undefined) {
        if (opt === q.correct) style = 'bg-mintSoft border-mint text-mintDeep';
      }
      return `
        <button type="button" data-qb-opt="${esc(opt)}" ${saved !== undefined ? 'disabled' : ''} class="btn-tactile p-3.5 rounded-2xl border-[1.5px] text-left flex items-center gap-3 text-xs sm:text-sm font-extrabold ${style}">
          <span class="w-7 h-7 rounded-lg bg-canvas border border-ink/20 flex items-center justify-center text-xs font-black shrink-0">${letters[oi] || ''}</span>
          <span>${esc(opt)}</span>
        </button>`;
    }).join('');

    const fbBox = document.getElementById('qb-feedback-box');
    if (saved !== undefined) {
      showQbExplanation(q, saved);
    } else {
      fbBox.classList.add('hidden');
    }

    optGrid.querySelectorAll('[data-qb-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = btn.dataset.qbOpt;
        const ok = chosen === q.correct;
        state.questionResults[q.id] = ok;
        if (ok) {
          window.AudioStudio.playSfx('correct');
          state.quizRightToday = (state.quizRightToday || 0) + 1;
          if (state.quizRightToday >= 5) completeMission('m_quiz');
          state.hearts = (state.hearts || 0) + 1;
        } else {
          window.AudioStudio.playSfx('wrong');
          if (!state.mistakeQuestionIds.includes(q.id)) state.mistakeQuestionIds.push(q.id);
        }
        saveState();
        updateHeaderBadges();
        renderQbStatsAndMap(getAllQuestions());
        renderQbQuestion();
        if (!ok) btn.classList.add('!bg-coralSoft', '!border-coral', '!text-coralDeep');
      });
    });
  }

  function showQbExplanation(q, ok) {
    const fbBox = document.getElementById('qb-feedback-box');
    fbBox.classList.remove('hidden');
    fbBox.className = `rounded-2xl p-4 sm:p-5 space-y-2.5 border-[1.5px] animate-pop ${
      ok ? 'bg-mintSoft/75 border-mint' : 'bg-coralSoft/75 border-coral'
    }`;
    document.getElementById('qb-fb-title').textContent = ok
      ? '🎉 Chính xác! Bạn nắm điểm này rất vững!'
      : `💡 Đáp án đúng là: "${q.correct}"`;
    document.getElementById('qb-fb-explain').textContent = `Gia sư giải thích: ${q.explain}`;
  }

  // --- SUB-TAB B: ACTIVE CLOZE WORKOUTS ---
  function renderClozeSection() {
    const sets = window.SCHOOL_CLOZE_SETS || [];
    if (!sets.length) return;
    const selEl = document.getElementById('cloze-set-selector');
    selEl.innerHTML = sets.map((s, idx) => `
      <button type="button" data-cz-idx="${idx}" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
        idx === activeClozeIdx ? 'bg-ink text-white' : 'bg-canvas border border-ink/20 text-ink hover:bg-butterSoft'
      }">${esc(s.day)}</button>`).join('');

    selEl.querySelectorAll('[data-cz-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeClozeIdx = Number(btn.dataset.czIdx);
        selectedClozeChip = '';
        renderClozeSection();
      });
    });

    const set = sets[activeClozeIdx];
    const box = document.getElementById('cloze-workout-box');
    box.innerHTML = `
      <div class="border-b border-ink/15 pb-3">
        <h4 class="font-display font-black text-base sm:text-lg text-ink">${esc(set.title)}</h4>
        <p class="text-xs text-muted mt-0.5">Mẹo A1+: Bạn có thể chạm chọn 1 từ trong hộp từ gợi ý bên dưới rồi chạm vào ô trống để điền nhanh!</p>
      </div>
      <div class="p-3.5 rounded-2xl bg-butterSoft/60 border border-butter flex flex-wrap items-center gap-2">
        <span class="text-xs font-black text-butterDeep mr-1">📦 Hộp từ gợi ý:</span>
        ${set.wordBank.map(w => `
          <button type="button" data-cz-chip="${esc(w)}" class="cz-chip px-3 py-1 rounded-xl bg-white border-[1.5px] border-ink/30 text-xs font-extrabold text-ink hover:bg-butter">${esc(w)}</button>
        `).join('')}
      </div>
      <div class="space-y-3" id="cz-questions-list">
        ${set.items.map((it, idx) => {
          const inputHtml = `<input type="text" data-cz-inp="${idx}" placeholder="..." class="ielts-blank-input text-xs sm:text-sm mx-1" style="width:14ch" />`;
          return `
            <div class="p-3.5 rounded-2xl bg-canvas border border-ink/15 space-y-1.5">
              <div class="text-xs sm:text-sm font-bold text-ink leading-7">${esc(it.q).replace('___', inputHtml)}</div>
              <div data-cz-fb="${idx}" class="hidden text-xs font-semibold"></div>
            </div>`;
        }).join('')}
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
        <button type="button" id="cz-check-btn" class="btn-tactile px-5 py-2 rounded-xl bg-mint text-white text-xs sm:text-sm font-extrabold">✓ Kiểm tra đáp án</button>
        <span id="cz-score-label" class="font-display font-black text-sm text-mintDeep"></span>
      </div>`;

    box.querySelectorAll('.cz-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        selectedClozeChip = chip.dataset.czChip;
        box.querySelectorAll('.cz-chip').forEach(c => c.classList.remove('!bg-ink', '!text-white'));
        chip.classList.add('!bg-ink', '!text-white');
      });
    });

    box.querySelectorAll('[data-cz-inp]').forEach(inp => {
      inp.addEventListener('click', () => {
        if (selectedClozeChip) {
          inp.value = selectedClozeChip;
          window.AudioStudio.playSfx('flip');
        }
      });
    });

    document.getElementById('cz-check-btn').addEventListener('click', () => {
      let right = 0;
      set.items.forEach((it, idx) => {
        const inp = box.querySelector(`[data-cz-inp="${idx}"]`);
        const fb = box.querySelector(`[data-cz-fb="${idx}"]`);
        const accepted = [it.answer, ...(it.alt || [])].map(norm);
        const ok = inp.value.trim() && accepted.includes(norm(inp.value));
        inp.classList.remove('is-correct', 'is-wrong');
        inp.classList.add(ok ? 'is-correct' : 'is-wrong');
        if (ok) right++;
        fb.classList.remove('hidden');
        fb.className = `text-xs font-semibold ${ok ? 'text-mintDeep' : 'text-coralDeep'}`;
        fb.innerHTML = `${ok ? '✓ Đúng!' : `✕ Đáp án: <u>${esc(it.answer)}</u>.`} <span class="text-ink">${esc(it.explain)}</span>`;
      });
      document.getElementById('cz-score-label').textContent = `Đúng ${right} / ${set.items.length} câu`;
      if (right >= set.items.length - 1) {
        window.AudioStudio.playSfx('correct');
        rewardHearts(4, `Hoàn thành tốt bài điền từ ${set.day}!`);
        completeMission('m_quiz');
      } else {
        window.AudioStudio.playSfx('wrong');
      }
    });
  }

  // --- SUB-TAB C: 7-DAY INTERACTIVE IELTS READING WORKBOOK ---
  function formatPassageParagraph(rawText, clues, highlightOn) {
    let html = esc(rawText);
    if (highlightOn && clues && clues.length) {
      clues.forEach(c => {
        const safe = esc(c).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        html = html.replace(new RegExp(safe, 'i'), m => `<mark class="reading-clue-highlight">${m}</mark>`);
      });
    }
    // Render **bold vocab** as clickable chips
    html = html.replace(/\*\*(.+?)\*\*/g, (_, phrase) =>
      `<span class="reading-vocab-chip" data-rd-vocab="${phrase}">${phrase}</span>`
    );
    return html;
  }

  function renderReadingWorkbook() {
    const readings = window.SCHOOL_READINGS || [];
    if (!readings.length) return;
    if (activeReadingIdx >= readings.length) activeReadingIdx = 0;

    const pillsEl = document.getElementById('reading-day-pills');
    pillsEl.innerHTML = readings.map((r, idx) => {
      const done = (state.completedReadings || []).includes(r.id);
      const act = idx === activeReadingIdx;
      return `<button type="button" data-rd-idx="${idx}" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
        act ? 'bg-ink text-white' : done ? 'bg-mintSoft text-mintDeep border border-mint' : 'bg-canvas text-ink border border-ink/20 hover:bg-butterSoft'
      }">${esc(r.day)} ${done ? '✓' : ''}</button>`;
    }).join('');

    pillsEl.querySelectorAll('[data-rd-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.AudioStudio.stopAll();
        activeReadingIdx = Number(btn.dataset.rdIdx);
        showReadingClues = false;
        renderReadingWorkbook();
      });
    });

    const rd = readings[activeReadingIdx];
    document.getElementById('rd-day-badge').textContent = `${rd.day} • Chuẩn A1+`;
    document.getElementById('rd-type-badge').textContent = rd.qTypes;
    document.getElementById('rd-title').textContent = rd.title;
    document.getElementById('rd-score-badge').textContent = '';
    document.getElementById('rd-vocab-popup').classList.add('hidden');

    renderReadingPassageText(rd);

    const qList = document.getElementById('rd-questions-list');
    qList.innerHTML = rd.questions.map((q, qi) => {
      if (q.type === 'tfng') {
        return `
          <div class="p-3.5 rounded-2xl bg-canvas border border-ink/15 space-y-2" data-rdq="${qi}">
            <div class="font-bold text-xs sm:text-sm text-ink">${esc(q.prompt)}</div>
            <div class="flex flex-wrap gap-2">
              ${['TRUE', 'FALSE', 'NOT GIVEN'].map(opt => `
                <label class="px-3 py-1.5 rounded-xl bg-white border border-ink/20 text-xs font-extrabold cursor-pointer hover:bg-butterSoft flex items-center gap-1.5">
                  <input type="radio" name="rd_${q.id}" value="${opt}" class="accent-[#52B788]" />
                  <span>${opt}</span>
                </label>`).join('')}
            </div>
            <div class="rdq-fb hidden text-xs font-semibold pt-1"></div>
          </div>`;
      }
      if (q.type === 'mcq') {
        return `
          <div class="p-3.5 rounded-2xl bg-canvas border border-ink/15 space-y-2" data-rdq="${qi}">
            <div class="font-bold text-xs sm:text-sm text-ink">${esc(q.prompt)}</div>
            <div class="space-y-1.5">
              ${q.options.map(opt => `
                <label class="p-2 rounded-xl bg-white border border-ink/15 text-xs font-semibold cursor-pointer hover:bg-butterSoft flex items-start gap-2">
                  <input type="radio" name="rd_${q.id}" value="${esc(opt)}" class="mt-0.5 accent-[#52B788]" />
                  <span>${esc(opt)}</span>
                </label>`).join('')}
            </div>
            <div class="rdq-fb hidden text-xs font-semibold pt-1"></div>
          </div>`;
      }
      return `
        <div class="p-3.5 rounded-2xl bg-canvas border border-ink/15 space-y-2" data-rdq="${qi}">
          <div class="text-[10px] font-black text-butterDeep uppercase">${esc(q.limit || 'SHORT ANSWER')}</div>
          <div class="font-bold text-xs sm:text-sm text-ink">${esc(q.prompt)}</div>
          <input type="text" data-rd-gap="${qi}" placeholder="Nhập từ trong bài đọc..." class="w-full px-3 py-2 rounded-xl bg-white border-[1.5px] border-ink/30 text-xs sm:text-sm font-bold focus:outline-none focus:border-ink" />
          <div class="rdq-fb hidden text-xs font-semibold pt-1"></div>
        </div>`;
    }).join('');
  }

  function renderReadingPassageText(rd) {
    closeReadingNotePopup();
    loadReadingNotes(rd);

    const bodyEl = document.getElementById('rd-passage-body');
    bodyEl.innerHTML = rd.paragraphs.map((p, pi) => {
      const label = p.label
        ? '<span class="inline-block px-2 py-0.5 rounded-md bg-butterSoft border border-ink/20 text-xs font-black mr-1.5">' + esc(p.label) + '</span>'
        : '';
      return '<p>' + label +
        '<span class="rd-paragraph-text" data-rd-paragraph-text="' + pi + '">' +
        formatPassageParagraph(p.text, rd.clues, showReadingClues) +
        '</span></p>';
    }).join('');

    readingNoteItems
      .slice()
      .sort((a, b) => Number(b.paragraphIndex) - Number(a.paragraphIndex) || Number(b.start) - Number(a.start))
      .forEach(note => {
        const paragraph = bodyEl.querySelector('[data-rd-paragraph-text="' + Number(note.paragraphIndex) + '"]');
        if (paragraph) applyReadingNoteToParagraph(paragraph, note);
      });

    updateReadingNotesToggle();

    bodyEl.querySelectorAll('[data-rd-vocab]').forEach(chip => {
      chip.addEventListener('click', () => {
        const raw = chip.dataset.rdVocab;
        const q = norm(raw);
        const allV = [...(window.SCHOOL_VOCAB || []), ...(window.PLANS_VOCAB || [])];
        const found = allV.find(v => norm(v.term) === q || norm(v.term).includes(q) || q.includes(norm(v.term)));
        document.getElementById('rd-pop-term').textContent = found ? found.term : raw;
        document.getElementById('rd-pop-ipa').textContent = found ? found.ipa : '';
        document.getElementById('rd-pop-vi').textContent = found ? found.vi + ' — 💡 ' + found.tip : 'Cụm từ vựng trọng tâm trong bài đọc.';
        document.getElementById('rd-vocab-popup').classList.remove('hidden');
        window.AudioStudio.speak(found ? found.term : raw);
      });
    });
  }
  function gradeActiveReading() {
    const rd = (window.SCHOOL_READINGS || [])[activeReadingIdx];
    if (!rd) return;
    let right = 0;

    rd.questions.forEach((q, qi) => {
      const card = document.querySelector(`#rd-questions-list [data-rdq="${qi}"]`);
      const fb = card.querySelector('.rdq-fb');
      let val = '';
      if (q.type === 'tfng' || q.type === 'mcq') {
        const ch = card.querySelector(`input[name="rd_${q.id}"]:checked`);
        val = ch ? ch.value : '';
      } else {
        const inp = card.querySelector(`[data-rd-gap="${qi}"]`);
        val = inp ? inp.value : '';
      }
      const accepted = [q.answer, ...(q.alt || [])].map(norm);
      const ok = val && accepted.includes(norm(val));
      if (ok) right++;

      fb.classList.remove('hidden');
      fb.className = `rdq-fb text-xs font-semibold pt-1 ${ok ? 'text-mintDeep' : 'text-coralDeep'}`;
      fb.innerHTML = `${ok ? '✓ Chính xác!' : `✕ Đáp án: <u>${esc(q.answer)}</u>.`} <span class="text-ink">${esc(q.explain)}</span>`;
    });

    showReadingClues = true;
    renderReadingPassageText(rd);
    document.getElementById('rd-score-badge').textContent = `Kết quả: ${right} / ${rd.questions.length}`;

    if (right >= rd.questions.length - 2) {
      if (!state.completedReadings.includes(rd.id)) {
        state.completedReadings.push(rd.id);
        saveState();
      }
      window.AudioStudio.playSfx('correct');
      rewardHearts(5, `Hoàn thành bài đọc ${rd.day} (${right}/${rd.questions.length})!`);
      completeMission('m_read');
    } else {
      window.AudioStudio.playSfx('wrong');
    }
  }

  /* ------------------------------------------------------------------------
     TAB 6: LEXICAL BANK & PARAPHRASE DICTIONARY
     ------------------------------------------------------------------------ */
  let bankView = 'clusters';

  function getFilteredBankVocab() {
    const q = norm(document.getElementById('bank-search-input').value);
    const fVal = document.getElementById('bank-filter-field').value;
    const tVal = document.getElementById('bank-filter-type').value;
    const sVal = document.getElementById('bank-filter-status').value;

    return getAllVocab().filter(v => {
      if (fVal !== 'all' && v.field !== fVal) return false;
      if (tVal !== 'all' && v.type !== tVal) return false;
      if (sVal === 'learned' && !state.learnedIds.includes(v.id)) return false;
      if (sVal === 'unlearned' && state.learnedIds.includes(v.id)) return false;
      if (sVal === 'starred' && !state.starredIds.includes(v.id)) return false;
      if (q) {
        const hay = `${v.term} ${v.vi} ${v.tip} ${(v.related || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderBank() {
    document.getElementById('bank-clusters-view').classList.toggle('hidden', bankView !== 'clusters');
    document.getElementById('bank-table-view').classList.toggle('hidden', bankView !== 'table');
    document.getElementById('bank-paraphrases-view').classList.toggle('hidden', bankView !== 'paraphrases');

    document.querySelectorAll('.bview-btn').forEach(btn => {
      const on = btn.dataset.bview === bankView;
      btn.className = `bview-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition ${
        on ? 'bg-ink text-white' : 'bg-canvas text-ink border border-ink/20 hover:bg-butterSoft'
      }`;
    });

    const filtered = getFilteredBankVocab();

    if (bankView === 'clusters') {
      const fields = getAllFields();
      const box = document.getElementById('bank-clusters-view');
      box.innerHTML = fields.map(f => {
        const items = filtered.filter(v => v.field === f.id);
        if (!items.length) return '';
        return `
          <div class="bento-card p-5 space-y-3">
            <div class="flex items-center justify-between border-b border-ink/10 pb-2.5">
              <h3 class="font-display font-black text-base sm:text-lg text-ink">${esc(f.icon)} ${esc(f.name)}</h3>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-black" style="background:${f.bg}; color:${f.text}">${items.length} mục</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              ${items.map(v => {
                const known = state.learnedIds.includes(v.id);
                return `
                  <div class="p-3 rounded-xl bg-canvas border border-ink/15 flex items-start justify-between gap-2">
                    <div class="min-w-0">
                      <div class="flex items-center gap-1.5">
                        <span class="font-display font-black text-sm text-ink">${esc(v.term)}</span>
                        <span class="text-[10px] font-mono-ipa text-muted">${esc(v.pos)}</span>
                      </div>
                      <div class="text-xs font-bold text-mintDeep mt-0.5">${esc(v.vi)}</div>
                      <div class="text-[11px] text-muted mt-0.5 line-clamp-2">${esc(v.tip)}</div>
                    </div>
                    <div class="flex flex-col gap-1 shrink-0">
                      <button type="button" data-bspk="${esc(v.term)}" class="w-7 h-7 rounded-lg bg-skySoft text-skyDeep text-xs font-bold">🔊</button>
                      <button type="button" data-btog="${esc(v.id)}" class="w-7 h-7 rounded-lg text-xs font-black ${known ? 'bg-mint text-white' : 'bg-white border border-ink/20 text-muted'}">✓</button>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </div>`;
      }).join('') || `<div class="bento-card p-8 text-center text-sm font-bold text-muted">Không tìm thấy từ vựng phù hợp.</div>`;

      bindBankQuickButtons(box);
    }

    if (bankView === 'table') {
      const tbody = document.getElementById('bank-table-tbody');
      tbody.innerHTML = filtered.map(v => {
        const f = getFieldMeta(v.field);
        const known = state.learnedIds.includes(v.id);
        return `
          <tr class="hover:bg-butterSoft/30">
            <td class="py-3 px-4">
              <div class="font-display font-black text-sm text-ink">${esc(v.term)}</div>
              <div class="text-[11px] font-mono-ipa text-muted">${esc(v.pos)} • ${esc(v.ipa)}</div>
            </td>
            <td class="py-3 px-4 font-bold text-mintDeep">${esc(v.vi)}</td>
            <td class="py-3 px-4 hidden md:table-cell text-xs">
              <span class="px-2 py-0.5 rounded-full font-bold" style="background:${f.bg}; color:${f.text}">${esc(f.icon)} ${esc(f.name)}</span>
              <div class="text-[11px] text-muted mt-1">${esc(v.day)}</div>
            </td>
            <td class="py-3 px-4 hidden lg:table-cell text-xs text-ink max-w-sm">
              <div>${esc(v.example)}</div>
              <div class="text-[11px] text-muted mt-0.5">💡 ${esc(v.tip)}</div>
            </td>
            <td class="py-3 px-4 text-right whitespace-nowrap">
              <button type="button" data-bspk="${esc(v.term)}" class="px-2.5 py-1 rounded-lg bg-skySoft text-skyDeep text-xs font-bold mr-1">🔊</button>
              <button type="button" data-btog="${esc(v.id)}" class="px-2.5 py-1 rounded-lg text-xs font-black ${known ? 'bg-mint text-white' : 'bg-canvas border border-ink/20 text-muted'}">${known ? '✓ Đã thuộc' : 'Đánh dấu'}</button>
            </td>
          </tr>`;
      }).join('');
      document.getElementById('bank-table-footer').textContent = `Hiển thị ${filtered.length} từ vựng & cụm từ (Chuẩn A1 → A1+)`;
      bindBankQuickButtons(tbody);
    }

    if (bankView === 'paraphrases') {
      const pairs = getAllParaphrases();
      const grid = document.getElementById('bank-paraphrases-grid');
      grid.innerHTML = pairs.map(p => `
        <div class="p-4 rounded-2xl bg-canvas border-[1.5px] border-ink/20 space-y-1.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="px-2 py-0.5 rounded-md bg-lavenderSoft text-lavenderDeep text-[11px] font-black">${esc(p.day)}</span>
            <button type="button" data-bspk="${esc(p.source)}. ${esc(p.target)}" class="px-2 py-0.5 rounded-lg bg-skySoft text-skyDeep text-xs font-bold">🔊 Nghe cặp từ</button>
          </div>
          <div class="font-display font-black text-sm sm:text-base text-ink">
            <span class="text-lavenderDeep">${esc(p.source)}</span>
            <span class="mx-1.5 text-muted">↔</span>
            <span class="text-mintDeep">${esc(p.target)}</span>
          </div>
          <div class="text-xs font-bold text-ink">Nghĩa: ${esc(p.vi)}</div>
          <div class="text-[11px] text-muted">${esc(p.note)}</div>
        </div>`).join('');
      bindBankQuickButtons(grid);
    }
  }

  function bindBankQuickButtons(container) {
    container.querySelectorAll('[data-bspk]').forEach(btn => {
      btn.addEventListener('click', () => window.AudioStudio.speak(btn.dataset.bspk));
    });
    container.querySelectorAll('[data-btog]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.btog;
        if (state.learnedIds.includes(id)) state.learnedIds = state.learnedIds.filter(x => x !== id);
        else state.learnedIds.push(id);
        saveState();
        updateHeaderBadges();
        renderBank();
      });
    });
  }

  /* ------------------------------------------------------------------------
     INITIALIZE ALL EVENT LISTENERS
     ------------------------------------------------------------------------ */
  function initApp() {
    loadState();
    populateFieldDropdowns();
    updateHeaderBadges();

    // Topic Switcher
    document.getElementById('topic-switcher').addEventListener('change', (e) => {
      state.topic = e.target.value;
      wotdItem = null;
      quick3Items = [];
      saveState();
      populateFieldDropdowns();
      switchTab(activeTab);
      toast('Đã chuyển chủ đề học tập!', 'butter');
    });

    // Top & Mobile Nav
    document.querySelectorAll('.nav-tab, .nav-tab-mobile').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Sound FX Toggle
    document.getElementById('sfx-toggle-btn').addEventListener('click', () => {
      state.sfx = !state.sfx;
      window.AudioStudio.setSfx(state.sfx);
      saveState();
      updateHeaderBadges();
      toast(state.sfx ? '🔔 Đã bật âm thanh hiệu ứng' : '🔕 Đã tắt âm thanh hiệu ứng', 'butter');
    });

    // Dashboard Widgets
    document.getElementById('tile-review-starred').addEventListener('click', () => {
      const hasStars = getAllVocab().some(v => state.starredIds.includes(v.id));
      document.getElementById('fc-filter-status').value = hasStars ? 'starred' : 'unlearned';
      switchTab('flashcards');
    });
    document.getElementById('tile-new-words').addEventListener('click', () => {
      document.getElementById('fc-filter-status').value = 'unlearned';
      switchTab('flashcards');
    });
    document.getElementById('tile-mistakes').addEventListener('click', () => {
      qbCat = 'mistakes';
      activeQSubTab = 'mcq';
      switchTab('questions');
    });
    document.getElementById('tile-games-score').addEventListener('click', () => switchTab('games'));

    document.getElementById('wotd-refresh-btn').addEventListener('click', () => {
      const pool = getAllVocab();
      wotdItem = pool[Math.floor(Math.random() * pool.length)];
      renderWotd();
    });
    document.getElementById('wotd-speak-btn').addEventListener('click', () => wotdItem && window.AudioStudio.speak(wotdItem.term));
    document.getElementById('wotd-slow-btn').addEventListener('click', () => wotdItem && window.AudioStudio.speak(wotdItem.term, { rate: 0.65 }));
    document.getElementById('wotd-open-fc').addEventListener('click', () => {
      document.getElementById('fc-filter-day').value = 'all';
      document.getElementById('fc-filter-type').value = 'all';
      document.getElementById('fc-filter-field').value = 'all';
      document.getElementById('fc-filter-status').value = 'all';
      applyFcFilters();
      if (wotdItem) {
        const pos = fcDeck.findIndex(v => v.id === wotdItem.id);
        if (pos >= 0) fcIdx = pos;
      }
      switchTab('flashcards');
    });

    document.getElementById('checklist-reset-btn').addEventListener('click', () => {
      state.missionsDone = {};
      saveState();
      renderChecklist();
    });

    document.getElementById('quick3-refresh-btn').addEventListener('click', () => {
      pickQuick3();
      renderQuick3();
    });

    document.querySelectorAll('.quick-launch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.gotoTab;
        const sub = btn.dataset.gotoSub;
        if (t === 'listening') {
          switchTab('listening');
          window.ListeningLab.switchModule(sub);
        } else if (t === 'questions') {
          activeQSubTab = sub;
          switchTab('questions');
        } else if (t === 'games') {
          activeGame = sub;
          switchTab('games');
        }
      });
    });

    // Flashcards Events
    ['fc-filter-day', 'fc-filter-type', 'fc-filter-field', 'fc-filter-status'].forEach(id => {
      document.getElementById(id).addEventListener('change', () => {
        applyFcFilters();
        renderFlashcard();
      });
    });
    document.getElementById('fc-reset-filters').addEventListener('click', () => {
      ['fc-filter-day', 'fc-filter-type', 'fc-filter-field', 'fc-filter-status'].forEach(id => {
        document.getElementById(id).value = 'all';
      });
      applyFcFilters();
      renderFlashcard();
    });
    document.getElementById('fc-shuffle-btn').addEventListener('click', () => {
      fcDeck.sort(() => Math.random() - 0.5);
      fcIdx = 0;
      renderFlashcard();
      toast('🔀 Đã xáo trộn bộ thẻ!', 'butter');
    });
    document.getElementById('fc-card-inner').addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      document.getElementById('fc-card-inner').classList.toggle('is-flipped');
      window.AudioStudio.playSfx('flip');
    });
    document.getElementById('fc-speak-normal').addEventListener('click', (e) => {
      e.stopPropagation();
      if (fcDeck[fcIdx]) window.AudioStudio.speak(fcDeck[fcIdx].term);
    });
    document.getElementById('fc-speak-slow').addEventListener('click', (e) => {
      e.stopPropagation();
      if (fcDeck[fcIdx]) window.AudioStudio.speak(fcDeck[fcIdx].term, { rate: 0.65 });
    });
    document.getElementById('fc-back-speak').addEventListener('click', (e) => {
      e.stopPropagation();
      if (fcDeck[fcIdx]) window.AudioStudio.speak(fcDeck[fcIdx].term);
    });
    document.getElementById('fc-speak-example').addEventListener('click', (e) => {
      e.stopPropagation();
      if (fcDeck[fcIdx]) window.AudioStudio.speak(fcDeck[fcIdx].example);
    });
    document.getElementById('fc-star-btn').addEventListener('click', () => {
      if (!fcDeck[fcIdx]) return;
      const id = fcDeck[fcIdx].id;
      if (state.starredIds.includes(id)) state.starredIds = state.starredIds.filter(x => x !== id);
      else state.starredIds.push(id);
      saveState();
      renderFlashcard();
    });
    document.getElementById('fc-prev-btn').addEventListener('click', () => { fcIdx--; renderFlashcard(); });
    document.getElementById('fc-next-btn').addEventListener('click', () => { fcIdx++; renderFlashcard(); });
    document.getElementById('fc-again-btn').addEventListener('click', () => markCardStatus('again'));
    document.getElementById('fc-review-btn').addEventListener('click', () => markCardStatus('star'));
    document.getElementById('fc-known-btn').addEventListener('click', () => markCardStatus('known'));

    // Global Keyboard Shortcuts (Flashcards & Scramble)
    document.addEventListener('keydown', (e) => {
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (activeTab === 'flashcards' && fcDeck.length) {
        if (e.code === 'Space') {
          e.preventDefault();
          document.getElementById('fc-card-inner').classList.toggle('is-flipped');
          window.AudioStudio.playSfx('flip');
        } else if (e.key === 'ArrowRight') { fcIdx++; renderFlashcard(); }
        else if (e.key === 'ArrowLeft') { fcIdx--; renderFlashcard(); }
        else if (e.key === '1') markCardStatus('again');
        else if (e.key === '2') markCardStatus('star');
        else if (e.key === '3') markCardStatus('known');
        else if (e.key.toLowerCase() === 's') window.AudioStudio.speak(fcDeck[fcIdx].term);
      } else if (activeTab === 'games' && activeGame === 'scramble' && scItem) {
        if (e.key === 'Backspace' && scPickedIndices.length) {
          scPickedIndices.pop();
          renderScrambleTiles();
        } else if (e.key === 'Enter' && scPickedIndices.length === scTargetChars.length) {
          checkScrambleWord();
        } else if (/^[a-zA-Z]$/.test(e.key)) {
          const ch = e.key.toLowerCase();
          const avail = scPoolTiles.find(t => t.ch === ch && !scPickedIndices.includes(t.tileId));
          if (avail) {
            scPickedIndices.push(avail.tileId);
            window.AudioStudio.playSfx('flip');
            renderScrambleTiles();
          }
        }
      }
    });

    // Mini-Games Events
    document.querySelectorAll('.game-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchGame(btn.dataset.game));
    });
    document.getElementById('sq-direction').addEventListener('change', nextSpeedQuestion);
    document.getElementById('sq-field').addEventListener('change', nextSpeedQuestion);
    document.getElementById('sq-sprint-btn').addEventListener('click', startSprint60s);
    document.getElementById('sq-speak-btn').addEventListener('click', () => sqCurrent && window.AudioStudio.speak(sqCurrent.term));
    document.getElementById('sq-next-btn').addEventListener('click', nextSpeedQuestion);

    document.getElementById('mm-new-btn').addEventListener('click', startMatchGame);
    document.getElementById('mm-size').addEventListener('change', startMatchGame);
    document.getElementById('mm-again-btn').addEventListener('click', startMatchGame);

    document.getElementById('sc-speak-btn').addEventListener('click', () => scItem && window.AudioStudio.speak(scItem.term));
    document.getElementById('sc-hint-btn').addEventListener('click', () => {
      if (!scItem || scPickedIndices.length >= scTargetChars.length) return;
      const nextPos = scPickedIndices.length;
      const neededChar = scTargetChars[nextPos];
      const tile = scPoolTiles.find(t => t.ch === neededChar && !scPickedIndices.includes(t.tileId));
      if (tile) {
        scPickedIndices.push(tile.tileId);
        renderScrambleTiles();
      }
    });
    document.getElementById('sc-clear-btn').addEventListener('click', () => { scPickedIndices = []; renderScrambleTiles(); });
    document.getElementById('sc-check-btn').addEventListener('click', checkScrambleWord);
    document.getElementById('sc-skip-btn').addEventListener('click', nextScrambleWord);

    document.getElementById('sb-speak-btn').addEventListener('click', () => {
      const item = getAllBuilders()[sbPos];
      if (item) window.AudioStudio.speak(item.words.join(' '));
    });
    document.getElementById('sb-reset-btn').addEventListener('click', renderBuilderRound);
    document.getElementById('sb-check-btn').addEventListener('click', checkBuilderSentence);
    document.getElementById('sb-next-btn').addEventListener('click', () => {
      sbPos = (sbPos + 1) % Math.max(1, getAllBuilders().length);
      renderBuilderRound();
    });

    document.getElementById('ph-speak-btn').addEventListener('click', () => phCurrent && window.AudioStudio.speak(phCurrent.source));

    document.querySelectorAll('.aq-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        aqMode = btn.dataset.amode;
        document.querySelectorAll('.aq-mode-btn').forEach(b => {
          const on = b.dataset.amode === aqMode;
          b.className = `aq-mode-btn px-3 py-1.5 rounded-xl text-xs font-extrabold ${on ? 'bg-ink text-white' : 'bg-canvas text-ink border border-ink/20'}`;
        });
        nextAudioGameRound();
      });
    });
    document.getElementById('aq-big-play').addEventListener('click', () => aqItem && window.AudioStudio.speak(aqItem.term));
    document.getElementById('aq-normal-btn').addEventListener('click', () => aqItem && window.AudioStudio.speak(aqItem.term, { rate: 0.95 }));
    document.getElementById('aq-slow-btn').addEventListener('click', () => aqItem && window.AudioStudio.speak(aqItem.term, { rate: 0.65 }));
    document.getElementById('aq-type-hint-btn').addEventListener('click', () => {
      if (!aqItem) return;
      const inp = document.getElementById('aq-type-input');
      inp.value = aqItem.term.slice(0, Math.min(2, aqItem.term.length));
      inp.focus();
    });
    document.getElementById('aq-type-submit').addEventListener('click', () => {
      if (!aqItem) return;
      const val = document.getElementById('aq-type-input').value;
      showAudioGameFeedback(norm(val) === norm(aqItem.term));
    });
    document.getElementById('aq-type-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && aqItem) {
        showAudioGameFeedback(norm(e.target.value) === norm(aqItem.term));
      }
    });

    // Question Hub Events
    document.querySelectorAll('.qhub-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchQuestionSubTab(btn.dataset.qtab));
    });
    document.querySelectorAll('.qb-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        qbCat = btn.dataset.qcat;
        qbPos = 0;
        applyQbFilters();
        renderQbQuestion();
      });
    });
    document.getElementById('qb-day-filter').addEventListener('change', (e) => {
      qbDay = e.target.value;
      qbPos = 0;
      applyQbFilters();
      renderQbQuestion();
    });
    document.getElementById('qb-reset-btn').addEventListener('click', () => {
      getAllQuestions().forEach(q => { delete state.questionResults[q.id]; });
      saveState();
      applyQbFilters();
      renderQbQuestion();
      toast('🔄 Đã đặt lại trạng thái bộ câu hỏi hiện tại', 'butter');
    });
    document.getElementById('qb-show-all-btn').addEventListener('click', () => {
      qbCat = 'all';
      qbDay = 'all';
      document.getElementById('qb-day-filter').value = 'all';
      applyQbFilters();
      renderQbQuestion();
    });
    document.getElementById('qb-speak-sentence').addEventListener('click', () => {
      const q = qbFiltered[qbPos];
      if (q) window.AudioStudio.speak(q.speak || q.q);
    });
    document.getElementById('qb-retry-btn').addEventListener('click', () => {
      const q = qbFiltered[qbPos];
      if (!q) return;
      delete state.questionResults[q.id];
      saveState();
      renderQbStatsAndMap(getAllQuestions());
      renderQbQuestion();
    });
    document.getElementById('qb-prev-btn').addEventListener('click', () => {
      if (!qbFiltered.length) return;
      qbPos = (qbPos - 1 + qbFiltered.length) % qbFiltered.length;
      renderQbQuestion();
      renderQbStatsAndMap(getAllQuestions());
    });
    document.getElementById('qb-next-btn').addEventListener('click', () => {
      if (!qbFiltered.length) return;
      qbPos = (qbPos + 1) % qbFiltered.length;
      renderQbQuestion();
      renderQbStatsAndMap(getAllQuestions());
    });
    document.getElementById('qb-random-btn').addEventListener('click', () => {
      if (!qbFiltered.length) return;
      qbPos = Math.floor(Math.random() * qbFiltered.length);
      renderQbQuestion();
      renderQbStatsAndMap(getAllQuestions());
    });

    // Reading Workbook Events
    const passageBody = document.getElementById('rd-passage-body');
    // Listen at document level as well: mouseup can target nested inline spans/marks.
    document.addEventListener('selectionchange', scheduleReadingNoteSelectionCheck);
    document.addEventListener('mouseup', scheduleReadingNoteSelectionCheck);
    passageBody.addEventListener('mouseup', scheduleReadingNoteSelectionCheck);
    passageBody.addEventListener('touchend', () => window.setTimeout(openReadingNoteForSelection, 80), { passive: true });
    passageBody.addEventListener('keyup', (event) => {
      if (event.shiftKey || event.key === 'ArrowLeft' || event.key === 'ArrowRight' || event.key === 'Home' || event.key === 'End') {
        window.setTimeout(openReadingNoteForSelection, 0);
      }
    });
    passageBody.addEventListener('click', (event) => {
      const marker = event.target.closest('.reading-note-ruby');
      if (!marker) return;
      const note = readingNoteItems.find(item => String(item.id) === marker.dataset.rdNoteId);
      if (note) openReadingNotePopup(marker.getBoundingClientRect(), note);
    });

    document.getElementById('reading-toggle-notes').addEventListener('click', () => {
      const rd = getActiveReading();
      if (!rd) return;
      readingNotesVisible = !readingNotesVisible;
      try {
        localStorage.setItem(getReadingNotesVisibilityKey(rd), readingNotesVisible ? 'visible' : 'hidden');
      } catch (e) {}
      updateReadingNotesToggle();
    });

    document.getElementById('rd-note-colors').addEventListener('click', (event) => {
      const colorButton = event.target.closest('[data-note-color]');
      if (!colorButton) return;
      selectedReadingNoteColor = colorButton.dataset.noteColor;
      updateReadingNoteColorUI();
    });
    document.getElementById('rd-note-save').addEventListener('click', saveReadingNote);
    document.getElementById('rd-note-cancel').addEventListener('click', () => {
      closeReadingNotePopup();
      const selection = window.getSelection();
      if (selection) selection.removeAllRanges();
    });
    document.getElementById('rd-note-delete').addEventListener('click', deleteReadingNote);
    document.getElementById('rd-note-input').addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        saveReadingNote();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        closeReadingNotePopup();
      }
    });
    document.addEventListener('mousedown', (event) => {
      const popup = document.getElementById('rd-note-popup');
      if (popup.classList.contains('hidden') || popup.contains(event.target)) return;
      if (event.target.closest('.reading-note-ruby')) return;
      closeReadingNotePopup();
    }, true);

    document.getElementById('reading-speak-passage').addEventListener('click', () => {
      const rd = (window.SCHOOL_READINGS || [])[activeReadingIdx];
      if (!rd) return;
      const lines = rd.paragraphs.map(p => ({ speaker: 'Narrator', en: p.text }));
      window.AudioStudio.speakSequence(lines, { pauseMs: 450 });
    });
    document.getElementById('reading-toggle-clues').addEventListener('click', () => {
      const rd = (window.SCHOOL_READINGS || [])[activeReadingIdx];
      if (!rd) return;
      showReadingClues = !showReadingClues;
      renderReadingPassageText(rd);
    });
    document.getElementById('rd-pop-speak').addEventListener('click', () => {
      const t = document.getElementById('rd-pop-term').textContent;
      if (t) window.AudioStudio.speak(t);
    });
    document.getElementById('rd-pop-close').addEventListener('click', () => {
      document.getElementById('rd-vocab-popup').classList.add('hidden');
    });
    document.getElementById('rd-submit-btn').addEventListener('click', gradeActiveReading);
    document.getElementById('rd-reset-btn').addEventListener('click', () => {
      showReadingClues = false;
      renderReadingWorkbook();
    });

    // Bank Events
    document.querySelectorAll('.bview-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        bankView = btn.dataset.bview;
        renderBank();
      });
    });
    ['bank-search-input', 'bank-filter-field', 'bank-filter-type', 'bank-filter-status'].forEach(id => {
      const el = document.getElementById(id);
      el.addEventListener(id === 'bank-search-input' ? 'input' : 'change', renderBank);
    });
    document.getElementById('bank-export-csv').addEventListener('click', () => {
      const rows = [['Term', 'Type', 'POS', 'IPA', 'Vietnamese', 'Day', 'Example', 'Tip']];
      getAllVocab().forEach(v => {
        rows.push([v.term, v.type, v.pos, v.ipa, v.vi, v.day, v.example, v.tip]);
      });
      const csv = '\uFEFF' + rows.map(r => r.map(c => `"${String(c || '').replace(/"/g, '""')}"`).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `sotay-ielts-${state.topic}-a1plus.csv`;
      a.click();
      toast('📤 Đã tải xuống file CSV từ vựng!', 'mint');
    });

    // Add Word Modal
    const openAddModal = () => document.getElementById('modal-add-word').classList.remove('hidden');
    const closeAddModal = () => document.getElementById('modal-add-word').classList.add('hidden');
    document.getElementById('dash-add-word-btn').addEventListener('click', openAddModal);
    document.getElementById('bank-add-word-btn').addEventListener('click', openAddModal);
    document.getElementById('close-add-word-modal').addEventListener('click', closeAddModal);
    document.getElementById('cancel-add-word').addEventListener('click', closeAddModal);
    document.getElementById('form-add-word').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const item = {
        id: 'cust_' + Date.now(),
        topic: fd.get('topic') || 'school',
        term: String(fd.get('term') || '').trim(),
        type: fd.get('type') || 'keyword',
        pos: String(fd.get('pos') || 'n').trim(),
        ipa: String(fd.get('ipa') || '/.../').trim(),
        vi: String(fd.get('vi') || '').trim(),
        field: fd.get('field') || 'sch_tools',
        related: [],
        example: String(fd.get('example') || '').trim() || `I am learning "${fd.get('term')}".`,
        exampleVi: String(fd.get('exampleVi') || '').trim(),
        tip: String(fd.get('tip') || 'Từ vựng tự thêm vào sổ tay cá nhân.').trim(),
        day: 'Tự thêm'
      };
      state.customWords.push(item);
      saveState();
      e.target.reset();
      closeAddModal();
      switchTab(activeTab);
      toast(`➕ Đã thêm "${item.term}" vào sổ tay!`, 'mint');
    });

    // Settings & Backup Modal
    const openSettings = () => {
      document.getElementById('settings-name-input').value = state.learnerName || 'Hoàng';
      document.getElementById('modal-settings').classList.remove('hidden');
    };
    const closeSettings = () => document.getElementById('modal-settings').classList.add('hidden');
    document.getElementById('open-settings-btn').addEventListener('click', openSettings);
    document.getElementById('brand-profile-btn').addEventListener('click', openSettings);
    document.getElementById('close-settings-modal').addEventListener('click', closeSettings);
    document.getElementById('settings-done-btn').addEventListener('click', closeSettings);

    document.getElementById('settings-save-name').addEventListener('click', () => {
      const val = document.getElementById('settings-name-input').value.trim();
      if (val) {
        state.learnerName = val;
        saveState();
        updateHeaderBadges();
        toast(`Chào ${val}! Đã cập nhật tên trên sổ tay ♡`, 'mint');
      }
    });

    document.getElementById('settings-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `sotay-ielts-plus-backup-${todayStr()}.json`;
      a.click();
      toast('⬇️ Đã tải file sao lưu tiến độ (.json)!', 'mint');
    });

    document.getElementById('settings-import-json').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          Object.assign(state, parsed);
          saveState();
          closeSettings();
          switchTab(activeTab);
          toast('⬆️ Đã khôi phục toàn bộ tiến độ học thành công!', 'mint');
        } catch (err) {
          toast('File sao lưu không hợp lệ.', 'coral');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('settings-reset-progress').addEventListener('click', () => {
      state.learnedIds = [];
      state.starredIds = [];
      state.questionResults = {};
      state.mistakeQuestionIds = [];
      state.completedDialogues = [];
      state.completedForms = [];
      state.completedTraps = [];
      state.completedReadings = [];
      state.missionsDone = {};
      saveState();
      closeSettings();
      switchTab(activeTab);
      toast('🗑️ Đã đặt lại tiến độ học về ban đầu.', 'butter');
    });

    // Init Listening Lab & Render Initial Tab
    window.ListeningLab.init();
    switchTab('today');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
