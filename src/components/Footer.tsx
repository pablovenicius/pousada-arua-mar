import type { CSSProperties } from "react";
import Link from "next/link";
import { CONTATO, MENSAGEM_PADRAO, linkWhatsApp } from "@/data/pousada";
import DevCredit from "./DevCredit";
import IconInstagram from "./IconInstagram";
import LinkWhatsApp from "./LinkWhatsApp";

const rotulo: CSSProperties = { margin: "0 0 4px", fontSize: 14, fontWeight: 600, color: "#ffffff" };
const coluna: CSSProperties = { flex: "1 1 200px", display: "flex", flexDirection: "column", gap: 8, fontSize: 14, lineHeight: "22px" };
const link: CSSProperties = { color: "#dce5f2" };

export default function Footer() {
  return (
    <footer style={{ background: "#0b2340", color: "var(--noite-texto)", padding: "56px clamp(16px, 4vw, 32px) 32px" }}>
      <div style={{ maxWidth: 1136, margin: "0 auto", display: "flex", flexDirection: "column", gap: 40 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 32, justifyContent: "space-between" }}>
          <div style={{ ...coluna, flex: "1 1 260px", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-aruamar.jpg" alt="" width={40} height={40} style={{ borderRadius: "50%", objectFit: "cover" }} />
              <span style={{ fontSize: 17, fontWeight: 600, color: "#ffffff" }}>Pousada Aruamar</span>
            </div>
            <p style={{ margin: 0, maxWidth: "22rem" }}>Casa de hóspedes no bairro Aruana, a 400 metros da praia de Aracaju</p>
          </div>
          <div style={coluna}>
            <p style={rotulo}>Contato</p>
            <LinkWhatsApp href={linkWhatsApp(undefined, MENSAGEM_PADRAO)} target="_blank" rel="noopener noreferrer" style={link} className="num">
              {CONTATO.telefone}
            </LinkWhatsApp>
            <a href={`mailto:${CONTATO.email}`} style={link}>
              {CONTATO.email}
            </a>
            <a
              href={CONTATO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram da Pousada Aruamar (${CONTATO.instagramUsuario})`}
              style={{ ...link, display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              <IconInstagram size={16} />
              {CONTATO.instagramUsuario}
            </a>
          </div>
          <div style={coluna}>
            <p style={rotulo}>Hospedagem</p>
            <span>{CONTATO.checkIn}</span>
            <span>{CONTATO.checkOut}</span>
            <span>Recepção 24 horas</span>
          </div>
          <div style={coluna}>
            <p style={rotulo}>Endereço</p>
            <span>{CONTATO.endereco[0]}</span>
            <span>{CONTATO.endereco[1]}</span>
            <Link prefetch={false} href="/#localizacao" style={{ ...link, textDecoration: "underline", textUnderlineOffset: 3 }}>
              Ver no mapa
            </Link>
          </div>
        </div>
        <div
          style={{
            paddingTop: 24,
            borderTop: "1px solid rgba(255,255,255,0.12)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 12,
            fontSize: 13,
          }}
        >
          <span>© {new Date().getFullYear()} Pousada Aruamar</span>
          <Link href="/politica-de-cancelamento" style={{ ...link, textDecoration: "underline", textUnderlineOffset: 3 }}>
            Política de cancelamento
          </Link>
          <Link href="/politica-de-privacidade" style={{ ...link, textDecoration: "underline", textUnderlineOffset: 3 }}>
            Política de privacidade
          </Link>
          <span>A diária muda conforme a data. Café da manhã à parte</span>
        </div>
        <DevCredit />
      </div>
    </footer>
  );
}
