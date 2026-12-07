/**
 * Pixel-Art Stadium Backdrop Renderer
 * Renders a crisp 16-bit stadium scene (sky, clouds, floodlights, curved stands
 * with cheering pixel crowd, green striped turf, and red running track).
 */
const StadiumBackdrop = (function () {
  'use strict';

  let canvas = null;
  let ctx = null;
  let rafId = null;
  let crowdData = [];
  let clouds = [];
  let virtualW = 320;
  const virtualH = 180;
  let lastVW = 0;

  // Seeded pseudo-random for consistent crowd placement
  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildSceneData(vw) {
    const rand = mulberry32(198007); // 1980 Porter paper seed
    crowdData = [];

    const shirtColors = [
      '#ef4444', '#f97316', '#facc15', '#22c55e',
      '#0ea5e9', '#6366f1', '#a855f7', '#ec4899', '#f8fafc'
    ];
    const skinColors = ['#fbd3b6', '#e6aa7c', '#b97a52', '#6b4226'];

    // Stadium stand rows from y=68 to y=114
    for (let row = 0; row < 6; row++) {
      const y = 70 + row * 7;
      for (let x = 8; x < vw - 8; x += 5) {
        // Skip vertical aisle pillars
        const aisleMod = Math.floor(x / (vw / 6));
        const aisleCenter = (aisleMod + 0.5) * (vw / 6);
        if (Math.abs(x - aisleCenter) < 3) continue;

        // Check if within curved roof bounds
        const roofY = getRoofY(x, vw);
        if (y < roofY + 12) continue;

        if (rand() < 0.72) {
          crowdData.push({
            x: x + (rand() > 0.5 ? 1 : 0),
            y,
            shirt: shirtColors[Math.floor(rand() * shirtColors.length)],
            skin: skinColors[Math.floor(rand() * skinColors.length)],
            phase: rand() * Math.PI * 2,
            hasFlag: rand() < 0.08
          });
        }
      }
    }

    clouds = [
      { x: vw * 0.14, y: 15, scale: 1.0, speed: 0.015 },
      { x: vw * 0.48, y: 10, scale: 1.15, speed: 0.011 },
      { x: vw * 0.76, y: 22, scale: 0.9, speed: 0.018 },
      { x: vw * 0.92, y: 8, scale: 0.85, speed: 0.013 }
    ];
  }

  function getRoofY(x, vw) {
    const nx = (x - vw / 2) / (vw / 2); // -1 to 1
    return Math.round(45 + 22 * nx * nx);
  }

  function drawPixelCloud(c, x, y, s) {
    const px = Math.round(x);
    const py = Math.round(y);
    const u = Math.max(1, Math.round(s));

    // Soft blue-white shadow layer
    c.fillStyle = '#d7e8ff';
    c.fillRect(px - 10 * u, py + 4 * u, 22 * u, 4 * u);
    c.fillRect(px - 13 * u, py + 5 * u, 28 * u, 3 * u);

    // Pure white pixel cloud puffs
    c.fillStyle = '#ffffff';
    c.fillRect(px - 6 * u, py - 2 * u, 12 * u, 6 * u);
    c.fillRect(px - 10 * u, py + 1 * u, 20 * u, 4 * u);
    c.fillRect(px - 13 * u, py + 3 * u, 26 * u, 3 * u);
    c.fillRect(px - 3 * u, py - 4 * u, 6 * u, 3 * u);
  }

  function drawFloodlight(c, cx, baseY) {
    const topY = 23;
    // Pole
    c.fillStyle = '#182230';
    c.fillRect(cx - 2, topY + 13, 4, baseY - topY - 12);
    c.fillStyle = '#475569';
    c.fillRect(cx - 1, topY + 13, 2, baseY - topY - 12);

    // Housing outer border
    const w = 26;
    const h = 15;
    const lx = cx - Math.floor(w / 2);
    c.fillStyle = '#182230';
    c.fillRect(lx, topY, w, h);

    // Inner grey bevel
    c.fillStyle = '#94a3b8';
    c.fillRect(lx + 1, topY + 1, w - 2, h - 2);
    c.fillStyle = '#cbd5e1';
    c.fillRect(lx + 2, topY + 2, w - 4, h - 4);

    // 4x3 glowing pixel bulbs
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 4; col++) {
        const bx = lx + 3 + col * 5;
        const by = topY + 3 + row * 3;
        c.fillStyle = '#ffffff';
        c.fillRect(bx, by, 4, 2);
        c.fillStyle = '#fef9c3';
        c.fillRect(bx + 1, by, 2, 1);
      }
    }
  }

  function drawStadiumStructure(c, vw) {
    const baseStandY = 117;

    // Draw column by column for smooth pixel-stepped dome arch
    for (let x = 0; x < vw; x++) {
      const ry = getRoofY(x, vw);
      // Outer dark roof outline
      c.fillStyle = '#182230';
      c.fillRect(x, ry, 1, 2);
      // Roof highlight
      c.fillStyle = '#cbd5e1';
      c.fillRect(x, ry + 2, 1, 2);
      // Roof fascia
      c.fillStyle = '#64748b';
      c.fillRect(x, ry + 4, 1, 3);
      // Under-roof shadow
      c.fillStyle = '#334155';
      c.fillRect(x, ry + 7, 1, 4);
      // Stand concrete wall
      c.fillStyle = '#94a3b8';
      c.fillRect(x, ry + 11, 1, baseStandY - (ry + 11));
    }

    // Tiered seating steps
    for (let row = 0; row < 6; row++) {
      const sy = 72 + row * 7;
      c.fillStyle = row % 2 === 0 ? '#78869a' : '#8694a8';
      for (let x = 0; x < vw; x++) {
        if (sy > getRoofY(x, vw) + 10) {
          c.fillRect(x, sy, 1, 2);
        }
      }
    }

    // Vertical dark structural pillars / stair dividers
    const numPillars = 6;
    for (let i = 0; i < numPillars; i++) {
      const px = Math.round((i + 0.5) * (vw / numPillars));
      const ry = getRoofY(px, vw);
      c.fillStyle = '#334155';
      c.fillRect(px - 2, ry + 8, 4, baseStandY - (ry + 8));
      // Lower dugout/tunnel block
      c.fillStyle = '#1e293b';
      c.fillRect(px - 3, baseStandY - 9, 6, 9);
    }

    // Bottom concrete barrier wall
    c.fillStyle = '#475569';
    c.fillRect(0, baseStandY - 2, vw, 2);
    c.fillStyle = '#182230';
    c.fillRect(0, baseStandY, vw, 1);
  }

  function drawCrowd(c, timeSec) {
    for (let i = 0; i < crowdData.length; i++) {
      const p = crowdData[i];
      const bob = Math.sin(timeSec * 3.2 + p.phase) > 0.78 ? -1 : 0;
      const py = p.y + bob;

      // Head
      c.fillStyle = p.skin;
      c.fillRect(p.x, py - 2, 2, 2);
      // Torso
      c.fillStyle = p.shirt;
      c.fillRect(p.x, py, 2, 3);

      if (p.hasFlag) {
        const wave = Math.sin(timeSec * 5 + p.phase) > 0 ? 1 : 0;
        c.fillStyle = '#334155';
        c.fillRect(p.x + 2, py - 5, 1, 5);
        c.fillStyle = '#ffffff';
        c.fillRect(p.x + 3, py - 5 + wave, 3, 2);
      }
    }
  }

  function drawTurfAndTrack(c, vw) {
    const turfTop = 118;
    const trackTop = 143;
    const trackBot = 167;
    const stripeW = 9;

    // Upper & lower striped green pitch turf
    for (let x = 0; x < vw; x += stripeW) {
      const isLight = Math.floor(x / stripeW) % 2 === 0;
      c.fillStyle = isLight ? '#46b332' : '#399e27';
      c.fillRect(x, turfTop, stripeW, trackTop - turfTop);
      c.fillRect(x, trackBot, stripeW, virtualH - trackBot);
    }

    // Crisp dark border between track and grass
    c.fillStyle = '#1e5c1a';
    c.fillRect(0, turfTop, vw, 1);

    // Red running track
    c.fillStyle = '#b93b32';
    c.fillRect(0, trackTop, vw, trackBot - trackTop);

    // Subtle darker brick lane shading
    c.fillStyle = '#a53129';
    c.fillRect(0, trackTop + 6, vw, 5);
    c.fillRect(0, trackTop + 17, vw, 5);

    // Crisp white horizontal lane lines
    c.fillStyle = '#f8fafc';
    c.fillRect(0, trackTop, vw, 1);
    c.fillRect(0, trackTop + 6, vw, 1);
    c.fillRect(0, trackTop + 12, vw, 1);
    c.fillRect(0, trackTop + 18, vw, 1);
    c.fillRect(0, trackBot - 1, vw, 1);

    // Diagonal pixel start/finish line on the left
    const lineStartX = Math.round(vw * 0.055);
    for (let dy = 0; dy < trackBot - trackTop; dy++) {
      const lx = lineStartX + Math.floor(dy * 0.55);
      c.fillStyle = '#ffffff';
      c.fillRect(lx, trackTop + dy, 2, 1);
    }
  }

  function resize() {
    if (!canvas) return;
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    virtualW = Math.max(240, Math.min(440, Math.round(virtualH * aspect)));
    if (canvas.width !== virtualW || canvas.height !== virtualH) {
      canvas.width = virtualW;
      canvas.height = virtualH;
    }
    if (Math.abs(virtualW - lastVW) > 4 || crowdData.length === 0) {
      lastVW = virtualW;
      buildSceneData(virtualW);
    }
  }

  function render(now) {
    if (!canvas || !ctx) return;
    const timeSec = (now || 0) * 0.001;

    // 1. Sky
    ctx.fillStyle = '#5c9eff';
    ctx.fillRect(0, 0, virtualW, virtualH);
    ctx.fillStyle = '#4e91f7';
    ctx.fillRect(0, 0, virtualW, 24);

    // 2. Drifting pixel clouds
    for (let i = 0; i < clouds.length; i++) {
      const cl = clouds[i];
      cl.x += cl.speed;
      if (cl.x > virtualW + 22) cl.x = -22;
      drawPixelCloud(ctx, cl.x, cl.y, cl.scale);
    }

    // 3. Floodlight towers (behind stadium roof)
    const leftTowerX = Math.round(virtualW * 0.12);
    const rightTowerX = Math.round(virtualW * 0.88);
    drawFloodlight(ctx, leftTowerX, getRoofY(leftTowerX, virtualW) + 5);
    drawFloodlight(ctx, rightTowerX, getRoofY(rightTowerX, virtualW) + 5);

    // 4. Curved stadium roof & stands
    drawStadiumStructure(ctx, virtualW);

    // 5. Animated pixel crowd
    drawCrowd(ctx, timeSec);

    // 6. Green striped turf & red running track
    drawTurfAndTrack(ctx, virtualW);

    rafId = requestAnimationFrame(render);
  }

  function init(canvasEl) {
    canvas = canvasEl;
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    resize();
    window.addEventListener('resize', resize);
    if (!rafId) {
      rafId = requestAnimationFrame(render);
    }
  }

  return { init, resize };
})();

if (typeof window !== 'undefined') {
  window.StadiumBackdrop = StadiumBackdrop;
}
