"use client";

import Image from "next/image";
import Link from "next/link";
import { MENSAGEM_PADRAO, QUARTOS, caminhoQuarto, formatarPreco, linkWhatsApp } from "@/data/pousada";
import { calcularEstadia } from "@/data/tarifas";
import { situacaoDaEstadia, type SituacaoEstadia } from "@/lib/estadia";
import { diaMes, useEstadia, useNoNavegador } from "./EstadiaContext";
import QuadroPrecos from "./QuadroPrecos";
import { reportWhatsAppClick } from "@/lib/gtag";

/** Preço (ou situação) da suíte nas datas escolhidas e a linha pequena embaixo. */
function textoPreco(r: SituacaoEstadia): { valor: string; nota: string } {
  if (r.total !== null) {
    const vaga = r.vaga === "ultima" ? "Última suíte livre nessas datas" : r.vaga === "livre" ? "Tem vaga nessas datas" : "";
    return { valor: `R$ ${formatarPreco(r.total)}`, nota: vaga || r.calculo };
  }
  if (r.vaga === "lotado") return { valor: "Sem vaga", nota: "Nessas datas" };
  if (r.vaga === "consultando") return { valor: "—", nota: "Consultando vagas" };
  if (r.vaga === "minimo") return { valor: `Mínimo de ${r.minNoites} noites`, nota: r.nome ?? "Nessas datas" };
  return { valor: "Consulte o valor", nota: "Data ainda sem preço no site" };
}

export default function Acomodacoes() {
  const { checkin, checkout, cotacaoPara } = useEstadia();
  const noNavegador = useNoNavegador();

  const noites = Math.max(Math.round((Date.parse(checkout) - Date.parse(checkin)) / 864e5), 0) || 0;
  const txtNoites = `${noites} ${noites === 1 ? "noite" : "noites"}`;
  const periodo = `${diaMes(checkin)} a ${diaMes(checkout)}`;

  return (
    <>
      <section id="suites" className="suites">
        <div className="cabecalho-secao">
          <h2 className="titulo titulo-secao">Suítes para 1 a 4 pessoas</h2>
          <p className="texto-secao">
            Todas com banheiro privativo, ar-condicionado e mesa. Os preços são das datas do simulador
            {noNavegador ? `, ${periodo} (${txtNoites}),` : ""} sem café, e mudam em feriados e datas especiais.{" "}
            <a href="#reservar" className="link-texto">
              Mudar datas
            </a>
          </p>
        </div>

        <div className="suites-grade">
          {QUARTOS.map((quarto) => {
            const situacao = situacaoDaEstadia(
              calcularEstadia(checkin, checkout, quarto.capacidade),
              cotacaoPara(quarto.capacidade),
              noites,
            );
            const lotado = situacao.vaga === "lotado";
            const temVaga = situacao.vaga === "livre" || situacao.vaga === "ultima";
            const { valor, nota } = textoPreco(situacao);
            const mensagem =
              `${MENSAGEM_PADRAO}\n\nTenho interesse na Suíte ${quarto.nome} (${quarto.pessoas}), de ${periodo} (${txtNoites}).` +
              (lotado
                ? " O site mostra que não há vaga nessas datas. Abriu alguma vaga?"
                : situacao.total !== null
                  ? ` ${temVaga ? "O site mostra vaga por" : "Valor no site:"} R$ ${formatarPreco(situacao.total)}.`
                  : "");
            return (
              <article key={quarto.id} className="suite">
                <Link href={caminhoQuarto(quarto.id)} className="foto suite-foto" data-efeito="foto" tabIndex={-1} aria-hidden="true">
                  <Image
                    src={quarto.foto.src ?? ""}
                    alt={quarto.foto.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1040px) 50vw, 25vw"
                  />
                </Link>
                <h3 className="titulo">
                  <Link href={caminhoQuarto(quarto.id)}>Suíte {quarto.nome}</Link>
                </h3>
                <p className="suite-camas">
                  {quarto.pessoas}, {quarto.camas}
                </p>
                <p className="suite-preco" aria-live="polite">
                  <span className="num">{noNavegador ? valor : "—"}</span>
                  <span className="num">{noNavegador ? nota : "Calculando"}</span>
                </p>
                <div className="suite-acoes">
                  <a
                    href={linkWhatsApp(undefined, mensagem)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={reportWhatsAppClick}
                    className="botao botao-linha"
                    aria-label={`${lotado ? "Perguntar sobre" : "Reservar"} a Suíte ${quarto.nome} pelo WhatsApp`}
                    suppressHydrationWarning
                  >
                    {lotado ? "Perguntar" : "Reservar"}
                  </a>
                  <Link href={caminhoQuarto(quarto.id)} className="link-texto" aria-label={`Ver detalhes da Suíte ${quarto.nome}`}>
                    Ver detalhes
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="faixa-precos">
        <div>
          <QuadroPrecos />
        </div>
      </section>
    </>
  );
}
