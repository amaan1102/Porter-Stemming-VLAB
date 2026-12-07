/**
 * 8-Bit Retro Audio Engine for Porter Stemming Lab & Game
 * Pure Web Audio API synthesis - no external audio files required!
 */

const RetroAudio = (function () {
  'use strict';

  let ctx = null;
  let isMuted = false;

  function getContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume();
    }
    return ctx;
  }

  function playTone(freq, type, duration, delay = 0, gainLevel = 0.1) {
    if (isMuted) return;
    try {
      const audioCtx = getContext();
      if (!audioCtx) return;

      const now = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = type || 'square';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(gainLevel, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.05);
    } catch (e) {
      console.warn('Audio playback error:', e);
    }
  }

  function playWhistle() {
    if (isMuted) return;
    try {
      const audioCtx = getContext();
      if (!audioCtx) return;

      const now = audioCtx.currentTime;
      // Sporty referee whistle dual-tone with vibrato
      [2200, 2400].forEach((freq) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        // Vibrato
        osc.frequency.linearRampToValueAtTime(freq + 80, now + 0.08);
        osc.frequency.linearRampToValueAtTime(freq - 80, now + 0.16);
        osc.frequency.linearRampToValueAtTime(freq + 40, now + 0.24);

        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.32);
      });
    } catch (e) {
      console.warn(e);
    }
  }

  function playCorrect() {
    // Joyful arcade chime: C5 -> E5 -> G5 -> C6
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      playTone(freq, 'square', 0.12, idx * 0.06, 0.08);
    });
  }

  function playDash() {
    // Quick sporty sprint dash / jump sound
    if (isMuted) return;
    try {
      const audioCtx = getContext();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(750, now + 0.14);

      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.16);
    } catch (e) {
      console.warn(e);
    }
  }

  function playWrong() {
    // Low buzz
    playTone(180, 'sawtooth', 0.18, 0, 0.09);
    playTone(140, 'sawtooth', 0.25, 0.1, 0.09);
  }

  function playVictory() {
    // Glorious retro championship fanfare
    // C5, E5, G5, C6, G5, C6
    const victoryNotes = [
      { f: 523.25, d: 0.12, t: 0.0 },
      { f: 659.25, d: 0.12, t: 0.13 },
      { f: 783.99, d: 0.14, t: 0.26 },
      { f: 1046.5, d: 0.25, t: 0.42 },
      { f: 783.99, d: 0.14, t: 0.70 },
      { f: 1046.5, d: 0.45, t: 0.86 }
    ];
    victoryNotes.forEach(n => {
      playTone(n.f, 'square', n.d, n.t, 0.12);
    });
  }

  function toggleMute() {
    isMuted = !isMuted;
    return isMuted;
  }

  function getMuteState() {
    return isMuted;
  }

  return {
    getContext,
    playWhistle,
    playCorrect,
    playDash,
    playWrong,
    playVictory,
    toggleMute,
    getMuteState
  };
})();

if (typeof window !== 'undefined') {
  window.RetroAudio = RetroAudio;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = RetroAudio;
}
