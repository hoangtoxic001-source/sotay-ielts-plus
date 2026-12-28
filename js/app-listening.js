/* ==========================================================================
   AUDIO ENGINE (2-VOICE TTS + SOUND FX) & 4-MODULE A1+ LISTENING STUDIO
   ========================================================================== */

window.AudioStudio = (function () {
  let accent = 'en-GB';
  let baseRate = 0.85; // Mặc định 0.85x vừa sức A1+ (không bị nhanh/ngợp)
  let sfxEnabled = true;
  let voices = [];
  let activeSeqToken = 0;
  let audioCtx = null;

  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    voices = window.speechSynthesis.getVoices() || [];
  }
  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function setEqualizer(on) {
    const pill = document.getElementById('global-eq-pill');
    if (!pill) return;
    if (on) {
      pill.classList.remove('hidden');
      pill.classList.add('flex', 'is-speaking');
    } else {
      pill.classList.add('hidden');
      pill.classList.remove('flex', 'is-speaking');
    }
  }

  function pickVoice(targetAccent, roleIndex) {
    if (!voices.length && 'speechSynthesis' in window) {
      voices = window.speechSynthesis.getVoices() || [];
    }
    const langPrefix = targetAccent.slice(0, 2);
    const matching = voices.filter(v => v.lang === targetAccent);
    const pool = matching.length ? matching : voices.filter(v => v.lang && v.lang.startsWith(langPrefix));
    if (!pool.length) return null;
    if (roleIndex === 1 && pool.length > 1) return pool[1];
    const googleV = pool.find(v => v.name.includes('Google'));
    return googleV || pool[0];
  }

  function stopAll() {
    activeSeqToken++;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setEqualizer(false);
  }

  function cleanSpeechText(raw) {
    return String(raw || '')
      .replace(/\*\*/g, '')
      .replace(/___+/g, ' blank ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function speak(text, opts = {}) {
    stopAll();
    const token = activeSeqToken;
    if (!('speechSynthesis' in window)) {
      if (window.AppUI && window.AppUI.toast) {
        window.AppUI.toast('Trình duyệt hiện tại không hỗ trợ đọc giọng nói.', 'coral');
      }
      if (opts.onEnd) opts.onEnd();
      return;
    }
    const utter = new SpeechSynthesisUtterance(cleanSpeechText(text));
    const useAccent = opts.accent || accent;
    utter.lang = useAccent;
    const v = pickVoice(useAccent, opts.roleIndex || 0);
    if (v) utter.voice = v;
    utter.rate = opts.rate || baseRate;
    utter.pitch = opts.pitch || (opts.roleIndex === 1 ? 1.09 : 0.98);
    setEqualizer(true);
    utter.onend = () => {
      if (token === activeSeqToken) setEqualizer(false);
      if (opts.onEnd && token === activeSeqToken) opts.onEnd();
    };
    utter.onerror = () => {
      setEqualizer(false);
      if (opts.onEnd && token === activeSeqToken) opts.onEnd();
    };
    window.speechSynthesis.speak(utter);
  }

  function speakSequence(lines, hooks = {}) {
    stopAll();
    const token = activeSeqToken;
    if (!('speechSynthesis' in window) || !lines || !lines.length) {
      if (hooks.onFinish) hooks.onFinish();
      return;
    }
    const speakersSeen = [];
    let idx = 0;

    function next() {
      if (token !== activeSeqToken) return;
      if (idx >= lines.length) {
        setEqualizer(false);
        if (hooks.onFinish) hooks.onFinish();
        return;
      }
      const line = lines[idx];
      if (!speakersSeen.includes(line.speaker)) speakersSeen.push(line.speaker);
      const roleIndex = speakersSeen.indexOf(line.speaker) % 2;

      if (hooks.onLine) hooks.onLine(idx, line, lines.length);

      const utter = new SpeechSynthesisUtterance(cleanSpeechText(line.en));
      utter.lang = accent;
      const v = pickVoice(accent, roleIndex);
      if (v) utter.voice = v;
      utter.rate = hooks.rate || baseRate;
      utter.pitch = roleIndex === 1 ? 1.1 : 0.96;
      setEqualizer(true);

      utter.onend = () => {
        if (token !== activeSeqToken) return;
        idx++;
        const pauseMs = hooks.pauseMs || 380;
        setTimeout(next, pauseMs);
      };
      utter.onerror = () => {
        setEqualizer(false);
      };
      window.speechSynthesis.speak(utter);
    }

    next();
  }

  // Gentle Stationery Sound FX using Web Audio API
  function playSfx(type) {
    if (!sfxEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'correct') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(783.99, now + 0.08);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === 'wrong') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.setValueAtTime(185, now + 0.1);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === 'flip') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(420, now);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.08);
      }
    } catch (e) {
      // Ignore Web Audio policy errors silently
    }
  }

  return {
    speak,
    speakSequence,
    stopAll,
    playSfx,
    getAccent: () => accent,
    setAccent: (a) => { accent = a; },
    getRate: () => baseRate,
    setRate: (r) => { baseRate = Number(r) || 0.85; },
    isSfxOn: () => sfxEnabled,
    setSfx: (on) => { sfxEnabled = !!on; },
    getToken: () => activeSeqToken
  };
})();

/* ==========================================================================
   LISTENING LAB CONTROLLER (4 MODULES FOR A1 → A1+)
   ========================================================================== */
