/**
 * Multilingual Support for Porter Stemming Virtual Lab
 * Powers the Start Screen LANGUAGE selector and live UI translations.
 */
const LabI18n = (function () {
  'use strict';

  const TRANSLATIONS = {
    en: {
      name: 'English',
      native: 'English',
      flag: '🇬🇧',
      titleLine1: 'PORTER STEMMING',
      titleLine2: 'ALGORITHM',
      startBtn: 'START',
      languageBtn: 'LANGUAGE',
      langModalTitle: 'SELECT LANGUAGE',
      langModalSubtitle: 'Choose your preferred interface language',
      closeBtn: 'DONE',
      subBadge: 'VIRTUAL NLP LABORATORY EXPERIMENT',
      menuBtn: 'MENU',
      langShort: 'LANG',
      soundOn: 'SOUND ON',
      soundOff: 'MUTED',
      navAim: 'AIM',
      navTheory: 'THEORY',
      navDemo: 'DEMO',
      navPractice: 'PRACTICE',
      navReferences: 'REFERENCES',
      coreAimBadge: 'CORE AIM',
      expBadge: 'VIRTUAL LAB - EXPERIMENT #04',
      aimSentence: 'Aim: To understand and implement porter stemming algorithm to find the stem of a given word',
      aimDesc: 'Stemming is the fundamental Computational linguistics process of conflating inflected and derived words to their common morphological root or stem form. In information retrieval and natural language processing, the Porter Stemming Algorithm remains the definitive rule-based suffix-stripping standard.',
      objTitle: 'LEARNING OBJECTIVES',
      obj1: "Classify letters as consonants or vowels, including the context-sensitive handling of 'Y'.",
      obj2: 'Compute the word measure using the [C](VC)^m[V] structural form.',
      obj3: 'Apply condition checks (*S, *v*, *-d, *-o) across Steps 1 through 7.',
      appTitle: 'LAB APPARATUS',
      app1: 'Interactive Porter Rule Engine (Steps 1, 2a, 2b, 3, 4, 5, 6, 7).',
      app2: 'Real-Time Consonant/Vowel Measure Inspector.',
      app3: 'Pixel Turf Athletic Track with Animated Sprint Runner.',
      app4: 'Paragraph Root Word Challenge Bench with 8-bit Audio.',
      outTitle: 'EXPECTED OUTCOMES',
      out1: 'Accurately identify root stems for inflectional and derivational suffixes.',
      out2: 'Trace ascending conditional transformations and stem clean-up stages.',
      out3: 'Gain hands-on mastery by completing the paragraph race across the finish line.'
    },
    hi: {
      name: 'Hindi',
      native: 'हिन्दी',
      flag: '🇮🇳',
      titleLine1: 'पोर्टर स्टेमिंग',
      titleLine2: 'एल्गोरिथ्म',
      startBtn: 'शुरू करें',
      languageBtn: 'भाषा',
      langModalTitle: 'भाषा चुनें',
      langModalSubtitle: 'अपनी पसंदीदा इंटरफ़ेस भाषा चुनें',
      closeBtn: 'पूर्ण',
      subBadge: 'वर्चुअल एनएलपी प्रयोगशाला प्रयोग',
      menuBtn: 'मेनू',
      langShort: 'भाषा',
      soundOn: 'ध्वनि चालू',
      soundOff: 'म्यूट',
      navAim: 'उद्देश्य',
      navTheory: 'सिद्धांत',
      navDemo: 'डेमो',
      navPractice: 'अभ्यास',
      navReferences: 'संदर्भ',
      coreAimBadge: 'मुख्य उद्देश्य',
      expBadge: 'वर्चुअल लैब - प्रयोग #04',
      aimSentence: 'उद्देश्य: किसी दिए गए शब्द का मूल (Stem) ज्ञात करने के लिए पोर्टर स्टेमिंग एल्गोरिथ्म को समझना और लागू करना।',
      aimDesc: 'स्टेमिंग (Stemming) कम्प्यूटेशनल भाषाविज्ञान की वह प्रक्रिया है जो विभिन्न रूपों वाले शब्दों को उनके सामान्य मूल रूप में लाती है। सूचना पुनर्प्राप्ति और प्राकृतिक भाषा प्रसंस्करण (NLP) में, पोर्टर स्टेमिंग एल्गोरिथ्म मानक नियम-आधारित प्रणाली है।',
      objTitle: 'सीखने के उद्देश्य',
      obj1: "अक्षरों को व्यंजन (C) या स्वर (V) में वर्गीकृत करना, जिसमें 'Y' का संदर्भ-आधारित नियम शामिल है।",
      obj2: '[C](VC)^m[V] संरचना का उपयोग करके शब्द माप (m) की गणना करना।',
      obj3: 'चरण 1 से 7 तक शर्त जांच (*S, *v*, *-d, *-o) लागू करना।',
      appTitle: 'प्रयोगशाला उपकरण',
      app1: 'इंटरैक्टिव पोर्टर नियम इंजन (चरण 1, 2a, 2b, 3, 4, 5, 6, 7)।',
      app2: 'रीयल-टाइम व्यंजन/स्वर माप (m) निरीक्षक।',
      app3: 'एनिमेटेड स्प्रिंट धावक के साथ पिक्सेल एथलेटिक ट्रैक।',
      app4: '8-बिट ऑडियो के साथ पैराग्राफ मूल शब्द चुनौती।',
      outTitle: 'अपेक्षित परिणाम',
      out1: 'प्रत्यय हटाकर शब्दों के मूल रूप (Stem) की सटीक पहचान करना।',
      out2: 'क्रमिक सशर्त परिवर्तनों और स्टेम सुधार चरणों को ट्रेस करना।',
      out3: 'फिनिश लाइन पार करके पैराग्राफ रेस के माध्यम से व्यावहारिक दक्षता प्राप्त करना।'
    },
    mr: {
      name: 'Marathi',
      native: 'मराठी',
      flag: '🇮🇳',
      titleLine1: 'पोर्टर स्टेमिंग',
      titleLine2: 'अल्गोरिदम',
      startBtn: 'सुरू करा',
      languageBtn: 'भाषा',
      langModalTitle: 'भाषा निवडा',
      langModalSubtitle: 'तुमची पसंतीची इंटरफेस भाषा निवडा',
      closeBtn: 'पूर्ण',
      subBadge: 'व्हर्च्युअल एनएलपी प्रयोगशाळा प्रयोग',
      menuBtn: 'मेनू',
      langShort: 'भाषा',
      soundOn: 'आवाज सुरू',
      soundOff: 'म्यूट',
      navAim: 'उद्दिष्ट',
      navTheory: 'सिद्धांत',
      navDemo: 'डेमो',
      navPractice: 'सराव',
      navReferences: 'संदर्भ',
      coreAimBadge: 'मुख्य उद्दिष्ट',
      expBadge: 'व्हर्च्युअल लॅब - प्रयोग #04',
      aimSentence: 'उद्दिष्ट: दिलेल्या शब्दाचा मूळ शब्द (Stem) शोधण्यासाठी पोर्टर स्टेमिंग अल्गोरिदम समजून घेणे आणि कार्यान्वित करणे.',
      aimDesc: 'स्टेमिंग ही संगणकीय भाषाविज्ञानातील मूलभूत प्रक्रिया आहे जी शब्दांच्या विविध रूपांना त्यांच्या मूळ स्वरूपात आणते. माहिती शोध आणि नैसर्गिक भाषा प्रक्रिया (NLP) मध्ये पोर्टर स्टेमिंग अल्गोरिदम हे सर्वमान्य मानक आहे.',
      objTitle: 'अध्ययन उद्दिष्टे',
      obj1: "अक्षरांचे व्यंजन (C) किंवा स्वर (V) मध्ये वर्गीकरण करणे, ज्यामध्ये 'Y' चा नियम समाविष्ट आहे.",
      obj2: '[C](VC)^m[V] रचनेचा वापर करून शब्दाचे माप (m) मोजणे.',
      obj3: 'टप्पा 1 ते 7 मध्ये अटी (*S, *v*, *-d, *-o) तपासणे आणि लागू करणे.',
      appTitle: 'प्रयोगशाळा साधने',
      app1: 'परस्परसंवादी पोर्टर नियम इंजिन (टप्पे 1, 2a, 2b, 3, 4, 5, 6, 7).',
      app2: 'रिअल-टाइम व्यंजन/स्वर माप (m) निरीक्षक.',
      app3: 'ॲनिमेटेड धावपटूसह पिक्सेल टर्फ ॲथलेटिक ट्रॅक.',
      app4: '8-बिट ऑडिओसह परिच्छेद मूळ शब्द आव्हान.',
      outTitle: 'अपेक्षित निष्कर्ष',
      out1: 'प्रत्यय काढून मूळ शब्द (Stem) अचूक ओळखणे.',
      out2: 'टप्प्याटप्प्याने होणारे बदल आणि सुधारणा तपासणे.',
      out3: 'फिनिश लाईन ओलांडून परिच्छेद शर्यतीद्वारे प्रात्यक्षिक कौशल्य मिळवणे.'
    }
  };

  let currentLang = 'en';

  function getLang() {
    return currentLang;
  }

  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || key;
  }

  function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) {
        el.textContent = t(key);
      }
    });
    // Sync sound button label
    const soundBtn = document.getElementById('sound-toggle-btn');
    if (soundBtn && window.RetroAudio) {
      const muted = window.RetroAudio.getMuteState();
      soundBtn.innerHTML = muted ? `🔇 <span data-i18n="soundOff">${t('soundOff')}</span>` : `🔊 <span data-i18n="soundOn">${t('soundOn')}</span>`;
    }
  }

  function setLang(langCode) {
    if (!TRANSLATIONS[langCode]) return;
    currentLang = langCode;
    applyTranslations();
  }

  function getLanguages() {
    return Object.keys(TRANSLATIONS).map((code) => ({
      code,
      name: TRANSLATIONS[code].name,
      native: TRANSLATIONS[code].native,
      flag: TRANSLATIONS[code].flag
    }));
  }

  return { getLang, setLang, t, applyTranslations, getLanguages };
})();

if (typeof window !== 'undefined') {
  window.LabI18n = LabI18n;
}
