// Thinking Pill (Louis Studios, via 21st.dev), portado de React para JS puro e recolorido para o verde da Atende Franca.
// Mesmo shader e mesmo laço de 12 s do original; só a paleta, a tinta de fundo e o aro passaram de roxo para verde.
(() => {
  const VERDE = ['#064e3b', '#0b5f3a', '#0e8a3c', '#16b85a', '#1ddd63', '#3df5a0', '#7ef0b8', '#14b8a6', '#0f766e', '#0b5f3a'];
  const LOOP = 12, STOPS = 10, FONT = 0.34, TAU = Math.PI * 2;
  const VERT = 'attribute vec2 aPos; void main(){ gl_Position = vec4(aPos,0.0,1.0); }';
  const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uPx; uniform float uPh; uniform float uOn; uniform vec3 uCol[${STOPS}];
const float TAU = 6.2831853;
vec3 palette(float x){ x = clamp(x,0.0,1.0)*${STOPS - 1}.0; vec3 c = uCol[0];
  for(int i=1;i<${STOPS};i++){ float f = clamp(x-float(i-1),0.0,1.0); c = mix(c,uCol[i],f*f*(3.0-2.0*f)); } return c; }
float crest(float u,float ph){
  float e = 0.4873 + 0.1265*sin(TAU*0.6*u-2.6533) + 0.2222*sin(TAU*1.1*u-0.4660) + 0.1004*sin(TAU*1.7*u+0.2938)
    + 0.0232*sin(TAU*2.4*u-2.7535) + 0.040*exp(-pow((u-0.14)/0.075,2.0)) + 0.015*exp(-pow((u-0.8)/0.1,2.0));
  float r = 0.060*(sin(TAU*1.15*u-3.0*ph+0.7)-sin(TAU*1.15*u+0.7)) + 0.040*(sin(TAU*1.9*u+4.0*ph+1.9)-sin(TAU*1.9*u+1.9))
    + 0.018*(sin(TAU*3.1*u-6.0*ph+2.5)-sin(TAU*3.1*u+2.5)) + 0.020*(sin(ph+0.4)-sin(0.4));
  return e + r; }
float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){
  vec2 fc = vec2(gl_FragCoord.x, uRes.y-gl_FragCoord.y); float H = uRes.y; float u = fc.x/uRes.x; float y = fc.y/H; float ph = uPh;
  float R = 0.5*H; vec2 q = abs(fc-0.5*uRes)-vec2(0.5*uRes.x-R,0.0);
  float sd = length(max(q,0.0))+min(max(q.x,q.y),0.0)-R; float din = max(-sd,0.0)/H;
  float e = crest(u,ph); float d = y-e; float mid = exp(-pow((u-0.5)/0.15,2.0));
  float hx = u + mid*(0.04-0.17*smoothstep(0.0,0.22,d)) + 0.070*(sin(TAU*0.8*u-ph+1.0)-sin(TAU*0.8*u+1.0))
    + 0.035*(sin(TAU*1.7*u+2.0*ph+0.3)-sin(TAU*1.7*u+0.3)) + 0.030*(sin(TAU*1.15*u-3.0*ph+0.7)-sin(TAU*1.15*u+0.7));
  vec3 c = palette(hx);
  c *= 1.0 + 0.15*(sin(TAU*1.4*u-3.0*ph)-sin(TAU*1.4*u)) + 0.07*(sin(TAU*2.3*u+4.0*ph+1.2)-sin(TAU*2.3*u+1.2));
  vec3 ink = vec3(0.020,0.070,0.050); vec3 col = ink;
  float haze = exp(-pow((u-0.52)/0.09,2.0)); float up = max(-d,0.0)/(1.0+1.6*haze);
  col += uOn*pow(c,vec3(2.6))*exp(-up/0.03); col += uOn*c*(0.06+0.05*haze)*exp(-up/0.07);
  float body = smoothstep(0.004-0.034*haze, 0.045+0.04*haze, d);
  float frost = 1.0-(1.0-smoothstep(0.03,0.4,d))*(1.0-0.85*smoothstep(0.6,0.76,y));
  float lum = mix(0.53,0.60,smoothstep(0.65,0.9,y)) + 0.03*sin(ph*2.0+0.5)*smoothstep(0.4,0.9,y);
  vec3 chroma = c/max(dot(c,vec3(0.3333)),0.06);
  float stain = mix(0.24,0.06,smoothstep(0.72,0.97,y))*(1.0+0.9*smoothstep(0.6,0.95,u));
  vec3 milk = lum*mix(vec3(1.0),chroma,stain); vec3 band = mix(c,milk,frost);
  float rib = d-0.11-0.035*sin(TAU*1.6*u+3.0*ph+0.8)-0.02*sin(TAU*2.7*u-5.0*ph);
  band += c*0.11*exp(-rib*rib/0.0025)*(0.6+0.4*sin(TAU*0.9*u-2.0*ph+2.0));
  col = mix(col,band,body*uOn);
  vec3 rest = mix(ink, vec3(0.16,0.21,0.19), smoothstep(0.35,1.0,y)*0.5); col = mix(rest,col,uOn);
  float low = smoothstep(0.4,0.95,y); vec3 rimTint = mix(vec3(0.42,0.48,0.45), vec3(0.98), low);
  float inner = exp(-din/mix(0.035,0.065,low))*mix(0.42,0.75,low); col = mix(col,rimTint,clamp(inner,0.0,1.0));
  float line = exp(-max(-sd,0.0)/(1.0*uPx)); col = mix(col, mix(vec3(0.30,0.38,0.34),vec3(0.95),low), line*0.8);
  col += (hash(fc)-0.5)*(2.5/255.0); col = clamp(col,0.0,1.0);
  float a = clamp(0.5-sd,0.0,1.0); gl_FragColor = vec4(col*a,a);
}`;

  function hexRgb(h) { h = h.replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); }
  function resample(cores) {
    const src = cores.map(hexRgb); const out = new Float32Array(STOPS * 3);
    for (let i = 0; i < STOPS; i++) {
      const x = (i / (STOPS - 1)) * (src.length - 1), a = Math.floor(x), b = Math.min(a + 1, src.length - 1), f = x - a;
      for (let k = 0; k < 3; k++) out[i * 3 + k] = src[a][k] * (1 - f) + src[b][k] * f;
    }
    return out;
  }

  // Cria a pílula dentro de `el`. Devolve { setLabel, setActive }.
  window.criarThinkingPill = function (el, { label = 'Pensando', width = 220, speed = 1, active = true, cores = VERDE } = {}) {
    const h = Math.round(width * 0.3);
    el.classList.add('tp');
    el.style.cssText += `width:${width}px;height:${h}px;border-radius:${h / 2}px;`;
    el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
    el.innerHTML = `<canvas aria-hidden="true"></canvas><div class="tp-txt" style="font-size:${(h * FONT).toFixed(1)}px"><span class="tp-label"></span><span class="tp-dots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span></div>`;
    const canvas = el.querySelector('canvas'), lab = el.querySelector('.tp-label'), dots = [...el.querySelectorAll('.tp-dots i')];
    lab.textContent = label;
    let alvo = active ? 1 : 0, on = alvo, raf = 0, visivel = true;
    const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) { el.classList.add('tp-fallback'); return { setLabel: (t) => (lab.textContent = t), setActive: (v) => el.classList.toggle('tp-off', !v) }; }
    const dpr = Math.min(devicePixelRatio || 1, 2), pw = Math.round(width * dpr), ph2 = Math.round(h * dpr);
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog); gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n) => gl.getUniformLocation(prog, n);
    gl.uniform3fv(U('uCol'), resample(cores));
    canvas.width = pw; canvas.height = ph2; gl.viewport(0, 0, pw, ph2); gl.clearColor(0, 0, 0, 0);
    const inicio = performance.now(); let ultimo = inicio;
    function quadro(now) {
      raf = 0;
      const t = reduz ? 0 : ((now - inicio) / 1000) * speed;
      const ph = (TAU * (t % LOOP)) / LOOP;
      const dt = Math.min((now - ultimo) / 1000, 0.1); ultimo = now;
      on = reduz ? alvo : on + (alvo - on) * (1 - Math.exp(-dt * 6)); if (Math.abs(alvo - on) < 0.002) on = alvo;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(U('uRes'), pw, ph2); gl.uniform1f(U('uPx'), dpr); gl.uniform1f(U('uPh'), ph); gl.uniform1f(U('uOn'), on);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      const vivo = !reduz && alvo === 1;
      dots.forEach((d, i) => { const w = vivo ? 0.5 + 0.5 * Math.cos(ph * 8 + 0.95 - i * 0.95) : 1; d.style.opacity = (0.4 + 0.6 * w).toFixed(2); });
      el.querySelector('.tp-txt').style.opacity = (0.6 + 0.4 * on).toFixed(2);
      if (visivel && (vivo || on !== alvo)) raf = requestAnimationFrame(quadro);
    }
    new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel && !raf) raf = requestAnimationFrame(quadro); }).observe(canvas);
    raf = requestAnimationFrame(quadro);
    const chutar = () => { if (!raf) { ultimo = performance.now(); raf = requestAnimationFrame(quadro); } };
    return {
      setLabel(t) { lab.textContent = t; },
      setActive(v) { alvo = v ? 1 : 0; chutar(); },
    };
  };
})();
