// Fisika Lab Flashcards — Interactive App Logic

(function () {
  const STORAGE_KEY = 'fisika_lab_mastery_v1';
  const THEME_KEY = 'fisika_lab_theme_v1';

  const state = {
    mode: 'flashcards', // 'flashcards' | 'examples' | 'quiz'
    selectedModule: 'all',
    searchQuery: '',
    statusFilter: 'all', // 'all' | 'unmastered' | 'mastered'
    currentIndex: 0,
    isFlipped: false,
    shuffledIds: null,
    mastery: loadMastery(), // { [cardId]: 'known' | 'review' }
    quiz: {
      items: [],
      index: 0,
      score: 0,
      answered: false,
      selectedOpt: null,
      finished: false
    }
  };

  // DOM References
  const el = {
    searchInput: document.getElementById('searchInput'),
    themeToggle: document.getElementById('themeToggle'),
    formulaBtn: document.getElementById('formulaBtn'),
    formulaModal: document.getElementById('formulaModal'),
    closeFormulaModal: document.getElementById('closeFormulaModal'),
    formulaModalBody: document.getElementById('formulaModalBody'),
    moduleStrip: document.getElementById('moduleStrip'),
    moduleBanner: document.getElementById('moduleBanner'),
    masteryStats: document.getElementById('masteryStats'),
    masteryBar: document.getElementById('masteryBar'),
    flashcardCountBadge: document.getElementById('flashcardCountBadge'),
    exampleCountBadge: document.getElementById('exampleCountBadge'),
    quizCountBadge: document.getElementById('quizCountBadge'),

    // Flashcards
    flashcardStage: document.getElementById('flashcardStage'),
    flashcardEmpty: document.getElementById('flashcardEmpty'),
    flashcardScene: document.getElementById('flashcardScene'),
    flashcardInner: document.getElementById('flashcardInner'),
    cardIndexText: document.getElementById('cardIndexText'),
    cardStatusChip: document.getElementById('cardStatusChip'),
    cardModuleTag: document.getElementById('cardModuleTag'),
    cardTopicTag: document.getElementById('cardTopicTag'),
    cardModuleTagBack: document.getElementById('cardModuleTagBack'),
    cardTopicTagBack: document.getElementById('cardTopicTagBack'),
    cardFrontText: document.getElementById('cardFrontText'),
    cardBackText: document.getElementById('cardBackText'),
    prevCardBtn: document.getElementById('prevCardBtn'),
    nextCardBtn: document.getElementById('nextCardBtn'),
    markReviewBtn: document.getElementById('markReviewBtn'),
    markKnownBtn: document.getElementById('markKnownBtn'),
    shuffleBtn: document.getElementById('shuffleBtn'),
    resetProgressBtn: document.getElementById('resetProgressBtn'),
    clearFiltersBtn: document.getElementById('clearFiltersBtn'),

    // Examples
    examplesGrid: document.getElementById('examplesGrid'),
    examplesEmpty: document.getElementById('examplesEmpty'),
    expandAllExamplesBtn: document.getElementById('expandAllExamplesBtn'),
    collapseAllExamplesBtn: document.getElementById('collapseAllExamplesBtn'),

    // Quiz
    quizContainer: document.getElementById('quizContainer')
  };

  function loadMastery() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function saveMastery() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.mastery));
    } catch {
      // ignore storage errors
    }
  }

  const SUN_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>`;
  const MOON_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>`;

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    el.themeToggle.innerHTML = saved === 'dark' ? SUN_ICON : MOON_ICON;
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
    el.themeToggle.innerHTML = next === 'dark' ? SUN_ICON : MOON_ICON;
  }

  function getModuleMeta(moduleId) {
    return MODULES.find((m) => m.id === moduleId) || {
      id: 'all',
      code: 'ALL',
      title: 'Semua Materi Praktikum Fisika',
      shortTitle: 'Semua Materi',
      color: '#6366f1',
      icon: '📚',
      desc: 'Gabungan 7 dokumen: Pengantar & Analisis Data (ANK 1AB) serta Modul A sampai F.'
    };
  }

  function stripHtml(html) {
    return html.replace(/<[^>]*>/g, ' ').toLowerCase();
  }

  function getFilteredFlashcards() {
    const q = state.searchQuery.trim().toLowerCase();
    let list = FLASHCARDS.filter((card) => {
      if (state.selectedModule !== 'all' && card.module !== state.selectedModule) return false;
      const status = state.mastery[card.id];
      if (state.statusFilter === 'mastered' && status !== 'known') return false;
      if (state.statusFilter === 'unmastered' && status === 'known') return false;
      if (q) {
        const hay = `${card.tag} ${stripHtml(card.front)} ${stripHtml(card.back)}`;
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.shuffledIds) {
      const orderMap = new Map(state.shuffledIds.map((id, i) => [id, i]));
      list = [...list].sort((a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999));
    }
    return list;
  }

  function getFilteredExamples() {
    const q = state.searchQuery.trim().toLowerCase();
    return EXAMPLES.filter((ex) => {
      if (state.selectedModule !== 'all' && ex.module !== state.selectedModule) return false;
      if (q) {
        const hay = `${ex.title} ${ex.source} ${stripHtml(ex.question)} ${stripHtml(ex.solution)}`;
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function getFilteredQuizPool() {
    return QUIZ_QUESTIONS.filter(
      (q) => state.selectedModule === 'all' || q.module === state.selectedModule
    );
  }

  // ==================== RENDERERS ====================
  function renderModuleStrip() {
    const pills = [
      { id: 'all', code: 'SEMUA', shortTitle: 'Semua Materi', color: '#71717a' },
      ...MODULES
    ];

    el.moduleStrip.innerHTML = pills
      .map((m) => {
        const active = state.selectedModule === m.id ? 'active' : '';
        const label = m.id === 'all' ? m.shortTitle : `${m.code}. ${m.shortTitle}`;
        return `<button class="module-pill ${active}" data-module="${m.id}"><span class="module-dot" style="--dot-color:${m.color}"></span>${label}</button>`;
      })
      .join('');

    el.moduleStrip.querySelectorAll('.module-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedModule = btn.dataset.module;
        state.currentIndex = 0;
        state.isFlipped = false;
        resetQuizState();
        renderAll();
      });
    });
  }

  function renderModuleBanner() {
    const mod = getModuleMeta(state.selectedModule);
    el.moduleBanner.innerHTML = `
      <div>
        <div class="module-banner-title">
          <span class="module-dot" style="--dot-color:${mod.color}"></span>
          <span>${mod.title}</span>
        </div>
        <p>${mod.desc}</p>
      </div>
    `;
  }

  function renderMasteryAndBadges() {
    const scopedCards =
      state.selectedModule === 'all'
        ? FLASHCARDS
        : FLASHCARDS.filter((c) => c.module === state.selectedModule);
    const knownCount = scopedCards.filter((c) => state.mastery[c.id] === 'known').length;
    const total = scopedCards.length;
    const pct = total ? Math.round((knownCount / total) * 100) : 0;

    el.masteryStats.textContent = `${knownCount} / ${total} (${pct}%)`;
    el.masteryBar.style.width = `${pct}%`;

    el.flashcardCountBadge.textContent = getFilteredFlashcards().length;
    el.exampleCountBadge.textContent = getFilteredExamples().length;
    el.quizCountBadge.textContent = getFilteredQuizPool().length;
  }

  function renderFlashcard() {
    const cards = getFilteredFlashcards();
    if (cards.length === 0) {
      el.flashcardStage.classList.add('hidden');
      el.flashcardEmpty.classList.remove('hidden');
      return;
    }

    el.flashcardStage.classList.remove('hidden');
    el.flashcardEmpty.classList.add('hidden');

    if (state.currentIndex >= cards.length) state.currentIndex = cards.length - 1;
    if (state.currentIndex < 0) state.currentIndex = 0;

    const card = cards[state.currentIndex];
    const mod = getModuleMeta(card.module);
    const status = state.mastery[card.id];

    el.cardIndexText.textContent = `Kartu ${state.currentIndex + 1} dari ${cards.length}`;
    el.cardStatusChip.className = 'status-chip';
    if (status === 'known') {
      el.cardStatusChip.textContent = 'Sudah Paham';
      el.cardStatusChip.classList.add('known');
    } else if (status === 'review') {
      el.cardStatusChip.textContent = 'Perlu Diulang';
      el.cardStatusChip.classList.add('review');
    } else {
      el.cardStatusChip.textContent = 'Belum ditandai';
    }

    const modBadgeHtml = `<span class="module-dot" style="--dot-color:${mod.color}"></span>${mod.code} — ${mod.shortTitle}`;
    el.cardModuleTag.innerHTML = modBadgeHtml;
    el.cardModuleTagBack.innerHTML = modBadgeHtml;

    el.cardTopicTag.textContent = card.tag;
    el.cardTopicTagBack.textContent = card.tag;

    el.cardFrontText.innerHTML = card.front;
    el.cardBackText.innerHTML = card.back;

    el.flashcardInner.classList.toggle('is-flipped', state.isFlipped);
  }

  function renderExamples() {
    const list = getFilteredExamples();
    if (list.length === 0) {
      el.examplesGrid.innerHTML = '';
      el.examplesEmpty.classList.remove('hidden');
      return;
    }

    el.examplesEmpty.classList.add('hidden');
    el.examplesGrid.innerHTML = list
      .map((ex, idx) => {
        const mod = getModuleMeta(ex.module);
        return `
          <article class="example-card" data-ex-id="${ex.id}">
            <div class="example-meta">
              <span class="module-tag"><span class="module-dot" style="--dot-color:${mod.color}"></span>${mod.code}. ${mod.shortTitle}</span>
              <span class="difficulty-badge ${ex.difficulty}">${ex.difficulty}</span>
            </div>
            <div class="example-source">Sumber: ${ex.source}</div>
            <h3 class="example-title">${idx + 1}. ${ex.title}</h3>
            <div class="example-question">${ex.question}</div>
            <div class="example-actions">
              <button class="btn btn-sm btn-outline toggle-hint-btn">Petunjuk</button>
              <button class="btn btn-sm btn-primary toggle-sol-btn">Lihat Pembahasan</button>
            </div>
            <div class="hint-box hidden"><strong>Petunjuk:</strong> ${ex.hint}</div>
            <div class="solution-box hidden">${ex.solution}</div>
          </article>
        `;
      })
      .join('');

    el.examplesGrid.querySelectorAll('.example-card').forEach((cardEl) => {
      const hintBtn = cardEl.querySelector('.toggle-hint-btn');
      const solBtn = cardEl.querySelector('.toggle-sol-btn');
      const hintBox = cardEl.querySelector('.hint-box');
      const solBox = cardEl.querySelector('.solution-box');

      hintBtn.addEventListener('click', () => {
        hintBox.classList.toggle('hidden');
      });

      solBtn.addEventListener('click', () => {
        const isHidden = solBox.classList.toggle('hidden');
        solBtn.textContent = isHidden ? 'Lihat Pembahasan' : 'Sembunyikan Pembahasan';
      });
    });
  }

  // ==================== QUIZ ====================
  function resetQuizState() {
    const pool = [...getFilteredQuizPool()];
    // Shuffle questions for fresh practice
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    state.quiz = {
      items: pool,
      index: 0,
      score: 0,
      answered: false,
      selectedOpt: null,
      finished: false
    };
  }

  function renderQuiz() {
    const qState = state.quiz;
    if (qState.items.length === 0) {
      el.quizContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🎯</div>
          <h3>Belum ada soal kuis untuk filter ini</h3>
        </div>`;
      return;
    }

    if (qState.finished) {
      const pct = Math.round((qState.score / qState.items.length) * 100);
      let msg = 'Mantap! Kamu sudah sangat siap menghadapi praktikum & tes pendahuluan.';
      if (pct < 60) msg = 'Masih perlu latihan lagi. Coba ulas kembali Flashcard dan Contoh Soal ya!';
      else if (pct < 85) msg = 'Bagus! Tinggal perkuat beberapa konsep yang sempat keliru.';

      el.quizContainer.innerHTML = `
        <div class="quiz-card quiz-summary">
          <div class="score-circle">${pct}%</div>
          <h2>Kuis Selesai</h2>
          <p class="muted" style="margin:8px 0 18px">Skor: <strong>${qState.score}</strong> benar dari <strong>${qState.items.length}</strong> soal.<br>${msg}</p>
          <button id="retryQuizBtn" class="btn btn-primary">Ulangi Kuis</button>
        </div>
      `;
      document.getElementById('retryQuizBtn').addEventListener('click', () => {
        resetQuizState();
        renderQuiz();
      });
      return;
    }

    const item = qState.items[qState.index];
    const mod = getModuleMeta(item.module);
    const letters = ['A', 'B', 'C', 'D'];

    const optionsHtml = item.options
      .map((opt, idx) => {
        let cls = 'quiz-option';
        if (qState.answered) {
          if (idx === item.answer) cls += ' correct';
          else if (idx === qState.selectedOpt) cls += ' wrong';
        }
        return `
          <button class="${cls}" data-opt="${idx}" ${qState.answered ? 'disabled' : ''}>
            <span class="opt-letter">${letters[idx]}</span>
            <span>${opt}</span>
          </button>
        `;
      })
      .join('');

    let feedbackHtml = '';
    if (qState.answered) {
      const isRight = qState.selectedOpt === item.answer;
      feedbackHtml = `
        <div class="quiz-feedback ${isRight ? 'correct' : 'wrong'}">
          <strong>${isRight ? '✓ Jawaban Benar!' : '✕ Kurang Tepat.'}</strong><br>
          ${item.explanation}
        </div>
        <div class="quiz-footer">
          <button id="nextQuizBtn" class="btn btn-primary">
            ${qState.index + 1 < qState.items.length ? 'Soal Berikutnya →' : 'Lihat Skor Akhir →'}
          </button>
        </div>
      `;
    }

    el.quizContainer.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-header">
          <span class="module-tag"><span class="module-dot" style="--dot-color:${mod.color}"></span>${mod.code}. ${mod.shortTitle}</span>
          <span>Soal ${qState.index + 1} / ${qState.items.length} • Skor: <strong>${qState.score}</strong></span>
        </div>
        <div class="quiz-question">${item.question}</div>
        <div class="quiz-options">${optionsHtml}</div>
        ${feedbackHtml}
      </div>
    `;

    el.quizContainer.querySelectorAll('.quiz-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (qState.answered) return;
        const chosen = Number(btn.dataset.opt);
        qState.answered = true;
        qState.selectedOpt = chosen;
        if (chosen === item.answer) qState.score += 1;
        renderQuiz();
      });
    });

    const nextBtn = document.getElementById('nextQuizBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (qState.index + 1 < qState.items.length) {
          qState.index += 1;
          qState.answered = false;
          qState.selectedOpt = null;
        } else {
          qState.finished = true;
        }
        renderQuiz();
      });
    }
  }

  // ==================== FORMULA MODAL ====================
  function renderFormulaModal() {
    el.formulaModalBody.innerHTML = FORMULA_SHEET.map((group) => {
      const mod = getModuleMeta(group.module);
      const rows = group.items
        .map(
          (item) => `
          <div class="formula-row">
            <div class="formula-name">${item.name}</div>
            <code>${item.formula}</code>
          </div>
        `
        )
        .join('');
      return `
        <div class="formula-group">
          <h3><span class="module-dot" style="--dot-color:${mod.color}"></span>${mod.code}. ${mod.title}</h3>
          ${rows}
        </div>
      `;
    }).join('');
  }

  function renderAll() {
    renderModuleStrip();
    renderModuleBanner();
    renderMasteryAndBadges();
    renderFlashcard();
    renderExamples();
    renderQuiz();
  }

  // ==================== ACTIONS ====================
  function flipCard() {
    state.isFlipped = !state.isFlipped;
    el.flashcardInner.classList.toggle('is-flipped', state.isFlipped);
  }

  function stepCard(delta) {
    const cards = getFilteredFlashcards();
    if (!cards.length) return;
    state.currentIndex = (state.currentIndex + delta + cards.length) % cards.length;
    state.isFlipped = false;
    renderFlashcard();
  }

  function markCurrentCard(status) {
    const cards = getFilteredFlashcards();
    if (!cards.length) return;
    const card = cards[state.currentIndex];
    state.mastery[card.id] = status;
    saveMastery();
    renderMasteryAndBadges();

    // Advance automatically to next card
    const updatedCards = getFilteredFlashcards();
    if (updatedCards.length > 0) {
      if (state.statusFilter === 'all') {
        state.currentIndex = (state.currentIndex + 1) % updatedCards.length;
      } else if (state.currentIndex >= updatedCards.length) {
        state.currentIndex = 0;
      }
    }
    state.isFlipped = false;
    renderFlashcard();
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    // Mode Tabs
    document.querySelectorAll('.mode-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.mode = tab.dataset.mode;
        document.querySelectorAll('.mode-tab').forEach((t) => {
          const isActive = t.dataset.mode === state.mode;
          t.classList.toggle('active', isActive);
          t.setAttribute('aria-selected', String(isActive));
        });
        document.querySelectorAll('.view-section').forEach((sec) => {
          sec.classList.toggle('active', sec.id === `view-${state.mode}`);
        });
      });
    });

    // Status filter pills
    document.querySelectorAll('.status-filters .pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.statusFilter = btn.dataset.filter;
        state.currentIndex = 0;
        state.isFlipped = false;
        document.querySelectorAll('.status-filters .pill-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        renderMasteryAndBadges();
        renderFlashcard();
      });
    });

    // Search
    el.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      state.currentIndex = 0;
      state.isFlipped = false;
      renderMasteryAndBadges();
      renderFlashcard();
      renderExamples();
    });

    // Flashcard interactions
    el.flashcardScene.addEventListener('click', flipCard);
    el.prevCardBtn.addEventListener('click', () => stepCard(-1));
    el.nextCardBtn.addEventListener('click', () => stepCard(1));
    el.markReviewBtn.addEventListener('click', () => markCurrentCard('review'));
    el.markKnownBtn.addEventListener('click', () => markCurrentCard('known'));

    el.shuffleBtn.addEventListener('click', () => {
      const ids = FLASHCARDS.map((c) => c.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      state.shuffledIds = ids;
      state.currentIndex = 0;
      state.isFlipped = false;
      renderFlashcard();
    });

    el.resetProgressBtn.addEventListener('click', () => {
      if (!confirm('Reset semua tanda penguasaan flashcard?')) return;
      state.mastery = {};
      saveMastery();
      state.currentIndex = 0;
      state.isFlipped = false;
      renderMasteryAndBadges();
      renderFlashcard();
    });

    el.clearFiltersBtn.addEventListener('click', () => {
      state.selectedModule = 'all';
      state.statusFilter = 'all';
      state.searchQuery = '';
      el.searchInput.value = '';
      document.querySelectorAll('.status-filters .pill-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.filter === 'all');
      });
      renderAll();
    });

    // Examples expand/collapse all
    el.expandAllExamplesBtn.addEventListener('click', () => {
      el.examplesGrid.querySelectorAll('.solution-box').forEach((b) => b.classList.remove('hidden'));
      el.examplesGrid.querySelectorAll('.toggle-sol-btn').forEach((btn) => {
        btn.textContent = 'Sembunyikan Pembahasan';
      });
    });

    el.collapseAllExamplesBtn.addEventListener('click', () => {
      el.examplesGrid.querySelectorAll('.solution-box, .hint-box').forEach((b) => b.classList.add('hidden'));
      el.examplesGrid.querySelectorAll('.toggle-sol-btn').forEach((btn) => {
        btn.textContent = 'Lihat Pembahasan';
      });
    });

    // Theme & Formula modal
    el.themeToggle.addEventListener('click', toggleTheme);
    el.formulaBtn.addEventListener('click', () => el.formulaModal.classList.remove('hidden'));
    el.closeFormulaModal.addEventListener('click', () => el.formulaModal.classList.add('hidden'));
    el.formulaModal.addEventListener('click', (e) => {
      if (e.target === el.formulaModal) el.formulaModal.classList.add('hidden');
    });

    // Keyboard shortcuts for flashcard mode
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (!el.formulaModal.classList.contains('hidden')) {
        if (e.key === 'Escape') el.formulaModal.classList.add('hidden');
        return;
      }
      if (state.mode !== 'flashcards') return;

      if (e.code === 'Space') {
        e.preventDefault();
        flipCard();
      } else if (e.key === 'ArrowRight') {
        stepCard(1);
      } else if (e.key === 'ArrowLeft') {
        stepCard(-1);
      } else if (e.key === '1') {
        markCurrentCard('review');
      } else if (e.key === '2') {
        markCurrentCard('known');
      }
    });
  }

  // Init
  initTheme();
  renderFormulaModal();
  resetQuizState();
  bindEvents();
  renderAll();
})();
