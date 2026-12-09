// V5: revelação de seções ao rolar e frase palavra por palavra (sem listener de scroll solto)
{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Seções sobem 32px e aparecem, uma vez só
  const blocks = document.querySelectorAll('.about, .cases, .steps, .urgent, .why, .faq, .final');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
    blocks.forEach((b) => { b.classList.add('rv'); io.observe(b); });
  }

  // 2. Frase de impacto: cada palavra acende ao cruzar a linha de gatilho
  const t = document.querySelector('[data-words]');
  if (t) {
    t.innerHTML = t.textContent.trim().split(/\s+/).map((w) => '<span class="w">' + w.replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';') + '</span>').join(' ');
    const words = [...t.querySelectorAll('.w')];
    if (reduce || !('IntersectionObserver' in window)) { words.forEach((w) => w.classList.add('on')); }
    else {
      const wo = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); wo.unobserve(e.target); } }), { rootMargin: '0px 0px -40% 0px' });
      words.forEach((w) => wo.observe(w));
    }
  }
}
