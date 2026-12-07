/**
 * Main Application Controller for Porter Stemming Interactive Website
 * Manages Start Screen -> Virtual Lab transition, Language Modal, Audio Sync,
 * Tab Navigation, Theory Measure Inspector, Demo Challenge & Sandbox,
 * and Practice Runner initialization.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --- 1. PIXEL-ART STADIUM BACKDROP ---
  const stadiumCanvas = document.getElementById('stadium-bg-canvas');
  if (window.StadiumBackdrop && stadiumCanvas) {
    StadiumBackdrop.init(stadiumCanvas);
  }

  // --- 2. START SCREEN & LAB SCREEN TRANSITIONS ---
  const startScreen = document.getElementById('start-screen');
  const labScreen = document.getElementById('lab-screen');
  const startLabBtn = document.getElementById('start-lab-btn');
  const backToStartBtn = document.getElementById('back-to-start-btn');

  function enterLab() {
    if (window.RetroAudio) {
      window.RetroAudio.playCorrect();
    }
    if (startScreen) startScreen.classList.add('hidden');
    if (labScreen) labScreen.classList.remove('hidden');
    switchTab('aim-section');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function returnToStart() {
    if (labScreen) labScreen.classList.add('hidden');
    if (startScreen) startScreen.classList.remove('hidden');
    document.body.classList.remove('practice-mode-active');
    if (window.TrackRenderer) window.TrackRenderer.setActive(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (startLabBtn) startLabBtn.addEventListener('click', enterLab);
  if (backToStartBtn) backToStartBtn.addEventListener('click', returnToStart);

  // --- 3. AUDIO CONTROLS SYNC ---
  const startSoundBtn = document.getElementById('start-sound-btn');
  const labSoundBtn = document.getElementById('sound-toggle-btn');

  function syncAudioButtons() {
    const isMuted = window.RetroAudio ? window.RetroAudio.getMuteState() : false;
    const labelKey = isMuted ? 'soundOff' : 'soundOn';
    const text = window.LabI18n ? LabI18n.t(labelKey) : (isMuted ? 'MUTED' : 'SOUND ON');
    const icon = isMuted ? '🔇' : '🔊';
    [startSoundBtn, labSoundBtn].forEach(btn => {
      if (btn) {
        btn.innerHTML = `${icon} <span data-i18n="${labelKey}">${text}</span>`;
      }
    });
  }

  function handleAudioToggle() {
    if (!window.RetroAudio) return;
    window.RetroAudio.toggleMute();
    syncAudioButtons();
    if (!window.RetroAudio.getMuteState()) {
      window.RetroAudio.playDash();
    }
  }

  if (startSoundBtn) startSoundBtn.addEventListener('click', handleAudioToggle);
  if (labSoundBtn) labSoundBtn.addEventListener('click', handleAudioToggle);

  // --- 4. LANGUAGE MODAL & I18N ---
  const languageModal = document.getElementById('language-modal');
  const openLanguageBtn = document.getElementById('open-language-btn');
  const labLanguageBtn = document.getElementById('lab-language-btn');
  const closeLanguageModalBtn = document.getElementById('close-language-modal-btn');
  const closeLanguageX = document.getElementById('close-language-x');
  const languageOptionsList = document.getElementById('language-options-list');
  const activeLangIndicator = document.getElementById('active-lang-indicator');

  function renderLanguageOptions() {
    if (!languageOptionsList || !window.LabI18n) return;
    const langs = LabI18n.getLanguages();
    const current = LabI18n.getLang();

    languageOptionsList.innerHTML = '';
    langs.forEach(lang => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lang-option-btn ${lang.code === current ? 'selected-lang' : ''}`;
      btn.innerHTML = `
        <span class="flex items-center gap-3">
          <span class="text-xl">${lang.flag}</span>
          <span>${lang.native} <span class="text-xs text-slate-500 font-normal">(${lang.name})</span></span>
        </span>
        <span class="font-pixel text-xs ${lang.code === current ? 'text-emerald-700 font-bold' : 'text-slate-400'}">
          ${lang.code === current ? 'ACTIVE ✔' : 'SELECT'}
        </span>
      `;
      btn.addEventListener('click', () => {
        LabI18n.setLang(lang.code);
        if (activeLangIndicator) {
          activeLangIndicator.innerHTML = `<span>${lang.flag}</span><span>${lang.native}</span>`;
        }
        if (window.RetroAudio) window.RetroAudio.playCorrect();
        renderLanguageOptions();
        syncAudioButtons();
      });
      languageOptionsList.appendChild(btn);
    });
  }

  function openLanguageModal() {
    renderLanguageOptions();
    if (languageModal) languageModal.classList.remove('hidden');
  }

  function closeLanguageModal() {
    if (languageModal) languageModal.classList.add('hidden');
  }

  if (openLanguageBtn) openLanguageBtn.addEventListener('click', openLanguageModal);
  if (labLanguageBtn) labLanguageBtn.addEventListener('click', openLanguageModal);
  if (closeLanguageModalBtn) closeLanguageModalBtn.addEventListener('click', closeLanguageModal);
  if (closeLanguageX) closeLanguageX.addEventListener('click', closeLanguageModal);
  if (languageModal) {
    languageModal.addEventListener('click', (e) => {
      if (e.target === languageModal) closeLanguageModal();
    });
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && languageModal && !languageModal.classList.contains('hidden')) {
      closeLanguageModal();
    }
  });

  // --- 5. TAB NAVIGATION ---
  const navTabs = document.querySelectorAll('.nav-tab-btn');
  const sections = document.querySelectorAll('.page-section');
  let practiceStartedOnce = false;

  function switchTab(targetTabId) {
    sections.forEach(sec => sec.classList.add('hidden'));
    navTabs.forEach(btn => {
      btn.classList.remove('active-nav-btn');
      btn.setAttribute('aria-selected', 'false');
    });

    const targetSec = document.getElementById(targetTabId);
    if (targetSec) targetSec.classList.remove('hidden');

    const targetBtn = document.querySelector(`[data-tab="${targetTabId}"]`);
    if (targetBtn) {
      targetBtn.classList.add('active-nav-btn');
      targetBtn.setAttribute('aria-selected', 'true');
    }

    const isPractice = targetTabId === 'practice-section';
    document.body.classList.toggle('practice-mode-active', isPractice);

    if (window.TrackRenderer) {
      window.TrackRenderer.setActive(isPractice);
    }

    if (isPractice) {
      if (!practiceStartedOnce && typeof PracticeGame !== 'undefined') {
        practiceStartedOnce = true;
        PracticeGame.startChallenge();
      }
    }
  }

  navTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      if (window.RetroAudio) window.RetroAudio.playDash();
      switchTab(tabId);
    });
  });

  // --- 6. THEORY: INTERACTIVE MEASURE (m) INSPECTOR ---
  const inspectorInput = document.getElementById('inspector-word-input');
  const inspectorLettersDiv = document.getElementById('inspector-letters');
  const inspectorCvSeqDiv = document.getElementById('inspector-cv-seq');
  const inspectorGroupedDiv = document.getElementById('inspector-grouped');
  const inspectorMVal = document.getElementById('inspector-m-val');
  const condVowel = document.getElementById('cond-vowel');
  const condDouble = document.getElementById('cond-double');
  const condCVC = document.getElementById('cond-cvc');
  const condEndsS = document.getElementById('cond-ends-s');

  function updateTheoryInspector(word) {
    if (!window.PorterStemmer) return;
    const info = window.PorterStemmer.inspect(word);

    if (inspectorLettersDiv) {
      inspectorLettersDiv.innerHTML = '';
      if (!info.charList || info.charList.length === 0) {
        inspectorLettersDiv.innerHTML = '<span class="text-slate-500 text-xs italic">Type a word above to inspect letters</span>';
      } else {
        info.charList.forEach(item => {
          const pill = document.createElement('div');
          pill.className = `letter-pill ${item.type === 'C' ? 'is-c' : 'is-v'}`;
          pill.innerHTML = `
            <span class="text-base font-bold uppercase font-mono">${item.char}</span>
            <span class="text-xs font-pixel px-1.5 py-0.5 rounded ${item.type === 'C' ? 'bg-sky-600 text-white' : 'bg-amber-600 text-white'}">${item.type}</span>
          `;
          pill.title = `${item.char.toUpperCase()}: ${item.reason}`;
          inspectorLettersDiv.appendChild(pill);
        });
      }
    }

    if (inspectorCvSeqDiv) inspectorCvSeqDiv.textContent = info.cvSeq || '-';
    if (inspectorGroupedDiv) inspectorGroupedDiv.textContent = info.grouped || '-';
    if (inspectorMVal) inspectorMVal.textContent = info.m;

    if (condVowel) {
      condVowel.textContent = info.hasVowel ? 'YES' : 'NO';
      condVowel.className = info.hasVowel ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold';
    }
    if (condDouble) {
      condDouble.textContent = info.doubleConsonant ? 'YES' : 'NO';
      condDouble.className = info.doubleConsonant ? 'text-emerald-700 font-bold' : 'text-slate-400 font-bold';
    }
    if (condCVC) {
      condCVC.textContent = info.endsCVC ? 'YES' : 'NO';
      condCVC.className = info.endsCVC ? 'text-emerald-700 font-bold' : 'text-slate-400 font-bold';
    }
    if (condEndsS) {
      condEndsS.textContent = info.endsS ? 'YES' : 'NO';
      condEndsS.className = info.endsS ? 'text-emerald-700 font-bold' : 'text-slate-400 font-bold';
    }
  }

  if (inspectorInput) {
    inspectorInput.addEventListener('input', (e) => {
      updateTheoryInspector(e.target.value);
    });
    updateTheoryInspector('troubles');
  }

  document.querySelectorAll('.theory-sample-word-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const sample = btn.getAttribute('data-word');
      if (inspectorInput) {
        inspectorInput.value = sample;
        updateTheoryInspector(sample);
      }
    });
  });

  // --- 7. DEMO SECTION: FIND THE STEM CHALLENGE ---
  const DEMO_CHALLENGE_WORDS = [
    { word: 'caresses', prompt: 'Step 1: Plurals' },
    { word: 'troubling', prompt: 'Step 2a & 2b: -ing & BL' },
    { word: 'relational', prompt: 'Step 4: ATIONAL -> ATE' },
    { word: 'generalization', prompt: 'Step 4: IZATION -> IZE' },
    { word: 'triplicate', prompt: 'Step 5: ICATE -> IC' },
    { word: 'dependent', prompt: 'Step 6: ENT -> ε' },
    { word: 'effective', prompt: 'Step 6: IVE -> ε' },
    { word: 'probate', prompt: 'Step 7a: E-elimination' },
    { word: 'controll', prompt: 'Step 7b: Double L reduction' },
    { word: 'sensibiliti', prompt: 'Step 4: BILITI -> BLE' },
    { word: 'hopping', prompt: 'Step 2a & 2b: Double consonant reduction' },
    { word: 'plastered', prompt: 'Step 2a: -ed with vowel condition' },
    { word: 'goodness', prompt: 'Step 5: NESS -> ε' },
    { word: 'ponies', prompt: 'Step 1: IES -> I' }
  ];

  let currentDemoIndex = 0;

  const demoTargetWordEl = document.getElementById('demo-target-word');
  const demoTargetHintEl = document.getElementById('demo-target-hint');
  const demoInput = document.getElementById('demo-user-input');
  const demoSubmitBtn = document.getElementById('demo-submit-btn');
  const demoNextBtn = document.getElementById('demo-next-btn');
  const demoFeedbackEl = document.getElementById('demo-feedback');
  const demoTraceContainer = document.getElementById('demo-trace-steps');
  const demoCustomInput = document.getElementById('demo-custom-word-input');
  const demoCustomBtn = document.getElementById('demo-custom-run-btn');

  function loadDemoWord(idx) {
    currentDemoIndex = idx % DEMO_CHALLENGE_WORDS.length;
    const item = DEMO_CHALLENGE_WORDS[currentDemoIndex];
    if (demoTargetWordEl) demoTargetWordEl.textContent = item.word;
    if (demoTargetHintEl) demoTargetHintEl.textContent = `Target Focus: ${item.prompt}`;
    if (demoInput) demoInput.value = '';
    if (demoFeedbackEl) {
      demoFeedbackEl.innerHTML = '<span class="text-slate-700">Enter the stem of the word above and click "Check Stem" or press Enter!</span>';
      demoFeedbackEl.className = 'p-3 rounded-lg border-2 border-slate-300 bg-white text-sm text-slate-800 font-medium';
    }
    if (demoTraceContainer) {
      demoTraceContainer.innerHTML = '<div class="text-center text-slate-500 text-xs py-8 font-mono">Submit your stem to reveal the step-by-step Porter execution trace.</div>';
    }
  }

  function handleDemoSubmit() {
    const item = DEMO_CHALLENGE_WORDS[currentDemoIndex];
    const userGuess = (demoInput ? demoInput.value : '').trim().toLowerCase();
    if (!userGuess || !window.PorterStemmer) return;

    const trace = window.PorterStemmer.trace(item.word);
    const correctStem = trace.stemmed;

    const isMatch = (userGuess === correctStem) ||
                    (trace.validStems && trace.validStems.map(s => s.toLowerCase()).includes(userGuess));

    if (demoFeedbackEl) {
      if (isMatch) {
        if (window.RetroAudio) window.RetroAudio.playCorrect();
        demoFeedbackEl.className = 'p-3 rounded-lg border-2 border-emerald-700 bg-emerald-50 text-emerald-950 font-medium text-sm';
        demoFeedbackEl.innerHTML = `🏆 <strong>EXCELLENT!</strong> Correct stem for <em>"${item.word}"</em> is <strong>"${correctStem}"</strong>!`;
      } else {
        if (window.RetroAudio) window.RetroAudio.playWrong();
        demoFeedbackEl.className = 'p-3 rounded-lg border-2 border-rose-600 bg-rose-50 text-rose-950 font-medium text-sm';
        demoFeedbackEl.innerHTML = `⚠️ <strong>NOT QUITE!</strong> You entered "${userGuess}", but the stem is <strong>"${correctStem}"</strong>. See the rule trace below!`;
      }
    }

    renderTraceSteps(trace);
  }

  function handleCustomDemoRun() {
    const customWord = (demoCustomInput ? demoCustomInput.value : '').trim();
    if (!customWord || !window.PorterStemmer) return;

    const trace = window.PorterStemmer.trace(customWord);
    if (demoFeedbackEl) {
      demoFeedbackEl.className = 'p-3 rounded-lg border-2 border-emerald-700 bg-emerald-50 text-emerald-950 font-medium text-sm';
      demoFeedbackEl.innerHTML = `Stem of custom word <em>"${customWord}"</em> is <strong>"${trace.stemmed}"</strong> (Final measure m=${trace.finalMeasure}).`;
    }
    if (window.RetroAudio) window.RetroAudio.playDash();
    renderTraceSteps(trace);
  }

  function renderTraceSteps(trace) {
    if (!demoTraceContainer) return;
    demoTraceContainer.innerHTML = '';

    if (!trace.steps || trace.steps.length === 0) {
      demoTraceContainer.innerHTML = '<div class="text-xs text-slate-500 p-2">No steps recorded.</div>';
      return;
    }

    trace.steps.forEach(step => {
      const stepCard = document.createElement('div');
      const isApplied = step.applied;
      stepCard.className = `p-3 rounded-lg border-2 text-xs transition-all ${
        isApplied
          ? 'bg-emerald-50 border-emerald-600 shadow-sm'
          : 'bg-slate-50 border-slate-200 text-slate-600'
      }`;

      stepCard.innerHTML = `
        <div class="flex items-center justify-between font-lab-title font-bold text-xs mb-1">
          <span class="${isApplied ? 'text-emerald-900 font-bold' : 'text-slate-700'}">${step.stepName}: ${step.title || ''}</span>
          <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
            isApplied ? 'bg-emerald-700 text-white' : 'bg-slate-200 text-slate-700'
          }">${isApplied ? 'RULE APPLIED' : 'NO CHANGE'}</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2 my-1 font-mono text-[11px]">
          <div><strong>Rule Tested:</strong> <span class="text-amber-800 font-bold">${step.rule}</span></div>
          <div><strong>Condition:</strong> <span class="text-emerald-800 font-bold">${step.condition || 'None'}</span></div>
        </div>
        <div class="flex items-center gap-2 my-1 text-[11px] font-mono">
          <span class="text-slate-600">Transformation:</span>
          <span class="bg-white border px-1.5 py-0.5 rounded text-slate-800">${step.before}</span>
          <span class="text-amber-600 font-bold">&rarr;</span>
          <span class="bg-white border px-1.5 py-0.5 rounded font-bold ${isApplied ? 'text-emerald-800 bg-emerald-100' : 'text-slate-800'}">${step.after}</span>
        </div>
        ${step.note ? `<div class="mt-1 text-[11px] italic text-slate-700">${step.note}</div>` : ''}
      `;

      demoTraceContainer.appendChild(stepCard);
    });
  }

  if (demoSubmitBtn) demoSubmitBtn.addEventListener('click', handleDemoSubmit);
  if (demoInput) {
    demoInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleDemoSubmit();
      }
    });
  }
  if (demoNextBtn) {
    demoNextBtn.addEventListener('click', () => {
      loadDemoWord(currentDemoIndex + 1);
    });
  }
  if (demoCustomBtn) demoCustomBtn.addEventListener('click', handleCustomDemoRun);
  if (demoCustomInput) {
    demoCustomInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleCustomDemoRun();
      }
    });
  }

  loadDemoWord(0);

  // --- 8. INITIALIZE TRACK RENDERER & PRACTICE QUIZ ---
  const trackOverlayCanvas = document.getElementById('practice-track-overlay');
  if (typeof TrackRenderer !== 'undefined' && trackOverlayCanvas) {
    window.TrackRenderer = TrackRenderer;
    TrackRenderer.init(trackOverlayCanvas);
    TrackRenderer.setActive(false);
  }

  if (typeof PracticeGame !== 'undefined') {
    window.PracticeGame = PracticeGame;
    PracticeGame.init({
      container: 'practice-section',
      passageSwitcher: 'practice-passage-switcher',
      passageTitle: 'practice-passage-title',
      passageEmoji: 'practice-passage-emoji',
      interactiveParagraph: 'practice-interactive-paragraph',
      questionCounter: 'practice-question-counter',
      currentWordLabel: 'practice-current-word',
      choicesContainer: 'practice-choices-container',
      hintBtn: 'practice-hint-btn',
      skipBtn: 'practice-skip-btn',
      feedbackBox: 'practice-feedback-box',
      scoreVal: 'practice-score-val',
      streakVal: 'practice-streak-val',
      progressPct: 'practice-progress-pct',
      timerVal: 'practice-timer-val',
      victoryModal: 'practice-victory-modal',
      victoryStats: 'practice-victory-stats',
      playAgainBtn: 'practice-play-again-btn',
      nextPassageBtn: 'practice-next-passage-btn'
    });
  }
});
