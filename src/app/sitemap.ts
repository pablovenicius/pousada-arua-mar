import type { MetadataRoute } from "next";
import { TARIFAS_ATUALIZADAS_EM } from "@/data/tarifas";
import { SITE } from "@/lib/seo";

/** Ao criar uma página nova, inclua o endereço aqui. */
const PAGINAS = ["/", "/quarto-individual", "/quarto-duplo", "/quarto-triplo", "/quarto-quadruplo", "/politica-de-cancelamento", "/politica-de-privacidade"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGINAS.map((pagina) => ({
    url: `${SITE}${pagina}`,
    lastModified: TARIFAS_ATUALIZADAS_EM,
  }));
}
