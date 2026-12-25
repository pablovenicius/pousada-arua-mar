import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Selos from "@/components/Selos";
import APousada from "@/components/APousada";
import Acomodacoes from "@/components/Acomodacoes";
import QuadroPrecos from "@/components/QuadroPrecos";
import Efeitos from "@/components/Efeitos";
import FaixaPraia from "@/components/FaixaPraia";
import Localizacao from "@/components/Localizacao";
import Reserva from "@/components/Reserva";
import Footer from "@/components/Footer";
import WhatsAppFlutuante from "@/components/WhatsAppFlutuante";
import { EstadiaProvider } from "@/components/EstadiaContext";
import FichaGoogle from "@/components/FichaGoogle";
import { fichaPousada, metadadosPagina } from "@/lib/seo";

export const metadata = metadadosPagina({
  titulo: "Pousada Aruamar: hospedagem a 400 metros da praia em Aracaju",
  descricao:
    "Suítes para 1 a 4 pessoas no bairro Aruana, a 400 metros da praia. Diárias a partir de R$ 130,00 na baixa temporada, recepção 24 horas e café à parte.",
  caminho: "/",
});

export default function Home() {
  return (
    <div className="inicio">
      <FichaGoogle dados={fichaPousada()} />
      <Header />
      {/* As datas do simulador também definem o preço mostrado nas suítes e no quadro de preços */}
      <EstadiaProvider>
        <main>
          <Hero />
          <Selos />
          <APousada />
          <Acomodacoes />
          <section className="faixa-precos">
            <div>
              <QuadroPrecos />
            </div>
          </section>
          <FaixaPraia />
          <Localizacao />
          <Reserva />
        </main>
      </EstadiaProvider>
      <Footer />
      <WhatsAppFlutuante />
      <Efeitos />
    </div>
  );
}
