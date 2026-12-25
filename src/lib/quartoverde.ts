/**
 * Consulta de vagas e preços na QuartoVerde. SÓ RODA NO SERVIDOR (usado pelas rotas em app/api).
 *
 * Variáveis de ambiente (Vercel → Settings → Environment Variables):
 * - QUARTOVERDE_API_KEY: chave SÓ DE LEITURA. Sem ela o site funciona só com data/tarifas.ts.
 * - QUARTOVERDE_TARIFA: nome do plano de tarifa mostrado no site (padrão: "Tarifa padrão").
 *
 * Referência da API: https://api.lodgehog.com/llms-full.txt
 */
import type { Cotacao, NoiteCalendario } from "@/types/vagas";

const BASE = process.env.QUARTOVERDE_API_URL ?? "https://api.lodgehog.com/v1";
const TARIFA = process.env.QUARTOVERDE_TARIFA ?? "Tarifa padrão";
const TEMPO_LIMITE_MS = 6000;
export const MAX_PESSOAS = 4;

export const integracaoAtiva = () => Boolean(process.env.QUARTOVERDE_API_KEY);

const normalizar = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").trim().toLowerCase();
const ehTarifaDoSite = (nome: string) => normalizar(nome) === normalizar(TARIFA);

interface PlanoCotado {
  name: string;
  unavailable_reason: string | null;
  min_stay: number;
  total_with_taxes: string | null;
}
interface RespostaQuote {
  room_categories: { max_guests: number | null; available_rooms: number; rate_plans: PlanoCotado[] }[];
}
interface RespostaAvailability {
  room_categories: { id: string; nights: { date: string; available: number }[] }[];
}
interface RespostaRates {
  rate_plans: {
    rate_plan: { name: string };
    room_category: { id: string };
    nights: { date: string; within_plan_dates: boolean; price: string | null; prices_by_guests: (string | null)[]; min_stay: number }[];
  }[];
}

/**
 * A QuartoVerde aceita uma chave só por pousada, com limite de 120 consultas por minuto, dividido
 * com o sistema de recibos e pré-reservas. Quando sobram poucas, o site para de consultar até o
 * minuto virar e usa a tabela de preços, para não travar o outro sistema.
 */
const RESERVA_DO_LIMITE = 50;
let pausadoAte = 0;

function anotarLimite(resposta: Response) {
  const restantes = resposta.headers.get("X-RateLimit-Remaining");
  if (resposta.status !== 429 && (restantes === null || Number(restantes) >= RESERVA_DO_LIMITE)) return;
  const virada = Number(resposta.headers.get("X-RateLimit-Reset")) * 1000;
  const agora = Date.now();
  // Sem horário válido, espera um minuto; nunca mais que dois.
  pausadoAte = virada > agora ? Math.min(virada, agora + 120_000) : agora + 60_000;
}

/** Respostas de até 1 minuto atrás, para consultas iguais não gastarem a cota de novo. */
const GUARDAR_MS = 60_000;
const MAX_GUARDADAS = 200;
const guardadas = new Map<string, { ate: number; resposta: Promise<unknown> }>();

function consultar<T>(caminho: string, parametros: Record<string, string>): Promise<T> {
  const chave = `${caminho}?${new URLSearchParams(parametros)}`;
  const agora = Date.now();
  const guardada = guardadas.get(chave);
  if (guardada && guardada.ate > agora) return guardada.resposta as Promise<T>;
  if (guardadas.size >= MAX_GUARDADAS) guardadas.clear();
  const resposta = consultarAgora<T>(caminho, parametros);
  guardadas.set(chave, { ate: agora + GUARDAR_MS, resposta });
  // Falha não fica guardada
  resposta.catch(() => guardadas.delete(chave));
  return resposta;
}

async function consultarAgora<T>(caminho: string, parametros: Record<string, string>): Promise<T> {
  if (Date.now() < pausadoAte) throw new Error("consultas pausadas: limite da QuartoVerde perto do fim");
  const resposta = await fetch(`${BASE}${caminho}?${new URLSearchParams(parametros)}`, {
    headers: { Authorization: `Bearer ${process.env.QUARTOVERDE_API_KEY}` },
    // Sem o cache do Next: a resposta fica no máximo 1 minuto em memória e 2 na CDN,
    // para nunca servir uma vaga de horas atrás.
    cache: "no-store",
    signal: AbortSignal.timeout(TEMPO_LIMITE_MS),
  });
  anotarLimite(resposta);
  if (!resposta.ok) throw new Error(`QuartoVerde respondeu ${resposta.status} em ${caminho}`);
  return resposta.json() as Promise<T>;
}

