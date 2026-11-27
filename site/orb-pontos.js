// Orbe pontilhado da Bina: esfera 3D de pontos com "programas de luz" (portado do MorphOrb, 21st.dev, para JS puro).
// Mesmo algoritmo de desenho (anéis, projeção em perspectiva, duas passadas trás/frente); paleta trocada para o verde da marca.
// Uso: const o = criarOrbPontos(canvas, { tamanho: 150 }); o.set(nivel 0..1, 'idle' | 'listening' | 'speaking' | 'thinking').
(() => {
  const TAU = Math.PI * 2, RINGS = 16;
  function mulberry32(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const rand = mulberry32(7), P = [];
  for (let k = 0; k < RINGS; k++) {
    const y = 1 - ((k + 0.5) / RINGS) * 2, r = Math.sqrt(1 - y * y), m = Math.max(4, Math.round(30 * r));
    for (let j = 0; j < m; j++) { const a = (j / m) * TAU + k * 0.35; P.push([Math.cos(a) * r, y, Math.sin(a) * r, rand() * TAU]); }
  }
  const N = P.length;
  // Tons: ponto apagado (verde acinzentado claro) -> verde da marca aceso
  const A_STEPS = 40, G_STEPS = 16, COR = [];
  for (let gi = 0; gi <= G_STEPS; gi++) {
    const g = gi / G_STEPS, r = Math.round(214 + (29 - 214) * g), gg = Math.round(236 + (221 - 236) * g), b = Math.round(224 + (99 - 224) * g);
    for (let ai = 0; ai <= A_STEPS; ai++) COR.push(`rgba(${r},${gg},${b},${(ai / A_STEPS).toFixed(3)})`);
  }
  // Programa de luz por modo: 0 cometa, 1 dois focos, 2 faixa de latitude, 3 cometa rápido
  const PROG = { idle: 0, listening: 1, speaking: 2, thinking: 3 };

  window.criarOrbPontos = function (canvas, { tamanho = 150 } = {}) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return { set() {} };
    const dpr = Math.min(2, devicePixelRatio || 1), C = tamanho / 2, R = tamanho * 0.36;
    canvas.width = Math.round(tamanho * dpr); canvas.height = Math.round(tamanho * dpr);
    canvas.style.width = canvas.style.height = tamanho + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lit = new Float32Array(N), pw = [1, 0, 0, 0], SX = new Float32Array(N), SY = new Float32Array(N), SR = new Float32Array(N), SD = new Float32Array(N), SC = new Int16Array(N);
    const CP = Math.cos(0.35), SP = Math.sin(0.35);
    let nivel = 0, prog = 0, rot = 0, time = reduz ? 1.2 : 0, last = performance.now(), raf = 0, visivel = true, k = 0;

    function draw(dt) {
      ctx.clearRect(0, 0, tamanho, tamanho);
      time += dt; k = Math.min(1, k + dt * 1.6);
      const ativo = prog !== 0;
      rot += (0.25 + (ativo ? 0.55 : 0) + nivel * 0.9) * dt;
      const cy = Math.cos(rot), sy = Math.sin(rot);
      for (let q = 0; q < 4; q++) { const d = (q === prog ? 1 : 0) - pw[q], s = dt / 0.35; pw[q] += Math.abs(d) <= s ? d : d > 0 ? s : -s; }
      const decay = Math.exp(-dt / 0.5), h0 = (time * 300) % N, h3 = (time * 480) % N;
      const a1 = time * 0.8, b1 = Math.sin(time * 0.5) * 0.9, f1 = [Math.cos(b1) * Math.cos(a1), Math.sin(b1), Math.cos(b1) * Math.sin(a1)];
      const a2 = time * 0.55 + 2.1, b2 = Math.cos(time * 0.42) * 0.9, f2 = [Math.cos(b2) * Math.cos(a2), Math.sin(b2), Math.cos(b2) * Math.sin(a2)];
      const lat = Math.sin(time * (2.2 + nivel * 2)), ganho = 0.55 + nivel * 0.9, verde = ativo ? 0.25 + nivel * 0.75 : 0.12;
      const pop = 1 + nivel * 0.08 + (prog === 2 ? Math.sin(time * 9) * 0.012 * nivel : 0);
      for (let n = 0; n < N; n++) {
        const [dx, dy, dz, seed] = P[n];
        let pulse = 0, dd, v;
        if (pw[0] > 0.001) { dd = Math.abs(n - h0); if (dd > N - dd) dd = N - dd; v = Math.max(0, 1 - dd / 16); pulse = Math.max(pulse, v * v * pw[0]); }
        if (pw[1] > 0.001) { v = Math.max(0, (Math.max(dx * f1[0] + dy * f1[1] + dz * f1[2], dx * f2[0] + dy * f2[1] + dz * f2[2]) - 0.72) / 0.28); pulse = Math.max(pulse, v * v * pw[1]); }
        if (pw[2] > 0.001) { const e = dy - lat; v = Math.max(0, 1 - (e * e) / (0.02 + nivel * 0.03)); pulse = Math.max(pulse, v * v * pw[2]); }
        if (pw[3] > 0.001) { dd = Math.abs(n - h3); if (dd > N - dd) dd = N - dd; v = Math.max(0, 1 - dd / 22); pulse = Math.max(pulse, v * v * pw[3]); }
        const l = Math.max(lit[n] * decay, pulse * ganho); lit[n] = l;
        const ki = Math.min(1, Math.max(0, k * 1.6 - 0.6 * (1 - dy) / 2)); if (ki <= 0.001) { SC[n] = -1; continue; }
        const eo = 1 - Math.pow(1 - ki, 3), kk = eo * pop;
        const x1 = dx * cy + dz * sy, z1 = -dx * sy + dz * cy, y2 = dy * CP - z1 * SP, z2 = dy * SP + z1 * CP;
        const f = 2.8 / (2.8 - z2), depth = (z2 + 1) / 2;
        let a = 0.1 + 0.035 * Math.sin(seed + time * 1.6) + 0.32 * depth * depth + 0.75 * l; if (a > 1) a = 1; a *= eo;
        SX[n] = C + x1 * R * kk * f; SY[n] = C - y2 * R * kk * f; SD[n] = depth;
        SR[n] = (1.15 * (0.45 + 0.75 * depth) * f + 0.9 * l) * (tamanho / 220) * 1.45 * (0.4 + 0.6 * eo);
        const g = Math.min(1, l * 1.3 + verde * depth);
        const ai = Math.round(a * A_STEPS), gi = Math.round(g * G_STEPS);
        SC[n] = ai <= 0 ? -1 : gi * (A_STEPS + 1) + ai;
      }
      for (let pass = 0; pass < 2; pass++) for (let n = 0; n < N; n++) {
        const c = SC[n]; if (c < 0 || (SD[n] >= 0.5) !== (pass === 1)) continue;
        ctx.fillStyle = COR[c]; ctx.beginPath(); ctx.arc(SX[n], SY[n], SR[n], 0, TAU); ctx.fill();
      }
    }
    function quadro(now) {
      raf = 0;
      const dt = reduz ? 0 : Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;
      draw(dt);
      if (visivel && canvas.isConnected && canvas.offsetParent !== null && !reduz) raf = requestAnimationFrame(quadro);
    }
    const chutar = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(quadro); } };
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel) chutar(); }).observe(canvas);
    chutar();
    return {
      set(lvl, modo) { nivel = Math.max(0, Math.min(1, lvl || 0)); const p = PROG[modo] ?? 0; if (p !== prog) { prog = p; } chutar(); },
    };
  };
})();
