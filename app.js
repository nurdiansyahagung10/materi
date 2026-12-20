// Fisika Lab Flashcards — Interactive App Logic

(function () {
  const STORAGE_KEY = 'fisika_lab_mastery_v1';
  const THEME_KEY = 'fisika_lab_theme_v1';

  const state = {
    mode: 'flashcards', // 'flashcards' | 'examples' | 'quiz'
    selectedModule: 'all',
    searchQuery: '',
    statusFilter: 'all', // 'all' | 'unmastered' | 'review' | 'mastered'
    difficultyFilter: 'all', // 'all' | 'Dasar' | 'Menengah' | 'Menantang'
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
    deckProgressBar: document.getElementById('deckProgressBar'),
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

  const SUN_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>`;
  const MOON_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>`;

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
    el.themeToggle.innerHTML = theme === 'dark' ? SUN_ICON : MOON_ICON;
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || 'dark';
    applyTheme(saved);
  }

  function toggleTheme() {
    const current = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  }

  function getModuleMeta(moduleId) {
    return MODULES.find((m) => m.id === moduleId) || {
      id: 'all',
      code: 'ALL',
      title: 'Semua Materi Praktikum Fisika',
      shortTitle: 'Semua Materi',
      color: '#71717a',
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
      if (state.statusFilter === 'review' && status !== 'review') return false;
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
      if (state.difficultyFilter !== 'all' && ex.difficulty !== state.difficultyFilter) return false;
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
        const isActive = state.selectedModule === m.id;
        const label = m.id === 'all' ? m.shortTitle : `${m.code}. ${m.shortTitle}`;
        const activeClasses = isActive
          ? 'active bg-zinc-900 text-zinc-50 border-zinc-900 dark:bg-zinc-50 dark:text-zinc-900 dark:border-zinc-50'
          : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100';
        return `<button class="module-pill shrink-0 inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg border text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 ${activeClasses}" data-module="${m.id}"><span class="module-dot" style="--dot-color:${m.color}"></span>${label}</button>`;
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
      <span class="module-dot" style="--dot-color:${mod.color}"></span>
      <p class="leading-relaxed text-zinc-600 dark:text-zinc-400 min-w-0">
        <strong class="font-semibold text-zinc-900 dark:text-zinc-100">${mod.title}</strong>
        <span class="mx-1.5 text-zinc-300 dark:text-zinc-700">•</span>
        <span>${mod.desc}</span>
      </p>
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
    el.masteryBar.classList.toggle('bg-emerald-500', pct === 100 && total > 0);
    el.masteryBar.classList.toggle('dark:bg-emerald-400', pct === 100 && total > 0);
    el.masteryBar.classList.toggle('bg-zinc-900', !(pct === 100 && total > 0));
    el.masteryBar.classList.toggle('dark:bg-zinc-100', !(pct === 100 && total > 0));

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
    const deckPct = Math.round(((state.currentIndex + 1) / cards.length) * 100);

    el.cardIndexText.textContent = `Kartu ${state.currentIndex + 1} dari ${cards.length}`;
    if (el.deckProgressBar) {
      el.deckProgressBar.style.width = `${deckPct}%`;
    }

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

  function getDifficultyClasses(difficulty) {
    if (difficulty === 'Dasar') {
      return 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30';
    }
    if (difficulty === 'Menantang') {
      return 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30';
    }
    return 'text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700';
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
          <article class="example-card bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 rounded-2xl p-5 flex flex-col gap-3 transition" data-ex-id="${ex.id}">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/70 text-zinc-700 dark:text-zinc-200"><span class="module-dot" style="--dot-color:${mod.color}"></span>${mod.code}. ${mod.shortTitle}</span>
              <span class="text-[11px] font-medium px-2 py-0.5 rounded-full border ${getDifficultyClasses(ex.difficulty)}">${ex.difficulty}</span>
            </div>
            <div>
              <h3 class="text-[15px] font-semibold tracking-tight leading-snug text-zinc-900 dark:text-zinc-100">${idx + 1}. ${ex.title}</h3>
              <p class="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5">${ex.source}</p>
            </div>
            <div class="example-question text-sm leading-relaxed bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200/80 dark:border-zinc-800 rounded-xl px-4 py-3 text-zinc-800 dark:text-zinc-200">${ex.question}</div>
            <div class="flex items-center gap-2 flex-wrap pt-0.5">
              <button class="toggle-hint-btn inline-flex items-center h-8 px-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-200 transition">Petunjuk</button>
              <button class="toggle-sol-btn inline-flex items-center h-8 px-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-50 dark:bg-zinc-50 dark:hover:bg-zinc-200 dark:text-zinc-900 text-xs font-medium transition">Lihat Pembahasan</button>
            </div>
            <div class="hint-box hidden animate-fade-up text-xs sm:text-sm leading-relaxed px-3.5 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-amber-900 dark:text-amber-200"><strong>Petunjuk:</strong> ${ex.hint}</div>
            <div class="solution-box hidden animate-fade-up text-xs sm:text-sm leading-relaxed px-4 py-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 border-l-[3px] border-l-zinc-900 dark:border-l-zinc-100 text-zinc-700 dark:text-zinc-200">${ex.solution}</div>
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
        <div class="text-center px-6 py-14 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/40">
          <div class="w-11 h-11 mx-auto mb-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 grid place-items-center text-zinc-500 dark:text-zinc-400">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
          </div>
          <h3 class="text-base font-semibold">Belum ada soal kuis untuk filter ini</h3>
          <p class="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Pilih modul lain atau "Semua Materi" untuk mulai berlatih.</p>
        </div>`;
      return;
    }

    if (qState.finished) {
      const pct = Math.round((qState.score / qState.items.length) * 100);
      let msg = 'Mantap! Kamu sudah sangat siap menghadapi praktikum & tes pendahuluan.';
      let ringClass = 'border-emerald-500/40 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10';
      if (pct < 60) {
        msg = 'Masih perlu latihan lagi. Coba ulas kembali Flashcard dan Contoh Soal ya!';
        ringClass = 'border-amber-500/40 text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10';
      } else if (pct < 85) {
        msg = 'Bagus! Tinggal perkuat beberapa konsep yang sempat keliru.';
        ringClass = 'border-zinc-400 dark:border-zinc-600 text-zinc-900 dark:text-zinc-100 bg-zinc-100 dark:bg-zinc-800/70';
      }

      el.quizContainer.innerHTML = `
        <div class="animate-fade-up bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm p-8 sm:p-10 text-center">
          <div class="w-24 h-24 mx-auto mb-5 rounded-full border-2 grid place-items-center text-2xl font-bold tracking-tight tabular-nums ${ringClass}">${pct}%</div>
          <h2 class="text-xl font-semibold tracking-tight">Kuis Selesai</h2>
          <p class="text-sm text-zinc-500 dark:text-zinc-400 mt-2 mb-6 max-w-md mx-auto leading-relaxed">
            Skor: <strong class="text-zinc-900 dark:text-zinc-100">${qState.score}</strong> benar dari <strong class="text-zinc-900 dark:text-zinc-100">${qState.items.length}</strong> soal.<br>${msg}
          </p>
          <button id="retryQuizBtn" class="inline-flex items-center justify-center h-9 px-5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-50 dark:bg-zinc-50 dark:hover:bg-zinc-200 dark:text-zinc-900 text-sm font-medium transition shadow-sm">
            Ulangi Kuis
          </button>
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
    const progressPct = Math.round(((qState.index + (qState.answered ? 1 : 0)) / qState.items.length) * 100);

    const optionsHtml = item.options
      .map((opt, idx) => {
        let cls = 'quiz-option w-full text-left px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent hover:bg-zinc-100/80 dark:hover:bg-zinc-800/70 disabled:hover:bg-transparent disabled:cursor-default text-sm flex items-center gap-3 transition text-zinc-800 dark:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400';
        if (qState.answered) {
          if (idx === item.answer) cls += ' correct';
          else if (idx === qState.selectedOpt) cls += ' wrong';
        }
        return `
          <button class="${cls}" data-opt="${idx}" ${qState.answered ? 'disabled' : ''}>
            <span class="opt-letter w-7 h-7 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 grid place-items-center font-mono font-semibold text-xs shrink-0 transition">${letters[idx]}</span>
            <span class="leading-relaxed">${opt}</span>
          </button>
        `;
      })
      .join('');

    let feedbackHtml = '';
    if (qState.answered) {
      const isRight = qState.selectedOpt === item.answer;
      const boxCls = isRight
        ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-950 dark:text-emerald-100'
        : 'bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/30 text-rose-950 dark:text-rose-100';
      feedbackHtml = `
        <div class="animate-fade-up mt-5 px-4 py-3.5 rounded-xl border text-sm leading-relaxed ${boxCls}">
          <strong class="font-semibold">${isRight ? '✓ Jawaban Benar!' : '✕ Kurang Tepat.'}</strong><br>
          <span class="opacity-90">${item.explanation}</span>
        </div>
        <div class="mt-5 flex justify-end">
          <button id="nextQuizBtn" class="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-50 dark:bg-zinc-50 dark:hover:bg-zinc-200 dark:text-zinc-900 text-sm font-medium transition shadow-sm">
            ${qState.index + 1 < qState.items.length ? 'Soal Berikutnya →' : 'Lihat Skor Akhir →'}
          </button>
        </div>
      `;
    }

    el.quizContainer.innerHTML = `
      <div class="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm overflow-hidden">
        <div class="w-full h-1 bg-zinc-200 dark:bg-zinc-800">
          <div class="h-full bg-zinc-900 dark:bg-zinc-100 transition-all duration-300" style="width: ${progressPct}%"></div>
        </div>
        <div class="p-6 sm:p-7">
          <div class="flex items-center justify-between gap-2 flex-wrap mb-4 text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
            <span class="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/70 text-zinc-700 dark:text-zinc-200"><span class="module-dot" style="--dot-color:${mod.color}"></span>${mod.code}. ${mod.shortTitle}</span>
            <span>Soal <strong class="text-zinc-900 dark:text-zinc-100">${qState.index + 1}</strong> / ${qState.items.length} <span class="mx-1 text-zinc-300 dark:text-zinc-700">•</span> Skor <strong class="text-zinc-900 dark:text-zinc-100">${qState.score}</strong></span>
          </div>
          <div class="text-base sm:text-[17px] font-semibold tracking-tight leading-relaxed mb-5 text-zinc-900 dark:text-zinc-50">${item.question}</div>
          <div class="flex flex-col gap-2">${optionsHtml}</div>
          ${feedbackHtml}
        </div>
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
          (item, i) => `
          <div class="py-2.5 ${i > 0 ? 'border-t border-zinc-200/80 dark:border-zinc-800' : ''}">
            <div class="text-xs text-zinc-500 dark:text-zinc-400 mb-1.5">${item.name}</div>
            <div class="overflow-x-auto"><code>${item.formula}</code></div>
          </div>
        `
        )
        .join('');
      return `
        <div class="bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4">
          <h3 class="text-sm font-semibold mb-2 flex items-center gap-2 text-zinc-900 dark:text-zinc-100"><span class="module-dot" style="--dot-color:${mod.color}"></span>${mod.code}. ${mod.title}</h3>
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

    // Difficulty filter pills (Contoh Soal)
    document.querySelectorAll('.difficulty-filters .pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.difficultyFilter = btn.dataset.difficulty;
        document.querySelectorAll('.difficulty-filters .pill-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        renderMasteryAndBadges();
        renderExamples();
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

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!el.formulaModal.classList.contains('hidden')) {
          el.formulaModal.classList.add('hidden');
          return;
        }
        if (document.activeElement === el.searchInput) {
          el.searchInput.blur();
          return;
        }
      }

      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.key === '/') {
        e.preventDefault();
        el.searchInput.focus();
        return;
      }

      if (!el.formulaModal.classList.contains('hidden')) return;

      if (state.mode === 'quiz') {
        const qState = state.quiz;
        if (!qState.items.length || qState.finished) return;
        if (!qState.answered) {
          const map = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
          const idx = map[e.key.toLowerCase()];
          if (idx !== undefined && idx < qState.items[qState.index].options.length) {
            qState.answered = true;
            qState.selectedOpt = idx;
            if (idx === qState.items[qState.index].answer) qState.score += 1;
            renderQuiz();
          }
        } else if (e.key === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          const nextBtn = document.getElementById('nextQuizBtn');
          if (nextBtn) nextBtn.click();
        }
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
