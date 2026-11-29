import Image from "next/image";
import Link from "next/link";
import { CONTATO, FOTO_HERO, MENSAGEM_PADRAO, linkWhatsApp } from "@/data/pousada";
import BarraReserva from "./BarraReserva";
import IconWhatsApp from "./IconWhatsApp";
import LinkWhatsApp from "./LinkWhatsApp";

export default function Hero() {
  return (
    <section
      id="topo"
      className="hero"
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "clamp(40px, 6vw, 72px) clamp(16px, 4vw, 32px) 0",
        display: "flex",
        flexDirection: "column",
        gap: 40,
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "40px clamp(40px, 5vw, 64px)", alignItems: "center" }}>
        <div className="hero-texto" style={{ flex: "1 1 400px", minWidth: 0, display: "flex", flexDirection: "column", gap: 24 }}>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 500, color: "var(--coral-texto)" }}>Bairro Aruana, Aracaju</p>

          <h1
            className="titulo"
            style={{
              margin: 0,
              fontSize: "clamp(40px, 5.2vw, 64px)",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "var(--noite)",
            }}
          >
            Pousada a 400 metros da praia de Aruana
          </h1>

          <p style={{ margin: 0, maxWidth: "36rem", fontSize: 18, lineHeight: "28px", color: "var(--texto-2)" }}>
            O mar acorda você, o resto a gente cuida. Suítes para 1 a 4 pessoas, recepção 24 horas e café da manhã
            à parte. Reserva direto pelo WhatsApp.
          </p>

          <div className="hero-acoes" style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link href="/#reservar" className="botao botao-primario" style={{ minHeight: 48 }}>
              Simular minha estadia
            </Link>
            <LinkWhatsApp
              href={linkWhatsApp(undefined, MENSAGEM_PADRAO)}
              target="_blank"
              rel="noopener noreferrer"
              className="botao botao-secundario"
              style={{ minHeight: 48 }}
            >
              <IconWhatsApp size={18} color="var(--verde-whats)" />
              <span className="num">{CONTATO.telefone}</span>
            </LinkWhatsApp>
          </div>
        </div>

        <div
          className="hero-foto"
          style={{
            flex: "1 1 520px",
            minWidth: 0,
            position: "relative",
            height: "clamp(320px, 40vw, 520px)",
            borderRadius: "var(--raio-painel)",
            overflow: "hidden",
            background: "var(--elevado)",
          }}
        >
          {FOTO_HERO.src && (
            <Image
              src={FOTO_HERO.src}
              alt={FOTO_HERO.alt}
              fill
              priority
              sizes="(max-width: 960px) 100vw, 620px"
              style={{ objectFit: "cover", objectPosition: "center 40%" }}
            />
          )}
        </div>
      </div>

      <BarraReserva />
    </section>
  );
}
