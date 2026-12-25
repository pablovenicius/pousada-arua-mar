import type { Metadata } from "next";
import { CONTATO, DIARIA_MINIMA, MIMOS, caminhoQuarto, formatarPreco } from "@/data/pousada";
import type { Quarto } from "@/types/pousada";

/** Endereço oficial: é o que o Google deve mostrar, mesmo que a página abra por outro endereço. */
export const SITE = "https://www.pousadaaruamar.com.br";
const NOME = "Pousada Aruamar";
const ID_POUSADA = `${SITE}/#pousada`;

interface DadosPagina {
  titulo: string;
  descricao: string;
  caminho: string;
  /** Foto da prévia do link no WhatsApp e nas redes, em 1200 × 630. */
  imagem?: string;
  altImagem?: string;
}

/** Título, descrição, endereço oficial e prévia do link de cada página. */
export const metadadosPagina = ({
  titulo,
  descricao,
  caminho,
  imagem = "/previa/pousada.jpg",
  altImagem = "Fachada da Pousada Aruamar com o telhado azul",
}: DadosPagina): Metadata => ({
  title: titulo,
  description: descricao,
  alternates: { canonical: caminho },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: NOME,
    title: titulo,
    description: descricao,
    url: caminho,
    images: [{ url: imagem, width: 1200, height: 630, alt: altImagem }],
  },
  twitter: { card: "summary_large_image" },
});

/** Ficha da pousada para o Google. Só dados que também aparecem escritos no site. */
export const fichaPousada = () => ({
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "@id": ID_POUSADA,
  name: NOME,
  url: `${SITE}/`,
  logo: `${SITE}/logo-aruamar.jpg`,
  image: [`${SITE}/previa/pousada.jpg`, `${SITE}/fotos/novas/fachada.jpg`, `${SITE}/fotos/novas/varanda.jpg`, `${SITE}/fotos/suite-individual.jpg`],
  telephone: `+55${CONTATO.telefone.replace(/\D/g, "")}`,
  email: CONTATO.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: CONTATO.endereco[0],
    addressLocality: "Aracaju",
    addressRegion: "SE",
    postalCode: "49000-203",
    addressCountry: "BR",
  },
  hasMap: CONTATO.mapa,
  sameAs: [CONTATO.instagram],
  checkinTime: "13:00",
  checkoutTime: "11:00",
  priceRange: `A partir de R$ ${formatarPreco(DIARIA_MINIMA)} na baixa temporada`,
  amenityFeature: MIMOS.map((m) => ({ "@type": "LocationFeatureSpecification", name: m.titulo, value: true })),
});

/** Ficha da suíte e o caminho dela dentro do site. */
export const fichaSuite = (quarto: Quarto) => {
  const url = `${SITE}${caminhoQuarto(quarto.id)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HotelRoom",
        "@id": `${url}#suite`,
        name: `Suíte ${quarto.nome}`,
        description: quarto.texto,
        url,
        image: [quarto.foto, ...(quarto.maisFotos ?? [])].map((f) => `${SITE}${f.src}`),
        bed: quarto.camas,
        occupancy: { "@type": "QuantitativeValue", maxValue: quarto.capacidade, unitCode: "C62" },
        containedInPlace: { "@type": "LodgingBusiness", "@id": ID_POUSADA, name: NOME, url: `${SITE}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: NOME, item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: `Suíte ${quarto.nome}`, item: url },
        ],
      },
    ],
  };
};
