import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Selos from "@/components/Selos";
import APousada from "@/components/APousada";
import Acomodacoes from "@/components/Acomodacoes";
import Localizacao from "@/components/Localizacao";
import Reserva from "@/components/Reserva";
import Footer from "@/components/Footer";
import WhatsAppFlutuante from "@/components/WhatsAppFlutuante";
import { EstadiaProvider } from "@/components/EstadiaContext";

export default function Home() {
  return (
    <div style={{ overflowX: "hidden" }}>
      <Header />
      {/* As datas do simulador também definem o preço mostrado nas suítes e no quadro de preços */}
      <EstadiaProvider>
        <main>
          <Hero />
          <Selos />
          <APousada />
          <Acomodacoes />
          <Localizacao />
          <Reserva />
        </main>
      </EstadiaProvider>
      <Footer />
      <WhatsAppFlutuante />
    </div>
  );
}
