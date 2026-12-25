"use client";

import { useEffect } from "react";

const SECOES = ".inicio > main > section:not(#topo), .inicio > footer";

/**
 * Efeito de entrada ao rolar: vale para todo elemento com data-efeito="texto" ou "foto".
 * Só esconde o que ainda está abaixo da tela, então sem JavaScript tudo aparece normalmente.
 */
export default function Efeitos() {
  // No celular as seções de baixo só são desenhadas perto da tela (globals.css).
  // Antes de saltar para uma delas, desenha tudo, para a página parar no lugar certo.
  useEffect(() => {
    const raiz = document.documentElement;
    const desenharTudo = () => raiz.setAttribute("data-inteira", "");
    const aoClicar = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest('a[href*="#"]')) desenharTudo();
    };
    if (window.location.hash.length > 1) {
      desenharTudo();
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
    document.addEventListener("click", aoClicar, true);
    return () => {
      document.removeEventListener("click", aoClicar, true);
      raiz.removeAttribute("data-inteira");
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          // Altura zero: a seção ainda não foi desenhada
          if (!e.isIntersecting && (e.boundingClientRect.top > 0 || e.boundingClientRect.height === 0)) continue;
          e.target.setAttribute("data-estado", "entrou");
          observador.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    // Mede tudo antes de mudar qualquer coisa, e mede a seção quando ela está abaixo da tela:
    // medir a foto obrigaria o celular a desenhar a seção inteira.
    const abaixo = new Set(
      [...document.querySelectorAll(SECOES)].filter((s) => s.getBoundingClientRect().top >= window.innerHeight),
    );
    const elementos = [...document.querySelectorAll("[data-efeito]")].filter((el) => {
      const secao = el.closest(SECOES);
      return (secao && abaixo.has(secao)) || el.getBoundingClientRect().top >= window.innerHeight;
    });
    elementos.forEach((el) => {
      el.setAttribute("data-estado", "espera");
      observador.observe(el);
    });
    return () => {
      observador.disconnect();
      document.querySelectorAll('[data-estado="espera"]').forEach((el) => el.removeAttribute("data-estado"));
    };
  }, []);
  return null;
}
