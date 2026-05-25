/**
 * Flip dos cartões via clique e teclado.
 *
 * Por que clique e não hover: em touch screens, hover é ambíguo —
 * alguns navegadores simulam, outros travam o estado no primeiro
 * toque. Clique/tap é determinístico em todas as plataformas.
 *
 * Por que aria-pressed: o cartão tem comportamento de toggle (dois
 * estados estáveis), então é semanticamente um botão de pressão.
 * Sem sincronizar aria-pressed com a classe visual, leitores de
 * tela informariam estado errado ao usuário.
 */

const FLIPPED_CLASS = 'gallery__card--flipped';
const flipCards = document.querySelectorAll('[data-flip]');

const toggleFlip = (card) => {
  const isFlipped = card.classList.toggle(FLIPPED_CLASS);
  card.setAttribute('aria-pressed', String(isFlipped));
};

flipCards.forEach((card) => {
  card.addEventListener('click', () => toggleFlip(card));

  card.addEventListener('keydown', (event) => {
    // Enter e Espaço são as teclas de ativação esperadas para role=button.
    // preventDefault no Espaço evita o scroll-page padrão do navegador.
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleFlip(card);
    }
  });
});
