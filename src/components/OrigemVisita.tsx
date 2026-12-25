"use client";

import { useEffect } from "react";

/** Chave onde a origem da visita fica guardada enquanto a aba estiver aberta. */
const CHAVE_ORIGEM = "aruamar-origem";

/** Só aceita valores simples, como "post-google" ou "post-google-2". */
const limparOrigem = (valor: string | null): string | null => {
  if (!valor) return null;
  const limpo = valor.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
  return limpo || null;
};

/**
 * Lê o parâmetro ?origem= da URL de entrada (ex.: links dos posts do Google) e
 * guarda na sessão da aba, para não se perder ao navegar entre as páginas.
 * No clique em qualquer link de WhatsApp, acrescenta "(origem: …)" ao final da
 * mensagem, para a pousada saber de onde veio a conversa.
 * Não muda o visual nem o href renderizado: o ajuste acontece só no momento do clique.
 */
export default function OrigemVisita() {
  useEffect(() => {
    let origem: string | null = null;
    try {
      origem = limparOrigem(new URLSearchParams(window.location.search).get("origem"));
      if (origem) sessionStorage.setItem(CHAVE_ORIGEM, origem);
      else origem = limparOrigem(sessionStorage.getItem(CHAVE_ORIGEM));
    } catch {
      // sessionStorage indisponível (modo privado restrito): segue sem origem.
    }
    if (!origem) return;

    const aoClicar = (evento: MouseEvent) => {
      const alvo = evento.target;
      if (!(alvo instanceof Element)) return;
      const link = alvo.closest<HTMLAnchorElement>('a[href*="wa.me/5579981198298"]');
      if (!link) return;
      try {
        const url = new URL(link.href);
        const texto = url.searchParams.get("text") ?? "";
        if (texto.includes("(origem:")) return;
        const novoTexto = `${texto}${texto ? "\n\n" : ""}(origem: ${origem})`;
        // Mesmo formato do linkWhatsApp (encodeURIComponent: espaço vira %20, não "+").
        link.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(novoTexto)}`;
      } catch {
        // URL inesperada: mantém o link como está.
      }
    };

    // Fase de captura: roda antes da navegação, sem bloquear o clique nem a conversão.
    document.addEventListener("click", aoClicar, true);
    return () => document.removeEventListener("click", aoClicar, true);
  }, []);

  return null;
}
