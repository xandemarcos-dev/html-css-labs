/* ============================================================
   TOUR VIRTUAL — UTFPR GUARAPUAVA
   Interatividade progressiva: a página funciona mesmo sem JS.

   1. Tema claro/escuro      3. Revelação ao rolar
   2. Ano automático         4. Navbar com destaque ao rolar
============================================================ */

"use strict";

/* ------------------------------------------------------------
   1. TEMA CLARO / ESCURO
   O tema inicial já foi definido pelo script anti-flash no
   <head>. Aqui apenas tratamos o clique no botão e mantemos
   o rótulo de acessibilidade atualizado.
------------------------------------------------------------ */
const html    = document.documentElement;
const btnTema = document.getElementById("theme-toggle");

/** Atualiza o rótulo e o estado acessível do botão de tema. */
function atualizarRotuloTema() {
  const escuro = html.dataset.theme === "dark";
  btnTema.setAttribute("aria-label", escuro ? "Ativar tema claro" : "Ativar tema escuro");
  btnTema.setAttribute("aria-pressed", String(escuro));
}

if (btnTema) {
  atualizarRotuloTema();

  btnTema.addEventListener("click", () => {
    const novoTema = html.dataset.theme === "dark" ? "light" : "dark";
    html.dataset.theme = novoTema;

    // Guarda a preferência para as próximas visitas.
    try {
      localStorage.setItem("tema", novoTema);
    } catch (e) {
      /* armazenamento indisponível: segue sem persistir */
    }
    atualizarRotuloTema();
  });
}

/* ------------------------------------------------------------
   2. ANO ATUAL NO RODAPÉ
------------------------------------------------------------ */
const ano = document.getElementById("ano");
if (ano) {
  ano.textContent = new Date().getFullYear();
}

/* ------------------------------------------------------------
   3. REVELAÇÃO DOS ELEMENTOS AO ROLAR
   Elementos com a classe .reveal ganham .is-visible quando
   entram na tela. O IntersectionObserver é mais eficiente que
   escutar o evento "scroll".
------------------------------------------------------------ */
const elementosReveal = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entradas, obs) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("is-visible");
        obs.unobserve(entrada.target);          // anima apenas uma vez
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -8% 0px"               // dispara um pouco antes
  });

  elementosReveal.forEach((el) => observador.observe(el));
} else {
  // Sem suporte: mostra tudo imediatamente.
  elementosReveal.forEach((el) => el.classList.add("is-visible"));
}

/* ------------------------------------------------------------
   4. NAVBAR COM DESTAQUE AO ROLAR
   A leitura de scrollY é agrupada em requestAnimationFrame
   para não pesar durante a rolagem (performance).
------------------------------------------------------------ */
const nav = document.getElementById("nav");
let aguardandoFrame = false;

function atualizarNav() {
  nav.classList.toggle("is-scrolled", window.scrollY > 24);
  aguardandoFrame = false;
}

function aoRolar() {
  if (!aguardandoFrame) {
    requestAnimationFrame(atualizarNav);
    aguardandoFrame = true;
  }
}

if (nav) {
  atualizarNav();                                         // estado inicial
  window.addEventListener("scroll", aoRolar, { passive: true });
}
