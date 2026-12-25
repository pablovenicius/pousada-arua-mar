import { esperaDoVisitante, respostaLimite } from "@/lib/limite";
import { cotarEstadia, hojeNaPousada, integracaoAtiva, responder, responderFalha } from "@/lib/quartoverde";

export const dynamic = "force-dynamic";

const MAX_NOITES = 60;

const ehData = (s: string | null): s is string => {
  if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
};

/** Vaga e preço de uma estadia: /api/cotacao?checkin=AAAA-MM-DD&checkout=AAAA-MM-DD */
export async function GET(request: Request) {
  if (!integracaoAtiva()) return responder({ ativo: false });
  const { searchParams } = new URL(request.url);
  // Parâmetro a mais escaparia da cópia guardada na CDN
  if ([...searchParams.keys()].length !== 2) return responder({ erro: "parametro-invalido" }, 400);
  const checkin = searchParams.get("checkin");
  const checkout = searchParams.get("checkout");
  if (!ehData(checkin) || !ehData(checkout)) return responder({ erro: "datas-invalidas" }, 400);
  const noites = (Date.parse(checkout) - Date.parse(checkin)) / 864e5;
  if (noites < 1 || noites > MAX_NOITES || checkin < hojeNaPousada() || checkin > hojeNaPousada(730)) {
    return responder({ erro: "datas-invalidas" }, 400);
  }
  // Cada cotação faz 4 consultas (1 a 4 pessoas): 12 gastam no máximo 48 das 120 por minuto
  const espera = esperaDoVisitante(request, "cotacao", 12);
  if (espera) return respostaLimite(espera);
  try {
    return responder({ ativo: true, pessoas: await cotarEstadia(checkin, checkout) });
  } catch (erro) {
    return responderFalha(erro);
  }
}
