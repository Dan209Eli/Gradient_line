/* =========================================================
   Slope Explorer
   Draggable two-point line on a coordinate grid.
   Computes rise, run and gradient (m) live.
   Reusable: any <canvas class="slope-canvas"> on the page
   gets its own independent instance.
========================================================= */
(function () {
  function initSlopeTool(canvas) {
    const ctx = canvas.getContext('2d');
    const wrap = canvas.closest('.slope-card');
    const readoutRise = wrap ? wrap.querySelector('[data-rise]') : null;
    const readoutRun = wrap ? wrap.querySelector('[data-run]') : null;
    const readoutM = wrap ? wrap.querySelector('[data-m]') : null;
    const badge = wrap ? wrap.querySelector('[data-badge]') : null;

    // logical grid: 20 x 14 units, origin at centre-ish
    const UNIT = 24; // px per unit before scaling
    const COLS = 18;
    const ROWS = 12;
    let scale = 1;
    let W, H;

    // points in grid units (can be fractional while dragging, snap on release)
    let A = { x: -5, y: -3 };
    let B = { x: 4, y: 4 };
    let dragging = null;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const targetW = Math.min(rect.width, 560);
      scale = targetW / (COLS * UNIT);
      W = COLS * UNIT * scale;
      H = ROWS * UNIT * scale;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function toPx(pt) {
      return {
        x: W / 2 + pt.x * UNIT * scale,
        y: H / 2 - pt.y * UNIT * scale
      };
    }
    function toGrid(px, py) {
      return {
        x: (px - W / 2) / (UNIT * scale),
        y: (H / 2 - py) / (UNIT * scale)
      };
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);

      // grid lines
      ctx.strokeStyle = '#E4EEE6';
      ctx.lineWidth = 1;
      for (let i = -COLS / 2; i <= COLS / 2; i++) {
        const p = toPx({ x: i, y: 0 });
        ctx.beginPath(); ctx.moveTo(p.x, 0); ctx.lineTo(p.x, H); ctx.stroke();
      }
      for (let j = -ROWS / 2; j <= ROWS / 2; j++) {
        const p = toPx({ x: 0, y: j });
        ctx.beginPath(); ctx.moveTo(0, p.y); ctx.lineTo(W, p.y); ctx.stroke();
      }

      // axes
      ctx.strokeStyle = '#9FB6A8';
      ctx.lineWidth = 1.6;
      const origin = toPx({ x: 0, y: 0 });
      ctx.beginPath(); ctx.moveTo(0, origin.y); ctx.lineTo(W, origin.y); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(origin.x, 0); ctx.lineTo(origin.x, H); ctx.stroke();

      const pA = toPx(A);
      const pB = toPx(B);

      // extended line through A and B
      const dx = B.x - A.x, dy = B.y - A.y;
      ctx.strokeStyle = '#0E8C7F';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      if (Math.abs(dx) < 1e-6) {
        ctx.moveTo(pA.x, 0); ctx.lineTo(pA.x, H);
      } else {
        const mLocal = dy / dx;
        const yAtLeft = A.y + mLocal * (-COLS / 2 - A.x);
        const yAtRight = A.y + mLocal * (COLS / 2 - A.x);
        const pL = toPx({ x: -COLS / 2, y: yAtLeft });
        const pR = toPx({ x: COLS / 2, y: yAtRight });
        ctx.moveTo(pL.x, pL.y); ctx.lineTo(pR.x, pR.y);
      }
      ctx.stroke();

      // rise/run guide (right triangle)
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = '#E7A33E';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(pB.x, pA.y);
      ctx.lineTo(pB.x, pB.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // points
      [pA, pB].forEach((p, idx) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#102A40';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
      });

      // labels
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.fillStyle = '#12271F';
      ctx.fillText(`A(${A.x.toFixed(0)}, ${A.y.toFixed(0)})`, pA.x + 10, pA.y - 10);
      ctx.fillText(`B(${B.x.toFixed(0)}, ${B.y.toFixed(0)})`, pB.x + 10, pB.y - 10);

      updateReadout();
    }

    function updateReadout() {
      const rise = B.y - A.y;
      const run = B.x - A.x;
      let mText, badgeText, badgeClass;
      if (run === 0) {
        mText = 'undefined';
        badgeText = 'Vertical line — undefined gradient';
        badgeClass = 'badge-undef';
      } else {
        const m = rise / run;
        mText = (Number.isInteger(m) ? m : m.toFixed(2)).toString();
        if (m > 0) { badgeText = 'Positive gradient — line rises left to right'; badgeClass = 'badge-pos'; }
        else if (m < 0) { badgeText = 'Negative gradient — line falls left to right'; badgeClass = 'badge-neg'; }
        else { badgeText = 'Zero gradient — horizontal line'; badgeClass = 'badge-zero'; }
      }
      if (readoutRise) readoutRise.textContent = rise.toFixed(0);
      if (readoutRun) readoutRun.textContent = run.toFixed(0);
      if (readoutM) readoutM.textContent = mText;
      if (badge) {
        badge.textContent = badgeText;
        badge.className = 'slope-badge ' + badgeClass;
      }
    }

    function pointerPos(evt) {
      const rect = canvas.getBoundingClientRect();
      const clientX = evt.touches ? evt.touches[0].clientX : evt.clientX;
      const clientY = evt.touches ? evt.touches[0].clientY : evt.clientY;
      return { x: clientX - rect.left, y: clientY - rect.top };
    }

    function nearest(px, py) {
      const pA = toPx(A), pB = toPx(B);
      const dA = Math.hypot(px - pA.x, py - pA.y);
      const dB = Math.hypot(px - pB.x, py - pB.y);
      if (dA < 18 && dA <= dB) return 'A';
      if (dB < 18) return 'B';
      return null;
    }

    function snap(v) { return Math.max(-8, Math.min(8, Math.round(v))); }

    canvas.addEventListener('pointerdown', (e) => {
      const pos = pointerPos(e);
      dragging = nearest(pos.x, pos.y);
      if (dragging) { canvas.classList.add('dragging'); canvas.setPointerCapture(e.pointerId); }
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const pos = pointerPos(e);
      const g = toGrid(pos.x, pos.y);
      const pt = { x: snap(g.x), y: snap(g.y) };
      if (dragging === 'A' && (pt.x !== B.x || pt.y !== B.y)) A = pt;
      if (dragging === 'B' && (pt.x !== A.x || pt.y !== A.y)) B = pt;
      draw();
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(evt =>
      canvas.addEventListener(evt, () => { dragging = null; canvas.classList.remove('dragging'); })
    );

    window.addEventListener('resize', resize);
    resize();
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.slope-canvas').forEach(initSlopeTool);
  });
})();
