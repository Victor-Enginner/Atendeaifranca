/* Button interaction adapted from Magnetic Button by Mohammad Shehadeh / Hirael.
 * MIT source retrieved through 21st.dev: https://21st.dev/@mohammadshehadeh/components/magnetic-button
 * This DOM implementation limits travel and disables attraction for touch/reduced motion.
 */
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
let paused = false;
let motionContext;
const motionButton = document.querySelector('#motion-toggle');
const stage = document.querySelector('.human-stage');
const pivot = document.querySelector('.human-portrait-pivot');
const agentes = [...document.querySelectorAll('.hero-squad .squad-agent')];
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
function resetPointer() {
  pivot.style.transform = '';
  agentes.forEach(a => a.classList.remove('is-foco'));
  document.querySelectorAll('.magnetic').forEach(el => el.style.transform = '');
}
document.querySelectorAll('.magnetic').forEach(el => {
  el.addEventListener('pointermove', event => {
    if (paused || reduced.matches || !finePointer.matches) return;
    const rect = el.getBoundingClientRect();
    const x = clamp((event.clientX - rect.left - rect.width / 2) * .12, -5, 5);
    const y = clamp((event.clientY - rect.top - rect.height / 2) * .12, -4, 4);
    el.style.transform = `translate(${x}px,${y}px)`;
  });
  el.addEventListener('pointerleave', () => el.style.transform = '');
  el.addEventListener('blur', () => el.style.transform = '');
});
stage.addEventListener('pointermove', event => {
  if (paused || reduced.matches || !finePointer.matches) return;
  const rect = stage.getBoundingClientRect();
  const nx = clamp((event.clientX - rect.left) / rect.width * 2 - 1, -1, 1);
  const ny = clamp((event.clientY - rect.top) / rect.height * 2 - 1, -1, 1);
  // Um agente por vez: só quem está sob o mouse reage; os outros ficam parados.
  let foco = null;
  for (const a of agentes) {
    const r = a.getBoundingClientRect();
    if (event.clientX >= r.left + r.width * .18 && event.clientX <= r.right - r.width * .18 && event.clientY >= r.top && event.clientY <= r.bottom) foco = a;
  }
  agentes.forEach(a => a.classList.toggle('is-foco', a === foco));
});
pivot.style.transition = 'transform 350ms ease-out';
stage.addEventListener('pointerleave', resetPointer);
let introSeen = false;
function configureMotion() {
  motionContext?.revert();
  resetPointer();
  if (paused || reduced.matches || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  motionContext = gsap.context(() => {
    if (!introSeen) {
      introSeen = true;
      gsap.from('.hero-copy > *', {y:18, opacity:0, stagger:.07, duration:.7, ease:'power2.out'});
      gsap.from('.human-portrait', {y:18, opacity:0, duration:.9, ease:'power2.out'});
    }
    gsap.matchMedia().add('(min-width: 761px)', () => {
      gsap.to('.human-glass', {y:20, ease:'none', scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
      if (document.querySelector('.site-preview') && document.querySelector('.sites')) {
        gsap.from('.site-preview', {rotateY:0, rotateX:0, y:25, ease:'none',scrollTrigger:{trigger:'.sites',start:'top bottom',end:'center center',scrub:1}});
      }
    });
  });
}
motionButton.addEventListener('click', () => {
  paused = !paused;
  document.documentElement.classList.toggle('motion-paused', paused);
  motionButton.setAttribute('aria-pressed', String(paused));
  motionButton.textContent = paused ? 'Retomar movimento' : 'Pausar movimento';
  configureMotion();
});
reduced.addEventListener('change', configureMotion);
window.addEventListener('load', configureMotion);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) resetPointer();
  else window.ScrollTrigger?.refresh();
});
document.querySelector('#open-demo')?.addEventListener('click', () => document.querySelector('#demo-dialog').showModal());
document.querySelector('#open-contact').addEventListener('click', () => document.querySelector('#contact-dialog').showModal());
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
const examples = {
  agenda:'Numa integração com agenda, eu consultaria os horários disponíveis antes de oferecer uma reserva. Aqui é apenas um exemplo: nenhum horário foi consultado ou reservado.',
  humano:'Quando você precisar, o atendimento poderá encaminhar sua conversa à equipe, conforme a integração do projeto. Neste exemplo, nenhuma transferência foi realizada.'
};
document.querySelectorAll('[data-example]').forEach(button => button.addEventListener('click', () => {
  document.querySelector('#demo-message').textContent = examples[button.dataset.example];
}));
const briefForm = document.querySelector('#brief-form');
briefForm.addEventListener('submit', async event => {
  event.preventDefault();
  const status = document.querySelector('#brief-status');
  const submit = briefForm.querySelector('[type="submit"]');
  submit.disabled = true;
  status.textContent = 'Enviando…';
  try {
    const body = new URLSearchParams(new FormData(briefForm)).toString();
    const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    briefForm.reset();
    status.textContent = 'Briefing enviado. Respondemos pelo WhatsApp ou e-mail que você informou.';
  } catch (error) {
    status.innerHTML = 'Não consegui enviar agora. <a href="https://wa.me/5516982141822" target="_blank" rel="noopener">Chame no WhatsApp</a> ou escreva para victorengenheiroai@gmail.com.';
  } finally {
    submit.disabled = false;
  }
});
