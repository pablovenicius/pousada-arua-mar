import { formatarPreco } from "@/data/pousada";
import type { ResultadoEstadia } from "@/data/tarifas";
import { diaSeguinte } from "@/lib/datas";
import type { Cotacao, NoiteCalendario } from "@/types/vagas";

export interface SituacaoEstadia {
  /** "tabela" = sem resposta da QuartoVerde: preço da tabela, vaga a confirmar. */
  vaga: "livre" | "ultima" | "lotado" | "minimo" | "consultando" | "tabela" | "sem-preco" | "invalida";
  /** Total das diárias, sem café. */
  total: number | null;
  /** "2 noites × R$ 140,00 + 1 noite × R$ 210,00" */
  calculo: string;
  minNoites?: number;
  /** Nome do período com mínimo de noites, se tiver. */
  nome?: string;
}

const txtNoites = (n: number) => `${n} ${n === 1 ? "noite" : "noites"}`;

const calculoDaTabela = (t: ResultadoEstadia) =>
  t.status === "ok" ? t.grupos.map((g) => `${txtNoites(g.noites)} × R$ ${formatarPreco(g.diaria)}`).join(" + ") : "";

/** Primeira chegada depois de `depoisDe` com vaga em todas as noites da estadia, ou null se não houver. */
export function proximaVaga(
  calendario: Record<string, NoiteCalendario> | null,
  depoisDe: string,
  noites: number,
  pessoas: number,
): string | null {
  if (!calendario || noites < 1) return null;
  const livre = (dia: string) => {
    const n = calendario[dia];
    return n?.p[pessoas - 1] != null && (n.min ?? 1) <= noites;
  };
  return (
    Object.keys(calendario)
      .sort()
      .find((dia) => dia > depoisDe && Array.from({ length: noites }, (_, i) => diaSeguinte(dia, i)).every(livre)) ?? null
  );
}

/** Junta a tabela de preços do site com a resposta da QuartoVerde, que tem prioridade quando existe. */
export function situacaoDaEstadia(
  tabela: ResultadoEstadia,
  cotacao: Cotacao | "consultando" | null,
  noites: number,
): SituacaoEstadia {
  if (tabela.status === "invalida") return { vaga: "invalida", total: null, calculo: "" };

  if (cotacao && cotacao !== "consultando") {
    if (cotacao.vaga === "lotado") return { vaga: "lotado", total: null, calculo: "" };
    if (cotacao.vaga === "minimo") {
      const nome = tabela.status === "minimo" ? tabela.nome : tabela.status === "ok" ? tabela.especial : undefined;
      return { vaga: "minimo", total: null, calculo: "", minNoites: cotacao.minNoites, nome };
    }
    if (cotacao.vaga === "livre") {
      const igualTabela = tabela.status === "ok" && tabela.total === cotacao.total;
      return {
        vaga: cotacao.ultima ? "ultima" : "livre",
        total: cotacao.total,
        calculo: igualTabela ? calculoDaTabela(tabela) : `${txtNoites(noites)}, valor total`,
      };
    }
  }

  const vaga = cotacao === "consultando" ? "consultando" : null;
  if (tabela.status === "ok") return { vaga: vaga ?? "tabela", total: tabela.total, calculo: calculoDaTabela(tabela) };
  if (vaga) return { vaga, total: null, calculo: "" };
  if (tabela.status === "minimo") {
    return { vaga: "minimo", total: null, calculo: "", minNoites: tabela.minNoites, nome: tabela.nome };
  }
  return { vaga: "sem-preco", total: null, calculo: "" };
}
