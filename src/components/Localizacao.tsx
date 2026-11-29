import Image from "next/image";
import { ARREDORES, CONTATO, FOTO_LOCALIZACAO } from "@/data/pousada";
import type { Arredor } from "@/types/pousada";
import Icone, { type NomeIcone } from "./Icones";
import Onda from "./Onda";

function ListaDistancias({ titulo, icone, itens }: { titulo: string; icone: NomeIcone; itens: Arredor[] }) {
  return (
    <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: 8 }}>
      <h3 style={{ margin: 0, display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600 }}>
        <span style={{ color: "var(--texto-3)", display: "inline-flex" }}>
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
            <span className="num" style={{ color: "var(--texto-2)" }}>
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
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "clamp(80px, 10vw, 112px) clamp(20px, 4vw, 32px) 0",
        display: "flex",
        flexWrap: "wrap",
        gap: "40px clamp(40px, 5vw, 64px)",
        alignItems: "center",
      }}
    >
      <div style={{ flex: "1 1 400px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ position: "relative", borderRadius: "var(--raio-painel)", overflow: "hidden", height: "clamp(300px, 34vw, 440px)", background: "var(--elevado)" }}>
          {FOTO_LOCALIZACAO.src && (
            <Image
              src={FOTO_LOCALIZACAO.src}
              alt={FOTO_LOCALIZACAO.alt}
              fill
              sizes="(max-width: 960px) 100vw, 560px"
              style={{ objectFit: "cover", objectPosition: "center 92%" }}
            />
          )}
        </div>
      </div>

      <div style={{ flex: "1 1 440px", minWidth: 0, display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Onda />
          <h2 className="titulo" style={{ margin: 0, fontSize: "clamp(32px, 3.6vw, 44px)", lineHeight: 1.1, letterSpacing: "-0.01em" }}>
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

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <address style={{ fontStyle: "normal", fontSize: 15, lineHeight: "24px", color: "var(--texto-2)" }}>
            {CONTATO.endereco[0]}
            <br />
            {CONTATO.endereco[1]}
          </address>
          <a href={CONTATO.mapa} target="_blank" rel="noopener noreferrer" className="botao botao-secundario">
            <Icone nome="pin" />
            Abrir no Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
