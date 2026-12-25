import Image from "next/image";
import Link from "next/link";
import type { Quarto } from "@/types/pousada";
import { CAFE_DA_MANHA, GALERIA, MENSAGEM_PADRAO, MIMOS, QUARTOS, caminhoQuarto, formatarPreco, linkWhatsApp } from "@/data/pousada";
import { FAIXAS_PRECO, PERIODOS_TARIFA, PESSOA_EXTRA, TARIFAS_ATUALIZADAS_EM } from "@/data/tarifas";
import IconWhatsApp from "./IconWhatsApp";
import Icone from "./Icones";
import LinkWhatsApp from "./LinkWhatsApp";

interface DetalheQuartoProps {
  quarto: Quarto;
}

/** Áreas comuns mostradas no fim da página de cada suíte. */
const AREAS_COMUNS = GALERIA.filter((f) => /\/(varanda|cafe|lobby)\.jpg$/.test(f.src ?? ""));

const dataBr = (iso: string) => iso.split("-").reverse().join("/");

export default function DetalheQuarto({ quarto }: DetalheQuartoProps) {
  const mensagemWhatsApp = `${MENSAGEM_PADRAO}\n\nTenho interesse na Suíte ${quarto.nome} (${quarto.pessoas}).`;
  const outras = QUARTOS.filter((q) => q.id !== quarto.id);
  const extra = Math.max(0, quarto.capacidade - 2) * PESSOA_EXTRA;
  const linhasPreco = [
    ...FAIXAS_PRECO.map((f) => ({ nome: f.nome, cor: f.cor, valor: f.valor + extra, obs: "" })),
    ...PERIODOS_TARIFA.filter((p) => p.nome).map((p) => ({
      nome: `${p.nome} ${p.inicio.slice(0, 4)}/${p.fim.slice(2, 4)}`,
      cor: "var(--faixa-5)",
      valor: p.valor + extra,
      obs: `${dataBr(p.inicio).slice(0, 5)} a ${dataBr(p.fim).slice(0, 5)}${p.minNoites ? `, mínimo de ${p.minNoites} noites` : ""}`,
    })),
  ];

  return (
    <main style={{ background: "var(--fundo)", color: "var(--texto)" }}>
      <section
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(16px, 4vw, 40px) clamp(16px, 4vw, 32px) clamp(64px, 10vw, 112px)",
        }}
      >
        <Link
          href="/#suites"
          className="link-nav"
          style={{ display: "inline-flex", alignItems: "center", gap: 6, minHeight: 44, marginBottom: 16, fontSize: 15 }}
        >
          <Icone nome="voltar" tamanho={16} />
          Todas as suítes
        </Link>

        <div
          className="grid-detalhe"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 0.9fr)",
            gap: "clamp(32px, 5vw, 64px)",
            alignItems: "start",
          }}
        >
          <div className="suite-fotos">
          <div style={{ position: "relative", borderRadius: "var(--raio-painel)", overflow: "hidden", aspectRatio: "4 / 5", background: "var(--elevado)" }}>
            {quarto.foto.src && (
              <Image src={quarto.foto.src} alt={quarto.foto.alt} fill priority sizes="(max-width: 768px) 100vw, 640px" style={{ objectFit: "cover" }} />
            )}
          </div>
          {quarto.maisFotos?.map((foto) => (
            <div key={foto.src} className="foto suite-foto-extra">
              <Image src={foto.src ?? ""} alt={foto.alt} fill sizes="(max-width: 768px) 50vw, 320px" />
            </div>
          ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <h1 className="titulo" style={{ margin: 0, fontSize: "clamp(40px, 5vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.02em", color: "var(--noite)" }}>
                Suíte {quarto.nome}
              </h1>
              <p style={{ margin: 0, fontSize: 17, lineHeight: "28px", color: "var(--texto-2)" }}>{quarto.texto}</p>
              {quarto.detalhes.map((t) => (
                <p key={t} className="texto-secao">{t}</p>
              ))}
            </div>

            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10, fontSize: 15 }}>
              <li style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ color: "var(--azul)", display: "inline-flex" }}><Icone nome="cama" /></span>
                {quarto.pessoas}, {quarto.camas}
              </li>
              {MIMOS.map((mimo) => (
                <li key={mimo.titulo} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ color: "var(--azul)", display: "inline-flex" }}>
                    <Icone nome={mimo.titulo.startsWith("Wi") ? "wifi" : mimo.titulo.startsWith("Ar") ? "neve" : "carro"} />
                  </span>
                  <span>
                    {mimo.titulo}
                    <span style={{ color: "var(--texto-2)" }}> · {mimo.texto.replace(/\.$/, "")}</span>
                  </span>
                </li>
              ))}
            </ul>

            {/* Preço da suíte em cada período do calendário */}
            <div style={{ background: "var(--cartao)", border: "1px solid var(--linha)", borderRadius: "var(--raio-cartao)", overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
                <caption style={{ textAlign: "left", padding: "16px 20px 8px", fontSize: 15, fontWeight: 600 }}>
                  Diária da Suíte {quarto.nome} por período
                </caption>
                <tbody>
                  {linhasPreco.map((l) => (
                    <tr key={l.nome} style={{ borderTop: "1px solid var(--linha)" }}>
                      <th scope="row" style={{ textAlign: "left", fontWeight: 400, padding: "12px 20px" }}>
                        <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: "50%", background: l.cor, flex: "0 0 auto" }} />
                          <span>
                            {l.nome}
                            {l.obs && <span style={{ color: "var(--texto-3)", fontSize: 13 }}> · {l.obs}</span>}
                          </span>
                        </span>
                      </th>
                      <td className="num" style={{ textAlign: "right", padding: "12px 20px", fontWeight: 500, whiteSpace: "nowrap" }}>
                        R$ {formatarPreco(l.valor)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ margin: 0, padding: "12px 20px 16px", borderTop: "1px solid var(--linha)", fontSize: 13, lineHeight: "20px", color: "var(--texto-3)" }}>
                Por noite, para {quarto.pessoas}, sem café da manhã (R$ {formatarPreco(CAFE_DA_MANHA)} por pessoa por
                dia). Calendário atualizado em {dataBr(TARIFAS_ATUALIZADAS_EM)}, sujeito a disponibilidade.
              </p>
            </div>

            <div className="bloco-acoes" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <LinkWhatsApp
                href={linkWhatsApp(undefined, mensagemWhatsApp)}
                target="_blank"
                rel="noopener noreferrer"
                className="botao botao-primario"
                style={{ minHeight: 48 }}
              >
                <IconWhatsApp size={18} />
                Reservar no WhatsApp
              </LinkWhatsApp>
              <Link href="/#reservar" className="botao botao-secundario" style={{ minHeight: 48 }}>
                Simular minhas datas
              </Link>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, paddingTop: 8 }}>
              <span style={{ fontSize: 15, fontWeight: 600 }}>Outras suítes</span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {outras.map((q) => (
                  <Link key={q.id} href={caminhoQuarto(q.id)} className="botao botao-secundario botao-pequeno">
                    Suíte {q.nome}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="suite-pousada">
          <h2 className="titulo">Na pousada</h2>
          <p className="texto-secao">
            A pousada fica numa rua residencial do bairro Aruana, em Aracaju, a 400 metros da praia. A recepção
            funciona 24 horas. <Link href="/#localizacao" className="link-texto">Ver no mapa</Link>
          </p>
          <div className="suite-pousada-fotos">
            {AREAS_COMUNS.map((foto) => (
              <div key={foto.src} className="foto">
                <Image src={foto.src ?? ""} alt={foto.alt} fill sizes="(max-width: 640px) 100vw, 33vw" style={{ objectPosition: foto.posicao }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
