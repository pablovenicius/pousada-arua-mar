import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DetalheQuarto from "@/components/DetalheQuarto";
import WhatsAppFlutuante from "@/components/WhatsAppFlutuante";
import FichaGoogle from "@/components/FichaGoogle";
import { QUARTOS } from "@/data/pousada";
import { fichaSuite, metadadosPagina } from "@/lib/seo";

export const metadata = metadadosPagina({
  titulo: "Suíte Dupla perto da praia em Aracaju | Pousada Aruamar",
  descricao:
    "Suíte para 2 pessoas, com cama de casal ou duas de solteiro, a 400 metros da praia de Aruana. A partir de R$ 130,00 a diária na baixa temporada.",
  caminho: "/quarto-duplo",
  imagem: "/previa/suite-dupla.jpg",
  altImagem: "Suíte Dupla da Pousada Aruamar",
});

export default function QuartoDuploPage() {
  const quarto = QUARTOS.find((item) => item.id === "duplo");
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
