/** Situação de uma estadia para um número de pessoas, conforme a QuartoVerde. */
export type Cotacao =
  | { vaga: "livre"; total: number; ultima: boolean }
  | { vaga: "lotado" }
  | { vaga: "minimo"; minNoites: number }
  /** A QuartoVerde respondeu, mas sem dados suficientes: o site usa a tabela. */
  | { vaga: "sem-dados" };

export interface NoiteCalendario {
  /** Diária para 1, 2, 3 e 4 pessoas. null = sem vaga para esse número de pessoas. */
  p: (number | null)[];
  /** Mínimo de noites, quando maior que 1. */
  min?: number;
}

/** Resposta de /api/cotacao: a posição 0 é para 1 pessoa, a 3 para 4 pessoas. */
export type RespostaCotacao = { ativo: false } | { ativo: true; pessoas: Cotacao[] };

/** Resposta de /api/calendario, por noite (AAAA-MM-DD). */
export type RespostaCalendario = { ativo: false } | { ativo: true; noites: Record<string, NoiteCalendario> };
