import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LinkWhatsApp from "@/components/LinkWhatsApp";
import WhatsAppFlutuante from "@/components/WhatsAppFlutuante";
import { CAFE_DA_MANHA, CONTATO, MENSAGEM_PADRAO, formatarPreco, linkWhatsApp } from "@/data/pousada";
import { metadadosPagina } from "@/lib/seo";

export const metadata = metadadosPagina({
  titulo: "Política de cancelamento | Pousada Aruamar",
  descricao: "Como funcionam o sinal da reserva e o cancelamento na Pousada Aruamar: sinal de uma diária, que vira crédito por 90 dias.",
  caminho: "/politica-de-cancelamento",
});

export default function PoliticaDeCancelamento() {
  return (
    <div>
      <Header />
      <main className="pagina-texto">
        <h1 className="titulo">Política de cancelamento</h1>
        <section>
          <h2>Sinal da reserva</h2>
          <p>Para confirmar a reserva, a pousada pede um sinal no valor de uma diária.</p>
        </section>
        <section>
          <h2>Se você cancelar</h2>
          <p>O sinal não é devolvido em dinheiro. O valor vira crédito para outra hospedagem na pousada, válido por 90 dias.</p>
        </section>
        <section>
          <h2>Café da manhã</h2>
          <p>O café da manhã é cobrado à parte: R$ {formatarPreco(CAFE_DA_MANHA)} por pessoa por dia.</p>
        </section>
        <p>
          Para cancelar ou mudar as datas, chame no WhatsApp{" "}
          <LinkWhatsApp href={linkWhatsApp(undefined, MENSAGEM_PADRAO)} target="_blank" rel="noopener noreferrer">
            {CONTATO.telefone}
          </LinkWhatsApp>
          . Texto atualizado em 24/12/2026.
        </p>
      </main>
      <Footer />
      <WhatsAppFlutuante />
    </div>
  );
}
