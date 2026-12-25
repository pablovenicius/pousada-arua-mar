import Link from "next/link";
import { MENSAGEM_PADRAO, linkWhatsApp } from "@/data/pousada";
import BarraReserva from "./BarraReserva";
import IconWhatsApp from "./IconWhatsApp";
import LinkWhatsApp from "./LinkWhatsApp";
import VideoAbertura from "./VideoAbertura";

export default function Hero() {
  return (
    <section id="topo" className="abertura">
      <div className="abertura-tela">
        <VideoAbertura />
        <div className="abertura-texto">
          <h1 className="titulo">Pousada a 400 metros da praia de Aruana</h1>
          <p>O mar acorda você, o resto a gente cuida.</p>
          <div className="abertura-acoes">
            <Link prefetch={false} href="/#reservar" className="botao abertura-botao">
              Simular minha estadia
            </Link>
            <LinkWhatsApp
              href={linkWhatsApp(undefined, MENSAGEM_PADRAO)}
              target="_blank"
              rel="noopener noreferrer"
              className="botao abertura-botao-linha"
            >
              <IconWhatsApp size={18} />
              WhatsApp
            </LinkWhatsApp>
          </div>
        </div>
      </div>
      <div className="abertura-reserva">
        <BarraReserva />
      </div>
    </section>
  );
}