window.ListeningLab = (function () {
  let activeModule = 'dialogues';
  let dlgFilter = 'all';
  let activeDlgIdx = 0;
  let activeDlgStep = 1;
  let showEn = true;
  let showVi = true;
  let shadowIdx = 0;
  let shadowLooping = false;
  let shadowTimer = null;

  // Step 3 Ordering state
  let orderTargetLines = [];
  let orderPoolLines = [];
  let orderPickedLines = [];

  // Module 2 (Forms) state
  let activeFormIdx = 0;

  // Module 3 (Traps) state
  let trapCat = 'all';
  let trapFiltered = [];
  let trapPos = 0;

  // Module 4 (Sentence Dictation) state
  let sdictDay = 'all';
  let sdictFiltered = [];
  let sdictPos = 0;

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[.,!?;:'"()\-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getDialogues() {
    const topic = window.AppState ? window.AppState.topic : 'school';
    if (topic === 'school') return window.SCHOOL_DIALOGUES || [];
    if (topic === 'plans') return window.PLANS_DIALOGUES || [];
    return [...(window.SCHOOL_DIALOGUES || []), ...(window.PLANS_DIALOGUES || [])];
  }

  function switchModule(modId) {
    activeModule = modId;
    window.AudioStudio.stopAll();
    stopShadowLoop();
    document.querySelectorAll('.lmod-panel').forEach(el => el.classList.add('hidden'));
    const target = document.getElementById(`lmod-panel-${modId}`);
    if (target) target.classList.remove('hidden');

    document.querySelectorAll('.lmod-btn').forEach(btn => {
      const on = btn.dataset.lmod === modId;
      btn.className = `lmod-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition ${
        on ? 'bg-ink text-white shadow-sm' : 'bg-white text-ink border border-ink/20 hover:bg-butterSoft'
      }`;
    });

    if (modId === 'dialogues') renderDialogueModule();
    if (modId === 'forms') renderFormsModule();
    if (modId === 'traps') renderTrapsModule();
    if (modId === 'sentences') renderSentencesModule();
  }

  /* ------------------------------------------------------------------------
     MODULE 1: 5-STEP DIALOGUES & MONOLOGUES
     ------------------------------------------------------------------------ */
  function renderDialogueModule() {
    const all = getDialogues();
    if (!all.length) return;
    if (activeDlgIdx >= all.length) activeDlgIdx = 0;
    renderDialogueList(all);
    renderActiveDialogue(all[activeDlgIdx]);
  }

  function renderDialogueList(all) {
    const box = document.getElementById('dlg-list-box');
    if (!box) return;
    const doneIds = window.AppState.completedDialogues || [];
    const filtered = all.map((d, idx) => ({ d, idx })).filter(({ d }) => {
      if (dlgFilter === 'A1' && d.level !== 'A1') return false;
      if (dlgFilter === 'A1+' && d.level !== 'A1+') return false;
      if (dlgFilter === 'todo' && doneIds.includes(d.id)) return false;
      return true;
    });

    if (!filtered.length) {
      box.innerHTML = `<div class="p-4 text-center text-xs font-bold text-muted">🎉 Bạn đã hoàn thành tất cả bài nghe trong bộ lọc này!</div>`;
      return;
    }

    box.innerHTML = filtered.map(({ d, idx }) => {
      const isAct = idx === activeDlgIdx;
      const isDone = doneIds.includes(d.id);
      return `
        <button type="button" data-dlg-idx="${idx}" class="dlg-item-btn w-full p-3 rounded-2xl border-[1.5px] text-left transition flex items-start gap-2.5 ${
          isAct ? 'bg-butterSoft border-ink shadow-[0_2px_0_#25283D]' : 'bg-white border-ink/15 hover:border-ink/50'
        }">
          <span class="text-lg shrink-0 mt-0.5">${esc(d.icon || '🎧')}</span>
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-1">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-black ${d.level === 'A1' ? 'bg-mintSoft text-mintDeep' : 'bg-lavenderSoft text-lavenderDeep'}">${esc(d.level)} ${d.day && d.day !== d.level ? '• ' + esc(d.day) : ''}</span>
              ${isDone ? '<span class="text-xs font-black text-mintDeep">✓ Xong</span>' : `<span class="text-[10px] text-muted font-bold">${d.lines.length} câu</span>`}
            </div>
            <div class="font-display font-black text-xs sm:text-sm text-ink mt-1 leading-snug">${esc(d.title)}</div>
          </div>
        </button>`;
    }).join('');

    box.querySelectorAll('.dlg-item-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.AudioStudio.stopAll();
        stopShadowLoop();
        activeDlgIdx = Number(btn.dataset.dlgIdx);
        shadowIdx = 0;
        renderDialogueModule();
      });
    });
  }

  function renderActiveDialogue(dlg) {
    if (!dlg) return;
    const doneIds = window.AppState.completedDialogues || [];
    const isDone = doneIds.includes(dlg.id);

    document.getElementById('dlg-level-pill').textContent = `Trình độ ${dlg.level}${dlg.day && dlg.day !== dlg.level ? ' • ' + dlg.day : ''}`;
    document.getElementById('dlg-meta-text').textContent = `${dlg.lines.length} câu thoại • ${dlg.blanks.length} từ khóa`;
    document.getElementById('dlg-title').textContent = `${dlg.icon || '🎧'} ${dlg.title}`;
    document.getElementById('dlg-context').textContent = dlg.context;

    const doneBtn = document.getElementById('dlg-done-btn');
    doneBtn.textContent = isDone ? '✓ Đã hoàn thành' : '✓ Đánh dấu xong';
    doneBtn.className = `btn-tactile px-3.5 py-1.5 rounded-xl text-xs font-extrabold shrink-0 ${
      isDone ? 'bg-mint text-white' : 'bg-white text-ink'
    }`;

    document.getElementById('dlg-progress-bar').style.width = '0%';
    document.getElementById('dlg-status-text').textContent = 'Sẵn sàng phát';

    setDialogueStep(activeDlgStep, dlg);
  }

  function setDialogueStep(stepNum, dlgOverride) {
    activeDlgStep = stepNum;
    stopShadowLoop();
    const all = getDialogues();
    const dlg = dlgOverride || all[activeDlgIdx];
    if (!dlg) return;

    document.querySelectorAll('.dstep-panel').forEach(p => p.classList.add('hidden'));
    const panel = document.getElementById(`dstep-panel-${stepNum}`);
    if (panel) panel.classList.remove('hidden');

    document.querySelectorAll('.dstep-btn').forEach(btn => {
      const on = Number(btn.dataset.dstep) === stepNum;
      btn.className = `dstep-btn ${Number(btn.dataset.dstep) === 5 ? 'col-span-2 sm:col-span-1' : ''} p-2.5 rounded-xl border-[1.5px] text-left transition ${
        on ? 'bg-butterSoft border-ink shadow-[0_2px_0_#25283D]' : 'bg-white border-ink/20 hover:bg-canvas'
      }`;
    });

    if (stepNum === 1) renderDlgStep1(dlg);
    if (stepNum === 2) renderDlgStep2(dlg);
    if (stepNum === 3) initDlgStep3Order(dlg);
    if (stepNum === 4) renderDlgStep4(dlg);
    if (stepNum === 5) renderDlgStep5(dlg);
  }

  function renderDlgStep1(dlg) {
    const peekBox = document.getElementById('dlg-peek-box');
    peekBox.classList.add('hidden');
    peekBox.innerHTML = dlg.lines.map(l => `<div><strong>${esc(l.speaker)}:</strong> ${esc(l.en)} <span class="text-muted italic">(${esc(l.vi)})</span></div>`).join('');

    const qBox = document.getElementById('dlg-quiz-box');
    document.getElementById('dlg-quiz-score').textContent = '';

    qBox.innerHTML = dlg.questions.map((q, qi) => {
      if (q.type === 'mcq' || q.type === 'tf') {
        return `
          <div class="p-4 rounded-2xl bg-canvas border border-ink/15 space-y-2.5" data-qidx="${qi}">
            <div class="font-display font-black text-sm text-ink">${esc(q.q)}</div>
            <div class="space-y-1.5">
              ${q.options.map(opt => `
                <label class="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-ink/15 cursor-pointer hover:bg-butterSoft/50 text-xs sm:text-sm font-semibold">
                  <input type="radio" name="dlgq_${qi}" value="${esc(opt)}" class="w-4 h-4 accent-[#52B788]" />
                  <span>${esc(opt)}</span>
                </label>`).join('')}
            </div>
            <div class="dlg-q-fb hidden text-xs font-bold pt-1"></div>
          </div>`;
      }
      return `
        <div class="p-4 rounded-2xl bg-canvas border border-ink/15 space-y-2.5" data-qidx="${qi}">
          <div class="font-display font-black text-sm text-ink">${esc(q.q)}</div>
          <input type="text" data-short-q="${qi}" placeholder="Nhập câu trả lời ngắn (1–3 từ hoặc số)..." class="w-full sm:w-72 px-3.5 py-2 rounded-xl bg-white border-[1.5px] border-ink/30 text-xs sm:text-sm font-bold focus:outline-none focus:border-ink" />
          <div class="dlg-q-fb hidden text-xs font-bold pt-1"></div>
        </div>`;
    }).join('');
  }

  function checkDlgStep1() {
    const dlg = getDialogues()[activeDlgIdx];
    if (!dlg) return;
    let correctCount = 0;

    dlg.questions.forEach((q, qi) => {
      const card = document.querySelector(`#dlg-quiz-box [data-qidx="${qi}"]`);
      const fb = card.querySelector('.dlg-q-fb');
      let userVal = '';
      if (q.type === 'mcq' || q.type === 'tf') {
        const checked = card.querySelector(`input[name="dlgq_${qi}"]:checked`);
        userVal = checked ? checked.value : '';
      } else {
        const inp = card.querySelector(`input[data-short-q="${qi}"]`);
        userVal = inp ? inp.value : '';
      }

      const accepted = [q.answer, ...(q.alt || [])].map(norm);
      const ok = userVal && accepted.includes(norm(userVal));
      if (ok) correctCount++;

      fb.classList.remove('hidden');
      fb.className = `dlg-q-fb text-xs font-bold pt-1 ${ok ? 'text-mintDeep' : 'text-coralDeep'}`;
      fb.innerHTML = `${ok ? '✓ Chính xác!' : `✕ Đáp án đúng: <u>${esc(q.answer)}</u>.`} <span class="text-ink font-medium">${esc(q.explain)}</span>`;
    });

    document.getElementById('dlg-quiz-score').textContent = `Kết quả: ${correctCount} / ${dlg.questions.length} câu đúng`;
    if (correctCount === dlg.questions.length) {
      window.AudioStudio.playSfx('correct');
      window.AppActions.rewardHearts(3, 'Hoàn thành xuất sắc Quiz Nghe Bước 1!');
      window.AppActions.completeMission('m_listen');
    } else {
      window.AudioStudio.playSfx('wrong');
    }
  }

  function renderDlgStep2(dlg) {
    const box = document.getElementById('dlg-dict-lines');
    document.getElementById('dlg-dict-score').textContent = '';
    const best = (window.AppState.dictationBest || {})[dlg.id];
    document.getElementById('dlg-dict-best').textContent = best ? `Kỷ lục: ${best}/${dlg.blanks.length}` : `${dlg.blanks.length} ô trống`;

    box.innerHTML = dlg.lines.map((line, li) => {
      const lineBlanks = dlg.blanks.map((b, bi) => ({ ...b, bi })).filter(b => b.lineIdx === li);
      let htmlText = esc(line.en);
      lineBlanks.forEach(b => {
        const escapedAns = b.answer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const reg = new RegExp(escapedAns, 'i');
        const widthCh = Math.max(10, b.answer.length + 3);
        const inputHtml = `<span class="inline-flex items-center gap-1 mx-1">
          <input type="text" data-blank-idx="${b.bi}" style="width:${widthCh}ch" placeholder="..." class="ielts-blank-input text-xs sm:text-sm" />
          <button type="button" data-hint-bi="${b.bi}" class="px-1.5 py-0.5 rounded bg-butterSoft text-[11px] font-black text-butterDeep hover:bg-butter" title="Gợi ý chữ cái đầu">💡</button>
        </span>`;
        htmlText = htmlText.replace(reg, inputHtml);
      });

      return `
        <div class="p-3.5 rounded-2xl bg-canvas border border-ink/15 flex items-start gap-2.5">
          <button type="button" data-play-line="${li}" class="btn-tactile w-8 h-8 rounded-xl bg-skySoft text-skyDeep text-xs font-black shrink-0 mt-0.5" title="Nghe riêng câu này">🔊</button>
          <div class="flex-1 text-xs sm:text-sm leading-7 font-semibold text-ink">
            <span class="font-black text-lavenderDeep mr-1">${esc(line.speaker)}:</span>
            ${htmlText}
            <div class="text-[11px] text-muted italic mt-0.5">${esc(line.vi)}</div>
          </div>
        </div>`;
    }).join('');

    box.querySelectorAll('[data-play-line]').forEach(btn => {
      btn.addEventListener('click', () => {
        const l = dlg.lines[Number(btn.dataset.playLine)];
        if (l) window.AudioStudio.speak(l.en);
      });
    });

    box.querySelectorAll('[data-hint-bi]').forEach(btn => {
      btn.addEventListener('click', () => {
        const bi = Number(btn.dataset.hintBi);
        const ans = dlg.blanks[bi].answer;
        const inp = box.querySelector(`input[data-blank-idx="${bi}"]`);
        if (inp) {
          const hintWords = ans.split(' ').map(w => w[0] + '_'.repeat(Math.max(1, w.length - 1))).join(' ');
          window.AppUI.toast(`Gợi ý: "${hintWords}" (${ans.split(' ').length} từ)`, 'butter');
          if (!inp.value) inp.value = ans[0];
          inp.focus();
        }
      });
    });
  }

  function checkDlgStep2() {
    const dlg = getDialogues()[activeDlgIdx];
    if (!dlg) return;
    let right = 0;
    dlg.blanks.forEach((b, bi) => {
      const inp = document.querySelector(`#dlg-dict-lines input[data-blank-idx="${bi}"]`);
      if (!inp) return;
      const ok = norm(inp.value) === norm(b.answer);
      inp.classList.remove('is-correct', 'is-wrong');
      inp.classList.add(ok ? 'is-correct' : 'is-wrong');
      if (ok) {
        right++;
      } else {
        inp.title = `Đáp án: ${b.answer}`;
      }
    });

    const prev = (window.AppState.dictationBest || {})[dlg.id] || 0;
    if (right > prev) {
      window.AppState.dictationBest[dlg.id] = right;
      window.AppActions.save();
    }
    document.getElementById('dlg-dict-best').textContent = `Kỷ lục: ${Math.max(right, prev)}/${dlg.blanks.length}`;

    const wrongList = dlg.blanks
      .filter((b, bi) => {
        const inp = document.querySelector(`#dlg-dict-lines input[data-blank-idx="${bi}"]`);
        return !inp || norm(inp.value) !== norm(b.answer);
      })
      .map(b => b.answer);

    document.getElementById('dlg-dict-score').textContent = wrongList.length
      ? `Đúng ${right}/${dlg.blanks.length} • Đáp án cần sửa: ${wrongList.join(', ')}`
      : `🎉 Tuyệt đỉnh! Đúng trọn vẹn ${right}/${dlg.blanks.length} cụm từ!`;

    if (right === dlg.blanks.length) {
      window.AudioStudio.playSfx('correct');
      window.AppActions.rewardHearts(4, 'Chép chính tả chuẩn 100%!');
      window.AppActions.completeMission('m_listen');
    } else {
      window.AudioStudio.playSfx('wrong');
    }
  }

  // STEP 3 (NEW!): LISTEN & SEQUENCE DIALOGUE ORDER
  function initDlgStep3Order(dlg) {
    // Chọn tối đa 5 câu đầu để vừa sức A1+ không bị ngợp
    orderTargetLines = dlg.lines.slice(0, Math.min(5, dlg.lines.length)).map((l, idx) => ({
      idx,
      speaker: l.speaker,
      en: l.en,
      vi: l.vi
    }));
    orderPickedLines = [];
    orderPoolLines = [...orderTargetLines].sort(() => Math.random() - 0.5);
    // Đảm bảo đã xáo trộn
    if (orderPoolLines.length > 1 && orderPoolLines.every((item, i) => item.idx === i)) {
      orderPoolLines.reverse();
    }
    document.getElementById('dlg-order-feedback').classList.add('hidden');
    renderDlgStep3UI();
  }

  function renderDlgStep3UI() {
    const pickedEl = document.getElementById('dlg-order-picked');
    const poolEl = document.getElementById('dlg-order-pool');
    const fbEl = document.getElementById('dlg-order-feedback');

    if (!orderPickedLines.length) {
      pickedEl.innerHTML = `<div class="text-xs text-muted italic text-center py-2">Chạm lần lượt các câu bên dưới theo đúng thứ tự bài nghe (Câu 1 → Câu ${orderTargetLines.length})</div>`;
    } else {
      pickedEl.innerHTML = orderPickedLines.map((item, pos) => `
        <div data-unpick="${pos}" class="p-2.5 rounded-xl bg-mintSoft border border-mint flex items-center justify-between gap-2 cursor-pointer hover:opacity-85 text-xs sm:text-sm font-bold text-ink">
          <div><span class="px-2 py-0.5 rounded-md bg-mint text-white text-[11px] font-black mr-1.5">${pos + 1}</span> <strong>${esc(item.speaker)}:</strong> ${esc(item.en)}</div>
          <span class="text-xs text-muted shrink-0">✕ Bỏ ra</span>
        </div>`).join('');
    }

    poolEl.innerHTML = orderPoolLines.map((item, pos) => `
      <div class="p-2.5 rounded-xl bg-white border-[1.5px] border-ink/20 hover:border-ink flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-ink">
        <button type="button" data-pick="${pos}" class="flex-1 text-left">
          <strong class="text-lavenderDeep">${esc(item.speaker)}:</strong> ${esc(item.en)}
        </button>
        <button type="button" data-order-speak="${pos}" class="px-2 py-1 rounded-lg bg-skySoft text-skyDeep text-xs font-bold shrink-0">🔊</button>
      </div>`).join('');

    pickedEl.querySelectorAll('[data-unpick]').forEach(el => {
      el.addEventListener('click', () => {
        const pos = Number(el.dataset.unpick);
        const [removed] = orderPickedLines.splice(pos, 1);
        orderPoolLines.push(removed);
        fbEl.classList.add('hidden');
        renderDlgStep3UI();
      });
    });

    poolEl.querySelectorAll('[data-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pos = Number(btn.dataset.pick);
        const [chosen] = orderPoolLines.splice(pos, 1);
        orderPickedLines.push(chosen);
        renderDlgStep3UI();
        if (orderPickedLines.length === orderTargetLines.length) {
          const allRight = orderPickedLines.every((it, i) => it.idx === i);
          fbEl.classList.remove('hidden');
          if (allRight) {
            fbEl.className = 'rounded-2xl p-3.5 text-xs sm:text-sm font-extrabold border-[1.5px] bg-mintSoft border-mint text-mintDeep animate-pop';
            fbEl.textContent = '🎉 Chính xác 100%! Bạn nắm mạch hội thoại rất chắc chắn!';
            window.AudioStudio.playSfx('correct');
            window.AppActions.rewardHearts(3, 'Sắp xếp đúng trình tự bài nghe!');
          } else {
            fbEl.className = 'rounded-2xl p-3.5 text-xs sm:text-sm font-extrabold border-[1.5px] bg-coralSoft border-coral text-coralDeep animate-pop';
            fbEl.textContent = 'Chưa đúng thứ tự rồi! Hãy chạm vào câu bị sai ở khung trên để đổi lại hoặc bấm "Nghe toàn bài" nhé.';
            window.AudioStudio.playSfx('wrong');
          }
        }
      });
    });

    poolEl.querySelectorAll('[data-order-speak]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = orderPoolLines[Number(btn.dataset.orderSpeak)];
        if (item) window.AudioStudio.speak(item.en);
      });
    });
  }

  // STEP 4: INTERACTIVE BILINGUAL TRANSCRIPT
  function highlightDialogueText(text, highlights) {
    let out = esc(text);
    const sorted = [...(highlights || [])].sort((a, b) => b.length - a.length);
    sorted.forEach(h => {
      const safe = h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const reg = new RegExp(`(${safe})`, 'ig');
      out = out.replace(reg, `<span class="reading-vocab-chip" data-hl-term="${esc(h)}">$1</span>`);
    });
    return out;
  }

  function renderDlgStep4(dlg) {
    const box = document.getElementById('dlg-transcript-lines');
    document.getElementById('dlg-toggle-en').textContent = showEn ? '👁️ Ẩn tiếng Anh' : '👁️ Hiện tiếng Anh';
    document.getElementById('dlg-toggle-vi').textContent = showVi ? '🇻🇳 Ẩn dịch Việt' : '🇻🇳 Hiện dịch Việt';

    box.innerHTML = dlg.lines.map((l, idx) => `
      <div data-tline="${idx}" class="p-3.5 rounded-2xl border-[1.5px] cursor-pointer transition ${
        l.side === 'right' ? 'bg-skySoft/55 border-skyP/35 ml-0 sm:ml-6' : 'bg-canvas border-ink/15 mr-0 sm:mr-6'
      }">
        <div class="flex items-center justify-between mb-1">
          <span class="text-xs font-black ${l.side === 'right' ? 'text-skyDeep' : 'text-lavenderDeep'}">${esc(l.speaker)}</span>
          <span class="text-xs font-bold text-muted">🔊 Chạm để nghe</span>
        </div>
        <p class="text-xs sm:text-sm font-bold text-ink leading-relaxed ${showEn ? '' : 'blur-xs select-none'}">
          ${highlightDialogueText(l.en, dlg.highlights)}
        </p>
        ${showVi ? `<p class="text-xs text-mintDeep font-semibold mt-1">${esc(l.vi)}</p>` : ''}
      </div>`).join('');

    box.querySelectorAll('[data-tline]').forEach(card => {
      card.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-hl-term]');
        if (chip) {
          e.stopPropagation();
          showTranscriptWordPopup(chip.dataset.hlTerm);
          return;
        }
        const line = dlg.lines[Number(card.dataset.tline)];
        if (line) window.AudioStudio.speak(line.en, { roleIndex: line.side === 'right' ? 1 : 0 });
      });
    });
  }

  function showTranscriptWordPopup(rawTerm) {
    const vocab = window.AppActions.getAllVocab();
    const q = norm(rawTerm);
    const found = vocab.find(v => norm(v.term) === q || norm(v.term).includes(q) || q.includes(norm(v.term)));
    const pop = document.getElementById('dlg-word-popup');
    document.getElementById('dlg-pop-term').textContent = found ? found.term : rawTerm;
    document.getElementById('dlg-pop-ipa').textContent = found ? found.ipa : '';
    document.getElementById('dlg-pop-vi').textContent = found ? `${found.vi} — 💡 ${found.tip}` : 'Cụm từ trọng tâm trong bài hội thoại.';
    pop.classList.remove('hidden');
    window.AudioStudio.speak(found ? found.term : rawTerm);
  }

  // STEP 5: SHADOWING
  function renderDlgStep5(dlg) {
    if (shadowIdx >= dlg.lines.length) shadowIdx = 0;
    const line = dlg.lines[shadowIdx];
    document.getElementById('shadow-counter').textContent = `Câu ${shadowIdx + 1} / ${dlg.lines.length}`;
    document.getElementById('shadow-speaker').textContent = line.speaker;
    document.getElementById('shadow-en').textContent = line.en;
    document.getElementById('shadow-vi').textContent = line.vi;
  }

  function stopShadowLoop() {
    shadowLooping = false;
    if (shadowTimer) clearInterval(shadowTimer);
    shadowTimer = null;
    const waitBox = document.getElementById('shadow-wait-box');
    if (waitBox) waitBox.classList.add('hidden');
    const autoBtn = document.getElementById('shadow-auto-btn');
    if (autoBtn) autoBtn.textContent = '▶ Tự động đọc + nghỉ';
  }

  function toggleShadowLoop() {
    const dlg = getDialogues()[activeDlgIdx];
    if (!dlg) return;
    if (shadowLooping) {
      window.AudioStudio.stopAll();
      stopShadowLoop();
      return;
    }
    shadowLooping = true;
    document.getElementById('shadow-auto-btn').textContent = '⏹ Dừng nhại giọng';

    function runOne() {
      if (!shadowLooping) return;
      renderDlgStep5(dlg);
      const line = dlg.lines[shadowIdx];
      window.AudioStudio.speak(line.en, {
        roleIndex: line.side === 'right' ? 1 : 0,
        onEnd: () => {
          if (!shadowLooping) return;
          const sec = Number(document.getElementById('shadow-pause-sec').value) || 3;
          const waitBox = document.getElementById('shadow-wait-box');
          const waitBar = document.getElementById('shadow-wait-bar');
          const waitLbl = document.getElementById('shadow-wait-label');
          waitBox.classList.remove('hidden');
          let elapsed = 0;
          const totalMs = sec * 1000;
          waitBar.style.width = '100%';
          shadowTimer = setInterval(() => {
            elapsed += 100;
            const remain = Math.max(0, totalMs - elapsed);
            waitBar.style.width = `${(remain / totalMs) * 100}%`;
            waitLbl.textContent = `🎤 Đến lượt bạn đọc to theo! (${(remain / 1000).toFixed(1)}s)`;
            if (elapsed >= totalMs) {
              clearInterval(shadowTimer);
              waitBox.classList.add('hidden');
              if (!shadowLooping) return;
              if (shadowIdx < dlg.lines.length - 1) {
                shadowIdx++;
                runOne();
              } else {
                stopShadowLoop();
                window.AppUI.toast('🎉 Bạn đã luyện nhại giọng hết bài hội thoại!', 'mint');
                window.AppActions.completeMission('m_listen');
              }
            }
          }, 100);
        }
      });
    }
    runOne();
  }

  /* ------------------------------------------------------------------------
     MODULE 2: IELTS FORM / NOTE / TABLE / MAP COMPLETION (8 EXERCISES)
     ------------------------------------------------------------------------ */
  function renderFormsModule() {
    const forms = window.LISTENING_FORMS || [];
    if (!forms.length) return;
    if (activeFormIdx >= forms.length) activeFormIdx = 0;
    const doneForms = window.AppState.completedForms || [];

    const listEl = document.getElementById('lform-selector-list');
    listEl.innerHTML = forms.map((f, idx) => {
      const act = idx === activeFormIdx;
      const done = doneForms.includes(f.id);
      return `
        <button type="button" data-fidx="${idx}" class="w-full p-3 rounded-2xl border-[1.5px] text-left transition ${
          act ? 'bg-lavenderSoft border-ink shadow-[0_2px_0_#25283D]' : 'bg-white border-ink/15 hover:border-ink/50'
        }">
          <div class="flex items-center justify-between text-[10px] font-black mb-1">
            <span class="px-2 py-0.5 rounded-full bg-white border border-ink/15 text-lavenderDeep">${esc(f.part)}</span>
            ${done ? '<span class="text-mintDeep">✓ Hoàn thành</span>' : '<span class="text-muted">5 câu điền</span>'}
          </div>
          <div class="font-display font-black text-xs sm:text-sm text-ink leading-snug">${esc(f.title)}</div>
        </button>`;
    }).join('');

    listEl.querySelectorAll('[data-fidx]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.AudioStudio.stopAll();
        activeFormIdx = Number(btn.dataset.fidx);
        renderFormsModule();
      });
    });

    const f = forms[activeFormIdx];
    document.getElementById('lform-part-badge').textContent = f.part;
    document.getElementById('lform-limit-badge').textContent = f.limit;
    document.getElementById('lform-title').textContent = f.title;
    document.getElementById('lform-desc').textContent = f.desc;
    document.getElementById('lform-audio-bar').style.width = '0%';
    document.getElementById('lform-audio-status').textContent = 'Sẵn sàng';
    document.getElementById('lform-score-text').textContent = '';
    document.getElementById('lform-explanations').classList.add('hidden');
    document.getElementById('lform-transcript-box').classList.add('hidden');

    const sheetEl = document.getElementById('lform-sheet-body');
    sheetEl.innerHTML = `
      <div class="border-b-2 border-ink pb-2.5 flex items-center justify-between">
        <span class="font-display font-black text-sm sm:text-base tracking-wide text-ink">📋 ${esc(f.sheetTitle)}</span>
        <span class="text-[11px] font-mono font-bold text-muted">A1+ PRACTICE</span>
      </div>
      <div class="space-y-3 pt-1">
        ${f.rows.map(r => {
          if (r.staticVal) {
            return `<div class="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-canvas text-xs sm:text-sm">
              <span class="font-bold text-muted">${esc(r.label)}</span>
              <span class="font-black text-ink">${esc(r.prefix || '')} ${esc(r.staticVal)}</span>
            </div>`;
          }
          return `<div class="p-3 rounded-xl bg-canvas border border-ink/10 space-y-1">
            <div class="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-ink">
              <span>${esc(r.label)}</span>
              ${r.prefix ? `<span class="text-muted">${esc(r.prefix)}</span>` : ''}
              <input type="text" data-form-blank="${esc(r.blankId)}" autocomplete="off" placeholder="..." class="ielts-blank-input text-xs sm:text-sm" />
              ${r.suffix ? `<span class="text-muted">${esc(r.suffix)}</span>` : ''}
            </div>
            <div class="text-[11px] text-muted font-medium">💡 Gợi ý A1+: ${esc(r.hint)}</div>
          </div>`;
        }).join('')}
      </div>`;

    const transBox = document.getElementById('lform-transcript-box');
    transBox.innerHTML = `
      <div class="font-display font-black text-xs uppercase text-lavenderDeep mb-1">📜 Lời thoại bài nghe (Chạm từng câu để nghe lại):</div>
      ${f.script.map((s, si) => `
        <div data-fscript-idx="${si}" class="p-2 rounded-xl bg-white border border-ink/10 cursor-pointer hover:bg-butterSoft/50">
          <strong class="text-lavenderDeep">${esc(s.speaker)}:</strong> ${esc(s.en)}
        </div>`).join('')}`;

    transBox.querySelectorAll('[data-fscript-idx]').forEach(el => {
      el.addEventListener('click', () => {
        const line = f.script[Number(el.dataset.fscriptIdx)];
        if (line) window.AudioStudio.speak(line.en, { roleIndex: line.side === 'right' ? 1 : 0 });
      });
    });
  }

  function checkActiveForm() {
    const f = (window.LISTENING_FORMS || [])[activeFormIdx];
    if (!f) return;
    const blankRows = f.rows.filter(r => r.blankId);
    let right = 0;
    const expHtml = [];

    blankRows.forEach(r => {
      const inp = document.querySelector(`#lform-sheet-body input[data-form-blank="${r.blankId}"]`);
      if (!inp) return;
      const accepted = [r.answer, ...(r.alt || [])].map(norm);
      const ok = inp.value.trim() && accepted.includes(norm(inp.value));
      inp.classList.remove('is-correct', 'is-wrong');
      inp.classList.add(ok ? 'is-correct' : 'is-wrong');
      if (ok) right++;
      expHtml.push(`
        <div class="p-3 rounded-xl border text-xs sm:text-sm ${ok ? 'bg-mintSoft/70 border-mint text-ink' : 'bg-coralSoft/70 border-coral text-ink'}">
          <div class="font-black ${ok ? 'text-mintDeep' : 'text-coralDeep'}">
            ${ok ? '✓ Đúng!' : `✕ Đáp án chuẩn: ${esc(r.answer)}`} — ${esc(r.label)}
          </div>
          <div class="text-xs mt-0.5">${esc(r.explain)}</div>
        </div>`);
    });

    document.getElementById('lform-score-text').textContent = `Điểm: ${right} / ${blankRows.length}`;
    const expBox = document.getElementById('lform-explanations');
    expBox.innerHTML = expHtml.join('');
    expBox.classList.remove('hidden');

    if (right >= 4) {
      if (!window.AppState.completedForms.includes(f.id)) {
        window.AppState.completedForms.push(f.id);
        window.AppActions.save();
      }
      window.AudioStudio.playSfx('correct');
      window.AppActions.rewardHearts(5, `Xuất sắc hoàn thành biểu mẫu nghe IELTS (${right}/${blankRows.length})!`);
      window.AppActions.completeMission('m_listen');
      window.AppActions.refreshDashboard();
    } else {
      window.AudioStudio.playSfx('wrong');
    }
  }

  /* ------------------------------------------------------------------------
     MODULE 3: NUMBER, TIME, SPELLING & SELF-CORRECTION TRAP DRILLS (35 ITEMS)
     ------------------------------------------------------------------------ */
  function renderTrapsModule() {
    const all = window.LISTENING_TRAPS || [];
    document.getElementById('trap-total-count').textContent = all.length;
    document.getElementById('trap-done-count').textContent = (window.AppState.completedTraps || []).length;

    trapFiltered = all.filter(t => trapCat === 'all' || t.cat === trapCat);
    if (!trapFiltered.length) trapFiltered = all;
    if (trapPos >= trapFiltered.length) trapPos = 0;

    const item = trapFiltered[trapPos];
    document.getElementById('trap-cat-pill').textContent = `🎯 ${item.tag}`;
    document.getElementById('trap-counter').textContent = `Bài ${trapPos + 1} / ${trapFiltered.length}`;
    document.getElementById('trap-question').textContent = item.q;
    const inp = document.getElementById('trap-input');
    inp.value = '';
    document.getElementById('trap-feedback').classList.add('hidden');
  }

  function checkCurrentTrap() {
    const item = trapFiltered[trapPos];
    if (!item) return;
    const inp = document.getElementById('trap-input');
    const accepted = [item.answer, ...(item.alt || [])].map(s => norm(s).replace(/\s+/g, ''));
    const userClean = norm(inp.value).replace(/\s+/g, '');
    const ok = userClean && accepted.includes(userClean);

    const fb = document.getElementById('trap-feedback');
    fb.classList.remove('hidden');
    if (ok) {
      window.AudioStudio.playSfx('correct');
      if (!window.AppState.completedTraps.includes(item.id)) {
        window.AppState.completedTraps.push(item.id);
        window.AppActions.rewardHearts(2, '+2 ♡ Bắt đúng bẫy nghe IELTS!');
      }
      document.getElementById('trap-done-count').textContent = window.AppState.completedTraps.length;
      window.AppActions.completeMission('m_listen');
      fb.className = 'rounded-2xl p-4 text-left space-y-1.5 border-[1.5px] bg-mintSoft border-mint animate-pop';
      fb.innerHTML = `<div class="font-display font-black text-mintDeep">🎉 Chính xác! Đáp án: ${esc(item.answer)}</div>
        <div class="text-xs text-ink font-semibold">📜 Câu gốc: "${esc(item.audio)}"</div>
        <div class="text-xs text-muted">${esc(item.explain)}</div>`;
    } else {
      window.AudioStudio.playSfx('wrong');
      fb.className = 'rounded-2xl p-4 text-left space-y-1.5 border-[1.5px] bg-coralSoft border-coral animate-pop';
      fb.innerHTML = `<div class="font-display font-black text-coralDeep">✕ Chưa khớp! Đáp án đúng là: <u>${esc(item.answer)}</u></div>
        <div class="text-xs text-ink font-semibold">📜 Câu gốc: "${esc(item.audio)}"</div>
        <div class="text-xs text-ink">${esc(item.explain)}</div>`;
    }
  }

  /* ------------------------------------------------------------------------
     MODULE 4: FULL-SENTENCE DICTATION WITH WORD-BY-WORD DIFF (35 SENTENCES)
     ------------------------------------------------------------------------ */
  function renderSentencesModule() {
    const all = window.SENTENCE_DICTATIONS || [];
    sdictFiltered = all.filter(s => sdictDay === 'all' || s.day === sdictDay);
    if (!sdictFiltered.length) sdictFiltered = all;
    if (sdictPos >= sdictFiltered.length) sdictPos = 0;

    const item = sdictFiltered[sdictPos];
    const words = item.en.split(/\s+/);
    document.getElementById('sdict-counter').textContent = `Câu ${sdictPos + 1} / ${sdictFiltered.length}`;
    document.getElementById('sdict-day-badge').textContent = item.day;
    document.getElementById('sdict-wordcount').textContent = `(${words.length} từ • Trình độ A1+)`;
    document.getElementById('sdict-input').value = '';
    document.getElementById('sdict-hint-box').classList.add('hidden');
    document.getElementById('sdict-diff-box').classList.add('hidden');
  }

  function showSentenceHint() {
    const item = sdictFiltered[sdictPos];
    if (!item) return;
    const frame = item.en.split(' ').map(w => {
      const clean = w.replace(/[.,!?]/g, '');
      const punc = w.slice(clean.length);
      return clean[0] + '_'.repeat(Math.max(1, clean.length - 1)) + punc;
    }).join(' ');
    const box = document.getElementById('sdict-hint-box');
    box.innerHTML = `<div class="font-bold text-butterDeep">🇻🇳 Nghĩa: ${esc(item.vi)}</div>
      <div class="font-mono-ipa text-ink mt-1">🔤 Khung câu: ${esc(frame)}</div>`;
    box.classList.remove('hidden');
  }

  function checkSentenceDictation(revealOnly = false) {
    const item = sdictFiltered[sdictPos];
    if (!item) return;
    const targetWords = item.en.trim().split(/\s+/);
    const userRaw = document.getElementById('sdict-input').value.trim();
    const userWords = userRaw ? userRaw.split(/\s+/) : [];

    let matchCount = 0;
    const diffSpans = targetWords.map((tw, idx) => {
      const uw = userWords[idx] || '';
      const ok = !revealOnly && norm(uw) === norm(tw);
      if (ok) matchCount++;
      return ok
        ? `<span class="px-2 py-0.5 rounded-lg bg-mintSoft border border-mint text-mintDeep font-bold">${esc(tw)}</span>`
        : `<span class="px-2 py-0.5 rounded-lg bg-coralSoft border border-coral text-coralDeep font-bold" title="Bạn gõ: ${esc(uw || '(trống)')}">${esc(tw)}</span>`;
    });

    const allOk = !revealOnly && matchCount === targetWords.length && userWords.length === targetWords.length;
    const diffBox = document.getElementById('sdict-diff-box');
    diffBox.classList.remove('hidden');
    diffBox.className = `rounded-2xl p-4 space-y-2 border-[1.5px] animate-pop ${
      allOk ? 'bg-mintSoft/60 border-mint' : 'bg-canvas border-ink/25'
    }`;
    diffBox.innerHTML = `
      <div class="font-display font-black text-sm ${allOk ? 'text-mintDeep' : 'text-ink'}">
        ${revealOnly ? '👀 Đáp án câu chuẩn:' : allOk ? '🎉 Tuyệt vời! Bạn nghe và chép đúng từng chữ!' : `Khớp ${matchCount} / ${targetWords.length} từ (các từ màu cam là từ cần chú ý):`}
      </div>
      <div class="flex flex-wrap gap-1.5 text-xs sm:text-sm">${diffSpans.join('')}</div>
      <div class="text-xs text-muted italic">🇻🇳 ${esc(item.vi)}</div>`;

    if (allOk) {
      window.AudioStudio.playSfx('correct');
      window.AppActions.rewardHearts(3, '+3 ♡ Chép chính tả cả câu chuẩn xác!');
      window.AppActions.completeMission('m_listen');
    } else if (!revealOnly) {
      window.AudioStudio.playSfx('wrong');
    }
  }

  /* ------------------------------------------------------------------------
     BIND EVENTS FOR ALL 4 LISTENING MODULES
     ------------------------------------------------------------------------ */
  function init() {
    // Module Switcher
    document.querySelectorAll('.lmod-btn').forEach(btn => {
      btn.addEventListener('click', () => switchModule(btn.dataset.lmod));
    });

    // Global Accent & Speed
    document.querySelectorAll('.accent-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.AudioStudio.setAccent(btn.dataset.accent);
        document.querySelectorAll('.accent-btn').forEach(b => {
          const on = b.dataset.accent === btn.dataset.accent;
          b.className = `accent-btn px-2.5 py-1 rounded-lg text-xs font-extrabold transition ${on ? 'bg-butterSoft text-ink' : 'text-muted'}`;
        });
      });
    });

    document.querySelectorAll('.rate-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.AudioStudio.setRate(btn.dataset.rate);
        document.querySelectorAll('.rate-btn').forEach(b => {
          const on = b.dataset.rate === btn.dataset.rate;
          b.className = `rate-btn px-2 py-1 rounded-lg text-xs font-extrabold transition ${on ? 'bg-mintSoft text-mintDeep' : 'text-muted'}`;
        });
      });
    });

    // Module 1 Controls
    document.querySelectorAll('.dlf-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        dlgFilter = btn.dataset.dlf;
        document.querySelectorAll('.dlf-btn').forEach(b => {
          const on = b.dataset.dlf === dlgFilter;
          b.className = `dlf-btn px-2.5 py-1 rounded-full text-xs font-extrabold ${on ? 'bg-ink text-white' : 'bg-canvas text-ink border border-ink/20'}`;
        });
        renderDialogueModule();
      });
    });

    document.querySelectorAll('.dstep-btn').forEach(btn => {
      btn.addEventListener('click', () => setDialogueStep(Number(btn.dataset.dstep)));
    });

    document.getElementById('dlg-play-all').addEventListener('click', () => {
      const dlg = getDialogues()[activeDlgIdx];
      if (!dlg) return;
      const bar = document.getElementById('dlg-progress-bar');
      const status = document.getElementById('dlg-status-text');
      window.AudioStudio.speakSequence(dlg.lines, {
        onLine: (idx, line, total) => {
          status.textContent = `Đang đọc câu ${idx + 1}/${total} (${line.speaker})...`;
          bar.style.width = `${Math.round(((idx + 1) / total) * 100)}%`;
        },
        onFinish: () => {
          status.textContent = 'Đã phát xong toàn bài ✓';
          bar.style.width = '100%';
        }
      });
    });

    document.getElementById('dlg-stop-btn').addEventListener('click', () => {
      window.AudioStudio.stopAll();
      stopShadowLoop();
      document.getElementById('dlg-status-text').textContent = 'Đã dừng';
    });

    document.getElementById('dlg-done-btn').addEventListener('click', () => {
      const dlg = getDialogues()[activeDlgIdx];
      if (!dlg) return;
      const arr = window.AppState.completedDialogues;
      const pos = arr.indexOf(dlg.id);
      if (pos >= 0) {
        arr.splice(pos, 1);
      } else {
        arr.push(dlg.id);
        window.AppActions.rewardHearts(5, 'Hoàn thành 1 bài hội thoại Luyện Nghe!');
        window.AppActions.completeMission('m_listen');
      }
      window.AppActions.save();
      window.AppActions.refreshDashboard();
      renderDialogueModule();
    });

    document.getElementById('dlg-peek-btn').addEventListener('click', () => {
      document.getElementById('dlg-peek-box').classList.toggle('hidden');
    });
    document.getElementById('dlg-quiz-check').addEventListener('click', checkDlgStep1);
    document.getElementById('dlg-dict-check').addEventListener('click', checkDlgStep2);
    document.getElementById('dlg-dict-reset').addEventListener('click', () => {
      const dlg = getDialogues()[activeDlgIdx];
      if (dlg) renderDlgStep2(dlg);
    });
    document.getElementById('dlg-order-reset').addEventListener('click', () => {
      const dlg = getDialogues()[activeDlgIdx];
      if (dlg) initDlgStep3Order(dlg);
    });
    document.getElementById('dlg-toggle-en').addEventListener('click', () => {
      showEn = !showEn;
      const dlg = getDialogues()[activeDlgIdx];
      if (dlg) renderDlgStep4(dlg);
    });
    document.getElementById('dlg-toggle-vi').addEventListener('click', () => {
      showVi = !showVi;
      const dlg = getDialogues()[activeDlgIdx];
      if (dlg) renderDlgStep4(dlg);
    });
    document.getElementById('dlg-pop-close').addEventListener('click', () => {
      document.getElementById('dlg-word-popup').classList.add('hidden');
    });

    // Step 5 Shadowing events
    document.getElementById('shadow-prev-btn').addEventListener('click', () => {
      stopShadowLoop();
      const dlg = getDialogues()[activeDlgIdx];
      if (!dlg) return;
      shadowIdx = (shadowIdx - 1 + dlg.lines.length) % dlg.lines.length;
      renderDlgStep5(dlg);
    });
    document.getElementById('shadow-next-btn').addEventListener('click', () => {
      stopShadowLoop();
      const dlg = getDialogues()[activeDlgIdx];
      if (!dlg) return;
      shadowIdx = (shadowIdx + 1) % dlg.lines.length;
      renderDlgStep5(dlg);
    });
    document.getElementById('shadow-play-one').addEventListener('click', () => {
      stopShadowLoop();
      const dlg = getDialogues()[activeDlgIdx];
      if (!dlg) return;
      const line = dlg.lines[shadowIdx];
      if (line) window.AudioStudio.speak(line.en, { roleIndex: line.side === 'right' ? 1 : 0 });
    });
    document.getElementById('shadow-auto-btn').addEventListener('click', toggleShadowLoop);

    // Module 2 (Forms) events
    document.getElementById('lform-play-btn').addEventListener('click', () => {
      const f = (window.LISTENING_FORMS || [])[activeFormIdx];
      if (!f) return;
      const bar = document.getElementById('lform-audio-bar');
      const st = document.getElementById('lform-audio-status');
      window.AudioStudio.speakSequence(f.script, {
        pauseMs: 520,
        onLine: (idx, line, total) => {
          st.textContent = `Đang phát câu ${idx + 1}/${total} (${line.speaker})...`;
          bar.style.width = `${Math.round(((idx + 1) / total) * 100)}%`;
        },
        onFinish: () => {
          st.textContent = 'Đã phát xong ✓';
          bar.style.width = '100%';
        }
      });
    });
    document.getElementById('lform-stop-btn').addEventListener('click', () => {
      window.AudioStudio.stopAll();
      document.getElementById('lform-audio-status').textContent = 'Đã dừng';
    });
    document.getElementById('lform-script-toggle').addEventListener('click', () => {
      document.getElementById('lform-transcript-box').classList.toggle('hidden');
    });
    document.getElementById('lform-check-btn').addEventListener('click', checkActiveForm);
    document.getElementById('lform-reset-btn').addEventListener('click', renderFormsModule);

    // Module 3 (Traps) events
    document.querySelectorAll('.trap-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        trapCat = btn.dataset.tcat;
        trapPos = 0;
        document.querySelectorAll('.trap-cat-btn').forEach(b => {
          const on = b.dataset.tcat === trapCat;
          b.className = `trap-cat-btn px-3 py-1.5 rounded-full text-xs font-extrabold ${on ? 'bg-ink text-white' : 'bg-canvas border border-ink/20 text-ink'}`;
        });
        renderTrapsModule();
      });
    });
    document.getElementById('trap-play-btn').addEventListener('click', () => {
      const item = trapFiltered[trapPos];
      if (item) window.AudioStudio.speak(item.audio);
    });
    document.getElementById('trap-slow-btn').addEventListener('click', () => {
      const item = trapFiltered[trapPos];
      if (item) window.AudioStudio.speak(item.audio, { rate: 0.68 });
    });
    document.getElementById('trap-check-btn').addEventListener('click', checkCurrentTrap);
    document.getElementById('trap-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') checkCurrentTrap();
    });
    document.getElementById('trap-prev-btn').addEventListener('click', () => {
      trapPos = (trapPos - 1 + trapFiltered.length) % trapFiltered.length;
      renderTrapsModule();
    });
    document.getElementById('trap-next-btn').addEventListener('click', () => {
      trapPos = (trapPos + 1) % trapFiltered.length;
      renderTrapsModule();
    });
    document.getElementById('trap-random-btn').addEventListener('click', () => {
      trapPos = Math.floor(Math.random() * trapFiltered.length);
      renderTrapsModule();
      const item = trapFiltered[trapPos];
      if (item) window.AudioStudio.speak(item.audio);
    });

    // Module 4 (Sentence Dictation) events
    document.getElementById('sdict-day-filter').addEventListener('change', (e) => {
      sdictDay = e.target.value;
      sdictPos = 0;
      renderSentencesModule();
    });
    document.getElementById('sdict-play-btn').addEventListener('click', () => {
      const item = sdictFiltered[sdictPos];
      if (item) window.AudioStudio.speak(item.en);
    });
    document.getElementById('sdict-slow-btn').addEventListener('click', () => {
      const item = sdictFiltered[sdictPos];
      if (item) window.AudioStudio.speak(item.en, { rate: 0.68 });
    });
    document.getElementById('sdict-hint-btn').addEventListener('click', showSentenceHint);
    document.getElementById('sdict-check-btn').addEventListener('click', () => checkSentenceDictation(false));
    document.getElementById('sdict-reveal-btn').addEventListener('click', () => checkSentenceDictation(true));
    document.getElementById('sdict-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        checkSentenceDictation(false);
      }
    });
    document.getElementById('sdict-prev-btn').addEventListener('click', () => {
      sdictPos = (sdictPos - 1 + sdictFiltered.length) % sdictFiltered.length;
      renderSentencesModule();
    });
    document.getElementById('sdict-next-btn').addEventListener('click', () => {
      sdictPos = (sdictPos + 1) % sdictFiltered.length;
      renderSentencesModule();
    });
  }

  return {
    init,
    switchModule,
    refresh: () => switchModule(activeModule),
    openDayListening: (dayLabel) => {
      const all = getDialogues();
      const idx = all.findIndex(d => d.day === dayLabel);
      if (idx >= 0) activeDlgIdx = idx;
      switchModule('dialogues');
    }
  };
})();
