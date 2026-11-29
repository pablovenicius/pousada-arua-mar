import { CONTATO, MENSAGEM_PADRAO, linkWhatsApp } from "@/data/pousada";
import IconInstagram from "./IconInstagram";
import IconWhatsApp from "./IconWhatsApp";
import LinkWhatsApp from "./LinkWhatsApp";
import Onda from "./Onda";

export default function Reserva() {
  return (
    <section id="contato" className="secao" style={{ maxWidth: 1200, margin: "0 auto", padding: "clamp(80px, 10vw, 112px) clamp(16px, 4vw, 32px)" }}>
      <div
        style={{
          background: "var(--coral-suave)",
          borderRadius: "var(--raio-painel)",
          padding: "clamp(28px, 5vw, 56px)",
          display: "flex",
          flexWrap: "wrap",
          gap: 32,
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: 16 }}>
          <Onda cor="var(--coral-texto)" />
          <h2 className="titulo" style={{ margin: 0, fontSize: "clamp(32px, 3.6vw, 44px)", lineHeight: 1.1, letterSpacing: "-0.01em", color: "var(--noite)" }}>
            Fale com a recepção pelo WhatsApp
          </h2>
          <p style={{ margin: 0, fontSize: 17, lineHeight: "28px", color: "#5a3a22", maxWidth: "36rem" }}>
            A recepção funciona 24 horas. Mande as datas e o número de pessoas e confirmamos a disponibilidade e o
            valor.
          </p>
        </div>
        <div style={{ flex: "0 1 auto", minWidth: "min(100%, 280px)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 16 }}>
          <div className="bloco-acoes" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <LinkWhatsApp
              href={linkWhatsApp(undefined, MENSAGEM_PADRAO)}
              target="_blank"
              rel="noopener noreferrer"
              className="botao botao-primario"
              style={{ minHeight: 48 }}
            >
              <IconWhatsApp size={18} />
              Chamar no WhatsApp
            </LinkWhatsApp>
            <a href={`mailto:${CONTATO.email}`} className="botao botao-secundario" style={{ minHeight: 48 }}>
              Enviar e-mail
            </a>
          </div>
          <a
            href={CONTATO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="link-nav"
            aria-label={`Instagram da Pousada Aruamar (${CONTATO.instagramUsuario})`}
            style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 44, fontSize: 15 }}
          >
            <IconInstagram size={18} />
            {CONTATO.instagramUsuario}
          </a>
        </div>
      </div>
    </section>
  );
}
