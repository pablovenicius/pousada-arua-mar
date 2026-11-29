"use client";

import { formatarPreco } from "@/data/pousada";
import {
  FAIXAS_PRECO,
  PERIODOS_TARIFA,
  PESSOA_EXTRA,
  PRIMEIRA_NOITE,
  TARIFAS_ATUALIZADAS_EM,
  ULTIMA_NOITE,
  corDoPeriodo,
  diariaDaNoite,
  nomeDoPeriodo,
} from "@/data/tarifas";
import { dataBr, useEstadia, useNoNavegador } from "./EstadiaContext";

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

/** Meses do calendário de preços, cada um com seus dias (AAAA-MM-DD). */
function mesesDoCalendario(): { rotulo: string; dias: (string | null)[] }[] {
  const meses: { rotulo: string; dias: (string | null)[] }[] = [];
  const [ai, mi] = PRIMEIRA_NOITE.split("-").map(Number);
  const [af, mf] = ULTIMA_NOITE.split("-").map(Number);
  for (let a = ai, m = mi; a < af || (a === af && m <= mf); m === 12 ? ((a += 1), (m = 1)) : (m += 1)) {
    const total = new Date(Date.UTC(a, m, 0)).getUTCDate();
    const dias: (string | null)[] = [];
    for (let d = 1; d <= 31; d++) {
      dias.push(d <= total ? `${a}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}` : null);
    }
    meses.push({ rotulo: `${MESES[m - 1]} ${a}`, dias });
  }
  return meses;
}

const MESES_CALENDARIO = mesesDoCalendario();

const REVEILLONS = PERIODOS_TARIFA.filter((p) => p.nome);

/**
 * Quadro de preços: o calendário de diárias da pousada, dia a dia, como o mapa do sistema.
 * Cada cor é uma faixa de preço. Clicar num dia leva a data para o simulador e para as suítes.
 */
