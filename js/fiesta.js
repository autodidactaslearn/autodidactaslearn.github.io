/* Notas de xilófono y confeti. */
(function () {
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let ctx;
  window.Sonido = {
    nota(n = 0, vol = .16) {
      try {
        ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume();
        const esc = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26], o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
        o.type = 'triangle'; o.frequency.value = 392 * 2 ** (esc[n % 12] / 12);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + .45);
        o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .5);
      } catch (e) { /* sin audio, seguimos */ }
    },
    escala() { [0, 2, 3, 5].forEach((n, i) => setTimeout(() => Sonido.nota(n), i * 95)); }
  };

  window.confeti = function () {
    if (quieto) return;
    const c = document.createElement('canvas'), k = c.getContext('2d'); c.className = 'confeti';
    c.width = innerWidth; c.height = innerHeight; document.body.append(c);
    const col = ['#D92F3A', '#FFC52E', '#2E9E4B', '#45B0E6', '#5A3DA8', '#CF2F86'];
    const p = Array.from({ length: 110 }, (_, i) => ({ x: innerWidth * (i % 2), y: innerHeight * .8, vx: (i % 2 ? -1 : 1) * (4 + Math.random() * 13), vy: -10 - Math.random() * 15, r: Math.random() * 6, c: col[i % 6], w: 7 + Math.random() * 8 }));
    let n = 0; (function f() {
      k.clearRect(0, 0, c.width, c.height);
      p.forEach(q => { q.x += q.vx; q.y += q.vy; q.vy += .42; q.vx *= .985; q.r += .15; k.save(); k.translate(q.x, q.y); k.rotate(q.r); k.fillStyle = q.c; k.fillRect(-q.w / 2, -q.w / 4, q.w, q.w / 2); k.restore(); });
      ++n < 170 ? requestAnimationFrame(f) : c.remove();
    })();
  };
})();
