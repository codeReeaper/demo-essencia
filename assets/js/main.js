// ============================================================
// STUDIO ESSÊNCIA — scripts da página (demonstração)
// 1) Menu mobile (abrir/fechar)
// 2) Animação leve de entrada ao rolar a página
// ============================================================

// Marca que o JavaScript está ativo: só então o CSS esconde
// os elementos .revelar para animar a entrada (sem JS, nada some).
document.documentElement.classList.add('js');

// ---------- 1. Menu mobile ----------
const botaoMenu = document.querySelector('.menu-botao');
const menu = document.querySelector('.menu');

if (botaoMenu && menu) {
  botaoMenu.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    botaoMenu.setAttribute('aria-expanded', aberto);
    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });

  // Fecha o menu ao clicar em qualquer link dele
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('aberto');
      botaoMenu.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---------- 2. Animação de entrada ----------
// Observa os elementos .revelar e adiciona .visivel quando
// eles entram na tela, um de cada vez.
const elementos = document.querySelectorAll('.revelar');

if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visivel');
        observador.unobserve(entrada.target); // anima só uma vez
      }
    });
  }, { threshold: 0.12 });

  elementos.forEach((el) => observador.observe(el));
} else {
  // Navegador antigo: mostra tudo direto, sem animação
  elementos.forEach((el) => el.classList.add('visivel'));
}