export default function QuadroPrecos() {
  const { checkin, checkout, escolherDia } = useEstadia();
  const noNavegador = useNoNavegador();
  const hoje = noNavegador ? new Date().toISOString().slice(0, 10) : "";

  const linhas = [
    ...FAIXAS_PRECO.map((f) => ({ cor: f.cor, nome: f.nome, valor: f.valor, obs: "" })),
    ...REVEILLONS.map((p) => ({
      cor: "var(--faixa-5)",
      nome: `${p.nome} ${p.inicio.slice(0, 4)}/${p.fim.slice(2, 4)}`,
      valor: p.valor,
      obs: `${dataBr(p.inicio).slice(0, 5)} a ${dataBr(p.fim).slice(0, 5)}, mínimo de ${p.minNoites} noites`,
    })),
  ];

  return (
    <div id="precos" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 720 }}>
        <h3 className="titulo" style={{ margin: 0, fontSize: 32, lineHeight: 1.15 }}>
          Preço da diária em cada data
        </h3>
        <p style={{ margin: 0, fontSize: 16, lineHeight: "26px", color: "var(--texto-2)" }}>
          O mesmo calendário da recepção, de {dataBr(PRIMEIRA_NOITE)} a {dataBr(ULTIMA_NOITE)}. Toque num dia para
          ver o valor das suítes nessa data.
        </p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
        {/* Calendário */}
        <div
          style={{
            flex: "2 1 520px",
            minWidth: 0,
            padding: 20,
            background: "var(--cartao)",
            border: "1px solid var(--linha)",
            borderRadius: "var(--raio-cartao)",
            overflowX: "auto",
          }}
        >
          <div style={{ minWidth: 440, display: "flex", flexDirection: "column", gap: 6 }}>
            <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "64px repeat(31, minmax(0, 1fr))", gap: 2 }}>
              <span />
              {Array.from({ length: 31 }, (_, i) => (
                <span key={i} className="num" style={{ fontSize: 11, color: "var(--texto-3)", textAlign: "center" }}>
                  {i % 5 === 0 || i === 30 ? i + 1 : ""}
                </span>
              ))}
            </div>
            {MESES_CALENDARIO.map((mes) => (
              <div
                key={mes.rotulo}
                role="group"
                aria-label={mes.rotulo}
                style={{ display: "grid", gridTemplateColumns: "64px repeat(31, minmax(0, 1fr))", gap: 2, alignItems: "center" }}
              >
                <span style={{ fontSize: 13, color: "var(--texto-2)" }}>{mes.rotulo}</span>
                {mes.dias.map((dia, i) => {
                  if (!dia) return <span key={i} />;
                  const noite = diariaDaNoite(dia, 2);
                  if (!noite || (hoje && dia < hoje)) {
                    return (
                      <span
                        key={i}
                        aria-hidden="true"
                        style={{ height: 20, borderRadius: 3, background: "var(--elevado)", opacity: 0.6 }}
                      />
                    );
                  }
                  const selecionado = noNavegador && dia >= checkin && dia < checkout;
                  return (
                    <button
                      key={i}
                      type="button"
                      className="dia-preco"
                      aria-pressed={selecionado}
                      aria-label={`${dataBr(dia)}, ${nomeDoPeriodo(noite.periodo)}, R$ ${noite.valor} para 1 ou 2 pessoas`}
                      title={`${dataBr(dia)} · ${nomeDoPeriodo(noite.periodo)} · R$ ${noite.valor}`}
                      onClick={() => {
                        escolherDia(dia, noite.periodo.minNoites ?? 1);
                        document.getElementById("suites")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      style={{ background: corDoPeriodo(noite.periodo) }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Legenda: o quadro da recepção */}
        <div
          style={{
            flex: "1 1 380px",
            minWidth: 0,
            background: "var(--cartao)",
            border: "1px solid var(--linha)",
            borderRadius: "var(--raio-cartao)",
            overflow: "hidden",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <caption style={{ textAlign: "left", padding: "16px 20px 8px", fontSize: 15, fontWeight: 600, color: "var(--texto)" }}>
              Diária por número de pessoas
            </caption>
            <thead>
              <tr style={{ color: "var(--texto-3)" }}>
                <th scope="col" style={{ textAlign: "left", fontWeight: 400, padding: "8px 20px", width: "52%" }}>
                  Período
                </th>
                <th scope="col" style={{ textAlign: "right", fontWeight: 400, padding: "8px 8px", whiteSpace: "nowrap" }}>
                  1 ou 2
                </th>
                <th scope="col" style={{ textAlign: "right", fontWeight: 400, padding: "8px 8px" }}>
                  3
                </th>
                <th scope="col" style={{ textAlign: "right", fontWeight: 400, padding: "8px 20px 8px 8px" }}>
                  4
                </th>
              </tr>
            </thead>
            <tbody>
              {linhas.map((l) => (
                <tr key={l.nome} style={{ borderTop: "1px solid var(--linha)" }}>
                  <th scope="row" style={{ textAlign: "left", fontWeight: 400, padding: "12px 20px", verticalAlign: "top" }}>
                    <span style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <span
                        aria-hidden="true"
                        style={{ flex: "0 0 auto", width: 12, height: 12, marginTop: 4, borderRadius: 3, background: l.cor }}
                      />
                      <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        <span>{l.nome}</span>
                        {l.obs && <span style={{ fontSize: 12, color: "var(--texto-3)" }}>{l.obs}</span>}
                      </span>
                    </span>
                  </th>
                  {[0, 1, 2].map((extra) => (
                    <td
                      key={extra}
                      className="num"
                      style={{
                        textAlign: "right",
                        padding: extra === 2 ? "12px 20px 12px 8px" : "12px 8px",
                        verticalAlign: "top",
                        fontWeight: extra === 0 ? 500 : 400,
                      }}
                    >
                      {formatarPreco(l.valor + extra * PESSOA_EXTRA).replace(",00", "")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ margin: 0, padding: "12px 20px 16px", borderTop: "1px solid var(--linha)", fontSize: 13, lineHeight: "20px", color: "var(--texto-3)" }}>
            Valores em reais por noite, sem café da manhã. Atualizado em {dataBr(TARIFAS_ATUALIZADAS_EM)}, sujeito a
            disponibilidade.
          </p>
        </div>
      </div>
    </div>
  );
}
