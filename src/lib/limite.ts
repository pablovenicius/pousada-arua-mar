/**
 * Limite de consultas por visitante, para uma pessoa sozinha não gastar a cota da QuartoVerde,
 * que é dividida com o sistema de recibos. SÓ RODA NO SERVIDOR.
 * A contagem fica na memória de cada instância da Vercel: segura abusos comuns, mas não é um
 * limite global. O limite global se cria no Firewall da Vercel.
 */
const JANELA_MS = 60_000;
const MAX_VISITANTES = 5000;
const contagem = new Map<string, { usos: number; ate: number }>();

/** Na Vercel estes cabeçalhos são escritos pela própria plataforma, o visitante não consegue forjar. */
const visitante = (request: Request) =>
  request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "sem-ip";

/** Conta a consulta e devolve quantos segundos esperar, ou 0 se está liberada. */
export function esperaDoVisitante(request: Request, rota: string, porMinuto: number): number {
  const agora = Date.now();
  if (contagem.size >= MAX_VISITANTES) {
    for (const [chave, c] of contagem) if (c.ate <= agora) contagem.delete(chave);
    if (contagem.size >= MAX_VISITANTES) contagem.clear();
  }
  const chave = `${rota}|${visitante(request)}`;
  const atual = contagem.get(chave);
  if (!atual || atual.ate <= agora) {
    contagem.set(chave, { usos: 1, ate: agora + JANELA_MS });
    return 0;
  }
  atual.usos += 1;
  return atual.usos > porMinuto ? Math.ceil((atual.ate - agora) / 1000) : 0;
}

export const respostaLimite = (segundos: number) =>
  Response.json(
    { erro: "muitas-consultas" },
    { status: 429, headers: { "Retry-After": String(segundos), "Cache-Control": "no-store" } },
  );
