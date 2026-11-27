// Seção SDR: conversa de demonstração roteirizada (não é ligação real), com orbe e barras reagindo à fala.
(() => {
  const raiz = document.querySelector('#bina-sdr');
  if (!raiz) return;
  const chat = raiz.querySelector('.sdr-chat');
  const acoes = raiz.querySelector('.sdr-actions');
  const orb = raiz.querySelector('.vo');
  const barrasWrap = raiz.querySelector('.vo-bars');
  const barras = [...raiz.querySelectorAll('.vo-bars b')];
  const pill = window.criarThinkingPill ? window.criarThinkingPill(raiz.querySelector('.sdr-pill'), { label: 'Pronta', width: 200, active: false }) : null;
  let modo = 'idle', pensando = false, pontos = null;
  const pegarPontos = () => pontos || (pontos = window.criarOrbPontos ? window.criarOrbPontos(raiz.querySelector('.vo-dots'), { tamanho: 200 }) : null);
  const estado = { set textContent(t) {
    if (!pill) return;
    pill.setLabel(t);
    pill.setActive(t === 'Pensando'); pensando = t === 'Pensando';
    modo = t === 'Bina falando' ? 'speaking' : t === 'Ouvindo' ? 'listening' : 'idle';
    orb.classList.toggle('is-idle', modo === 'idle'); barrasWrap.classList.toggle('is-idle', modo === 'idle');
  } };
  const tempo = raiz.querySelector('.sdr-time');
  const passos = [...raiz.querySelectorAll('.sdr-steps li')];
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const roteiro = [
    { quem: 'bina', passo: 0, texto: 'Oi! Eu sou a Bina, da Atende Franca. Me conta: qual é o seu negócio?' },
    { quem: 'cliente', passo: 1, texto: 'Tenho uma clínica odontológica e perco paciente que manda mensagem à noite.' },
    { quem: 'bina', passo: 1, texto: 'Entendi. Isso é comum. Hoje, quem responde quando a clínica fecha?' },
    { quem: 'cliente', passo: 2, texto: 'Ninguém. Só vejo de manhã.' },
    { quem: 'bina', passo: 2, texto: 'Então eu posso atender na hora e já marcar a avaliação. Quer ver como ficaria na sua clínica?' },
    { quem: 'acoes', passo: 3 },
  ];

  let rodando = false, nivel = 0, alvo = 0, inicio = 0, timers = [];
  const esperar = (ms) => new Promise((ok) => timers.push(setTimeout(ok, reduz ? 0 : ms)));
  const marcar = (i) => passos.forEach((li, j) => li.classList.toggle('is-on', j === i));

  function animar(t) {
    const s = t / 1000;
    const alvoVo = modo === 'idle' ? 0 : modo === 'listening' ? 0.35 + 0.3 * Math.abs(Math.sin(s * 2.3) * Math.sin(s * 0.9 + 1))
      : 0.45 + 0.45 * Math.abs(Math.sin(s * 5.1) * Math.sin(s * 1.7));
    nivel += ((reduz ? (modo === 'idle' ? 0 : 0.4) : alvoVo) - nivel) * 0.12;
    orb.style.setProperty('--lvl', nivel.toFixed(3));
    const pp = pegarPontos(); if (pp) pp.set(nivel, pensando ? 'thinking' : modo);
    barras.forEach((b, i) => {
      const onda = Math.abs(Math.sin(s * (modo === 'speaking' ? 6 : 3) + i * 0.55)) * 0.7 + 0.3;
      b.style.transform = `scaleY(${(0.08 + nivel * onda * 0.92).toFixed(3)})`;
    });
    if (inicio) {
      const s = Math.floor((performance.now() - inicio) / 1000);
      tempo.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    }
    requestAnimationFrame(animar);
  }

  async function tocar() {
    if (rodando) return;
    rodando = true; inicio = performance.now();
    chat.innerHTML = ''; acoes.classList.remove('is-in');
    for (const fala of roteiro) {
      marcar(fala.passo);
      if (fala.quem === 'acoes') { acoes.classList.add('is-in'); break; }
      const el = document.createElement('div');
      el.className = `sdr-msg ${fala.quem}`;
      el.innerHTML = `<small>${fala.quem === 'bina' ? 'Bina' : 'Cliente'}</small>`;
      el.append(document.createTextNode(fala.texto));
      chat.append(el);
      requestAnimationFrame(() => el.classList.add('is-in'));
      estado.textContent = fala.quem === 'bina' ? 'Bina falando' : 'Ouvindo';
      alvo = fala.quem === 'bina' ? 0.9 : 0.35;
      await esperar(Math.min(2800, 700 + fala.texto.length * 26));
      alvo = 0.05; estado.textContent = 'Pensando';
      await esperar(450);
    }
    alvo = 0; rodando = false; inicio = 0; estado.textContent = 'Aguardando sua escolha';
  }

  requestAnimationFrame(animar);
  raiz.querySelector('.sdr-replay').addEventListener('click', () => {
    timers.forEach(clearTimeout); timers = []; rodando = false; tocar();
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { io.disconnect(); tocar(); } }, { threshold: 0.35 });
    io.observe(raiz.querySelector('.sdr-shell'));
  } else tocar();
})();
