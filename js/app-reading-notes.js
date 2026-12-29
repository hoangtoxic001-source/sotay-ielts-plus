/* ==========================================================================
   MINI GOOGLE DOCS FOR IELTS READING (js/app-reading-notes.js)
   - Exact plain-text character-offset anchoring (ignores <rt> & badges)
   - Highlight (Yellow #FEF3C7, Green #DCFCE7, Pink #FCE7F3, or None)
   - Underline (2px solid / dashed with 4px offset)
   - Interlinear short note (<ruby> + <rt>) & Collapsible Margin Long Comments
   - 2-way scroll + pulse linking (Desktop margin column & Mobile bottom sheet)
   - Self-Test Toggle ("Hiện ghi chú / Ẩn ghi chú (Tự kiểm tra)")
   - Touch / Stylus / Mouse safe selection handling + localStorage by topicId & passageId
   ========================================================================== */

window.ReadingNotesEngine = (function () {
  const DEDICATED_STORAGE_KEY = 'sotay_ielts_reading_annotations_v2';

  let currentReading = null;
  let currentShowClues = false;

  // Popup editing / creation draft state
  let isPopupOpen = false;
  let popupOpenedAt = 0;
  let editingMarkId = null;
  let draftTarget = null; // { topicId, passageId, pIdx, start, end, text, anchorRect }
  let draftStyle = {
    highlight: 'yellow',     // 'yellow' | 'green' | 'pink' | 'none'
    underline: false,
    underlineStyle: 'solid', // 'solid' | 'dashed'
    longExpanded: false
  };

  let activePulseTimer = null;
  let selectionDebounceTimer = null;

  const COLOR_META = {
    yellow: { name: 'Vàng nhạt', bg: '#FEF3C7', bar: '#F59E0B', text: '#92400E' },
    green:  { name: 'Xanh lá nhạt', bg: '#DCFCE7', bar: '#22C55E', text: '#166534' },
    pink:   { name: 'Hồng nhạt', bg: '#FCE7F3', bar: '#EC4899', text: '#9D174D' },
    none:   { name: 'Bút chì', bg: '#FAF7F0', bar: '#B45309', text: '#92400E' }
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function notify(msg, tone = 'butter') {
    if (window.AppUI && window.AppUI.toast) {
      window.AppUI.toast(msg, tone);
    }
  }

  /* ------------------------------------------------------------------------
     1. STORAGE MANAGEMENT (SEPARATED BY topicId AND passageId)
     ------------------------------------------------------------------------ */
  function ensureStore() {
    const st = window.AppState || {};
    if (!st.readingAnnotations || typeof st.readingAnnotations !== 'object') {
      st.readingAnnotations = {};
    }
    if (!st.readingUiPrefs || typeof st.readingUiPrefs !== 'object') {
      st.readingUiPrefs = {
        hideNotes: false,
        marginOpen: false
      };
    }

    // Merge from dedicated storage key if available (extra resilience)
    try {
      const raw = localStorage.getItem(DEDICATED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.byTopic && Object.keys(st.readingAnnotations).length === 0) {
          st.readingAnnotations = parsed.byTopic;
        }
        if (parsed && parsed.uiPrefs && st._loadedReadingPrefs !== true) {
          st.readingUiPrefs = { ...st.readingUiPrefs, ...parsed.uiPrefs };
        }
      }
    } catch (e) {
      // ignore storage parse error
    }
    st._loadedReadingPrefs = true;
    return st;
  }

  function persistStore() {
    const st = ensureStore();
    try {
      localStorage.setItem(DEDICATED_STORAGE_KEY, JSON.stringify({
        byTopic: st.readingAnnotations,
        uiPrefs: st.readingUiPrefs
      }));
    } catch (e) {
      // ignore quota error
    }
    if (window.AppActions && window.AppActions.save) {
      window.AppActions.save();
    }
  }

  function getTopicAndPassageId(rd) {
    const topicId = (rd && rd.topic) || 'school';
    const passageId = (rd && rd.id) || 'sr1';
    return { topicId, passageId };
  }

  function getMarksForReading(rd) {
    if (!rd) return [];
    const st = ensureStore();
    const { topicId, passageId } = getTopicAndPassageId(rd);
    if (!st.readingAnnotations[topicId]) st.readingAnnotations[topicId] = {};
    if (!Array.isArray(st.readingAnnotations[topicId][passageId])) {
      st.readingAnnotations[topicId][passageId] = [];
    }
    return st.readingAnnotations[topicId][passageId];
  }

  function setMarksForReading(rd, marks) {
    if (!rd) return;
    const st = ensureStore();
    const { topicId, passageId } = getTopicAndPassageId(rd);
    if (!st.readingAnnotations[topicId]) st.readingAnnotations[topicId] = {};
    st.readingAnnotations[topicId][passageId] = marks.sort((a, b) => (a.pIdx - b.pIdx) || (a.start - b.start));
    persistStore();
  }

  /* ------------------------------------------------------------------------
     2. PARAGRAPH MODEL & EXACT CHARACTER-OFFSET RENDERING
     ------------------------------------------------------------------------ */
  function parseParagraphModel(rawText) {
    const purpleRanges = [];
    let plain = '';
    const regex = /\*\*(.+?)\*\*/g;
    let lastIdx = 0;
    let match;
    while ((match = regex.exec(rawText)) !== null) {
      plain += rawText.slice(lastIdx, match.index);
      const start = plain.length;
      const phrase = match[1];
      plain += phrase;
      purpleRanges.push({ start, end: plain.length, phrase });
      lastIdx = regex.lastIndex;
    }
    plain += rawText.slice(lastIdx);
    return { plain, purpleRanges };
  }

  function findClueRanges(plainText, clues) {
    if (!clues || !clues.length) return [];
    const ranges = [];
    const lower = plainText.toLowerCase();
    clues.forEach(c => {
      const needle = String(c || '').replace(/\*\*/g, '').trim().toLowerCase();
      if (!needle) return;
      let pos = lower.indexOf(needle);
      while (pos !== -1) {
        ranges.push({ start: pos, end: pos + needle.length });
        pos = lower.indexOf(needle, pos + needle.length);
      }
    });
    ranges.sort((a, b) => a.start - b.start);
    // Merge overlapping clue ranges
    const merged = [];
    ranges.forEach(r => {
      const last = merged[merged.length - 1];
      if (last && r.start <= last.end) {
        last.end = Math.max(last.end, r.end);
      } else {
        merged.push({ ...r });
      }
    });
    return merged;
  }

  function renderPlainSliceWithClues(plainText, sliceStart, sliceEnd, clueRanges) {
    if (sliceEnd <= sliceStart) return '';
    if (!clueRanges.length) return esc(plainText.slice(sliceStart, sliceEnd));

    let out = '';
    let cur = sliceStart;
    clueRanges.forEach(cr => {
      const ovStart = Math.max(cur, cr.start);
      const ovEnd = Math.min(sliceEnd, cr.end);
      if (ovEnd > ovStart) {
        if (ovStart > cur) out += esc(plainText.slice(cur, ovStart));
        out += `<mark class="reading-clue-highlight">${esc(plainText.slice(ovStart, ovEnd))}</mark>`;
        cur = ovEnd;
      }
    });
    if (cur < sliceEnd) out += esc(plainText.slice(cur, sliceEnd));
    return out;
  }

  function renderParagraphHtml(pIdx, paraObj, marksForPara, clues, showClues) {
    const model = parseParagraphModel(paraObj.text);
    const clueRanges = showClues ? findClueRanges(model.plain, clues) : [];

    // Combine system purple tokens + validated non-overlapping user marks
    const tokens = [];
    model.purpleRanges.forEach(pr => {
      tokens.push({ kind: 'purple', start: pr.start, end: pr.end, phrase: pr.phrase });
    });

    const sortedMarks = [...marksForPara].sort((a, b) => a.start - b.start);
    sortedMarks.forEach(m => {
      let s = m.start;
      let e = m.end;
      // Fallback recovery if text shifted slightly, verify substring
      if (m.text && model.plain.slice(s, e) !== m.text) {
        const recoveredIdx = model.plain.indexOf(m.text, Math.max(0, s - 25));
        if (recoveredIdx !== -1) {
          s = recoveredIdx;
          e = recoveredIdx + m.text.length;
        }
      }
      if (s < 0 || e > model.plain.length || e <= s) return;
      const overlapsExisting = tokens.some(t => s < t.end && e > t.start);
      if (overlapsExisting) return;
      tokens.push({ kind: 'user', start: s, end: e, mark: m });
    });

    tokens.sort((a, b) => a.start - b.start);

    let innerHtml = '';
    let cursor = 0;

    tokens.forEach(tok => {
      if (tok.start > cursor) {
        innerHtml += renderPlainSliceWithClues(model.plain, cursor, tok.start, clueRanges);
      }
      const rawSlice = model.plain.slice(tok.start, tok.end);
      if (tok.kind === 'purple') {
        innerHtml += `<span class="reading-vocab-chip" data-rd-vocab="${esc(tok.phrase)}">${esc(rawSlice)}</span>`;
      } else {
        const m = tok.mark;
        const hasShort = Boolean(m.shortNote && m.shortNote.trim());
        const hasLong = Boolean(m.longNote && m.longNote.trim());
        const hlCls = `hl-${m.highlight || 'yellow'}`;
        const ulCls = m.underline ? (m.underlineStyle === 'dashed' ? 'ul-dashed' : 'ul-solid') : '';
        const modeCls = hasShort ? 'has-short-note' : 'no-short-note';

        const commentDot = hasLong
          ? `<sup class="rd-mark-comment-dot" data-ignore-offset="1" data-comment-jump="${esc(m.id)}" title="Mở ghi chú dài bên lề">💬</sup>`
          : '';
        const rtTag = hasShort
          ? `<rt class="rd-mark-rt" data-ignore-offset="1">${esc(m.shortNote.trim())}</rt>`
          : '';

        // Zero extraneous whitespace inside <ruby> so textContent offsets remain 100% exact
        innerHtml += `<ruby class="rd-user-mark ${modeCls} ${hlCls} ${ulCls}" data-mark-id="${esc(m.id)}"><span class="rd-mark-base">${esc(rawSlice)}</span>${commentDot}${rtTag}</ruby>`;
      }
      cursor = tok.end;
    });

    if (cursor < model.plain.length) {
      innerHtml += renderPlainSliceWithClues(model.plain, cursor, model.plain.length, clueRanges);
    }

    const labelHtml = paraObj.label
      ? `<span class="inline-block px-2 py-0.5 rounded-md bg-butterSoft border border-ink/20 text-xs font-black mr-1.5 select-none" data-ignore-offset="1">${esc(paraObj.label)}</span>`
      : '';

    return `<p class="rd-para-row">${labelHtml}<span class="rd-para-text" data-pidx="${pIdx}">${innerHtml}</span></p>`;
  }

  /* ------------------------------------------------------------------------
     3. RENDER PASSAGE, TOOLBAR SWITCHES & MARGIN / MOBILE COMMENT PANELS
     ------------------------------------------------------------------------ */
  function renderPassage(rd, showClues, onPurpleChipClick) {
    currentReading = rd;
    currentShowClues = Boolean(showClues);
    if (!rd) return;

    const st = ensureStore();
    const bodyEl = document.getElementById('rd-passage-body');
    if (!bodyEl) return;

    const allMarks = getMarksForReading(rd);

    bodyEl.classList.toggle('hide-user-notes', Boolean(st.readingUiPrefs.hideNotes));
    bodyEl.innerHTML = rd.paragraphs.map((p, idx) => {
      const pMarks = allMarks.filter(m => m.pIdx === idx);
      return renderParagraphHtml(idx, p, pMarks, rd.clues, currentShowClues);
    }).join('');

    // Bind system purple vocabulary chips (100% preserved)
    bodyEl.querySelectorAll('[data-rd-vocab]').forEach(chip => {
      chip.addEventListener('click', (e) => {
        e.stopPropagation();
        closePopup();
        if (onPurpleChipClick) onPurpleChipClick(chip.dataset.rdVocab);
      });
    });

    // Bind comment bubble indicators (2-way link: Passage -> Margin Note)
    bodyEl.querySelectorAll('[data-comment-jump]').forEach(dot => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        closePopup();
        focusMarginCommentCard(dot.dataset.commentJump);
      });
    });

    // Bind user marks (Edit or Self-Test 1st-tap Peek -> 2nd-tap Edit)
    bodyEl.querySelectorAll('.rd-user-mark[data-mark-id]').forEach(rubyEl => {
      rubyEl.addEventListener('click', (e) => {
        if (e.target.closest('[data-comment-jump]')) return;
        // If user just finished dragging a new text selection, do not treat as click
        const sel = window.getSelection();
        if (sel && !sel.isCollapsed && sel.toString().trim().length > 0) return;

        e.stopPropagation();
        const markId = rubyEl.dataset.markId;
        const mark = getMarksForReading(currentReading).find(m => m.id === markId);
        if (!mark) return;

        const hideOn = Boolean(ensureStore().readingUiPrefs.hideNotes);
        const hasAnyNote = Boolean((mark.shortNote && mark.shortNote.trim()) || (mark.longNote && mark.longNote.trim()));

        if (hideOn && hasAnyNote && !rubyEl.classList.contains('is-peeked')) {
          rubyEl.classList.add('is-peeked');
          if (!mark.shortNote && mark.longNote) {
            notify(`💬 Ghi chú: ${mark.longNote.slice(0, 90)}${mark.longNote.length > 90 ? '...' : ''}`, 'butter');
          }
          return;
        }

        openPopupForExistingMark(mark, rubyEl);
      });
    });

    syncToolbarAndSidebars();
  }

  function getLongNoteMarks() {
    if (!currentReading) return [];
    return getMarksForReading(currentReading)
      .filter(m => m.longNote && m.longNote.trim().length > 0)
      .sort((a, b) => (a.pIdx - b.pIdx) || (a.start - b.start));
  }

  function syncToolbarAndSidebars() {
    const st = ensureStore();
    const hideOn = Boolean(st.readingUiPrefs.hideNotes);
    const marginOpen = Boolean(st.readingUiPrefs.marginOpen) && !hideOn;
    const longMarks = getLongNoteMarks();

    // Update Self-Test Toggle Switch UI
    const visBtn = document.getElementById('rd-toggle-notes-vis');
    const knobWrap = document.getElementById('rd-vis-knob-wrap');
    const knob = document.getElementById('rd-vis-knob');
    const visLabel = document.getElementById('rd-vis-label');
    const bodyEl = document.getElementById('rd-passage-body');

    if (visBtn && knobWrap && knob && visLabel) {
      visBtn.setAttribute('aria-checked', String(!hideOn));
      if (hideOn) {
        knobWrap.className = 'w-7 h-4 rounded-full bg-[#CFC3AE] border border-ink/40 relative inline-flex items-center transition-colors';
        knob.className = 'w-3 h-3 rounded-full bg-white border border-ink/40 translate-x-0.5 transition-transform';
        visLabel.textContent = 'Ẩn ghi chú (Tự kiểm tra)';
      } else {
        knobWrap.className = 'w-7 h-4 rounded-full bg-mint border border-ink/40 relative inline-flex items-center transition-colors';
        knob.className = 'w-3 h-3 rounded-full bg-white border border-ink/40 translate-x-3.5 transition-transform';
        visLabel.textContent = 'Hiện ghi chú';
      }
    }
    if (bodyEl) {
      bodyEl.classList.toggle('hide-user-notes', hideOn);
      if (!hideOn) {
        bodyEl.querySelectorAll('.rd-user-mark.is-peeked').forEach(el => el.classList.remove('is-peeked'));
      }
    }

    // Update Long Note Counter Badges
    ['rd-longnotes-badge', 'rd-margin-count', 'rd-mobile-notes-count'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(longMarks.length);
    });

    // Responsive 2-col vs 3-col Grid Adjustment on Desktop (lg+)
    const passageCol = document.getElementById('rd-passage-col');
    const marginCol = document.getElementById('rd-margin-col');
    const questionsCol = document.getElementById('rd-questions-col');

    if (passageCol && marginCol && questionsCol) {
      if (marginOpen) {
        marginCol.className = 'hidden lg:flex lg:col-span-3 bento-card p-4 space-y-3 lg:sticky lg:top-20 max-h-[680px] flex-col animate-pop';
        passageCol.className = 'lg:col-span-5 bento-card p-5 sm:p-6 space-y-4 transition-all';
        questionsCol.className = 'lg:col-span-4 bento-card p-5 space-y-4 transition-all';
      } else {
        marginCol.className = 'hidden';
        passageCol.className = 'lg:col-span-7 bento-card p-5 sm:p-6 space-y-4 transition-all';
        questionsCol.className = 'lg:col-span-5 bento-card p-5 space-y-4 transition-all';
      }
    }

    renderCommentCardsInto(document.getElementById('rd-margin-list'), longMarks, false);
    renderCommentCardsInto(document.getElementById('rd-mobile-notes-list'), longMarks, true);
  }

  function renderCommentCardsInto(container, longMarks, isMobileSheet) {
    if (!container) return;
    if (!longMarks.length) {
      container.innerHTML = `
        <div class="p-4 rounded-2xl bg-canvas border border-dashed border-ink/20 text-center space-y-1.5">
          <div class="text-2xl">📝</div>
          <div class="font-display font-black text-xs text-ink">Chưa có ghi chú dài nào ở bài này</div>
          <p class="text-[11px] text-muted leading-relaxed">
            Hãy bôi đen một câu hoặc cụm từ trong bài đọc, chọn <strong>"＋ Ghi chú dài / Giải thích ngữ pháp"</strong> để tạo thẻ ghi chú bên lề như Google Docs!
          </p>
        </div>`;
      return;
    }

    container.innerHTML = longMarks.map(m => {
      const cMeta = COLOR_META[m.highlight] || COLOR_META.yellow;
      return `
        <div data-comment-card="${esc(m.id)}" class="p-3 rounded-2xl bg-canvas border-[1.5px] border-ink/20 hover:border-ink transition space-y-2 cursor-pointer">
          <div class="pl-2.5 py-0.5 border-l-4 text-xs italic font-bold text-ink/85 leading-snug" style="border-left-color:${cMeta.bar}">
            “${esc(m.text)}”
            ${m.shortNote ? `<span class="not-italic inline-block ml-1 px-1.5 py-0.2 rounded bg-white border border-ink/15 text-[10px] font-extrabold" style="color:${cMeta.text}">→ ${esc(m.shortNote)}</span>` : ''}
          </div>
          <div class="text-xs font-semibold text-ink whitespace-pre-wrap leading-relaxed">${esc(m.longNote)}</div>
          <div class="flex items-center justify-between pt-1 border-t border-ink/10 text-[11px]">
            <span class="text-muted font-bold">Đoạn ${m.pIdx + 1} • Chạm để tìm câu</span>
            <div class="flex items-center gap-1.5">
              <button type="button" data-c-edit="${esc(m.id)}" class="px-2 py-0.5 rounded-lg bg-white border border-ink/20 font-extrabold text-skyDeep hover:bg-skySoft">✏️ Sửa</button>
              <button type="button" data-c-del="${esc(m.id)}" class="px-2 py-0.5 rounded-lg bg-white border border-ink/20 font-extrabold text-coralDeep hover:bg-coralSoft">🗑️ Xóa</button>
            </div>
          </div>
        </div>`;
    }).join('');

    container.querySelectorAll('[data-comment-card]').forEach(card => {
      card.addEventListener('click', (e) => {
        const editBtn = e.target.closest('[data-c-edit]');
        const delBtn = e.target.closest('[data-c-del]');
        const id = card.dataset.commentCard;

        if (editBtn) {
          e.stopPropagation();
          if (isMobileSheet) closeMobileNotesSheet();
          const mark = getMarksForReading(currentReading).find(x => x.id === id);
          const rubyEl = document.querySelector(`#rd-passage-body .rd-user-mark[data-mark-id="${id}"]`);
          if (mark && rubyEl) {
            rubyEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => openPopupForExistingMark(mark, rubyEl), 220);
          }
          return;
        }

        if (delBtn) {
          e.stopPropagation();
          deleteMarkById(id);
          return;
        }

        // 2-Way Link: Comment Card -> Scroll & Pulse Text in Passage
        if (isMobileSheet) closeMobileNotesSheet();
        pulsePassageMark(id);
      });
    });
  }

  function pulseElement(el) {
    if (!el) return;
    document.querySelectorAll('.rd-pulse-target').forEach(n => n.classList.remove('rd-pulse-target'));
    void el.offsetWidth; // trigger reflow
    el.classList.add('rd-pulse-target');
    if (activePulseTimer) clearTimeout(activePulseTimer);
    activePulseTimer = setTimeout(() => {
      el.classList.remove('rd-pulse-target');
    }, 2400);
  }

  function pulsePassageMark(markId) {
    const rubyEl = document.querySelector(`#rd-passage-body .rd-user-mark[data-mark-id="${markId}"]`);
    if (!rubyEl) return;
    rubyEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    pulseElement(rubyEl);
  }

  function focusMarginCommentCard(markId) {
    const st = ensureStore();
    if (st.readingUiPrefs.hideNotes) {
      st.readingUiPrefs.hideNotes = false;
    }
    const isDesktop = window.innerWidth >= 1024;
    if (isDesktop) {
      st.readingUiPrefs.marginOpen = true;
      persistStore();
      syncToolbarAndSidebars();
      const card = document.querySelector(`#rd-margin-list [data-comment-card="${markId}"]`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        pulseElement(card);
      }
    } else {
      persistStore();
      syncToolbarAndSidebars();
      openMobileNotesSheet();
      setTimeout(() => {
        const card = document.querySelector(`#rd-mobile-notes-list [data-comment-card="${markId}"]`);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          pulseElement(card);
        }
      }, 80);
    }
  }

  function openMobileNotesSheet() {
    const ov = document.getElementById('rd-mobile-notes-overlay');
    if (ov) ov.classList.remove('hidden');
  }

  function closeMobileNotesSheet() {
    const ov = document.getElementById('rd-mobile-notes-overlay');
    if (ov) ov.classList.add('hidden');
  }

  /* ------------------------------------------------------------------------
     4. SELECTION CAPTURE & FLOATING MINI GOOGLE DOCS POPUP
     ------------------------------------------------------------------------ */
  function getPlainOffsetInPara(paraTextEl, containerNode, offset) {
    const r = document.createRange();
    r.selectNodeContents(paraTextEl);
    r.setEnd(containerNode, offset);
    const frag = r.cloneContents();
    frag.querySelectorAll('[data-ignore-offset="1"]').forEach(el => el.remove());
    return frag.textContent.length;
  }

  function getClosestParaText(node) {
    if (!node) return null;
    const el = node.nodeType === 1 ? node : node.parentElement;
    return el ? el.closest('.rd-para-text[data-pidx]') : null;
  }

  function inspectCurrentSelection() {
    if (!currentReading) return;
    const bodyEl = document.getElementById('rd-passage-body');
    if (!bodyEl || bodyEl.offsetParent === null) return;

    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;

    const range = sel.getRangeAt(0);
    if (!bodyEl.contains(range.commonAncestorContainer)) return;

    const rawSelectedStr = sel.toString();
    if (!rawSelectedStr || !rawSelectedStr.trim()) return;

    let startPara = getClosestParaText(range.startContainer);
    let endPara = getClosestParaText(range.endContainer);

    // Handle edge case where user started selection right on the paragraph label badge
    if (!startPara && endPara) {
      const startRow = (range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement)?.closest('.rd-para-row');
      const endRow = endPara.closest('.rd-para-row');
      if (startRow && startRow === endRow) {
        startPara = endPara;
      }
    }

    if (!startPara || !endPara || startPara !== endPara) {
      sel.removeAllRanges();
      notify('💡 Hãy bôi đen từ hoặc câu trong cùng một đoạn văn để giữ bố cục sạch đẹp nhé!', 'butter');
      return;
    }

    const pIdx = Number(startPara.dataset.pidx);
    const paraObj = currentReading.paragraphs[pIdx];
    if (!paraObj) return;

    const model = parseParagraphModel(paraObj.text);

    let rawStart = 0;
    try {
      rawStart = startPara.contains(range.startContainer)
        ? getPlainOffsetInPara(startPara, range.startContainer, range.startOffset)
        : 0;
    } catch (e) {
      rawStart = 0;
    }

    let rawEnd = 0;
    try {
      rawEnd = getPlainOffsetInPara(startPara, range.endContainer, range.endOffset);
    } catch (e) {
      return;
    }

    let s = Math.max(0, Math.min(rawStart, rawEnd));
    let e = Math.min(model.plain.length, Math.max(rawStart, rawEnd));

    // Trim surrounding spaces cleanly
    while (s < e && /\s/.test(model.plain[s])) s++;
    while (e > s && /\s/.test(model.plain[e - 1])) e--;
    if (e <= s) return;

    // Safety Check 1: Do not allow overlapping system purple vocabulary chips
    const hitPurple = model.purpleRanges.find(pr => s < pr.end && e > pr.start);
    if (hitPurple) {
      const insideSinglePurple = s >= hitPurple.start && e <= hitPurple.end;
      sel.removeAllRanges();
      if (!insideSinglePurple) {
        notify('💜 Không thể đánh dấu đè lên từ vựng màu tím của hệ thống — bạn hãy bôi đen cụm bên cạnh nhé!', 'butter');
      }
      return;
    }

    // Safety Check 2: Do not allow overlapping existing user marks
    const existingMarks = getMarksForReading(currentReading).filter(m => m.pIdx === pIdx);
    const hitUser = existingMarks.find(m => s < m.end && e > m.start);
    if (hitUser) {
      sel.removeAllRanges();
      if (s >= hitUser.start && e <= hitUser.end) {
        const rubyEl = bodyEl.querySelector(`.rd-user-mark[data-mark-id="${hitUser.id}"]`);
        openPopupForExistingMark(hitUser, rubyEl);
      } else {
        notify('✏️ Vùng bôi đen chồng lên một đánh dấu đã có — hãy chạm vào đánh dấu đó để sửa hoặc xóa trước nhé!', 'butter');
      }
      return;
    }

    const rect = range.getBoundingClientRect();
    const { topicId, passageId } = getTopicAndPassageId(currentReading);
    const exactText = model.plain.slice(s, e);

    editingMarkId = null;
    draftTarget = {
      topicId,
      passageId,
      pIdx,
      start: s,
      end: e,
      text: exactText,
      anchorRect: {
        top: rect.top,
        bottom: rect.bottom,
        left: rect.left,
        width: rect.width
      }
    };

    draftStyle = {
      highlight: 'yellow',
      underline: false,
      underlineStyle: 'solid',
      longExpanded: false
    };

    showPopupUI({
      quote: exactText,
      shortNote: '',
      longNote: '',
      isEdit: false
    });
  }

  function openPopupForExistingMark(mark, rubyEl) {
    if (!currentReading || !mark) return;
    const baseEl = (rubyEl && rubyEl.querySelector('.rd-mark-base')) || rubyEl;
    const rect = baseEl ? baseEl.getBoundingClientRect() : { top: 180, bottom: 210, left: 180, width: 80 };
    const { topicId, passageId } = getTopicAndPassageId(currentReading);

    editingMarkId = mark.id;
    draftTarget = {
      topicId,
      passageId,
      pIdx: mark.pIdx,
      start: mark.start,
      end: mark.end,
      text: mark.text,
      anchorRect: {
        top: rect.top,
        bottom: rect.bottom,
        left: rect.left,
        width: rect.width
      }
    };

    draftStyle = {
      highlight: mark.highlight || 'yellow',
      underline: Boolean(mark.underline),
      underlineStyle: mark.underlineStyle || 'solid',
      longExpanded: Boolean(mark.longNote && mark.longNote.trim())
    };

    showPopupUI({
      quote: mark.text,
      shortNote: mark.shortNote || '',
      longNote: mark.longNote || '',
      isEdit: true
    });
  }

  function truncateQuote(str, maxLen = 46) {
    const clean = String(str || '').replace(/\s+/g, ' ').trim();
    return clean.length > maxLen ? `“${clean.slice(0, maxLen - 1)}…”` : `“${clean}”`;
  }

  function syncPopupStyleControls() {
    document.querySelectorAll('#rd-annot-popup .rd-hl-swatch').forEach(btn => {
      const active = btn.dataset.rdHl === draftStyle.highlight;
      btn.textContent = btn.dataset.rdHl === 'none' ? (active ? '✓' : '∅') : (active ? '✓' : '');
      btn.style.transform = active ? 'scale(1.12)' : 'scale(1)';
      btn.style.boxShadow = active ? '0 0 0 2px #25283D' : 'none';
    });

    const ulBtn = document.getElementById('rd-annot-ul-toggle');
    const ulStyleBtn = document.getElementById('rd-annot-ul-style');
    if (ulBtn) {
      ulBtn.className = `px-2.5 py-1 rounded-xl border-[1.5px] text-xs font-extrabold transition flex items-center gap-1 ${
        draftStyle.underline ? 'bg-butterSoft border-ink text-ink shadow-[0_1.5px_0_#25283D]' : 'border-ink/30 bg-canvas text-muted hover:text-ink'
      }`;
    }
    if (ulStyleBtn) {
      ulStyleBtn.classList.toggle('hidden', !draftStyle.underline);
      ulStyleBtn.textContent = draftStyle.underlineStyle === 'dashed' ? 'Nét đứt' : 'Nét liền';
    }

    const longWrap = document.getElementById('rd-annot-long-wrap');
    const longIcon = document.getElementById('rd-annot-long-icon');
    if (longWrap && longIcon) {
      longWrap.classList.toggle('hidden', !draftStyle.longExpanded);
      longIcon.textContent = draftStyle.longExpanded ? '－' : '＋';
    }
  }

  function positionPopup(anchorRect) {
    const popup = document.getElementById('rd-annot-popup');
    if (!popup || !anchorRect) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const popRect = popup.getBoundingClientRect();
    const popW = popRect.width || 344;
    const popH = popRect.height || 235;

    let left = anchorRect.left + (anchorRect.width / 2) - (popW / 2);
    left = Math.max(10, Math.min(vw - popW - 10, left));

    // Default: float neatly right above selection; flip below if near top edge
    let top = anchorRect.top - popH - 12;
    if (top < 12) {
      top = Math.min(vh - popH - 12, anchorRect.bottom + 12);
    }
    top = Math.max(10, top);

    popup.style.left = `${Math.round(left)}px`;
    popup.style.top = `${Math.round(top)}px`;
  }

  function showPopupUI({ quote, shortNote, longNote, isEdit }) {
    const popup = document.getElementById('rd-annot-popup');
    if (!popup || !draftTarget) return;

    document.getElementById('rd-annot-quote').textContent = truncateQuote(quote);
    const shortInp = document.getElementById('rd-annot-short-input');
    const longInp = document.getElementById('rd-annot-long-input');
    const delBtn = document.getElementById('rd-annot-delete-btn');

    shortInp.value = shortNote;
    longInp.value = longNote;
    delBtn.classList.toggle('hidden', !isEdit);

    syncPopupStyleControls();

    popup.classList.remove('hidden');
    isPopupOpen = true;
    popupOpenedAt = Date.now();

    positionPopup(draftTarget.anchorRect);

    // Focus short note input gently on desktop; on touch devices avoid jarring virtual keyboard jump unless tapped
    const isCoarseTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (!isCoarseTouch) {
      setTimeout(() => {
        if (isPopupOpen) shortInp.focus();
      }, 30);
    }
  }

  function closePopup() {
    const popup = document.getElementById('rd-annot-popup');
    if (popup) popup.classList.add('hidden');
    isPopupOpen = false;
    editingMarkId = null;
    draftTarget = null;
  }

  function savePopupAnnotation() {
    if (!currentReading || !draftTarget) return;
    const shortNote = document.getElementById('rd-annot-short-input').value.trim();
    const longNote = document.getElementById('rd-annot-long-input').value.trim();

    const hasVisualOrNote = draftStyle.highlight !== 'none' || draftStyle.underline || shortNote.length > 0 || longNote.length > 0;
    if (!hasVisualOrNote) {
      if (editingMarkId) {
        deleteMarkById(editingMarkId);
        closePopup();
        return;
      }
      notify('💡 Hãy chọn màu tô, bật gạch chân hoặc nhập ghi chú trước khi lưu nhé!', 'butter');
      return;
    }

    const marks = [...getMarksForReading(currentReading)];
    const record = {
      id: editingMarkId || ('mk_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6)),
      topicId: draftTarget.topicId,
      passageId: draftTarget.passageId,
      pIdx: draftTarget.pIdx,
      start: draftTarget.start,
      end: draftTarget.end,
      text: draftTarget.text,
      highlight: draftStyle.highlight,
      underline: draftStyle.underline,
      underlineStyle: draftStyle.underlineStyle,
      shortNote,
      longNote,
      updatedAt: Date.now()
    };

    const existingIdx = marks.findIndex(m => m.id === record.id);
    if (existingIdx >= 0) {
      marks[existingIdx] = record;
    } else {
      marks.push(record);
    }

    // If user just added a long note while not in Self-Test mode on desktop, auto-open margin sidebar
    const st = ensureStore();
    if (longNote && !st.readingUiPrefs.hideNotes && window.innerWidth >= 1024) {
      st.readingUiPrefs.marginOpen = true;
    }

    setMarksForReading(currentReading, marks);

    const sel = window.getSelection();
    if (sel) sel.removeAllRanges();

    closePopup();
    if (window.AudioStudio && window.AudioStudio.playSfx) {
      window.AudioStudio.playSfx('flip');
    }

    // Trigger passage re-render via callback
    if (lastPurpleHandler) {
      renderPassage(currentReading, currentShowClues, lastPurpleHandler);
    }
  }

  function deleteMarkById(markId) {
    if (!currentReading || !markId) return;
    const filtered = getMarksForReading(currentReading).filter(m => m.id !== markId);
    setMarksForReading(currentReading, filtered);
    closePopup();
    if (lastPurpleHandler) {
      renderPassage(currentReading, currentShowClues, lastPurpleHandler);
    }
    notify('🗑️ Đã xóa đánh dấu khỏi bài đọc', 'butter');
  }

  /* ------------------------------------------------------------------------
     5. EVENT BINDING (MOUSE + TOUCH + STYLUS SAFE)
     ------------------------------------------------------------------------ */
  let initialized = false;
  let lastPurpleHandler = null;

  function init() {
    if (initialized) return;
    initialized = true;

    const bodyEl = document.getElementById('rd-passage-body');
    const popup = document.getElementById('rd-annot-popup');
    if (!bodyEl || !popup) return;

    // Mouse / Stylus pointerup inside reading passage
    bodyEl.addEventListener('mouseup', (e) => {
      if (e.target.closest('[data-rd-vocab]') || e.target.closest('[data-comment-jump]')) return;
      setTimeout(() => {
        inspectCurrentSelection();
      }, 25);
    });

    // Touch / Tablet selectionchange (debounced so lifting finger or dragging iOS/Android handles never auto-closes popup!)
    document.addEventListener('selectionchange', () => {
      const activeEl = document.activeElement;
      if (activeEl && popup.contains(activeEl)) return;
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || !sel.rangeCount) return;
      const r = sel.getRangeAt(0);
      if (!bodyEl.contains(r.commonAncestorContainer)) return;

      if (selectionDebounceTimer) clearTimeout(selectionDebounceTimer);
      selectionDebounceTimer = setTimeout(() => {
        const curSel = window.getSelection();
        if (curSel && !curSel.isCollapsed && bodyEl.contains(curSel.getRangeAt(0).commonAncestorContainer)) {
          inspectCurrentSelection();
        }
      }, 280);
    });

    // Highlight color swatches
    popup.querySelectorAll('.rd-hl-swatch').forEach(btn => {
      btn.addEventListener('click', () => {
        draftStyle.highlight = btn.dataset.rdHl;
        syncPopupStyleControls();
      });
    });

    // Underline toggle & solid/dashed switcher
    document.getElementById('rd-annot-ul-toggle').addEventListener('click', () => {
      draftStyle.underline = !draftStyle.underline;
      syncPopupStyleControls();
    });

    document.getElementById('rd-annot-ul-style').addEventListener('click', () => {
      draftStyle.underlineStyle = draftStyle.underlineStyle === 'solid' ? 'dashed' : 'solid';
      syncPopupStyleControls();
    });

    // Long note collapsible toggle
    document.getElementById('rd-annot-long-toggle').addEventListener('click', () => {
      draftStyle.longExpanded = !draftStyle.longExpanded;
      syncPopupStyleControls();
      if (draftTarget) positionPopup(draftTarget.anchorRect);
      if (draftStyle.longExpanded) {
        document.getElementById('rd-annot-long-input').focus();
      }
    });

    // Quick save on Enter in short note input
    document.getElementById('rd-annot-short-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        savePopupAnnotation();
      }
    });

    // Quick save on Ctrl+Enter / Cmd+Enter in long note textarea
    document.getElementById('rd-annot-long-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        savePopupAnnotation();
      }
    });

    // Save / Cancel / Close / Delete buttons
    document.getElementById('rd-annot-save-btn').addEventListener('click', savePopupAnnotation);
    document.getElementById('rd-annot-cancel-btn').addEventListener('click', () => {
      const sel = window.getSelection();
      if (sel) sel.removeAllRanges();
      closePopup();
    });
    document.getElementById('rd-annot-close-x').addEventListener('click', () => {
      const sel = window.getSelection();
      if (sel) sel.removeAllRanges();
      closePopup();
    });
    document.getElementById('rd-annot-delete-btn').addEventListener('click', () => {
      if (editingMarkId) deleteMarkById(editingMarkId);
    });

    // Safe outside-pointerdown dismissal (with 360ms touch/stylus lift grace window!)
    document.addEventListener('pointerdown', (e) => {
      if (!isPopupOpen) return;
      if (Date.now() - popupOpenedAt < 360) return;
      if (popup.contains(e.target)) return;
      if (e.target.closest('.rd-user-mark')) return;
      closePopup();
    });

    // Escape key dismissal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (isPopupOpen) closePopup();
        closeMobileNotesSheet();
      }
    });

    // Study Toolbar 1: Toggle Show / Hide Notes (Self-Test Mode)
    const visBtn = document.getElementById('rd-toggle-notes-vis');
    if (visBtn) {
      visBtn.addEventListener('click', () => {
        const st = ensureStore();
        st.readingUiPrefs.hideNotes = !st.readingUiPrefs.hideNotes;
        if (st.readingUiPrefs.hideNotes) {
          closeMobileNotesSheet();
          notify('🙈 Đã bật chế độ Tự kiểm tra: Di chuột hoặc chạm lần 1 vào từ để xem nghĩa, chạm lần 2 để sửa!', 'butter');
        } else {
          notify('👁️ Đã hiện lại toàn bộ ghi chú trên bài đọc', 'mint');
        }
        persistStore();
        syncToolbarAndSidebars();
      });
    }

    // Study Toolbar 2: Toggle Margin Long-Notes Column (Desktop) / Bottom Sheet (Mobile)
    const marginBtn = document.getElementById('rd-toggle-margin-btn');
    if (marginBtn) {
      marginBtn.addEventListener('click', () => {
        const st = ensureStore();
        if (window.innerWidth >= 1024) {
          if (st.readingUiPrefs.hideNotes && !st.readingUiPrefs.marginOpen) {
            st.readingUiPrefs.hideNotes = false;
          }
          st.readingUiPrefs.marginOpen = !st.readingUiPrefs.marginOpen;
          persistStore();
          syncToolbarAndSidebars();
        } else {
          openMobileNotesSheet();
        }
      });
    }

    const collapseBtn = document.getElementById('rd-margin-collapse-btn');
    if (collapseBtn) {
      collapseBtn.addEventListener('click', () => {
        const st = ensureStore();
        st.readingUiPrefs.marginOpen = false;
        persistStore();
        syncToolbarAndSidebars();
      });
    }

    // Mobile Bottom Sheet dismissal
    const mobClose = document.getElementById('rd-mobile-notes-close');
    const mobOverlay = document.getElementById('rd-mobile-notes-overlay');
    if (mobClose) mobClose.addEventListener('click', closeMobileNotesSheet);
    if (mobOverlay) {
      mobOverlay.addEventListener('click', (e) => {
        if (e.target === mobOverlay) closeMobileNotesSheet();
      });
    }

    // Reposition or close popup cleanly on viewport resize & window scroll
    window.addEventListener('resize', () => {
      if (isPopupOpen && draftTarget) {
        positionPopup(draftTarget.anchorRect);
      }
      syncToolbarAndSidebars();
    });

    window.addEventListener('scroll', () => {
      if (!isPopupOpen || !editingMarkId) return;
      const rubyEl = document.querySelector(`#rd-passage-body .rd-user-mark[data-mark-id="${editingMarkId}"]`);
      if (rubyEl && draftTarget) {
        const baseEl = rubyEl.querySelector('.rd-mark-base') || rubyEl;
        const r = baseEl.getBoundingClientRect();
        draftTarget.anchorRect = { top: r.top, bottom: r.bottom, left: r.left, width: r.width };
        positionPopup(draftTarget.anchorRect);
      }
    }, { passive: true });
  }

  return {
    init,
    closePopup,
    syncFromState: () => {
      persistStore();
      syncToolbarAndSidebars();
    },
    render: (rd, showClues, onPurpleChipClick) => {
      init();
      lastPurpleHandler = onPurpleChipClick;
      closePopup();
      renderPassage(rd, showClues, onPurpleChipClick);
    }
  };
})();
