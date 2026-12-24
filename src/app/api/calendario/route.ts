import { hojeNaPousada, integracaoAtiva, lerCalendario, responder, responderFalha } from "@/lib/quartoverde";

export const dynamic = "force-dynamic";

/** Vagas e diárias das próximas 366 noites, para o calendário do simulador. */
export async function GET() {
  if (!integracaoAtiva()) return responder({ ativo: false });
  try {
    return responder({ ativo: true, noites: await lerCalendario(hojeNaPousada(), hojeNaPousada(365)) });
  } catch (erro) {
    return responderFalha(erro);
  }
}
