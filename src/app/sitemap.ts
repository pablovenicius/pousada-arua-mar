import type { MetadataRoute } from "next";
import { TARIFAS_ATUALIZADAS_EM } from "@/data/tarifas";

const SITE = "https://www.pousadaaruamar.com.br";

/** Ao criar uma página nova, inclua o endereço aqui. */
const PAGINAS = ["/", "/quarto-individual", "/quarto-duplo", "/quarto-triplo", "/quarto-quadruplo"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGINAS.map((pagina) => ({
    url: `${SITE}${pagina}`,
    lastModified: TARIFAS_ATUALIZADAS_EM,
  }));
}
