// V3: resposta no toque, carrossel arrastável com impulso, setas
{
  // 1. Feedback imediato no pointerdown
  document.querySelectorAll('.btn, .arrow, .row-go').forEach((el) => {
    el.addEventListener('pointerdown', () => el.classList.add('is-pressed'));
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => el.addEventListener(t, () => el.classList.remove('is-pressed')));
  });

  // 2. Carrossel
  const track = document.querySelector('.track');
  const cards = [...track.querySelectorAll('.case')];
  const prev = document.querySelector('.arrow[data-dir="-1"]');
  const next = document.querySelector('.arrow[data-dir="1"]');
  const step = () => cards[0].getBoundingClientRect().width + 16;
  const max = () => track.scrollWidth - track.clientWidth;
  const sync = () => { if (!prev || !next) return; prev.disabled = track.scrollLeft <= 4; next.disabled = track.scrollLeft >= max() - 4; };
  [prev, next].filter(Boolean).forEach((b) => b.addEventListener('click', () => track.scrollBy({ left: step() * Number(b.dataset.dir), behavior: 'smooth' })));
  track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  window.addEventListener('resize', sync);
  sync();

  // setas do teclado quando o carrossel está em foco
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({ left: step() * (e.key === 'ArrowRight' ? 1 : -1), behavior: 'smooth' }); }
  });

  // arrastar com o mouse (no toque, o scroll nativo já tem impulso)
  // segue o cursor 1:1, projeta o impulso ao soltar e encaixa no card mais próximo do ponto projetado
  const project = (v, d = 0.998) => (v / 1000) * d / (1 - d);
  let drag = null, moved = false;
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, left: track.scrollLeft, hist: [{ x: e.clientX, t: performance.now() }] };
    moved = false;
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!moved && Math.abs(dx) < 8) return; // pequena tolerância antes de assumir que é arraste
    if (!moved) { moved = true; track.classList.add('is-dragging'); }
    track.scrollLeft = drag.left - dx;
    drag.hist.push({ x: e.clientX, t: performance.now() });
    if (drag.hist.length > 5) drag.hist.shift();
  });
  window.addEventListener('pointerup', () => {
    if (!drag) return;
    const h = drag.hist, a = h[0], b = h[h.length - 1];
    const v = moved && b.t > a.t ? ((a.x - b.x) / (b.t - a.t)) * 1000 : 0; // px/s no eixo do scroll
    drag = null;
    if (!moved) return;
    track.classList.remove('is-dragging');
    const target = Math.round((track.scrollLeft + project(v)) / step()) * step();
    track.scrollTo({ left: Math.max(0, Math.min(max(), target)), behavior: 'smooth' });
  });
  // um arraste não deve abrir o WhatsApp
  track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  track.addEventListener('dragstart', (e) => e.preventDefault());
}
