"use client";

import { useEffect } from "react";

/**
 * Efeito de entrada ao rolar: vale para todo elemento com data-efeito="texto" ou "foto".
 * Só esconde o que ainda está abaixo da tela, então sem JavaScript tudo aparece normalmente.
 */
export default function Efeitos() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
          e.target.setAttribute("data-estado", "entrou");
          observador.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll("[data-efeito]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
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
