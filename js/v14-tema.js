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
    medicamentos: {
      h1: 'Seu plano <br class="br-d">negou o <br class="br-d"><em class="gold">remédio?</em>',
      lead: 'Remédio ou terapia recusada pelo plano.<br>Entenda seus direitos e o próximo passo.',
      wa: 'medicamentos',
    },
    autismo: {
      h1: 'Seu plano <br class="br-d">negou a <br class="br-d"><em class="gold">terapia?</em>',
      lead: 'Terapia ABA para autismo recusada.<br>Entenda seus direitos e o próximo passo.',
      wa: 'autismo',
    },
    homecare: {
      h1: 'Seu plano <br class="br-d">negou o <br class="br-d"><em class="gold">home care?</em>',
      long: true,
      lead: 'Assistência em casa negada ou reduzida.<br>Entenda seus direitos e o próximo passo.',
      wa: 'homecare',
    },
    reembolso: {
      h1: 'Seu plano <br class="br-d">negou o <br class="br-d"><em class="gold">reembolso?</em>',
      long: true,
      lead: 'Reembolso baixo ou autorização parada.<br>Entenda seus direitos e o próximo passo.',
      wa: 'reembolso',
    },
  };
  const t = temas[new URLSearchParams(location.search).get('tema')];
  if (!t) return;
  const h1 = document.querySelector('.hero-copy h1');
  const lead = document.querySelector('.hero-lead');
  const cta = document.querySelector('.hero-cta');
  if (h1) { h1.innerHTML = t.h1; if (t.long) h1.classList.add('is-long'); }
  if (lead) lead.innerHTML = t.lead;
  if (cta) cta.dataset.wa = t.wa;
})();
