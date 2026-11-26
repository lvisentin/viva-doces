/* =========================================================
   VIVA DOCES — Scripts da landing page
   Para trocar o número ou a mensagem padrão, edite só o CONFIG.
   ========================================================= */
const CONFIG = {
  whatsapp: '5515997940812', // DDI + DDD + número, só dígitos
  mensagemPadrao: 'Olá! Vim pelo site e quero um orçamento de doces para minha festa.',
  docesPorConvidado: { min: 4, max: 6 },
};

/** Monta o link do WhatsApp com a mensagem já escrita. */
function linkWhatsApp(mensagem) {
  const texto = (mensagem || '').trim() || CONFIG.mensagemPadrao;
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
}

/* ---------- 1. Links de WhatsApp ----------
   Todo elemento com data-wa vira link do WhatsApp.
   data-wa=""            -> usa a mensagem padrão
   data-wa="Quero X..."  -> usa a mensagem escrita */
function iniciarLinksWhatsApp() {
  document.querySelectorAll('[data-wa]').forEach((el) => {
    el.href = linkWhatsApp(el.dataset.wa);
    el.target = '_blank';
    el.rel = 'noopener';
  });
}

/* ---------- 2. Cabeçalho e menu mobile ---------- */
function iniciarCabecalho() {
  const header = document.querySelector('.header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('menu');

  const aoRolar = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
  aoRolar();
  window.addEventListener('scroll', aoRolar, { passive: true });

  const abrirMenu = (abrir) => {
    nav.classList.toggle('is-open', abrir);
    toggle.setAttribute('aria-expanded', String(abrir));
    toggle.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  };

  toggle.addEventListener('click', () => abrirMenu(!nav.classList.contains('is-open')));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => abrirMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') abrirMenu(false); });
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('is-open') && !header.contains(e.target)) abrirMenu(false);
  });
}

/* ---------- 3. Animações ao rolar ---------- */
function iniciarAnimacoes() {
  const itens = document.querySelectorAll('.reveal');
  const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (semMovimento || !('IntersectionObserver' in window)) {
    itens.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('is-visible');
        observer.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  itens.forEach((el) => observer.observe(el));
}

/* ---------- 4. Fotos: mostra um espaço reservado se a imagem ainda não existir ---------- */
function iniciarFotos() {
  document.querySelectorAll('.photo img').forEach((img) => {
    const marcarVazia = () => img.closest('.photo').classList.add('is-empty');
    if (img.complete && img.naturalWidth === 0) marcarVazia();
    else img.addEventListener('error', marcarVazia, { once: true });
  });
}

/* ---------- 5. Calculadora de quantidade ---------- */
function iniciarCalculadora() {
  const input = document.getElementById('convidados');
  const min = document.getElementById('doces-min');
  const max = document.getElementById('doces-max');
  const cta = document.getElementById('calc-cta');
  if (!input) return;

  const formatar = (n) => n.toLocaleString('pt-BR');

  const atualizar = () => {
    let convidados = parseInt(input.value, 10);
    if (Number.isNaN(convidados) || convidados < 1) convidados = 1;
    if (convidados > 2000) convidados = 2000;

    const dMin = convidados * CONFIG.docesPorConvidado.min;
    const dMax = convidados * CONFIG.docesPorConvidado.max;
    min.textContent = formatar(dMin);
    max.textContent = formatar(dMax);

    cta.href = linkWhatsApp(
      `Olá! Vim pelo site. Minha festa terá ${convidados} convidados e quero ajuda para montar meu pedido de doces (sugestão do site: ${dMin} a ${dMax} doces).`
    );
    cta.target = '_blank';
    cta.rel = 'noopener';
  };

  document.querySelectorAll('.stepper__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const atual = parseInt(input.value, 10) || 0;
      input.value = Math.min(2000, Math.max(1, atual + Number(btn.dataset.step)));
      atualizar();
    });
  });

  input.addEventListener('input', atualizar);
  input.addEventListener('blur', () => {
    if (!input.value || Number(input.value) < 1) input.value = 1;
    atualizar();
  });
  atualizar();
}

/* ---------- 6. FAQ: abre uma pergunta por vez ---------- */
function iniciarFAQ() {
  const itens = document.querySelectorAll('.faq__item');
  itens.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      itens.forEach((outro) => { if (outro !== item) outro.open = false; });
    });
  });
}

/* ---------- 7. Ano no rodapé ---------- */
function iniciarAno() {
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', () => {
  iniciarLinksWhatsApp();
  iniciarCabecalho();
  iniciarAnimacoes();
  iniciarFotos();
  iniciarCalculadora();
  iniciarFAQ();
  iniciarAno();
});
