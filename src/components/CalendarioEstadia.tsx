"use client";

import { useState } from "react";
import { PRIMEIRA_NOITE, ULTIMA_NOITE, diariaDaNoite } from "@/data/tarifas";
import { dataMais, diaSeguinte, maisTarde } from "./EstadiaContext";
import Icone from "./Icones";
import type { NoiteCalendario } from "@/types/vagas";

const MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const SEMANA = ["D", "S", "T", "Q", "Q", "S", "S"];

const iso = (a: number, m: number, d: number) => `${a}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

/** Ano e mês (1–12) somando N meses. */
function somarMes(ano: number, mes: number, n: number): [number, number] {
  const t = ano * 12 + (mes - 1) + n;
  return [Math.floor(t / 12), (t % 12) + 1];
}

interface Props {
  checkin: string;
  checkout: string;
  hospedes: number;
  /** Vagas e diárias da QuartoVerde; null = usar só a tabela do site. */
  calendario: Record<string, NoiteCalendario> | null;
  /** Chamado quando a estadia fica completa (chegada e saída escolhidas). */
  onEscolher: (checkin: string, checkout: string) => void;
  onFechar: () => void;
}

/**
 * Calendário único de chegada e saída: o primeiro toque marca a chegada e o segundo, a saída.
 * Cada dia mostra a diária do calendário de preços para o número de hóspedes escolhido.
 * Com a QuartoVerde ligada, os dias lotados aparecem riscados.
 * Mostra dois meses no computador e um no celular.
 */
export default function CalendarioEstadia({ checkin, checkout, hospedes, calendario, onEscolher, onFechar }: Props) {
  const hoje = dataMais(0);
  const primeiroDia = maisTarde(hoje, PRIMEIRA_NOITE);
  const [a0, m0] = checkin.split("-").map(Number);
  const [ano, setAno] = useState(a0);
  const [mes, setMes] = useState(m0);
  // Chegada já marcada, esperando o toque da saída
  const [inicio, setInicio] = useState<string | null>(null);
  const [passando, setPassando] = useState<string | null>(null);

  const [aMin, mMin] = primeiroDia.split("-").map(Number);
  const [aMax, mMax] = ULTIMA_NOITE.split("-").map(Number);
  const podeVoltar = ano * 12 + mes > aMin * 12 + mMin;
  const podeAvancar = ano * 12 + mes < aMax * 12 + mMax;

  const ini = inicio ?? checkin;
  const fim = inicio ? (passando && passando > inicio ? passando : null) : checkout;

  const lotada = (dia: string) => {
    const noite = calendario?.[dia];
    return !!noite && noite.p[hospedes - 1] === null;
  };
  /** Diária da QuartoVerde quando há; senão, a da tabela do site. */
  const diaria = (dia: string): number | null =>
    calendario?.[dia]?.p[hospedes - 1] ?? diariaDaNoite(dia, hospedes)?.valor ?? null;
  // Com a chegada marcada, a saída vai até o primeiro dia lotado (sair no dia lotado pode).
  let limiteSaida = diaSeguinte(ULTIMA_NOITE);
  if (inicio && calendario) {
    for (let d = inicio; d < limiteSaida; d = diaSeguinte(d)) if (lotada(d)) limiteSaida = d;
  }

  const tocar = (dia: string) => {
    if (!inicio || dia <= inicio || dia > limiteSaida) {
      setInicio(dia);
      setPassando(null);
      return;
    }
    onEscolher(inicio, dia);
    setInicio(null);
    setPassando(null);
  };

  const meses = [0, 1].map((n) => somarMes(ano, mes, n));

  return (
    <div
      role="dialog"
      aria-label="Escolher datas de chegada e saída"
      onKeyDown={(e) => e.key === "Escape" && onFechar()}
      style={{
        background: "var(--cartao)",
        border: "1px solid var(--linha)",
        borderRadius: "var(--raio-cartao)",
        boxShadow: "0 16px 40px -16px rgba(15,46,82,0.35)",
        padding: 20,
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <p aria-live="polite" style={{ margin: 0, fontSize: 15, fontWeight: 500, color: "var(--noite)" }}>
          {inicio ? "Agora toque no dia da saída" : "Toque no dia da chegada"}
        </p>
        <div style={{ display: "flex", gap: 4 }}>
          <button
            type="button"
            className="cal-nav"
            aria-label="Mês anterior"
            disabled={!podeVoltar}
            onClick={() => {
              const [a, m] = somarMes(ano, mes, -1);
              setAno(a);
              setMes(m);
            }}
          >
            <Icone nome="voltar" />
          </button>
          <button
            type="button"
            className="cal-nav"
            aria-label="Próximo mês"
            disabled={!podeAvancar}
            onClick={() => {
              const [a, m] = somarMes(ano, mes, 1);
              setAno(a);
              setMes(m);
            }}
          >
            <Icone nome="avancar" />
          </button>
        </div>
      </div>

      <div className="cal-meses">
        {meses.map(([a, m], idx) => {
          const total = new Date(Date.UTC(a, m, 0)).getUTCDate();
          const vazio = new Date(Date.UTC(a, m - 1, 1)).getUTCDay();
          return (
            <div key={`${a}-${m}`} className={idx === 1 ? "cal-mes cal-mes-2" : "cal-mes"}>
              <p style={{ margin: "0 0 8px", fontSize: 15, fontWeight: 600, textAlign: "center" }}>
                {MESES[m - 1]} {a}
              </p>
              <div className="cal-grade" aria-hidden="true">
                {SEMANA.map((s, i) => (
                  <span key={i} style={{ fontSize: 12, color: "var(--texto-3)", textAlign: "center", paddingBottom: 4 }}>
                    {s}
                  </span>
                ))}
              </div>
              <div className="cal-grade">
                {Array.from({ length: vazio }, (_, i) => (
                  <span key={`v${i}`} />
                ))}
                {Array.from({ length: total }, (_, i) => {
                  const dia = iso(a, m, i + 1);
                  const valor = diaria(dia);
                  const cheio = lotada(dia);
                  // A saída pode ser no dia seguinte à última noite com preço
                  const ehSaidaPossivel = !!inicio && dia > inicio && dia <= limiteSaida;
                  const desabilitado = dia < primeiroDia || ((valor === null || cheio) && !ehSaidaPossivel);
                  const ehInicio = dia === ini;
                  const ehFim = !!fim && dia === fim;
                  const noMeio = !!fim && dia > ini && dia < fim;
                  let classe = "cal-dia";
                  // Dia lotado só ganha destaque se for a saída (sair num dia lotado pode)
                  if (cheio && dia >= primeiroDia && !ehFim) classe += " cal-dia-lotado";
                  else if (ehInicio || ehFim) classe += " cal-dia-ponta";
                  else if (noMeio) classe += " cal-dia-meio";
                  return (
                    <button
                      key={dia}
                      type="button"
                      className={classe}
                      disabled={desabilitado}
                      aria-pressed={ehInicio || ehFim}
                      aria-label={`${i + 1} de ${MESES[m - 1]} de ${a}${cheio ? ", sem vaga" : valor !== null ? `, diária R$ ${valor}` : ""}`}
                      onClick={() => tocar(dia)}
                      onMouseEnter={() => inicio && setPassando(dia)}
                    >
                      <span className="num" style={{ fontSize: 15, lineHeight: "18px" }}>{i + 1}</span>
                      <span className="num cal-preco">{valor !== null && !cheio && !desabilitado ? Math.round(valor) : ""}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, borderTop: "1px solid var(--linha)", paddingTop: 12 }}>
        <span style={{ fontSize: 13, color: "var(--texto-3)" }}>
          Valor da diária em reais para {hospedes} {hospedes === 1 ? "pessoa" : "pessoas"}, sem café
          {calendario && ". Dia riscado: sem vaga"}
        </span>
        <button type="button" className="botao botao-secundario botao-pequeno" onClick={onFechar}>
          Fechar
        </button>
      </div>
    </div>
  );
}
