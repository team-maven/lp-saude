// V14: divide os títulos em palavras e revela cada bloco uma vez ao entrar na tela
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // envolve cada palavra num <span class="wd"><span style="--i:n">, mantendo <br>, <em> e <span>
  const split = (el) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const parts = n.textContent.split(/(\s+)/);
          if (!parts.some((p) => p.trim())) return;
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (!p.trim()) { frag.appendChild(document.createTextNode(p)); return; }
            const w = document.createElement('span'); w.className = 'wd';
            const s = document.createElement('span'); s.style.setProperty('--i', i++); s.textContent = p;
            w.appendChild(s); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    };
    walk(el);
    el.classList.add('split');
  };

  // camada do fundo escuro dos cards de "Como funciona" (troca suave por opacidade)
  document.querySelectorAll('.flow-card').forEach((c) => {
    const bg = document.createElement('span'); bg.className = 'flow-bg'; bg.setAttribute('aria-hidden', 'true');
    c.prepend(bg);
  });

  const h1 = document.querySelector('.hero-copy h1');
  if (h1) split(h1);
  if (reduce || !('IntersectionObserver' in window)) return;

  // animação contínua dos botões: só enquanto estão visíveis
  const vio = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('vis', e.isIntersecting)), { threshold: 0.6 });
  document.querySelectorAll('.btn-gold, .flow-go').forEach((b) => vio.observe(b));

  // o atraso em cascata conta só os itens que entram juntos, para nada esperar à toa
  const io = new IntersectionObserver((es) => {
    let n = 0;
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      const t = e.target;
      if (t.classList.contains('sr')) t.style.setProperty('--i', Number(t.dataset.base || 0) + n++);
      t.classList.add('in'); io.unobserve(t);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });

  const watch = (el, cls = 'sr', i) => {
    if (!el) return;
    el.classList.add(cls);
    if (i !== undefined && cls === 'sr' && !el.matches('.case, .flow-card, .faq2-item, .why2-list > li, .foot2-col, .docs li')) el.dataset.base = i;
    io.observe(el);
  };
  // um grupo: cada filho entra com um pequeno atraso em relação ao anterior
  const group = (sel) => document.querySelectorAll(sel).forEach((el, i, all) => watch(el, 'sr', i));
  const groupIn = (parentSel, childSel) => document.querySelectorAll(parentSel).forEach((p) => p.querySelectorAll(childSel).forEach((c, i) => watch(c, 'sr', i)));

  // títulos de seção: palavra por palavra
  document.querySelectorAll('main h2, section h2, footer h2').forEach((h) => {
    if (h.closest('dialog')) return;
    split(h); watch(h, 'sr-words');
  });

  // Situações
  groupIn('.cases', '.case');
  watch(document.querySelector('.cases-foot'), 'sr');
  // Urgência
  const urg = document.querySelector('.urgent-card > div:first-child');
  if (urg) urg.querySelectorAll(':scope > p, :scope > .btn').forEach((c, i) => watch(c, 'sr', i + 2));
  watch(document.querySelector('.docs'), 'sr', 1);
  groupIn('.docs', 'ol > li');
  watch(document.querySelector('.docs-foot'), 'sr', 3);
  watch(document.querySelector('.urgent .fine'), 'sr', 1);
  // Como funciona
  watch(document.querySelector('.flow'), 'sr-line');
  watch(document.querySelector('.flow-cards'), 'sr-line');
  group('.flow-card');
  watch(document.querySelector('.flow-end'), 'sr', 1);
  // Por que escolher
  watch(document.querySelector('.why2-photo'), 'sr');
  watch(document.querySelector('.why2-lead'), 'sr', 2);
  watch(document.querySelector('.why2-bio'), 'sr', 3);
  group('.why2-list > li');
  watch(document.querySelector('.why2 .btn'), 'sr', 2);
  // Dúvidas
  group('.faq2-item');
  watch(document.querySelector('.faq2-end'), 'sr', 1);
  // Rodapé
  watch(document.querySelector('.foot2-cta .brand, .foot2-cta .logo'), 'sr', 0);
  watch(document.querySelector('.foot2-cta .btn'), 'sr', 3);
  group('.foot2-col');
})();
