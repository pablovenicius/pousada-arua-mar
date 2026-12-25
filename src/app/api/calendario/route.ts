import { esperaDoVisitante, respostaLimite } from "@/lib/limite";
import { hojeNaPousada, integracaoAtiva, lerCalendario, responder, responderFalha } from "@/lib/quartoverde";

export const dynamic = "force-dynamic";

/** Vagas e diárias das próximas 366 noites, para o calendário do simulador. */
export async function GET(request: Request) {
  if (!integracaoAtiva()) return responder({ ativo: false });
  // Endereço com parâmetro inventado escaparia da cópia guardada na CDN
  if (new URL(request.url).search) return responder({ erro: "parametro-invalido" }, 400);
  const espera = esperaDoVisitante(request, "calendario", 10);
  if (espera) return respostaLimite(espera);
  try {
    return responder({ ativo: true, noites: await lerCalendario(hojeNaPousada(), hojeNaPousada(365)) });
  } catch (erro) {
    return responderFalha(erro);
  }
}
