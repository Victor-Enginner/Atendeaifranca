// Widget flutuante da Bina (Atende Franca). Uma linha no site de qualquer cliente:
// <script src="bina-widget.js" data-api="https://servidor-da-bina" data-whatsapp="5516982141822" defer></script>
// Com data-api: ligação real por WebRTC com o bot (Pipecat). Sem servidor: conversa de demonstração identificada.
(() => {
  const script = document.currentScript;
  const base = script ? script.src.replace(/[^/]*$/, '') : '';
  const API = (script && script.dataset.api || '').replace(/\/$/, '');
  const WA = (script && script.dataset.whatsapp) || '5516982141822';
  const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = base + 'bina-widget.css?v=3'; document.head.append(css);

  const ic = {
    tel: '<path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor"/>',
    desligar: '<path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1a1 1 0 0 1-.56.9 11.5 11.5 0 0 0-2.66 1.85 1 1 0 0 1-1.41 0L.3 13.13a1 1 0 0 1 0-1.41A16.9 16.9 0 0 1 12 7c4.4 0 8.4 1.7 11.7 4.72a1 1 0 0 1 0 1.41l-2.47 2.44a1 1 0 0 1-1.41 0 11.3 11.3 0 0 0-2.66-1.85 1 1 0 0 1-.56-.9v-3.1A15 15 0 0 0 12 9z" fill="currentColor"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    abrir: '<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    seta: '<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    fechar: '<path d="M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    agenda: '<rect x="3.5" y="5" width="17" height="15.5" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 3v4M16 3v4M3.5 10h17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ic[k]}</svg>`;

  const el = document.createElement('div');
  el.className = 'bw'; el.dataset.estado = 'ocioso'; el.dataset.aberto = 'nao';
  el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Bina, atendimento por voz');
  el.innerHTML = `
    <div class="bw-panel bw-glass" id="bw-panel">
      <div class="bw-head">
        <img src="${base}assets/bina.webp" alt="">
        <div><b>Bina · Atende Franca</b><span class="bw-sub">Assistente virtual</span></div>
        <span class="bw-tag" hidden>Demonstração</span>
        <button class="bw-btn bw-min" type="button" aria-label="Navegar enquanto conversa">${svg('fechar')}</button>
      </div>
      <div class="bw-stage">
        <div class="vo is-idle" aria-hidden="true"><span class="vo-glow"></span><span class="vo-ring vo-ring1"></span><span class="vo-ring vo-ring2"></span><canvas class="vo-dots"></canvas></div>
        <div class="vo-bars is-idle" aria-hidden="true">${'<b></b>'.repeat(28)}</div>
        <div class="bw-pillslot"></div>
      </div>
      <div class="bw-chat" aria-live="polite"></div>
      <div class="bw-acts" role="group" aria-label="Próximo passo" hidden>
        <a href="${wa('Olá! Falei com a Bina no site e quero ver uma proposta.')}" target="_blank" rel="noopener">Ver proposta</a>
        <a href="${wa('Olá! Quero agendar uma conversa sobre a Bina.')}" target="_blank" rel="noopener">Agendar</a>
        <a href="${wa('Olá! Quero falar com uma pessoa da Atende Franca.')}" target="_blank" rel="noopener">Falar com pessoa</a>
      </div>
      <button class="bw-nav" type="button">Navegar enquanto conversa</button>
    </div>
    <div class="bw-devs bw-glass" role="listbox" aria-label="Microfones" hidden></div>
    <div class="bw-row">
      <div class="bw-pill bw-glass">
        <div class="bw-ava"><img src="${base}assets/bina.webp" alt=""></div>
        <div class="bw-info"><b>Bina · Atende Franca</b><span>📞 Atendimento 24h</span></div>
        <div class="bw-live"><span class="bw-time">00:00</span><span class="bw-mini-bars" aria-hidden="true">${'<b></b>'.repeat(6)}</span></div>
        <button class="bw-btn bw-mute" type="button" aria-pressed="false" aria-label="Silenciar microfone">${svg('mic')}</button>
        <button class="bw-btn bw-dev" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="Escolher microfone">${svg('seta')}</button>
        <button class="bw-btn bw-hang" type="button" aria-label="Desligar">${svg('desligar')}</button>
        <button class="bw-btn bw-open" type="button" aria-label="Abrir a conversa" aria-controls="bw-panel">${svg('abrir')}</button>
        <button class="bw-btn bw-call" type="button" aria-label="Ligar para a Bina">${svg('tel')}</button>
      </div>
      <a class="bw-cal bw-glass" href="${wa('Olá! Quero agendar uma conversa com a Atende Franca.')}" target="_blank" rel="noopener" aria-label="Agendar uma conversa">${svg('agenda')}</a>
    </div>`;
  const montar = () => document.body.append(el);
  document.body ? montar() : addEventListener('DOMContentLoaded', montar);

  const $ = (s) => el.querySelector(s);
  const orb = $('.vo'), barras = [...el.querySelectorAll('.vo-bars b')], barrasWrap = $('.vo-bars'), mini = [...el.querySelectorAll('.bw-mini-bars b')];
  const chat = $('.bw-chat'), acts = $('.bw-acts'), sub = $('.bw-sub'), tag = $('.bw-tag');
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pill = null, pontos = null;
  const pegarPontos = () => pontos || (pontos = window.criarOrbPontos ? window.criarOrbPontos($('.vo-dots'), { tamanho: 150 }) : null);
  const pegarPill = () => pill || (pill = window.criarThinkingPill ? window.criarThinkingPill($('.bw-pillslot'), { label: 'Pronta', width: 180, active: false }) : null);

  let modo = 'idle', nivel = 0, inicio = 0, relogio = 0, pc = null, mic = null, actx = null, demo = false, timers = [];
  let medir = () => ({ bina: 0, voce: 0 });
  let ultimaBina = 0, ultimaVoce = 0, candidato = null, desde = 0;

  function estado(texto) {
    sub.textContent = texto;
    const p = pegarPill(); if (p) { p.setLabel(texto); p.setActive(texto === 'Pensando'); }
    modo = texto === 'Bina falando' ? 'speaking' : texto === 'Ouvindo' ? 'listening' : 'idle';
    orb.classList.toggle('is-idle', modo === 'idle'); barrasWrap.classList.toggle('is-idle', modo === 'idle');
  }
  function falar(quem, texto) {
    const m = document.createElement('div'); m.className = `bw-msg ${quem}`; m.textContent = texto; chat.append(m); chat.scrollTop = chat.scrollHeight;
  }

  // Animação do Voice Orb: nível real do áudio na ligação; ritmo sintético na demonstração.
  function quadro(t) {
    const s = t / 1000;
    if (!demo && pc) {
      const { bina, voce } = medir();
      // Histerese: o status só muda depois de um tempo estável, para não piscar a cada pausa entre palavras.
      const agora = performance.now();
      if (bina > 0.02) ultimaBina = agora;
      if (voce > 0.03) ultimaVoce = agora;
      const novo = agora - ultimaBina < 900 ? 'Bina falando' : agora - ultimaVoce < 700 ? 'Ouvindo' : 'Pode falar';
      if (novo !== sub.textContent && (novo !== 'Pode falar' || modo !== 'idle' || sub.textContent !== 'Pode falar')) {
        if (novo === candidato) { if (agora - desde > 250) estado(novo); } else { candidato = novo; desde = agora; }
      } else candidato = null;
    }
    const alvo = modo === 'idle' ? 0 : modo === 'listening' ? 0.35 + 0.3 * Math.abs(Math.sin(s * 2.3) * Math.sin(s * 0.9 + 1))
      : 0.45 + 0.45 * Math.abs(Math.sin(s * 5.1) * Math.sin(s * 1.7));
    nivel += ((reduz ? (modo === 'idle' ? 0 : 0.4) : alvo) - nivel) * 0.12;
    orb.style.setProperty('--lvl', nivel.toFixed(3));
    const pp = pegarPontos(); if (pp) pp.set(nivel, sub.textContent === 'Pensando' ? 'thinking' : modo);
    barras.forEach((b, i) => { const w = Math.abs(Math.sin(s * (modo === 'speaking' ? 6 : 3) + i * 0.55)) * 0.7 + 0.3; b.style.transform = `scaleY(${(0.08 + nivel * w * 0.92).toFixed(3)})`; });
    mini.forEach((b, i) => { const w = 0.5 + 0.5 * Math.abs(Math.sin(s * 6 + i)); b.style.transform = `scaleY(${(0.2 + nivel * w * 0.8).toFixed(3)})`; });
    if (el.dataset.estado !== 'ocioso' || nivel > 0.01) requestAnimationFrame(quadro);
  }
  function relogioStart() {
    inicio = performance.now(); clearInterval(relogio);
    relogio = setInterval(() => { const s = Math.floor((performance.now() - inicio) / 1000); $('.bw-time').textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 500);
  }

  let senderMic = null, trocarAnalise = () => {};
  const virtual = /fxsound|aux|stereo mix|mixagem|virtual|cable|loopback/i;
  async function trocarMicrofone(deviceId, aviso) {
    const novo = await navigator.mediaDevices.getUserMedia({ audio: { deviceId: { exact: deviceId }, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    const faixa = novo.getAudioTracks()[0];
    if ($('.bw-mute').getAttribute('aria-pressed') === 'true') faixa.enabled = false;
    await senderMic?.replaceTrack(faixa);
    mic?.getTracks().forEach((t) => t.stop()); mic = novo; trocarAnalise(faixa);
    falar('info', aviso || `Microfone: ${faixa.label || 'selecionado'}`);
  }
  async function listarMicrofones() {
    const lista = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === 'audioinput' && d.deviceId !== 'default' && d.deviceId !== 'communications');
    const atual = mic?.getAudioTracks()[0]?.getSettings().deviceId;
    const box = $('.bw-devs'); box.innerHTML = '';
    lista.forEach((d) => {
      const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'option');
      b.setAttribute('aria-selected', String(d.deviceId === atual)); b.textContent = d.label || 'Microfone';
      b.onclick = async () => { box.hidden = true; $('.bw-dev').setAttribute('aria-expanded', 'false'); await trocarMicrofone(d.deviceId); };
      box.append(b);
    });
    return lista;
  }

  async function ligarReal() {
    mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    // Servidores ICE vêm do servidor da Bina (inclui o TURN do Metered em produção).
    let iceServers = [{ urls: 'stun:stun.l.google.com:19302' }];
    try { const r = await fetch(`${API}/api/ice`); if (r.ok) iceServers = (await r.json()).iceServers || iceServers; } catch (e) { /* segue com STUN */ }
    pc = new RTCPeerConnection({ iceServers });
    senderMic = pc.addTransceiver(mic.getAudioTracks()[0], { direction: 'sendrecv' }).sender;
    pc.addTransceiver('video', { direction: 'sendrecv' });
    // Legendas ao vivo (protocolo RTVI do Pipecat): o que o cliente disse e o que a Bina está falando.
    const canal = pc.createDataChannel('chat');
    let balaoBina = null;
    canal.onopen = () => { try { canal.send(JSON.stringify({ label: 'rtvi-ai', type: 'client-ready', id: 'w1', data: { version: '1.0.0', about: { library: 'bina-widget' } } })); } catch (e) { /* sem legendas */ } };
    canal.onmessage = (ev) => {
      let m; try { m = JSON.parse(ev.data); } catch (e) { return; }
      const texto = (m.data && m.data.text) || '';
      if (m.type === 'user-transcription' && m.data && m.data.final !== false && texto.trim()) {
        balaoBina = null; falar('cliente', texto.trim());
      } else if (m.type === 'bot-transcription' && texto) {
        if (!balaoBina) { falar('bina', ''); balaoBina = chat.lastElementChild; }
        balaoBina.textContent = (balaoBina.textContent + texto).replace(/\s+/g, ' ').trimStart();
        chat.scrollTop = chat.scrollHeight;
      }
    };
    const audio = new Audio(); audio.autoplay = true;
    actx = new (window.AudioContext || window.webkitAudioContext)();
    const analisar = (tr) => { const a = actx.createAnalyser(); a.fftSize = 512; actx.createMediaStreamSource(new MediaStream([tr])).connect(a); return a; };
    let aVoce = analisar(mic.getAudioTracks()[0]); let aBina = null;
    trocarAnalise = (faixa) => { aVoce = analisar(faixa); };
    const buf = new Float32Array(512);
    const rms = (a) => { if (!a) return 0; a.getFloatTimeDomainData(buf); let s = 0; for (const v of buf) s += v * v; return Math.sqrt(s / buf.length); };
    medir = () => ({ bina: rms(aBina), voce: $('.bw-mute').getAttribute('aria-pressed') === 'true' ? 0 : rms(aVoce) });
    pc.ontrack = (e) => { if (e.track.kind === 'audio') { audio.srcObject = new MediaStream([e.track]); audio.play().catch(() => {}); aBina = analisar(e.track); } };
    pc.onconnectionstatechange = () => {
      if (pc?.connectionState === 'connected') { el.dataset.estado = 'ligado'; relogioStart(); estado('Pode falar'); falar('info', 'Ligação ao vivo com a Bina'); acts.hidden = false;
        listarMicrofones().then((lista) => {
          const atual = mic?.getAudioTracks()[0];
          if (atual && virtual.test(atual.label)) {
            const real = lista.find((d) => !virtual.test(d.label));
            if (real) trocarMicrofone(real.deviceId, `Troquei para o microfone "${real.label}", porque "${atual.label}" é um dispositivo virtual.`);
          }
        }).catch(() => {}); }
      if (['failed', 'closed'].includes(pc?.connectionState)) desligar();
    };
    await pc.setLocalDescription(await pc.createOffer());
    await new Promise((ok) => { if (pc.iceGatheringState === 'complete') return ok(); pc.onicegatheringstatechange = () => pc.iceGatheringState === 'complete' && ok(); setTimeout(ok, 2500); });
    const r = await fetch(`${API}/api/offer`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sdp: pc.localDescription.sdp, type: pc.localDescription.type }) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    await pc.setRemoteDescription(await r.json());
  }

  const roteiro = [
    ['bina', 'Oi! Eu sou a Bina, da Atende Franca. Me conta: qual é o seu negócio?'],
    ['cliente', 'Tenho uma clínica e perco paciente que manda mensagem à noite.'],
    ['bina', 'Entendi. Isso é comum. Hoje, quem responde quando a clínica fecha?'],
    ['cliente', 'Ninguém. Só vejo de manhã.'],
    ['bina', 'Então eu posso atender na hora e já marcar a avaliação. Quer ver como ficaria na sua clínica?'],
  ];
  const esperar = (ms) => new Promise((ok) => timers.push(setTimeout(ok, reduz ? 0 : ms)));
  async function ligarDemo() {
    demo = true; el.dataset.demo = 'sim'; tag.hidden = false; el.dataset.estado = 'ligado'; relogioStart();
    falar('info', 'Demonstração: conversa de exemplo, sem ligação real.');
    for (const [quem, texto] of roteiro) {
      if (el.dataset.estado === 'ocioso') return;
      falar(quem, texto); estado(quem === 'bina' ? 'Bina falando' : 'Ouvindo');
      await esperar(Math.min(2800, 700 + texto.length * 26));
      estado('Pensando'); await esperar(450);
    }
    estado('Aguardando você'); acts.hidden = false;
  }

  async function ligar() {
    el.dataset.estado = 'conectando'; el.dataset.aberto = 'sim'; chat.innerHTML = ''; acts.hidden = true;
    estado('Conectando'); requestAnimationFrame(quadro);
    if (API) {
      try { await ligarReal(); return; } catch (e) { console.warn('Bina: sem ligação real, usando demonstração', e); limparLigacao(); }
    }
    ligarDemo();
  }
  function limparLigacao() {
    pc?.getSenders().forEach((s) => s.track?.stop()); pc?.close(); pc = null;
    mic?.getTracks().forEach((t) => t.stop()); mic = null; actx?.close(); actx = null; medir = () => ({ bina: 0, voce: 0 });
  }
  function desligar() {
    timers.forEach(clearTimeout); timers = []; limparLigacao(); demo = false; delete el.dataset.demo; tag.hidden = true;
    clearInterval(relogio); $('.bw-time').textContent = '00:00'; $('.bw-mute').setAttribute('aria-pressed', 'false');
    el.dataset.estado = 'ocioso'; estado('Pronta'); $('.bw-devs').hidden = true; senderMic = null;
  }

  el.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('bw-call')) ligar();
    else if (b.classList.contains('bw-hang')) { desligar(); el.dataset.aberto = 'nao'; }
    else if (b.classList.contains('bw-open')) el.dataset.aberto = el.dataset.aberto === 'sim' ? 'nao' : 'sim';
    else if (b.classList.contains('bw-min') || b.classList.contains('bw-nav')) el.dataset.aberto = 'nao';
    else if (b.classList.contains('bw-dev')) {
      const box = $('.bw-devs'); const abrir = box.hidden;
      if (abrir) listarMicrofones(); box.hidden = !abrir; b.setAttribute('aria-expanded', String(abrir));
    }
    else if (b.classList.contains('bw-mute')) {
      const m = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(m));
      b.setAttribute('aria-label', m ? 'Ativar microfone' : 'Silenciar microfone'); mic?.getAudioTracks().forEach((t) => (t.enabled = !m));
    }
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && el.dataset.aberto === 'sim') el.dataset.aberto = 'nao'; });
  addEventListener('pagehide', desligar);
})();
