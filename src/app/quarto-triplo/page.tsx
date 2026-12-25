import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DetalheQuarto from "@/components/DetalheQuarto";
import WhatsAppFlutuante from "@/components/WhatsAppFlutuante";
import FichaGoogle from "@/components/FichaGoogle";
import { QUARTOS } from "@/data/pousada";
import { fichaSuite, metadadosPagina } from "@/lib/seo";

export const metadata = metadadosPagina({
  titulo: "Suíte Tripla perto da praia em Aracaju | Pousada Aruamar",
  descricao:
    "Suíte para 3 pessoas, com cama de casal e uma de solteiro, a 400 metros da praia de Aruana. A partir de R$ 170,00 a diária na baixa temporada.",
  caminho: "/quarto-triplo",
  imagem: "/previa/suite-tripla.jpg",
  altImagem: "Suíte Tripla da Pousada Aruamar",
});

export default function QuartoTriploPage() {
  const quarto = QUARTOS.find((item) => item.id === "triplo");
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
