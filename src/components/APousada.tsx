"use client";

import { useRef } from "react";
import { CAFE_DA_MANHA, GALERIA, formatarPreco } from "@/data/pousada";
import Icone, { type NomeIcone } from "./Icones";
import Onda from "./Onda";

const PASSO = 440; // quanto cada clique nas setas rola a galeria (px)

/** Margem que alinha a primeira foto com a coluna de conteúdo (1200px centralizado). */
const MARGEM = "max(clamp(16px, 4vw, 32px), calc((100vw - 1200px) / 2 + 32px))";

const COMODIDADES: { texto: string; icone: NomeIcone }[] = [
  { texto: "Ar-condicionado em todas as suítes", icone: "neve" },
  { texto: "Wi-Fi de fibra", icone: "wifi" },
  { texto: "Estacionamento gratuito", icone: "carro" },
  { texto: `Café da manhã à parte, R$ ${formatarPreco(CAFE_DA_MANHA)} por pessoa`, icone: "cafe" },
];

const botaoSeta = {
  width: 44,
  height: 44,
  borderRadius: "var(--raio-controle)",
  border: "1px solid var(--linha-forte)",
  background: "var(--cartao)",
  color: "var(--texto)",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
} as const;

export default function APousada() {
  const galeria = useRef<HTMLDivElement>(null);
  const rolar = (direcao: 1 | -1) => galeria.current?.scrollBy({ left: direcao * PASSO, behavior: "smooth" });

  return (
    <section id="pousada" className="secao" style={{ padding: "clamp(80px, 10vw, 112px) 0 0" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 clamp(16px, 4vw, 32px)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 640 }}>
          <Onda />
          <h2 className="titulo" style={{ margin: 0, fontSize: "clamp(32px, 3.6vw, 44px)", lineHeight: 1.1, letterSpacing: "-0.01em", color: "var(--noite)" }}>
            Uma pousada tranquila numa rua residencial
          </h2>
          <p style={{ margin: 0, fontSize: 17, lineHeight: "28px", color: "var(--texto-2)" }}>
            Acomodações aconchegantes, jardim interno e a praia a 400 metros, a pé
            <span className="so-celular">. Arraste as fotos para o lado</span>
          </p>
        </div>
        <div className="so-desktop" style={{ display: "flex", gap: 8 }}>
          <button type="button" aria-label="Fotos anteriores" onClick={() => rolar(-1)} style={botaoSeta}>
            <Icone nome="voltar" />
          </button>
          <button type="button" aria-label="Próximas fotos" onClick={() => rolar(1)} style={botaoSeta}>
            <Icone nome="avancar" />
          </button>
        </div>
      </div>

      <div
        ref={galeria}
        className="galeria"
        role="region"
        aria-label="Galeria de fotos da pousada"
        tabIndex={0}
        style={{
          marginTop: 32,
          display: "flex",
          gap: 16,
          overflowX: "auto",
          padding: `0 ${MARGEM} 4px`,
          scrollPaddingLeft: MARGEM,
        }}
      >
        {GALERIA.map((foto) => (
          <figure key={foto.legenda} style={{ flex: "0 0 auto", width: `min(${foto.largura}px, 80vw)`, margin: 0 }}>
            <div
              style={{
                height: "clamp(260px, 30vw, 360px)",
                borderRadius: "var(--raio-cartao)",
                overflow: "hidden",
                background: "var(--elevado)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={foto.src}
                alt={foto.alt}
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
            <figcaption style={{ marginTop: 12, fontSize: 14, color: "var(--texto-2)" }}>{foto.legenda}</figcaption>
          </figure>
        ))}
      </div>

      <ul
        style={{
          listStyle: "none",
          maxWidth: 1200,
          margin: "40px auto 0",
          padding: "0 clamp(16px, 4vw, 32px)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "12px 24px",
        }}
      >
        {COMODIDADES.map((c) => (
          <li key={c.texto} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15, color: "var(--texto)" }}>
            <span style={{ color: "var(--azul)", display: "inline-flex" }}>
              <Icone nome={c.icone} />
            </span>
            {c.texto}
          </li>
        ))}
      </ul>
    </section>
  );
}
