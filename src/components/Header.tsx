"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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

  // Na página inicial, o menu fica transparente sobre o vídeo até a pessoa rolar
  const naInicial = usePathname() === "/";
  const [rolou, setRolou] = useState(false);
  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 80);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);
  const sobreVideo = naInicial && !rolou && !menuAberto;

  return (
    <header className="topo-site" data-sobre-video={sobreVideo}>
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
        <Link prefetch={false} href="/#reservar" style={{ color: "var(--coral)", fontWeight: 500, textDecoration: "underline", textUnderlineOffset: 3, padding: "4px 0" }}>
          Simular preço
        </Link>
      </p>

      <div className="topo-linha">
        <div className="topo-lado">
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
          <nav className="nav-desktop" aria-label="Seções">
            {LINKS_NAV.map((link) => (
              <Link prefetch={false} key={link.href} className="link-nav" href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <Link prefetch={false} href="/#topo" onClick={fecharMenu} className="topo-marca">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-aruamar.jpg" alt="" width={36} height={36} />
          <span>Pousada Aruamar</span>
        </Link>

        <div className="topo-lado topo-direita">
          <a
            href={CONTATO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram da Pousada Aruamar (${CONTATO.instagramUsuario})`}
            title={CONTATO.instagramUsuario}
            className="link-nav so-desktop topo-instagram"
          >
            <IconInstagram size={18} />
          </a>
          <Link prefetch={false} href="/#reservar" onClick={fecharMenu} className="botao botao-primario botao-pequeno">
            Reservar
          </Link>
        </div>
      </div>

      {/* Menu suspenso do celular */}
      <nav id="nav-mobile" className="nav-mobile" data-aberto={menuAberto} aria-label="Menu">
        {LINKS_NAV.map((link) => (
          <Link prefetch={false} key={link.href} className="link-nav-mobile" href={link.href} onClick={fecharMenu}>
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
