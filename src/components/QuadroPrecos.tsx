"use client";

import { formatarPreco } from "@/data/pousada";
import { FAIXAS_PRECO, PERIODOS_TARIFA, PESSOA_EXTRA, TARIFAS_ATUALIZADAS_EM } from "@/data/tarifas";
import { dataBr } from "./EstadiaContext";

const REVEILLONS = PERIODOS_TARIFA.filter((p) => p.nome);

/**
 * Tabela de preços por período, com os valores do calendário de preços da pousada
 * (data/tarifas.ts): diária para 1 ou 2, 3 e 4 pessoas em cada faixa.
 * O valor exato das datas de cada visitante sai no simulador e nas suítes.
 */
export default function QuadroPrecos() {
  const linhas = [
    ...FAIXAS_PRECO.map((f) => ({ cor: f.cor, nome: f.nome, valor: f.valor, obs: "" })),
    ...REVEILLONS.map((p) => ({
      cor: "var(--faixa-5)",
      nome: `${p.nome} ${p.inicio.slice(0, 4)}/${p.fim.slice(2, 4)}`,
      valor: p.valor,
      obs: `${dataBr(p.inicio).slice(0, 5)} a ${dataBr(p.fim).slice(0, 5)}${p.minNoites ? `, mínimo de ${p.minNoites} noites` : ""}`,
    })),
  ];

  return (
    <div id="precos" style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px", alignItems: "flex-start" }}>
      <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 12 }}>
        <h3 className="titulo" style={{ margin: 0, fontSize: 32, lineHeight: 1.15, color: "#ffffff" }}>
          Preço da diária por período
        </h3>
        <p style={{ margin: 0, fontSize: 16, lineHeight: "26px", color: "var(--noite-texto)" }}>
          A diária muda conforme a época do ano. Para saber o valor exato das suas datas, use o simulador no topo da
          página.
        </p>
        <a href="#reservar" className="botao botao-coral" style={{ alignSelf: "flex-start", marginTop: 4 }}>
          Simular minhas datas
        </a>
      </div>

      <div
        style={{
          flex: "1 1 460px",
          minWidth: 0,
          background: "var(--cartao)",
          color: "var(--texto)",
          borderRadius: "var(--raio-cartao)",
          overflow: "hidden",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
          <caption style={{ textAlign: "left", padding: "16px 20px 4px", fontSize: 14, color: "var(--texto-2)" }}>
            Valor por noite, em reais, conforme o número de pessoas
          </caption>
          <thead>
            <tr style={{ color: "var(--texto-3)", fontSize: 14 }}>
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
                      style={{ flex: "0 0 auto", width: 10, height: 10, marginTop: 6, borderRadius: "50%", background: l.cor }}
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
                      fontWeight: extra === 0 ? 600 : 400,
                      color: extra === 0 ? "var(--noite)" : "var(--texto)",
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
          Sem café da manhã. Atualizado em {dataBr(TARIFAS_ATUALIZADAS_EM)}, sujeito a disponibilidade.
        </p>
      </div>
    </div>
  );
}
