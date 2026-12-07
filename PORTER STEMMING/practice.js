/**
 * Practice Section - Multi-Paragraph Stemming Sprint
 * 4 Themed Passages x 10 Multiple-Choice Root Word Questions
 */

const PracticeGame = (function () {
  'use strict';

  const PASSAGES = [
    {
      id: 'football',
      emoji: '⚽',
      shortLabel: 'Football Match',
      title: 'FOOTBALL CHAMPIONSHIP STEMMING CHALLENGE',
      readyMessage: 'Championship Match Ready!',
      paragraph: 'During the football championship, the players showed great determination and confidence. The coach focused on improving their performance, coordination, and strength through regular training. Each player worked hard in preparation for the final match and remained competitive throughout the tournament. Their successful teamwork helped them overcome a difficult opponent and achieve victory.',
      questions: [
        {
          id: 1,
          targetWord: 'championship',
          displayWord: 'Championship',
          stem: 'champion',
          choices: ['Champion', 'Ship', 'Championship', 'Champ'],
          correctIndex: 0,
          ruleHint: 'Removing the suffix "-ship" leaves the base root "champion".'
        },
        {
          id: 2,
          targetWord: 'determination',
          displayWord: 'Determination',
          stem: 'determine',
          choices: ['Determine', 'Term', 'Determined', 'Determination'],
          correctIndex: 0,
          ruleHint: 'Removing the nominal suffix "-ation" yields the verb stem "determine".'
        },
        {
          id: 3,
          targetWord: 'confidence',
          displayWord: 'Confidence',
          stem: 'confide',
          choices: ['Confide', 'Confident', 'Confidence', 'Con'],
          correctIndex: 0,
          ruleHint: 'Removing the noun suffix "-ence" leads to the base root "confide".'
        },
        {
          id: 4,
          targetWord: 'performance',
          displayWord: 'Performance',
          stem: 'perform',
          choices: ['Perform', 'Form', 'Performer', 'Performance'],
          correctIndex: 0,
          ruleHint: 'Stripping the suffix "-ance" leaves the core verb "perform".'
        },
        {
          id: 5,
          targetWord: 'coordination',
          displayWord: 'Coordination',
          stem: 'coordinate',
          choices: ['Coordinate', 'Order', 'Coordinated', 'Coordination'],
          correctIndex: 0,
          ruleHint: 'Removing the nominal suffix "-ation" returns the base "coordinate".'
        },
        {
          id: 6,
          targetWord: 'strength',
          displayWord: 'Strength',
          stem: 'strong',
          choices: ['Strong', 'Strengthen', 'Length', 'Strongly'],
          correctIndex: 0,
          ruleHint: '"Strength" is morphologically derived from the root adjective "strong".'
        },
        {
          id: 7,
          targetWord: 'preparation',
          displayWord: 'Preparation',
          stem: 'prepare',
          choices: ['Prepare', 'Par', 'Prepared', 'Preparation'],
          correctIndex: 0,
          ruleHint: '"Preparation" is formed from the root verb "prepare".'
        },
        {
          id: 8,
          targetWord: 'competitive',
          displayWord: 'Competitive',
          stem: 'compete',
          choices: ['Competition', 'Compete', 'Competitive', 'Petitive'],
          correctIndex: 1,
          ruleHint: 'Removing the adjective suffix "-itive" reveals the root verb "compete".'
        },
        {
          id: 9,
          targetWord: 'successful',
          displayWord: 'Successful',
          stem: 'success',
          choices: ['Success', 'Successfully', 'Successful', 'Succeed'],
          correctIndex: 0,
          ruleHint: 'Stripping the adjectival suffix "-ful" leaves the noun base "success".'
        },
        {
          id: 10,
          targetWord: 'victory',
          displayWord: 'Victory',
          stem: 'victor',
          choices: ['Victorious', 'Victor', 'Victories', 'Victory'],
          correctIndex: 1,
          ruleHint: 'Stripping the suffix "-y" yields the base root "victor".'
        }
      ]
    },
    {
      id: 'space',
      emoji: '🚀',
      shortLabel: 'Space Mission',
      title: 'SPACE EXPLORATION STEMMING CHALLENGE',
      readyMessage: 'Space Mission Ready for Liftoff!',
      paragraph: 'Space exploration inspires scientists around the world to design advanced navigation systems for distant discovery. Every orbital calculation requires careful observation and reliable communication with ground control. Astronauts wear protective gear and test critical equipment before launching their historic achievement beyond Earth.',
      questions: [
        {
          id: 1,
          targetWord: 'exploration',
          displayWord: 'Exploration',
          stem: 'explore',
          choices: ['Explore', 'Explored', 'Explorer', 'Exploration'],
          correctIndex: 0,
          ruleHint: 'Stripping the nominal suffix "-ation" restores the verb root "explore".'
        },
        {
          id: 2,
          targetWord: 'scientists',
          displayWord: 'Scientists',
          stem: 'science',
          choices: ['Scientific', 'Science', 'Scientist', 'Scient'],
          correctIndex: 1,
          ruleHint: '"Scientists" derives from the noun root "science".'
        },
        {
          id: 3,
          targetWord: 'navigation',
          displayWord: 'Navigation',
          stem: 'navigate',
          choices: ['Navig', 'Navigate', 'Navigated', 'Navigation'],
          correctIndex: 1,
          ruleHint: 'Removing "-ation" restores the action verb "navigate".'
        },
        {
          id: 4,
          targetWord: 'discovery',
          displayWord: 'Discovery',
          stem: 'discover',
          choices: ['Discover', 'Cover', 'Discovered', 'Discovery'],
          correctIndex: 0,
          ruleHint: 'Removing the noun suffix "-y" yields the root verb "discover".'
        },
        {
          id: 5,
          targetWord: 'calculation',
          displayWord: 'Calculation',
          stem: 'calculate',
          choices: ['Calculate', 'Calcul', 'Calculated', 'Calculation'],
          correctIndex: 0,
          ruleHint: 'Replacing "-ation" with "-ate" gives the root verb "calculate".'
        },
        {
          id: 6,
          targetWord: 'observation',
          displayWord: 'Observation',
          stem: 'observe',
          choices: ['Observant', 'Observe', 'Observed', 'Observation'],
          correctIndex: 1,
          ruleHint: 'Stripping "-ation" reveals the base verb "observe".'
        },
        {
          id: 7,
          targetWord: 'communication',
          displayWord: 'Communication',
          stem: 'communicate',
          choices: ['Communicate', 'Commune', 'Communicated', 'Communication'],
          correctIndex: 0,
          ruleHint: 'Removing "-ation" yields the verb stem "communicate".'
        },
        {
          id: 8,
          targetWord: 'protective',
          displayWord: 'Protective',
          stem: 'protect',
          choices: ['Protection', 'Protect', 'Protective', 'Protected'],
          correctIndex: 1,
          ruleHint: 'Step 6 style "-ive" stripping reduces "protective" to "protect".'
        },
        {
          id: 9,
          targetWord: 'equipment',
          displayWord: 'Equipment',
          stem: 'equip',
          choices: ['Equipped', 'Equip', 'Equipment', 'Quip'],
          correctIndex: 1,
          ruleHint: 'Stripping the noun suffix "-ment" leaves the base verb "equip".'
        },
        {
          id: 10,
          targetWord: 'achievement',
          displayWord: 'Achievement',
          stem: 'achieve',
          choices: ['Achievable', 'Achieved', 'Achieve', 'Achievement'],
          correctIndex: 2,
          ruleHint: 'Removing the suffix "-ment" leaves the base verb "achieve".'
        }
      ]
    },
    {
      id: 'environment',
      emoji: '🌿',
      shortLabel: 'Green Planet',
      title: 'GREEN PLANET STEMMING CHALLENGE',
      readyMessage: 'Eco Sprint Ready!',
      paragraph: 'Environmental conservation encourages communities to adopt renewable energy and reduce industrial pollution. Stronger protection laws and public education drive continuous improvement in urban air quality. Every sustainable program promotes recycling habits, clean power generation, and global celebration of nature.',
      questions: [
        {
          id: 1,
          targetWord: 'conservation',
          displayWord: 'Conservation',
          stem: 'conserve',
          choices: ['Conserve', 'Serve', 'Conserved', 'Conservation'],
          correctIndex: 0,
          ruleHint: 'Removing "-ation" yields the root verb "conserve".'
        },
        {
          id: 2,
          targetWord: 'renewable',
          displayWord: 'Renewable',
          stem: 'renew',
          choices: ['New', 'Renew', 'Renewed', 'Renewable'],
          correctIndex: 1,
          ruleHint: 'Stripping the "-able" suffix leaves the base verb "renew".'
        },
        {
          id: 3,
          targetWord: 'pollution',
          displayWord: 'Pollution',
          stem: 'pollute',
          choices: ['Pollute', 'Polluted', 'Polluter', 'Pollution'],
          correctIndex: 0,
          ruleHint: '"Pollution" stems from the base verb "pollute".'
        },
        {
          id: 4,
          targetWord: 'protection',
          displayWord: 'Protection',
          stem: 'protect',
          choices: ['Protective', 'Protect', 'Protected', 'Protection'],
          correctIndex: 1,
          ruleHint: 'Stripping "-ion" reveals the root verb "protect".'
        },
        {
          id: 5,
          targetWord: 'education',
          displayWord: 'Education',
          stem: 'educate',
          choices: ['Educate', 'Educated', 'Educator', 'Education'],
          correctIndex: 0,
          ruleHint: 'Replacing "-ion" with "-e" yields the base verb "educate".'
        },
        {
          id: 6,
          targetWord: 'improvement',
          displayWord: 'Improvement',
          stem: 'improve',
          choices: ['Prove', 'Improve', 'Improved', 'Improvement'],
          correctIndex: 1,
          ruleHint: 'Stripping "-ment" leaves the core verb "improve".'
        },
        {
          id: 7,
          targetWord: 'sustainable',
          displayWord: 'Sustainable',
          stem: 'sustain',
          choices: ['Sustain', 'Sustained', 'Stain', 'Sustainable'],
          correctIndex: 0,
          ruleHint: 'Removing the adjective suffix "-able" leaves "sustain".'
        },
        {
          id: 8,
          targetWord: 'recycling',
          displayWord: 'Recycling',
          stem: 'recycle',
          choices: ['Cycle', 'Recycle', 'Recycled', 'Recycling'],
          correctIndex: 1,
          ruleHint: 'Step 2a & 2b strip "-ing" and restore silent "-e" -> "recycle".'
        },
        {
          id: 9,
          targetWord: 'generation',
          displayWord: 'Generation',
          stem: 'generate',
          choices: ['Generate', 'General', 'Generated', 'Generation'],
          correctIndex: 0,
          ruleHint: 'Removing "-ation" restores the verb root "generate".'
        },
        {
          id: 10,
          targetWord: 'celebration',
          displayWord: 'Celebration',
          stem: 'celebrate',
          choices: ['Celebrated', 'Celebrate', 'Celebrity', 'Celebration'],
          correctIndex: 1,
          ruleHint: 'Removing "-ation" leaves the verb root "celebrate".'
        }
      ]
    },
    {
      id: 'ai',
      emoji: '🤖',
      shortLabel: 'AI & NLP Lab',
      title: 'DIGITAL INTELLIGENCE STEMMING CHALLENGE',
      readyMessage: 'AI Lab Sprint Ready!',
      paragraph: 'Modern artificial intelligence accelerates software development for accurate speech recognition and weather prediction. Neural translation engines process massive data collection while continuous evaluation ensures system reliability. Smart factory automation continues to spark engineering innovation across industries.',
      questions: [
        {
          id: 1,
          targetWord: 'intelligence',
          displayWord: 'Intelligence',
          stem: 'intelligent',
          choices: ['Intelligent', 'Intellect', 'Intelligence', 'Intelligently'],
          correctIndex: 0,
          ruleHint: '"Intelligence" shares its stem with the adjective "intelligent".'
        },
        {
          id: 2,
          targetWord: 'development',
          displayWord: 'Development',
          stem: 'develop',
          choices: ['Develop', 'Developed', 'Developer', 'Development'],
          correctIndex: 0,
          ruleHint: 'Stripping "-ment" leaves the base verb "develop".'
        },
        {
          id: 3,
          targetWord: 'recognition',
          displayWord: 'Recognition',
          stem: 'recognize',
          choices: ['Recognized', 'Recognize', 'Recognizable', 'Recognition'],
          correctIndex: 1,
          ruleHint: '"Recognition" is derived from the root verb "recognize".'
        },
        {
          id: 4,
          targetWord: 'prediction',
          displayWord: 'Prediction',
          stem: 'predict',
          choices: ['Predict', 'Predicted', 'Predictive', 'Prediction'],
          correctIndex: 0,
          ruleHint: 'Removing the noun suffix "-ion" yields "predict".'
        },
        {
          id: 5,
          targetWord: 'translation',
          displayWord: 'Translation',
          stem: 'translate',
          choices: ['Translate', 'Translated', 'Translator', 'Translation'],
          correctIndex: 0,
          ruleHint: 'Removing "-ion" restores the verb root "translate".'
        },
        {
          id: 6,
          targetWord: 'collection',
          displayWord: 'Collection',
          stem: 'collect',
          choices: ['Collector', 'Collect', 'Collected', 'Collection'],
          correctIndex: 1,
          ruleHint: 'Stripping "-ion" leaves the core verb "collect".'
        },
        {
          id: 7,
          targetWord: 'evaluation',
          displayWord: 'Evaluation',
          stem: 'evaluate',
          choices: ['Evaluate', 'Value', 'Evaluated', 'Evaluation'],
          correctIndex: 0,
          ruleHint: 'Removing "-ion" yields the base verb "evaluate".'
        },
        {
          id: 8,
          targetWord: 'reliability',
          displayWord: 'Reliability',
          stem: 'rely',
          choices: ['Reliable', 'Rely', 'Relied', 'Reliability'],
          correctIndex: 1,
          ruleHint: 'Removing "-ability" and restoring "y" reveals "rely".'
        },
        {
          id: 9,
          targetWord: 'automation',
          displayWord: 'Automation',
          stem: 'automate',
          choices: ['Automatic', 'Automate', 'Automated', 'Automation'],
          correctIndex: 1,
          ruleHint: 'Removing "-ion" yields the action verb "automate".'
        },
        {
          id: 10,
          targetWord: 'innovation',
          displayWord: 'Innovation',
          stem: 'innovate',
          choices: ['Innovator', 'Innovate', 'Innovative', 'Innovation'],
          correctIndex: 1,
          ruleHint: 'Removing "-ion" restores the base verb "innovate".'
        }
      ]
    }
  ];

  let currentPassageIndex = 0;
  let currentQuestionIndex = 0;
  let solvedStatus = [];
  let score = 0;
  let streak = 0;
  let maxStreak = 0;
  let attempts = 0;
  let correctAttempts = 0;
  let timerInterval = null;
  let startTime = 0;
  let elapsedTime = 0;
  let isGameFinished = false;
  let isProcessingAnswer = false;

  let elements = {};

  function getPassage() {
    return PASSAGES[currentPassageIndex] || PASSAGES[0];
  }

  function init(domIds) {
    elements = {
      container: document.getElementById(domIds.container),
      passageSwitcher: document.getElementById(domIds.passageSwitcher),
      passageTitle: document.getElementById(domIds.passageTitle),
      passageEmoji: document.getElementById(domIds.passageEmoji),
      interactiveParagraph: document.getElementById(domIds.interactiveParagraph),
      questionCounter: document.getElementById(domIds.questionCounter),
      currentWordLabel: document.getElementById(domIds.currentWordLabel),
      choicesContainer: document.getElementById(domIds.choicesContainer),
      hintBtn: document.getElementById(domIds.hintBtn),
      skipBtn: document.getElementById(domIds.skipBtn),
      feedbackBox: document.getElementById(domIds.feedbackBox),
      scoreVal: document.getElementById(domIds.scoreVal),
      streakVal: document.getElementById(domIds.streakVal),
      progressPct: document.getElementById(domIds.progressPct),
      timerVal: document.getElementById(domIds.timerVal),
      victoryModal: document.getElementById(domIds.victoryModal),
      victoryStats: document.getElementById(domIds.victoryStats),
      playAgainBtn: document.getElementById(domIds.playAgainBtn),
      nextPassageBtn: document.getElementById(domIds.nextPassageBtn)
    };

    solvedStatus = new Array(getPassage().questions.length).fill(false);
    bindEvents();
    renderPassageSwitcher();
    updatePassageHeader();
    renderInteractiveParagraph();
    updateHUD();
    loadQuestion(0);
  }

  function renderPassageSwitcher() {
    if (!elements.passageSwitcher) return;
    elements.passageSwitcher.innerHTML = '';
    PASSAGES.forEach((p, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `passage-pill-btn ${idx === currentPassageIndex ? 'active-passage' : ''}`;
      btn.innerHTML = `<span>${p.emoji}</span> <span>${p.shortLabel}</span>`;
      btn.addEventListener('click', () => {
        if (idx !== currentPassageIndex) {
          selectPassage(idx);
        }
      });
      elements.passageSwitcher.appendChild(btn);
    });
  }

  function updatePassageHeader() {
    const p = getPassage();
    if (elements.passageTitle) elements.passageTitle.textContent = p.title;
    if (elements.passageEmoji) elements.passageEmoji.textContent = p.emoji;
  }

  function selectPassage(index) {
    currentPassageIndex = index % PASSAGES.length;
    renderPassageSwitcher();
    updatePassageHeader();
    startChallenge();
  }

  function bindEvents() {
    window.addEventListener('keydown', (e) => {
      const practiceSec = document.getElementById('practice-section');
      if (!practiceSec || practiceSec.classList.contains('hidden')) return;
      if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;

      const key = e.key.toUpperCase();
      let choiceIdx = -1;
      if (key === '1' || key === 'A') choiceIdx = 0;
      else if (key === '2' || key === 'B') choiceIdx = 1;
      else if (key === '3' || key === 'C') choiceIdx = 2;
      else if (key === '4' || key === 'D') choiceIdx = 3;

      if (choiceIdx !== -1) {
        e.preventDefault();
        const cards = document.querySelectorAll('.practice-choice-card');
        if (cards && cards[choiceIdx]) {
          cards[choiceIdx].click();
        }
      }
    });

    if (elements.hintBtn) {
      elements.hintBtn.addEventListener('click', showHint);
    }
    if (elements.skipBtn) {
      elements.skipBtn.addEventListener('click', skipWord);
    }
    if (elements.playAgainBtn) {
      elements.playAgainBtn.addEventListener('click', () => {
        if (elements.victoryModal) elements.victoryModal.classList.add('hidden');
        startChallenge();
      });
    }
    if (elements.nextPassageBtn) {
      elements.nextPassageBtn.addEventListener('click', () => {
        if (elements.victoryModal) elements.victoryModal.classList.add('hidden');
        selectPassage((currentPassageIndex + 1) % PASSAGES.length);
      });
    }
  }

  function startChallenge() {
    const passage = getPassage();
    currentQuestionIndex = 0;
    solvedStatus = new Array(passage.questions.length).fill(false);
    score = 0;
    streak = 0;
    maxStreak = 0;
    attempts = 0;
    correctAttempts = 0;
    isGameFinished = false;
    isProcessingAnswer = false;

    if (elements.timerVal) {
      elements.timerVal.textContent = '00:00';
    }
    clearInterval(timerInterval);
    startTime = Date.now();
    elapsedTime = 0;
    timerInterval = setInterval(updateTimer, 1000);

    if (window.TrackRenderer) {
      window.TrackRenderer.reset();
      window.TrackRenderer.setProgress(0);
      window.TrackRenderer.resize();
    }

    updatePassageHeader();
    renderPassageSwitcher();
    renderInteractiveParagraph();
    updateHUD();
    loadQuestion(0);

    const firstQ = passage.questions[0];
    if (elements.feedbackBox) {
      elements.feedbackBox.className = 'practice-feedback-bar is-ready';
      elements.feedbackBox.innerHTML = `🏁 <strong>${passage.readyMessage}</strong> Select the root word for <strong>"${firstQ.displayWord}"</strong> below.`;
    }

    if (window.RetroAudio) {
      window.RetroAudio.playWhistle();
    }
  }

  function renderInteractiveParagraph() {
    if (!elements.interactiveParagraph) return;
    const passage = getPassage();
    elements.interactiveParagraph.innerHTML = '';

    const openQuote = document.createElement('span');
    openQuote.textContent = '"';
    openQuote.className = 'text-slate-500';
    elements.interactiveParagraph.appendChild(openQuote);

    const regex = /([a-zA-Z]+)|([^a-zA-Z]+)/g;
    let match;

    while ((match = regex.exec(passage.paragraph)) !== null) {
      if (match[1]) {
        const word = match[1];
        const lower = word.toLowerCase();
        const qIdx = passage.questions.findIndex(q => q.targetWord === lower);

        if (qIdx !== -1) {
          const isSolved = solvedStatus[qIdx];
          const isActive = (currentQuestionIndex === qIdx);

          const span = document.createElement('span');
          span.id = `practice-word-span-${qIdx}`;
          span.className = 'practice-word-badge';
          span.textContent = word;

          if (isSolved) {
            span.classList.add('solved-word');
            const sub = document.createElement('span');
            sub.className = 'ml-1 text-[11px] text-emerald-800 font-mono font-bold';
            sub.textContent = `[${passage.questions[qIdx].stem}]`;
            span.appendChild(sub);
          } else if (isActive) {
            span.classList.add('active-word');
          }

          span.addEventListener('click', () => {
            if (!solvedStatus[qIdx] && !isProcessingAnswer && !isGameFinished) {
              loadQuestion(qIdx);
            }
          });

          elements.interactiveParagraph.appendChild(span);
        } else {
          const span = document.createElement('span');
          span.textContent = word;
          elements.interactiveParagraph.appendChild(span);
        }
      } else {
        const span = document.createElement('span');
        span.textContent = match[2];
        elements.interactiveParagraph.appendChild(span);
      }
    }

    const closeQuote = document.createElement('span');
    closeQuote.textContent = '"';
    closeQuote.className = 'text-slate-500';
    elements.interactiveParagraph.appendChild(closeQuote);
  }

  function loadQuestion(index) {
    const passage = getPassage();
    if (index < 0 || index >= passage.questions.length) return;
    currentQuestionIndex = index;
    const q = passage.questions[currentQuestionIndex];

    passage.questions.forEach((_, i) => {
      const el = document.getElementById(`practice-word-span-${i}`);
      if (!el) return;
      el.classList.remove('active-word');
      if (i === currentQuestionIndex && !solvedStatus[i]) {
        el.classList.add('active-word');
      }
    });

    if (elements.questionCounter) {
      elements.questionCounter.textContent = `QUESTION ${currentQuestionIndex + 1} OF ${passage.questions.length}`;
    }
    if (elements.currentWordLabel) {
      elements.currentWordLabel.textContent = q.displayWord.toUpperCase();
    }

    renderChoices(q);
  }

  function renderChoices(q) {
    if (!elements.choicesContainer) return;
    elements.choicesContainer.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];

    q.choices.forEach((choiceText, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'practice-choice-card';
      card.setAttribute('data-choice-index', idx);

      card.innerHTML = `
        <div class="choice-badge">${letters[idx]}</div>
        <div class="choice-text font-mono">${choiceText}</div>
        <div class="choice-key-hint">[${idx + 1}]</div>
      `;

      card.addEventListener('click', () => {
        if (!isProcessingAnswer && !solvedStatus[currentQuestionIndex]) {
          handleChoiceSelection(idx, card, q);
        }
      });

      elements.choicesContainer.appendChild(card);
    });
  }

  function handleChoiceSelection(selectedIdx, cardElement, q) {
    if (isGameFinished || isProcessingAnswer) return;

    const passage = getPassage();
    attempts++;
    const isCorrect = (selectedIdx === q.correctIndex);

    if (isCorrect) {
      isProcessingAnswer = true;
      correctAttempts++;
      solvedStatus[currentQuestionIndex] = true;
      streak++;
      if (streak > maxStreak) maxStreak = streak;

      const bonus = (streak > 1) ? (streak * 25) : 0;
      score += (100 + bonus);

      cardElement.classList.add('choice-correct');

      if (window.RetroAudio) {
        window.RetroAudio.playCorrect();
        window.RetroAudio.playDash();
      }

      const solvedCount = solvedStatus.filter(Boolean).length;
      const progress = solvedCount / passage.questions.length;
      if (window.TrackRenderer) {
        window.TrackRenderer.setProgress(progress);
      }

      if (elements.feedbackBox) {
        elements.feedbackBox.className = 'practice-feedback-bar is-ready';
        elements.feedbackBox.innerHTML = `⚡ <strong>CORRECT!</strong> Root word of <em>"${q.displayWord}"</em> is <strong>"${q.choices[q.correctIndex]}"</strong>! (+${100 + bonus} pts)`;
      }

      updateHUD();
      renderInteractiveParagraph();

      setTimeout(() => {
        isProcessingAnswer = false;
        if (solvedCount >= passage.questions.length) {
          handleVictory();
        } else {
          findNextUnsolved();
        }
      }, 450);
    } else {
      streak = 0;
      if (window.RetroAudio) {
        window.RetroAudio.playWrong();
      }

      cardElement.classList.add('choice-incorrect', 'shake-anim');
      setTimeout(() => cardElement.classList.remove('shake-anim'), 400);

      if (elements.feedbackBox) {
        elements.feedbackBox.className = 'practice-feedback-bar is-error';
        elements.feedbackBox.innerHTML = `⚠️ <strong>NOT QUITE!</strong> "${q.choices[selectedIdx]}" is not the root. Hint: ${q.ruleHint} Try again!`;
      }

      updateHUD();
    }
  }

  function findNextUnsolved() {
    const passage = getPassage();
    for (let i = 0; i < passage.questions.length; i++) {
      const candidateIdx = (currentQuestionIndex + 1 + i) % passage.questions.length;
      if (!solvedStatus[candidateIdx]) {
        loadQuestion(candidateIdx);
        return;
      }
    }
  }

  function showHint() {
    if (isGameFinished) return;
    const q = getPassage().questions[currentQuestionIndex];
    if (!q) return;

    if (elements.feedbackBox) {
      elements.feedbackBox.className = 'practice-feedback-bar is-hint';
      elements.feedbackBox.innerHTML = `💡 <strong>COACH HINT:</strong> Target: "${q.displayWord}" &bull; ${q.ruleHint}`;
    }
  }

  function skipWord() {
    if (isGameFinished || isProcessingAnswer) return;
    const passage = getPassage();
    const q = passage.questions[currentQuestionIndex];
    if (!q) return;

    solvedStatus[currentQuestionIndex] = true;
    streak = 0;

    if (elements.feedbackBox) {
      elements.feedbackBox.className = 'practice-feedback-bar is-hint';
      elements.feedbackBox.innerHTML = `⏩ <strong>REVEALED:</strong> The root word for "${q.displayWord}" is <strong>"${q.choices[q.correctIndex]}"</strong>. Sprinted ahead!`;
    }

    const solvedCount = solvedStatus.filter(Boolean).length;
    const progress = solvedCount / passage.questions.length;
    if (window.TrackRenderer) {
      window.TrackRenderer.setProgress(progress);
    }

    renderInteractiveParagraph();
    updateHUD();

    if (solvedCount >= passage.questions.length) {
      handleVictory();
    } else {
      findNextUnsolved();
    }
  }

  function updateHUD() {
    const passage = getPassage();
    const solvedCount = solvedStatus.filter(Boolean).length;
    if (elements.scoreVal) elements.scoreVal.textContent = score;
    if (elements.streakVal) elements.streakVal.textContent = `${streak}x`;
    if (elements.progressPct) {
      const pct = Math.round((solvedCount / passage.questions.length) * 100);
      elements.progressPct.textContent = `${pct}% (${solvedCount}/${passage.questions.length})`;
    }
  }

  function updateTimer() {
    if (isGameFinished) return;
    elapsedTime = Math.floor((Date.now() - startTime) / 1000);
    const mins = String(Math.floor(elapsedTime / 60)).padStart(2, '0');
    const secs = String(elapsedTime % 60).padStart(2, '0');
    if (elements.timerVal) {
      elements.timerVal.textContent = `${mins}:${secs}`;
    }
  }

  function handleVictory() {
    const passage = getPassage();
    isGameFinished = true;
    clearInterval(timerInterval);

    if (window.TrackRenderer) {
      window.TrackRenderer.triggerVictory();
    }

    const solvedCount = solvedStatus.filter(Boolean).length;
    const mins = Math.floor(elapsedTime / 60);
    const secs = elapsedTime % 60;
    const timeFormatted = `${mins}m ${secs}s`;

    if (elements.victoryStats) {
      elements.victoryStats.innerHTML = `
        <div class="grid grid-cols-2 gap-3 text-center my-4 font-sans">
          <div class="bg-emerald-50 p-3 rounded-lg border-2 border-emerald-700">
            <div class="text-xs text-emerald-800 font-pixel font-bold">TOTAL SCORE</div>
            <div class="text-2xl font-bold text-emerald-900 font-pixel mt-1">${score}</div>
          </div>
          <div class="bg-amber-50 p-3 rounded-lg border-2 border-amber-600">
            <div class="text-xs text-amber-800 font-pixel font-bold">RACE TIME</div>
            <div class="text-2xl font-bold text-amber-900 font-pixel mt-1">${timeFormatted}</div>
          </div>
          <div class="bg-emerald-50 p-3 rounded-lg border-2 border-emerald-700">
            <div class="text-xs text-emerald-800 font-pixel font-bold">WORDS SOLVED</div>
            <div class="text-2xl font-bold text-emerald-900 font-pixel mt-1">${solvedCount}/${passage.questions.length}</div>
          </div>
          <div class="bg-amber-50 p-3 rounded-lg border-2 border-amber-600">
            <div class="text-xs text-amber-800 font-pixel font-bold">MAX STREAK</div>
            <div class="text-2xl font-bold text-amber-900 font-pixel mt-1">${maxStreak}x</div>
          </div>
        </div>
      `;
    }

    if (elements.victoryModal) {
      setTimeout(() => {
        elements.victoryModal.classList.remove('hidden');
      }, 750);
    }
  }

  return {
    init,
    startChallenge,
    selectPassage,
    showHint,
    skipWord
  };
})();

if (typeof window !== 'undefined') {
  window.PracticeGame = PracticeGame;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = PracticeGame;
}
