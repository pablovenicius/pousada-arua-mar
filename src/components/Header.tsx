"use client";

import { useState } from "react";
import Link from "next/link";
import { CONTATO, MENSAGEM_PADRAO, linkWhatsApp } from "@/data/pousada";
import IconInstagram from "./IconInstagram";
import IconWhatsApp from "./IconWhatsApp";
import { reportWhatsAppClick } from "@/lib/gtag";

const LINKS_NAV = [
  { href: "/#suites", label: "Suítes" },
  { href: "/#precos", label: "Preços" },
  { href: "/#pousada", label: "A pousada" },
  { href: "/#localizacao", label: "Localização" },
  { href: "/#contato", label: "Contato" },
];

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);
  const fecharMenu = () => setMenuAberto(false);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        background: "rgba(251,248,243,0.94)",
        backdropFilter: "saturate(1.4) blur(12px)",
        WebkitBackdropFilter: "saturate(1.4) blur(12px)",
        borderBottom: "1px solid var(--linha)",
      }}
    >
      {/* Aviso de preço por data — aparece em todas as páginas */}
      <p
        role="note"
        style={{
          margin: 0,
          padding: "8px 16px",
          background: "var(--noite)",
          color: "#ffffff",
          fontSize: 13,
          lineHeight: "20px",
          textAlign: "center",
        }}
      >
        <span className="so-desktop">A diária muda conforme a data: baixa temporada, alta temporada e feriados. </span>
        <span className="so-celular">A diária muda conforme a data. </span>
        <Link href="/#reservar" style={{ color: "var(--coral)", fontWeight: 500, textDecoration: "underline", textUnderlineOffset: 3, padding: "4px 0" }}>
          Simular preço
        </Link>
      </p>

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          height: 60,
          display: "flex",
          alignItems: "center",
          gap: 32,
          padding: "0 clamp(16px, 4vw, 32px)",
        }}
      >
        <Link href="/#topo" onClick={fecharMenu} style={{ display: "flex", alignItems: "center", gap: 12, color: "var(--texto)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-aruamar.jpg"
            alt=""
            width={36}
            height={36}
            style={{ borderRadius: "50%", objectFit: "cover" }}
          />
          <span style={{ fontSize: 17, fontWeight: 600, lineHeight: 1 }}>Pousada Aruamar</span>
        </Link>

        {/* Navegação — visível no PC, escondida no celular (ver globals.css) */}
        <nav
          className="nav-desktop"
          aria-label="Seções"
          style={{ display: "flex", gap: 24, marginLeft: "auto", fontSize: 15 }}
        >
          {LINKS_NAV.map((link) => (
            <Link key={link.href} className="link-nav" href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: "auto" }}>
          <a
            href={CONTATO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram da Pousada Aruamar (${CONTATO.instagramUsuario})`}
            title={CONTATO.instagramUsuario}
            className="link-nav"
            style={{ width: 40, height: 40, display: "inline-flex", alignItems: "center", justifyContent: "center" }}
          >
            <IconInstagram size={18} />
          </a>

          <Link href="/#reservar" className="botao botao-primario botao-pequeno so-desktop">
            Reservar
          </Link>

          {/* Botão do menu — só aparece no celular (ver globals.css) */}
          <button
            type="button"
            className="btn-hamburguer"
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuAberto}
            aria-controls="nav-mobile"
            onClick={() => setMenuAberto((aberto) => !aberto)}
          >
            <span className="icone-hamburguer" data-aberto={menuAberto}>
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {/* Menu suspenso do celular */}
      <nav id="nav-mobile" className="nav-mobile" data-aberto={menuAberto} aria-label="Menu">
        {LINKS_NAV.map((link) => (
          <Link key={link.href} className="link-nav-mobile" href={link.href} onClick={fecharMenu}>
            {link.label}
          </Link>
        ))}
        <a
          href={CONTATO.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="link-nav-mobile"
          onClick={fecharMenu}
        >
          <IconInstagram size={18} />
          {CONTATO.instagramUsuario}
        </a>
        <a
          href={linkWhatsApp(undefined, MENSAGEM_PADRAO)}
          target="_blank"
          rel="noopener noreferrer"
          className="botao botao-primario"
          style={{ marginTop: 16 }}
          onClick={() => {
            reportWhatsAppClick();
            fecharMenu();
          }}
        >
          <IconWhatsApp size={18} />
          Reservar pelo WhatsApp
        </a>
      </nav>
    </header>
  );
}
