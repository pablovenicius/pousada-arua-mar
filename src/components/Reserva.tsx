import { CONTATO, MENSAGEM_PADRAO, linkWhatsApp } from "@/data/pousada";
import IconInstagram from "./IconInstagram";
import IconWhatsApp from "./IconWhatsApp";
import LinkWhatsApp from "./LinkWhatsApp";

export default function Reserva() {
  return (
    <section id="contato" className="contato">
      <div className="cabecalho-secao">
        <h2 className="titulo titulo-secao">Fale com a recepção pelo WhatsApp</h2>
        <p className="texto-secao">
          A recepção funciona 24 horas. Mande as datas e o número de pessoas e confirmamos a disponibilidade e o valor.
        </p>
        <div className="contato-acoes">
          <LinkWhatsApp href={linkWhatsApp(undefined, MENSAGEM_PADRAO)} target="_blank" rel="noopener noreferrer" className="botao botao-primario">
            <IconWhatsApp size={18} />
            Chamar no WhatsApp
          </LinkWhatsApp>
          <a href={`mailto:${CONTATO.email}`} className="botao botao-linha">
            Enviar e-mail
          </a>
        </div>
        <a
          href={CONTATO.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="link-nav contato-instagram"
          aria-label={`Instagram da Pousada Aruamar (${CONTATO.instagramUsuario})`}
        >
          <IconInstagram size={18} />
          {CONTATO.instagramUsuario}
        </a>
      </div>
    </section>
  );
}
