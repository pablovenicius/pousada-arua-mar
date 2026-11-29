import { ARREDORES, CONTATO } from "@/data/pousada";
import type { Arredor } from "@/types/pousada";
import Icone, { type NomeIcone } from "./Icones";
import Onda from "./Onda";

/** Mapa do Google incorporado na página, centrado no endereço da pousada. */
const MAPA_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(
  "Pousada Aruamar, Rua Evaldo Campos Junior, 564, Aruana, Aracaju - SE",
)}&z=16&output=embed`;

function ListaDistancias({ titulo, icone, itens }: { titulo: string; icone: NomeIcone; itens: Arredor[] }) {
  return (
    <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: 8 }}>
      <h3 style={{ margin: 0, display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, color: "var(--noite)" }}>
        <span style={{ color: "var(--azul)", display: "inline-flex" }}>
          <Icone nome={icone} />
        </span>
        {titulo}
      </h3>
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {itens.map((item) => (
          <li
            key={item.lugar}
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 16,
              minHeight: 44,
              alignItems: "center",
              borderBottom: "1px solid var(--linha)",
              fontSize: 15,
            }}
          >
            <span>{item.lugar}</span>
            <span className="num" style={{ color: "var(--azul)", fontWeight: 500 }}>
              {item.rotulo ?? `${item.minutos} min`}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Localizacao() {
  return (
    <section
      id="localizacao"
      className="secao"
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "clamp(80px, 10vw, 112px) clamp(16px, 4vw, 32px) 0",
        display: "flex",
        flexWrap: "wrap",
        gap: "32px clamp(40px, 5vw, 64px)",
        alignItems: "center",
      }}
    >
      <div style={{ flex: "1 1 440px", minWidth: 0, display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Onda />
          <h2 className="titulo" style={{ margin: 0, fontSize: "clamp(32px, 3.6vw, 44px)", lineHeight: 1.1, letterSpacing: "-0.01em", color: "var(--noite)" }}>
            No bairro Aruana, perto de tudo
          </h2>
          <p style={{ margin: 0, fontSize: 17, lineHeight: "28px", color: "var(--texto-2)" }}>
            Uma rua residencial e tranquila, a 400 metros da praia e perto do shopping, do food park e das padarias
            do bairro.
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 40px" }}>
          <ListaDistancias titulo="A pé" icone="pe" itens={ARREDORES.filter((a) => a.tipo === "a-pe")} />
          <ListaDistancias titulo="De carro" icone="carro" itens={ARREDORES.filter((a) => a.tipo === "carro")} />
        </div>

        <address style={{ display: "flex", alignItems: "flex-start", gap: 10, fontStyle: "normal", fontSize: 15, lineHeight: "24px", color: "var(--texto-2)" }}>
          <span style={{ color: "var(--coral)", display: "inline-flex", marginTop: 3 }}>
            <Icone nome="pin" />
          </span>
          <span>
            {CONTATO.endereco[0]}
            <br />
            {CONTATO.endereco[1]}
          </span>
        </address>
      </div>

      {/* Mapa */}
      <div
        style={{
          flex: "1 1 440px",
          minWidth: 0,
          height: "clamp(320px, 36vw, 460px)",
          borderRadius: "var(--raio-painel)",
          overflow: "hidden",
          background: "var(--elevado)",
          border: "1px solid var(--linha)",
        }}
      >
        <iframe
          src={MAPA_EMBED}
          title="Mapa com a localização da Pousada Aruamar"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ width: "100%", height: "100%", border: 0, display: "block" }}
          allowFullScreen
        />
      </div>
    </section>
  );
}
