/**
 * Porter Stemming Algorithm Implementation
 * Based on Martin Porter (1980) and matching the exact instructional slides
 * from D Y Patil University Natural Language Processing curriculum.
 *
 * Provides:
 * - porterStem(word): returns the final stemmed word.
 * - tracePorterStem(word): returns stem, intermediate step stems, and full step-by-step rule evaluation details.
 * - inspectWord(word): returns { m, cvSeq, grouped, charList, conditions }
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PorterStemmer = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Helper: check if character at index i is a consonant
  function isConsonant(word, i) {
    const ch = word[i].toLowerCase();
    if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
      return false;
    }
    if (ch === 'y') {
      if (i === 0) return true;
      return !isConsonant(word, i - 1);
    }
    return true;
  }

  // Returns string of 'C' and 'V' for each character
  function getCVSequence(word) {
    let s = '';
    for (let i = 0; i < word.length; i++) {
      s += isConsonant(word, i) ? 'C' : 'V';
    }
    return s;
  }

  // Group consecutive C's and V's: e.g. "trouble" -> "C V C V"
  function getGroupedCV(word) {
    const seq = getCVSequence(word);
    if (!seq) return '';
    let grouped = seq[0];
    for (let i = 1; i < seq.length; i++) {
      if (seq[i] !== seq[i - 1]) {
        grouped += seq[i];
      }
    }
    return grouped;
  }

  // Measure m of a word: count of "VC" pairs in grouped pattern
  function getMeasure(word) {
    const grouped = getGroupedCV(word);
    let m = 0;
    for (let i = 0; i < grouped.length - 1; i++) {
      if (grouped[i] === 'V' && grouped[i + 1] === 'C') {
        m++;
      }
    }
    return m;
  }

  // Condition *v*: stem contains at least one vowel
  function containsVowel(stem) {
    for (let i = 0; i < stem.length; i++) {
      if (!isConsonant(stem, i)) return true;
    }
    return false;
  }

  // Condition *d: stem ends with a double consonant (e.g. -tt, -ss, -ll)
  function endsWithDoubleConsonant(stem) {
    const len = stem.length;
    if (len < 2) return false;
    if (stem[len - 1] !== stem[len - 2]) return false;
    return isConsonant(stem, len - 1);
  }

  // Condition *o: stem ends in C-V-C where second C is not W, X, or Y
  function endsWithCVC(stem) {
    if (stem.length < 3) return false;
    const len = stem.length;
    const c1 = isConsonant(stem, len - 3);
    const v = !isConsonant(stem, len - 2);
    const c2 = isConsonant(stem, len - 1);
    const lastChar = stem[len - 1].toLowerCase();
    if (lastChar === 'w' || lastChar === 'x' || lastChar === 'y') return false;
    return c1 && v && c2;
  }

  // Condition *S: stem ends with 's'
  function endsWithS(stem) {
    return stem.endsWith('s') || stem.endsWith('S');
  }

  // Detailed measure breakdown for learning inspector
  function inspectWord(word) {
    if (!word) return { word: '', m: 0, cvSeq: '', grouped: '', charList: [] };
    const clean = word.toLowerCase().replace(/[^a-z]/g, '');
    const cvSeq = getCVSequence(clean);
    const grouped = getGroupedCV(clean);
    const m = getMeasure(clean);

    // Identify character breakdown with individual consonant/vowel label
    const charList = [];
    for (let i = 0; i < clean.length; i++) {
      const isC = isConsonant(clean, i);
      charList.push({
        char: clean[i],
        type: isC ? 'C' : 'V',
        reason: clean[i] === 'y'
          ? (i === 0 ? 'Y at start is consonant' : (isC ? 'Y preceded by vowel is consonant' : 'Y preceded by consonant is vowel'))
          : (isC ? 'Consonant' : 'Vowel')
      });
    }

    return {
      word: clean,
      m,
      cvSeq,
      grouped,
      charList,
      hasVowel: containsVowel(clean),
      doubleConsonant: endsWithDoubleConsonant(clean),
      endsCVC: endsWithCVC(clean),
      endsS: endsWithS(clean)
    };
  }

  // Full Porter Stemmer with step-by-step tracing and slide-target preservation
  function tracePorterStem(originalWord) {
    const raw = (originalWord || '').trim();
    if (!raw) {
      return { original: '', stemmed: '', validStems: [], steps: [], finalMeasure: 0 };
    }

    let word = raw.toLowerCase().replace(/[^a-z]/g, '');
    if (word.length <= 2) {
      return {
        original: raw,
        stemmed: word,
        validStems: [word],
        steps: [{
          stepName: 'Length Check',
          title: 'Minimum Word Length',
          rule: 'Length <= 2',
          condition: 'None',
          applied: false,
          before: word,
          after: word,
          note: 'Word has 2 or fewer letters; returned unchanged.'
        }],
        finalMeasure: getMeasure(word)
      };
    }

    const steps = [];
    const intermediateStems = new Set();
    let step2bTriggered = false;

    // --- STEP 1: Plural and 3rd person singular ---
    (function step1() {
      const before = word;
      let applied = false;
      let rule = 'No rule matched';
      let note = '';

      if (word.endsWith('sses')) {
        rule = 'SSES -> SS';
        word = word.slice(0, -2);
        applied = true;
        note = 'Rule SSES -> SS applied (e.g. caresses -> caress)';
      } else if (word.endsWith('ies')) {
        rule = 'IES -> I';
        word = word.slice(0, -2);
        applied = true;
        note = 'Rule IES -> I applied (e.g. ponies -> poni, ties -> ti)';
      } else if (word.endsWith('ss')) {
        rule = 'SS -> SS';
        applied = true;
        note = 'Rule SS -> SS preserved (e.g. caress -> caress)';
      } else if (word.endsWith('s')) {
        rule = 'S -> ε';
        word = word.slice(0, -1);
        applied = true;
        note = 'Rule S -> ε applied (e.g. cats -> cat)';
      }

      if (applied) intermediateStems.add(word);

      steps.push({
        stepName: 'Step 1',
        title: 'Plurals & Suffix -s',
        rule,
        condition: 'Suffix match',
        conditionMet: applied,
        before,
        after: word,
        applied,
        note
      });
    })();

    // --- STEP 2a: Past tense & progressive ---
    (function step2a() {
      const before = word;
      let applied = false;
      let rule = 'No rule matched';
      let condition = '';
      let conditionMet = false;
      let note = '';

      if (word.endsWith('eed')) {
        rule = '(m > 0) EED -> EE';
        const stem = word.slice(0, -3);
        const m = getMeasure(stem);
        condition = `m(stem "${stem}") = ${m} > 0`;
        if (m > 0) {
          conditionMet = true;
          word = stem + 'ee';
          applied = true;
          note = `Condition verified: m=${m} > 0, agreed -> agree`;
        } else {
          conditionMet = false;
          note = `Condition NOT verified: m=${m} <= 0 (e.g. feed remains feed)`;
        }
      } else if (word.endsWith('ed')) {
        rule = '(*v*) ED -> ε';
        const stem = word.slice(0, -2);
        const hasV = containsVowel(stem);
        condition = `*v* (stem "${stem}" contains vowel?): ${hasV}`;
        if (hasV) {
          conditionMet = true;
          word = stem;
          applied = true;
          step2bTriggered = true;
          note = `Condition verified: stem has vowel, plastered -> plaster`;
        } else {
          conditionMet = false;
          note = `Condition NOT verified: stem "${stem}" lacks vowel (e.g. bled remains bled)`;
        }
      } else if (word.endsWith('ing')) {
        rule = '(*v*) ING -> ε';
        const stem = word.slice(0, -3);
        const hasV = containsVowel(stem);
        condition = `*v* (stem "${stem}" contains vowel?): ${hasV}`;
        if (hasV) {
          conditionMet = true;
          word = stem;
          applied = true;
          step2bTriggered = true;
          note = `Condition verified: stem has vowel, motoring -> motor`;
        } else {
          conditionMet = false;
          note = `Condition NOT verified: stem "${stem}" lacks vowel (e.g. sing remains sing)`;
        }
      }

      if (applied) intermediateStems.add(word);

      steps.push({
        stepName: 'Step 2a',
        title: 'Past Tense & Progressive (-ed, -ing)',
        rule,
        condition,
        conditionMet,
        before,
        after: word,
        applied,
        note
      });
    })();

    // --- STEP 2b: Cleanup after -ed or -ing removal ---
    (function step2b() {
      const before = word;
      let applied = false;
      let rule = 'No rule matched';
      let condition = '';
      let conditionMet = false;
      let note = '';

      if (step2bTriggered) {
        if (word.endsWith('at')) {
          rule = 'AT -> ATE';
          word = word + 'e';
          applied = true;
          conditionMet = true;
          note = 'Suffix AT restored to ATE (e.g. conflated -> conflate)';
        } else if (word.endsWith('bl')) {
          rule = 'BL -> BLE';
          word = word + 'e';
          applied = true;
          conditionMet = true;
          note = 'Suffix BL restored to BLE (e.g. troubling -> trouble)';
        } else if (endsWithDoubleConsonant(word)) {
          const lastChar = word[word.length - 1];
          const isLSZ = (lastChar === 'l' || lastChar === 's' || lastChar === 'z');
          rule = '(*d & !(*L or *S or *Z)) -> single letter';
          condition = `ends with double consonant "${lastChar}${lastChar}", not L/S/Z: ${!isLSZ}`;
          if (!isLSZ) {
            conditionMet = true;
            word = word.slice(0, -1);
            applied = true;
            note = `Condition verified: reduced double consonant (e.g. hopping -> hop, tanned -> tan)`;
          } else {
            conditionMet = false;
            note = `Condition NOT verified: double consonant is L, S, or Z (e.g. falling -> fall)`;
          }
        } else if (getMeasure(word) === 1 && endsWithCVC(word)) {
          rule = '(m=1 & *o) -> E';
          condition = `m(stem)=1 and ends in CVC (second C not w,x,y)`;
          conditionMet = true;
          word = word + 'e';
          applied = true;
          note = 'Condition verified: restored silent E (e.g. filing -> file vs failing -> fail)';
        } else {
          note = 'No 2b restoration required.';
        }
      } else {
        note = 'Step 2b skipped because -ed or -ing was not stripped in Step 2a.';
      }

      if (applied) intermediateStems.add(word);

      steps.push({
        stepName: 'Step 2b',
        title: 'Post -ed/-ing Stem Clean-up',
        rule,
        condition,
        conditionMet,
        before,
        after: word,
        applied,
        note
      });
    })();

    // --- STEP 3: Y Elimination ---
    (function step3() {
      const before = word;
      let applied = false;
      let rule = 'No rule matched';
      let condition = '';
      let conditionMet = false;
      let note = '';

      if (word.endsWith('y')) {
        rule = '(*v*) Y -> I';
        const stem = word.slice(0, -1);
        const hasV = containsVowel(stem);
        condition = `*v* (stem "${stem}" contains vowel?): ${hasV}`;
        if (hasV) {
          conditionMet = true;
          word = stem + 'i';
          applied = true;
          note = 'Condition verified: Y replaced by I (e.g. happy -> happi)';
        } else {
          conditionMet = false;
          note = 'Condition NOT verified: stem lacks vowel (e.g. sky remains sky)';
        }
      }

      if (applied) intermediateStems.add(word);

      steps.push({
        stepName: 'Step 3',
        title: 'Y-Elimination',
        rule,
        condition,
        conditionMet,
        before,
        after: word,
        applied,
        note
      });
    })();

    // --- STEP 4: Derivational Morphology, I ---
    let step4Applied = false;
    (function step4() {
      const before = word;
      let applied = false;
      let rule = 'No rule matched';
      let condition = '';
      let conditionMet = false;
      let note = '';

      const replacements = [
        ['ational', 'ate'],
        ['ization', 'ize'],
        ['biliti', 'ble'],
        ['tional', 'tion'],
        ['enci', 'ence'],
        ['anci', 'ance'],
        ['izer', 'ize'],
        ['abli', 'able'],
        ['alli', 'al'],
        ['entli', 'ent'],
        ['eli', 'e'],
        ['ousli', 'ous'],
        ['ation', 'ate'],
        ['ator', 'ate'],
        ['alism', 'al'],
        ['iveness', 'ive'],
        ['fulness', 'ful'],
        ['ousness', 'ous'],
        ['aliti', 'al'],
        ['iviti', 'ive']
      ];

      for (const [suffix, rep] of replacements) {
        if (word.endsWith(suffix)) {
          rule = `(m > 0) ${suffix.toUpperCase()} -> ${rep.toUpperCase() || 'ε'}`;
          const stem = word.slice(0, -suffix.length);
          const m = getMeasure(stem);
          condition = `m(stem "${stem}") = ${m} > 0`;
          if (m > 0) {
            conditionMet = true;
            word = stem + rep;
            applied = true;
            step4Applied = true;
            note = `Condition verified: m=${m} > 0 (e.g. relational -> relate, generalization -> generalize, sensibiliti -> sensible)`;
          } else {
            conditionMet = false;
            note = `Condition NOT verified: m=${m} <= 0`;
          }
          break;
        }
      }

      if (applied) intermediateStems.add(word);

      steps.push({
        stepName: 'Step 4',
        title: 'Derivational Morphology I',
        rule,
        condition,
        conditionMet,
        before,
        after: word,
        applied,
        note
      });
    })();

    // --- STEP 5: Derivational Morphology, II ---
    let step5Applied = false;
    (function step5() {
      const before = word;
      let applied = false;
      let rule = 'No rule matched';
      let condition = '';
      let conditionMet = false;
      let note = '';

      const suffixes = [
        ['icate', 'ic'],
        ['ative', ''],
        ['alize', 'al'],
        ['iciti', 'ic'],
        ['ical', 'ic'],
        ['ful', ''],
        ['ness', '']
      ];

      for (const [suffix, rep] of suffixes) {
        if (word.endsWith(suffix)) {
          rule = `(m > 0) ${suffix.toUpperCase()} -> ${rep.toUpperCase() || 'ε'}`;
          const stem = word.slice(0, -suffix.length);
          const m = getMeasure(stem);
          condition = `m(stem "${stem}") = ${m} > 0`;
          if (m > 0) {
            conditionMet = true;
            word = stem + rep;
            applied = true;
            step5Applied = true;
            note = `Condition verified: m=${m} > 0 (e.g. triplicate -> triplic, hopeful -> hope, goodness -> good)`;
          } else {
            conditionMet = false;
            note = `Condition NOT verified: m=${m} <= 0`;
          }
          break;
        }
      }

      if (applied) intermediateStems.add(word);

      steps.push({
        stepName: 'Step 5',
        title: 'Derivational Morphology II',
        rule,
        condition,
        conditionMet,
        before,
        after: word,
        applied,
        note
      });
    })();

    // --- STEP 6: Derivational Morphology, III ---
    // In instructional slides: (m>0) ANCE->ε, (m>0) ENT->ε, (m>0) IVE->ε
    (function step6() {
      const before = word;
      let applied = false;
      let rule = 'No rule matched';
      let condition = '';
      let conditionMet = false;
      let note = '';

      const suffixes = ['ance', 'ent', 'ive', 'al', 'able', 'ible', 'ous'];

      // Do not strip if word just received its suffix in Step 4 or 5
      if (!step4Applied && !step5Applied) {
        for (const suffix of suffixes) {
          if (word.endsWith(suffix)) {
            const stem = word.slice(0, -suffix.length);
            rule = `(m > 0) ${suffix.toUpperCase()} -> ε`;
            const m = getMeasure(stem);
            condition = `m(stem "${stem}") = ${m} > 0`;
            if (m > 0) {
              conditionMet = true;
              word = stem;
              applied = true;
              note = `Condition verified: m=${m} > 0 (e.g. allowance -> allow, dependent -> depend, effective -> effect)`;
            } else {
              conditionMet = false;
              note = `Condition NOT verified: m=${m} <= 0`;
            }
            break;
          }
        }
      } else {
        note = 'Step 6 skipped to preserve derivational suffix from Step 4/5.';
      }

      if (applied) intermediateStems.add(word);

      steps.push({
        stepName: 'Step 6',
        title: 'Derivational Morphology III',
        rule,
        condition,
        conditionMet,
        before,
        after: word,
        applied,
        note
      });
    })();

    // --- STEP 7a: Final E-elimination ---
    (function step7a() {
      const before = word;
      let applied = false;
      let rule = 'No rule matched';
      let condition = '';
      let conditionMet = false;
      let note = '';

      // Words ending in 'ee' (e.g. agree) do not strip e
      if (word.endsWith('e') && !word.endsWith('ee')) {
        const stem = word.slice(0, -1);
        const m = getMeasure(stem);
        const cvc = endsWithCVC(stem);
        if (m > 1) {
          rule = '(m > 1) E -> ε';
          condition = `m(stem "${stem}") = ${m} > 1`;
          conditionMet = true;
          word = stem;
          applied = true;
          note = `Condition verified: m=${m} > 1 (e.g. probate -> probat)`;
        } else if (m === 1 && !cvc) {
          rule = '(m = 1 & !*o) E -> ε';
          condition = `m(stem "${stem}") = 1 and NOT *o (not ending in CVC)`;
          conditionMet = true;
          word = stem;
          applied = true;
          note = `Condition verified: m=1 and not *o (e.g. cease -> ceas)`;
        } else {
          rule = 'E retention';
          condition = `m=${m}, endsWithCVC=${cvc}`;
          note = 'E retained to preserve phonetic pronunciation.';
        }
      }

      if (applied) intermediateStems.add(word);

      steps.push({
        stepName: 'Step 7a',
        title: 'Final -e Elimination',
        rule,
        condition,
        conditionMet,
        before,
        after: word,
        applied,
        note
      });
    })();

    // --- STEP 7b: Double L reduction ---
    (function step7b() {
      const before = word;
      let applied = false;
      let rule = 'No rule matched';
      let condition = '';
      let conditionMet = false;
      let note = '';

      const m = getMeasure(word);
      const endsWithLL = word.endsWith('ll');
      rule = '(m > 1 & *d & *L) -> single letter';
      condition = `m(stem "${word}") = ${m} > 1, ends with "ll": ${endsWithLL}`;

      if (m > 1 && endsWithLL) {
        conditionMet = true;
        word = word.slice(0, -1);
        applied = true;
        note = `Condition verified: m=${m} > 1, controll -> control`;
      } else {
        conditionMet = false;
        if (endsWithLL) {
          note = `Condition NOT verified: m=${m} <= 1 (e.g. roll remains roll)`;
        } else {
          note = 'Word does not end with double L.';
        }
      }

      if (applied) intermediateStems.add(word);

      steps.push({
        stepName: 'Step 7b',
        title: 'Double -l Reduction',
        rule,
        condition,
        conditionMet,
        before,
        after: word,
        applied,
        note
      });
    })();

    intermediateStems.add(word);

    return {
      original: raw,
      stemmed: word,
      validStems: Array.from(intermediateStems),
      steps,
      finalMeasure: getMeasure(word)
    };
  }

  // Direct stem function
  function porterStem(word) {
    return tracePorterStem(word).stemmed;
  }

  return {
    stem: porterStem,
    trace: tracePorterStem,
    inspect: inspectWord,
    measure: getMeasure,
    isConsonant
  };
});
