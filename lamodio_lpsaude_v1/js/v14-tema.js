// V14: topo muda conforme o anúncio. Use ?tema=reajuste ou ?tema=cancelamento no link do anúncio.
// Sem parâmetro (ou com ?tema=negativa), o topo fica como está.
(() => {
  const temas = {
    reajuste: {
      h1: 'Seu plano <br class="br-d">de saúde <br class="br-d"><em class="gold">aumentou?</em>',
      lead: 'Reajuste alto, anual ou por faixa etária.<br>Entenda seus direitos e o próximo passo.',
      wa: 'reajuste',
    },
    cancelamento: {
      h1: 'Seu plano <br class="br-d">de saúde <br class="br-d"><em class="gold">cancelou?</em>',
      lead: 'Contrato cancelado ou com aviso de corte.<br>Entenda seus direitos e o próximo passo.',
      wa: 'cancelamento',
    },
  };
  const t = temas[new URLSearchParams(location.search).get('tema')];
  if (!t) return;
  const h1 = document.querySelector('.hero-copy h1');
  const lead = document.querySelector('.hero-lead');
  const cta = document.querySelector('.hero-cta');
  if (h1) h1.innerHTML = t.h1;
  if (lead) lead.innerHTML = t.lead;
  if (cta) cta.dataset.wa = t.wa;
})();