/** Traduz a cotação da QuartoVerde para a situação mostrada no site. */
export function interpretarCotacao(quote: RespostaQuote, pessoas: number): Cotacao {
  const categorias = quote.room_categories.filter((c) => c.max_guests === null || c.max_guests >= pessoas);
  if (categorias.length === 0) return { vaga: "sem-dados" };
  const comVaga = categorias.filter((c) => c.available_rooms > 0);
  if (comVaga.length === 0) return { vaga: "lotado" };

  const planos = comVaga.flatMap((c) =>
    c.rate_plans.filter((p) => ehTarifaDoSite(p.name)).map((plano) => ({ plano, livres: c.available_rooms })),
  );
  const ofertas = planos.filter(({ plano }) => plano.unavailable_reason === null && plano.total_with_taxes !== null);
  if (ofertas.length > 0) {
    return {
      vaga: "livre",
      total: Math.min(...ofertas.map(({ plano }) => Number(plano.total_with_taxes))),
      ultima: ofertas.reduce((soma, o) => soma + o.livres, 0) === 1,
    };
  }
  const minimos = planos.filter(({ plano }) => plano.unavailable_reason === "min_stay");
  if (minimos.length > 0) {
    return { vaga: "minimo", minNoites: Math.min(...minimos.map(({ plano }) => plano.min_stay)) };
  }
  const fechado = ["stop_sell", "closed_to_arrival", "closed_to_departure"];
  if (planos.some(({ plano }) => fechado.includes(plano.unavailable_reason ?? ""))) return { vaga: "lotado" };
  return { vaga: "sem-dados" };
}

/** Situação da estadia para 1, 2, 3 e 4 pessoas. */
export async function cotarEstadia(checkin: string, checkout: string): Promise<Cotacao[]> {
  return Promise.all(
    Array.from({ length: MAX_PESSOAS }, async (_, i) => {
      const quote = await consultar<RespostaQuote>("/quote/", {
        checkin_date: checkin,
        checkout_date: checkout,
        adults: String(i + 1),
      });
      return interpretarCotacao(quote, i + 1);
    }),
  );
}

/** Junta vagas e diárias por noite. Noites sem a tarifa do site ficam de fora (o site usa a tabela). */
export function montarCalendario(vagas: RespostaAvailability, tarifas: RespostaRates): Record<string, NoiteCalendario> {
  const livres = new Map<string, number>();
  for (const c of vagas.room_categories) for (const n of c.nights) livres.set(`${c.id}|${n.date}`, n.available);

  // Categoria com quarto livre, mas sem a tarifa do site nessa noite: não dá para dizer que está lotado.
  const comTarifa = new Set(tarifas.rate_plans.filter((r) => ehTarifaDoSite(r.rate_plan.name)).map((r) => r.room_category.id));
  const semTarifa = new Set<string>();
  for (const [chave, qtd] of livres) {
    const [categoria, data] = chave.split("|");
    if (qtd > 0 && !comTarifa.has(categoria)) semTarifa.add(data);
  }

  const noites: Record<string, NoiteCalendario> = {};
  const minimos: Record<string, number> = {};
  for (const plano of tarifas.rate_plans) {
    if (!ehTarifaDoSite(plano.rate_plan.name)) continue;
    for (const n of plano.nights) {
      const noite = (noites[n.date] ??= { p: Array<number | null>(MAX_PESSOAS).fill(null) });
      if (!livres.get(`${plano.room_category.id}|${n.date}`)) continue;
      if (!n.within_plan_dates && n.price === null) {
        semTarifa.add(n.date);
        continue;
      }
      minimos[n.date] = Math.min(minimos[n.date] ?? Infinity, n.min_stay);
      for (let i = 0; i < MAX_PESSOAS; i++) {
        const preco = n.prices_by_guests[i];
        if (preco == null) continue;
        noite.p[i] = Math.min(noite.p[i] ?? Infinity, Number(preco));
      }
    }
  }
  for (const [data, min] of Object.entries(minimos)) if (min > 1) noites[data].min = min;
  for (const data of semTarifa) if (noites[data]?.p.some((v) => v === null)) delete noites[data];
  return noites;
}

export async function lerCalendario(inicio: string, fim: string): Promise<Record<string, NoiteCalendario>> {
  const periodo = { start_date: inicio, end_date: fim };
  const [vagas, tarifas] = await Promise.all([
    consultar<RespostaAvailability>("/availability/", periodo),
    consultar<RespostaRates>("/rates/", periodo),
  ]);
  return montarCalendario(vagas, tarifas);
}

/** Hoje em Aracaju, AAAA-MM-DD, somando N dias. */
export function hojeNaPousada(mais = 0): string {
  const hoje = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Maceio" }).format(new Date());
  const d = new Date(`${hoje}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + mais);
  return d.toISOString().slice(0, 10);
}

/** Resposta guardada 2 minutos na CDN; falhas não são guardadas. */
export const responder = (corpo: unknown, status = 200) =>
  Response.json(corpo, {
    status,
    headers: { "Cache-Control": status === 200 ? "public, max-age=0, s-maxage=120" : "no-store" },
  });

/** Registra a falha no log do servidor, sem a chave, e avisa o site para usar a tabela. */
export function responderFalha(erro: unknown) {
  console.error("[vagas]", erro instanceof Error ? erro.message : "falha desconhecida");
  return responder({ erro: "indisponivel" }, 503);
}
