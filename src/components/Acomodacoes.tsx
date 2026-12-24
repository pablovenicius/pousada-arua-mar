"use client";

import Image from "next/image";
import Link from "next/link";
import { MENSAGEM_PADRAO, QUARTOS, caminhoQuarto, formatarPreco, linkWhatsApp } from "@/data/pousada";
import { calcularEstadia } from "@/data/tarifas";
import { situacaoDaEstadia, type SituacaoEstadia } from "@/lib/estadia";
import { diaMes, useEstadia, useNoNavegador } from "./EstadiaContext";
import Icone from "./Icones";
import Onda from "./Onda";
import QuadroPrecos from "./QuadroPrecos";
import { reportWhatsAppClick } from "@/lib/gtag";

const celula = { padding: "14px 20px", textAlign: "left" as const, verticalAlign: "top" as const };

/** Preço curto da suíte nas datas escolhidas, para a lista. */
function precoCurto(r: SituacaoEstadia): string {
  if (r.vaga === "lotado") return "Sem vaga";
  if (r.total !== null) return `R$ ${formatarPreco(r.total)}`;
  if (r.vaga === "consultando") return "—";
  if (r.vaga === "minimo") return `Mín. ${r.minNoites} noites`;
  return "Consultar";
}

export default function Acomodacoes() {
  const { checkin, checkout, hospedes, setHospedes, cotacaoPara } = useEstadia();
  const noNavegador = useNoNavegador();

  // A suíte em destaque acompanha o número de hóspedes do simulador (1 a 4).
  const indice = Math.min(Math.max(hospedes, 1), QUARTOS.length) - 1;
  const atual = QUARTOS[indice];

  const noites = Math.max(Math.round((Date.parse(checkout) - Date.parse(checkin)) / 864e5), 0) || 0;
  const txtNoites = `${noites} ${noites === 1 ? "noite" : "noites"}`;
  const periodo = `${diaMes(checkin)} a ${diaMes(checkout)}`;
  const precos = QUARTOS.map((q) =>
    situacaoDaEstadia(calcularEstadia(checkin, checkout, q.capacidade), cotacaoPara(q.capacidade), noites),
  );
  const precoAtual = precos[indice];
  const temVaga = precoAtual.vaga === "livre" || precoAtual.vaga === "ultima";
  const lotado = precoAtual.vaga === "lotado";

  const mensagem =
    `${MENSAGEM_PADRAO}\n\nTenho interesse na Suíte ${atual.nome} (${atual.pessoas}), de ${periodo} (${txtNoites}).` +
    (lotado
      ? " O site mostra que não há vaga nessas datas. Abriu alguma vaga?"
      : precoAtual.total !== null
        ? ` ${temVaga ? "O site mostra vaga por" : "Valor no site:"} R$ ${formatarPreco(precoAtual.total)}.`
        : "");

  return (
    <section id="suites" style={{ marginTop: "clamp(64px, 10vw, 112px)", background: "var(--noite)", color: "#ffffff", padding: "clamp(56px, 8vw, 96px) 0" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 clamp(16px, 4vw, 32px)",
          display: "flex",
          flexDirection: "column",
          gap: 40,
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 620 }}>
            <Onda />
            <h2 className="titulo" style={{ margin: 0, fontSize: "clamp(32px, 3.6vw, 44px)", lineHeight: 1.1, letterSpacing: "-0.01em", color: "#ffffff" }}>
              Suítes para 1 a 4 pessoas
            </h2>
          </div>
          <p style={{ margin: 0, maxWidth: "34rem", fontSize: 16, lineHeight: "26px", color: "var(--noite-texto)" }}>
            Todas com banheiro privativo, ar-condicionado e mesa. Os preços abaixo são das datas do simulador
            {noNavegador ? `, ${periodo} (${txtNoites})` : ""}.
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "stretch" }}>
          {/* Seletor de suítes */}
          <div role="tablist" aria-label="Suítes" className="lista-suites" style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 8 }}>
            {QUARTOS.map((quarto, i) => {
              const ativa = i === indice;
              return (
                <button
                  key={quarto.id}
                  type="button"
                  role="tab"
                  id={`aba-${quarto.id}`}
                  aria-selected={ativa}
                  aria-controls="painel-suite"
                  onClick={() => setHospedes(quarto.capacidade)}
                  style={{
                    width: "100%",
                    minHeight: 72,
                    padding: "12px 20px",
                    borderRadius: "var(--raio-cartao)",
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    font: "inherit",
                    cursor: "pointer",
                    textAlign: "left",
                    color: ativa ? "var(--noite)" : "#ffffff",
                    border: ativa ? "1px solid var(--coral)" : "1px solid rgba(255,255,255,0.16)",
                    background: ativa ? "#ffffff" : "rgba(255,255,255,0.04)",
                    
                    transition: "background-color 150ms var(--curva), border-color 150ms var(--curva)",
                  }}
                >
                  <span style={{ flex: "1 1 auto", display: "flex", flexDirection: "column", gap: 2 }}>
                    <span style={{ fontSize: 17, fontWeight: 500 }}>Suíte {quarto.nome}</span>
                    <span style={{ fontSize: 14, color: ativa ? "var(--texto-2)" : "var(--noite-texto)" }}>{quarto.pessoas}</span>
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 2 }}>
                    <span className="num" style={{ fontSize: 17, fontWeight: 500 }}>
                      {noNavegador ? precoCurto(precos[i]) : "—"}
                    </span>
                    <span style={{ fontSize: 13, color: ativa ? "var(--texto-3)" : "var(--noite-texto)" }}>{noNavegador ? txtNoites : ""}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Vitrine da suíte escolhida */}
          <article
            id="painel-suite"
            role="tabpanel"
            aria-labelledby={`aba-${atual.id}`}
            style={{
              flex: "2 1 560px",
              minWidth: 0,
              background: "var(--cartao)",
              color: "var(--texto)",
              borderRadius: "var(--raio-painel)",
              overflow: "hidden",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            <Link
              href={caminhoQuarto(atual.id)}
              aria-label={`Ver página da Suíte ${atual.nome}`}
              className="card-suite-foto"
              style={{ flex: "1 1 280px", minWidth: 0, position: "relative", minHeight: 320, display: "block", background: "var(--elevado)" }}
            >
              {atual.foto.src && (
                <Image
                  key={atual.id}
                  src={atual.foto.src}
                  alt={atual.foto.alt}
                  fill
                  sizes="(max-width: 960px) 100vw, 400px"
                  style={{ objectFit: "cover" }}
                />
              )}
            </Link>
            <div className="card-suite-info" style={{ flex: "1 1 300px", padding: 28, display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <h3 className="titulo" style={{ margin: 0, fontSize: 32, lineHeight: 1.15, color: "var(--noite)" }}>
                  Suíte {atual.nome}
                </h3>
                <span style={{ fontSize: 15, color: "var(--texto-2)" }}>{atual.pessoas}</span>
              </div>
              <p style={{ margin: 0, fontSize: 15, lineHeight: "24px", color: "var(--texto-2)" }}>{atual.texto}</p>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10, fontSize: 15 }}>
                <li style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ color: "var(--azul)", display: "inline-flex" }}><Icone nome="cama" /></span>
                  {atual.camas}
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ color: "var(--azul)", display: "inline-flex" }}><Icone nome="banho" /></span>
                  Banheiro privativo
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ color: "var(--azul)", display: "inline-flex" }}><Icone nome="neve" /></span>
                  Ar-condicionado individual
                </li>
              </ul>

              <div style={{ marginTop: "auto", paddingTop: 20, borderTop: "1px solid var(--linha)", display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }} aria-live="polite">
                  <span style={{ fontSize: 13, color: "var(--texto-3)" }}>
                    {noNavegador ? `${periodo} · ${txtNoites} · sem café` : "Calculando"}
                  </span>
                  {noNavegador && precoAtual.total !== null && (
                    <>
                      <span className="num" style={{ fontSize: 32, lineHeight: "36px", fontWeight: 500, color: "var(--noite)" }}>
                        R$ {formatarPreco(precoAtual.total)}
                      </span>
                      <span className="num" style={{ fontSize: 13, color: "var(--texto-2)" }}>
                        {precoAtual.calculo}
                      </span>
                      {temVaga && (
                        <span style={{ fontSize: 14, fontWeight: 500, color: "var(--coral-texto)" }}>
                          {precoAtual.vaga === "ultima" ? "Última suíte livre nessas datas" : "Tem vaga nessas datas"}
                        </span>
                      )}
                    </>
                  )}
                  {noNavegador && precoAtual.vaga === "minimo" && (
                    <span style={{ fontSize: 20, fontWeight: 500 }}>
                      {precoAtual.nome ? `${precoAtual.nome}: mínimo` : "Mínimo"} de {precoAtual.minNoites} noites
                    </span>
                  )}
                  {noNavegador && lotado && <span style={{ fontSize: 20, fontWeight: 500 }}>Sem vaga nessas datas</span>}
                  {noNavegador && (precoAtual.vaga === "sem-preco" || precoAtual.vaga === "invalida") && (
                    <span style={{ fontSize: 20, fontWeight: 500 }}>Consulte o valor dessa data</span>
                  )}
                </div>
                <div className="bloco-acoes" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  <a
                    href={linkWhatsApp(undefined, mensagem)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={reportWhatsAppClick}
                    className={lotado ? "botao botao-secundario" : "botao botao-primario"}
                    style={{ order: lotado ? 1 : 0 }}
                    aria-label={`${lotado ? "Perguntar sobre" : "Reservar"} a Suíte ${atual.nome} pelo WhatsApp`}
                    suppressHydrationWarning
                  >
                    {lotado ? "Perguntar no WhatsApp" : "Reservar esta suíte"}
                  </a>
                  <a href="#reservar" className={lotado ? "botao botao-primario" : "botao botao-secundario"}>
                    Mudar datas
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Comparativo lado a lado */}
        <div className="esconder-celular" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h3 style={{ margin: 0, fontSize: 17, fontWeight: 600, color: "#ffffff" }}>Compare as suítes</h3>
          <div style={{ overflowX: "auto", borderRadius: "var(--raio-cartao)", background: "var(--cartao)", color: "var(--texto)" }}>
            <table style={{ width: "100%", minWidth: 640, borderCollapse: "collapse", fontSize: 15 }}>
              <thead>
                <tr>
                  <td style={celula} />
                  {QUARTOS.map((q) => (
                    <th key={q.id} scope="col" style={{ ...celula, fontWeight: 500 }}>
                      {q.nome}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderTop: "1px solid var(--linha)" }}>
                  <th scope="row" style={{ ...celula, fontWeight: 400, color: "var(--texto-2)" }}>Pessoas</th>
                  {QUARTOS.map((q) => (
                    <td key={q.id} className="num" style={celula}>{q.capacidade}</td>
                  ))}
                </tr>
                <tr style={{ borderTop: "1px solid var(--linha)" }}>
                  <th scope="row" style={{ ...celula, fontWeight: 400, color: "var(--texto-2)" }}>Camas</th>
                  {QUARTOS.map((q) => (
                    <td key={q.id} style={celula}>{q.camas}</td>
                  ))}
                </tr>
                <tr style={{ borderTop: "1px solid var(--linha)" }}>
                  <th scope="row" style={{ ...celula, fontWeight: 400, color: "var(--texto-2)" }}>Ideal para</th>
                  {QUARTOS.map((q) => (
                    <td key={q.id} style={celula}>{q.idealPara}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <QuadroPrecos />
      </div>
    </section>
  );
}
