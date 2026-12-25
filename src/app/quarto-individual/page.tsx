import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DetalheQuarto from "@/components/DetalheQuarto";
import WhatsAppFlutuante from "@/components/WhatsAppFlutuante";
import FichaGoogle from "@/components/FichaGoogle";
import { QUARTOS } from "@/data/pousada";
import { fichaSuite, metadadosPagina } from "@/lib/seo";

export const metadata = metadadosPagina({
  titulo: "Suíte Individual perto da praia em Aracaju | Pousada Aruamar",
  descricao:
    "Suíte com cama de casal larga, mesa e banheiro privativo, a 400 metros da praia de Aruana. A partir de R$ 130,00 a diária na baixa temporada.",
  caminho: "/quarto-individual",
  imagem: "/previa/suite-individual.jpg",
  altImagem: "Suíte Individual da Pousada Aruamar",
});

export default function QuartoIndividualPage() {
  const quarto = QUARTOS.find((item) => item.id === "individual");
  if (!quarto) notFound();

  return (
    <div style={{ overflowX: "hidden" }}>
      <FichaGoogle dados={fichaSuite(quarto)} />
      <Header />
      <DetalheQuarto quarto={quarto} />
      <Footer />
      <WhatsAppFlutuante />
    </div>
  );
}
