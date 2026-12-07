/**
 * Stadium Track Overlay Renderer for Practice Mode
 * Renders the animated pixel runner (assets/runner_frame_0..7.png) and finish flag
 * directly onto the red running track at the bottom of the stadium backdrop.
 */

const TrackRenderer = (function () {
  'use strict';

  let canvas = null;
  let ctx = null;
  let animFrameId = null;
  let isActive = false;

  // Load the 8 sliced frames of the new runner sprite
  const runnerFrames = [];
  for (let i = 0; i < 8; i++) {
    const img = new Image();
    img.src = 'assets/runner_frame_' + i + '.png';
    runnerFrames.push(img);
  }

  const finishFlagImg = new Image();
  let finishFlagLoaded = false;
  finishFlagImg.src = 'assets/finish_flag_clean.png';
  finishFlagImg.onload = () => { finishFlagLoaded = true; };

  const state = {
    targetProgress: 0,
    currentProgress: 0,
    isDashing: false,
    frameIndex: 0,
    frameTimer: 0,
    dustParticles: [],
    confettiParticles: [],
    hasCrossedFinish: false
  };

  function spawnDust(x, y) {
    for (let i = 0; i < 3; i++) {
      state.dustParticles.push({
        x: x - 6 + Math.random() * 10,
        y: y - 4 + Math.random() * 5,
        vx: -(1.5 + Math.random() * 2.5),
        vy: -(0.4 + Math.random() * 1.4),
        life: 1.0,
        color: Math.random() > 0.5 ? '#fde68a' : '#ffffff'
      });
    }
  }

  function spawnConfetti(flagX, groundY) {
    const colors = ['#f59e0b', '#dc2626', '#22c55e', '#ffffff', '#fbbf24', '#8b5cf6', '#38bdf8', '#ec4899'];
    for (let i = 0; i < 140; i++) {
      state.confettiParticles.push({
        x: flagX + (Math.random() * 180 - 90),
        y: groundY - 50 + (Math.random() * 40 - 20),
        vx: (Math.random() - 0.5) * 11,
        vy: -(Math.random() * 9 + 4),
        size: Math.random() * 7 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.3,
        life: 1.0,
        decay: Math.random() * 0.007 + 0.004
      });
    }
  }

  function updateAndDrawParticles(context, height) {
    for (let i = state.dustParticles.length - 1; i >= 0; i--) {
      const p = state.dustParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.045;
      if (p.life <= 0) {
        state.dustParticles.splice(i, 1);
        continue;
      }
      context.fillStyle = p.color;
      context.globalAlpha = Math.max(0, p.life);
      context.fillRect(Math.round(p.x), Math.round(p.y), 4, 4);
      context.globalAlpha = 1.0;
    }

    for (let i = state.confettiParticles.length - 1; i >= 0; i--) {
      const c = state.confettiParticles[i];
      c.x += c.vx;
      c.y += c.vy;
      c.vy += 0.18;
      c.rot += c.vRot;
      c.life -= c.decay;

      if (c.y > height || c.life <= 0) {
        state.confettiParticles.splice(i, 1);
        continue;
      }

      context.save();
      context.translate(c.x, c.y);
      context.rotate(c.rot);
      context.fillStyle = c.color;
      context.globalAlpha = Math.max(0, c.life);
      context.fillRect(-c.size / 2, -c.size / 2, c.size, c.size);
      context.restore();
    }
  }

  function drawFinishFlag(context, flagX, trackFootY, scale) {
    const targetH = Math.round(92 * scale);
    const targetW = Math.round(targetH * (406 / 511));

    if (finishFlagLoaded && finishFlagImg.complete && finishFlagImg.naturalWidth > 0) {
      context.drawImage(
        finishFlagImg,
        Math.round(flagX),
        Math.round(trackFootY - targetH + 4),
        targetW,
        targetH
      );
    } else {
      const poleH = Math.round(80 * scale);
      context.fillStyle = '#334155';
      context.fillRect(Math.round(flagX), Math.round(trackFootY - poleH), 6, poleH);
      const bsq = Math.round(6 * scale);
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 7; c++) {
          context.fillStyle = (r + c) % 2 === 0 ? '#ffffff' : '#0f172a';
          context.fillRect(
            Math.round(flagX + 6 + c * bsq),
            Math.round(trackFootY - poleH + r * bsq),
            bsq,
            bsq
          );
        }
      }
    }
  }

  function drawRunner(context, x, trackFootY, frameIndex, scale) {
    const frameImg = runnerFrames[frameIndex % 8];
    const targetW = Math.round(56 * scale);
    const targetH = Math.round(74 * scale);

    // Soft pixel ground shadow on the red track
    context.fillStyle = 'rgba(0, 0, 0, 0.28)';
    context.fillRect(Math.round(x + targetW * 0.2), Math.round(trackFootY - 4), Math.round(targetW * 0.6), 5);

    if (frameImg && frameImg.complete && frameImg.naturalWidth > 0) {
      context.drawImage(
        frameImg,
        Math.round(x),
        Math.round(trackFootY - targetH),
        targetW,
        targetH
      );
    }
  }

  function loop() {
    if (!canvas || !ctx) {
      animFrameId = requestAnimationFrame(loop);
      return;
    }

    if (!isActive) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      animFrameId = requestAnimationFrame(loop);
      return;
    }

    const w = window.innerWidth;
    const h = window.innerHeight;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      ctx.imageSmoothingEnabled = false;
    }

    ctx.clearRect(0, 0, w, h);

    // Align directly with StadiumBackdrop's red track (y = 143..167 out of 180)
    const trackFootY = Math.round(h * (162 / 180));
    const scale = Math.max(0.85, Math.min(1.25, h / 720));

    const startX = Math.round(w * 0.08);
    const flagX = Math.round(w * 0.91);
    const endX = flagX + Math.round(14 * scale);
    const trackSpan = Math.max(120, endX - startX);

    // Smooth dash interpolation
    const diff = state.targetProgress - state.currentProgress;
    if (Math.abs(diff) > 0.001) {
      state.currentProgress += diff * 0.085;
      state.isDashing = true;
    } else {
      state.currentProgress = state.targetProgress;
      state.isDashing = false;
    }

    const currentX = startX + trackSpan * state.currentProgress;

    // Continuous running cycle (faster when sprinting)
    state.frameTimer++;
    const animSpeed = state.isDashing ? 3 : 7;
    if (state.frameTimer % animSpeed === 0) {
      state.frameIndex = (state.frameIndex + 1) % 8;
    }

    if (state.isDashing && Math.random() < 0.65) {
      spawnDust(currentX + 18 * scale, trackFootY);
    } else if (!state.isDashing && Math.random() < 0.05) {
      spawnDust(currentX + 18 * scale, trackFootY);
    }

    const hasCrossed = currentX >= flagX - 10;
    if (hasCrossed && !state.hasCrossedFinish) {
      state.hasCrossedFinish = true;
      spawnConfetti(flagX, trackFootY);
      if (window.RetroAudio) {
        window.RetroAudio.playVictory();
      }
    }

    drawFinishFlag(ctx, flagX, trackFootY, scale);
    updateAndDrawParticles(ctx, h);
    drawRunner(ctx, currentX, trackFootY, state.frameIndex, scale);

    animFrameId = requestAnimationFrame(loop);
  }

  function resize() {
    if (!canvas || !ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    ctx.imageSmoothingEnabled = false;
  }

  function setActive(active) {
    isActive = Boolean(active);
    if (canvas) {
      canvas.classList.toggle('hidden', !isActive);
    }
    if (isActive) {
      resize();
    }
  }

  function init(canvasElement) {
    canvas = canvasElement;
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    resize();
    window.addEventListener('resize', resize);
    if (!animFrameId) {
      animFrameId = requestAnimationFrame(loop);
    }
  }

  function setProgress(pct) {
    state.targetProgress = Math.max(0, Math.min(1.0, pct));
    if (state.targetProgress < 0.95) {
      state.hasCrossedFinish = false;
    }
  }

  function reset() {
    state.targetProgress = 0;
    state.currentProgress = 0;
    state.hasCrossedFinish = false;
    state.confettiParticles = [];
    state.dustParticles = [];
  }

  function triggerVictory() {
    setProgress(1.0);
    if (canvas) {
      const flagX = Math.round(window.innerWidth * 0.91);
      const trackFootY = Math.round(window.innerHeight * (162 / 180));
      spawnConfetti(flagX, trackFootY);
    }
  }

  return {
    init,
    resize,
    setActive,
    setProgress,
    reset,
    triggerVictory
  };
})();

if (typeof window !== 'undefined') {
  window.TrackRenderer = TrackRenderer;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = TrackRenderer;
}
