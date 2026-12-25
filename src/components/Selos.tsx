import Onda from "./Onda";

/** Apresentação curta da pousada, logo depois da abertura. */
export default function Selos() {
  return (
    <section className="apresentacao" aria-labelledby="titulo-apresentacao">
      <div className="apresentacao-texto" data-efeito="texto">
        <Onda />
        <h2 id="titulo-apresentacao" className="titulo titulo-secao">
          Uma pousada tranquila numa rua residencial
        </h2>
        <p className="texto-secao">
          São quatro tipos de suíte, para 1 a 4 pessoas, e um jardim interno. A recepção funciona 24 horas, o
          aeroporto fica a 9 minutos de carro e a reserva é feita direto pelo WhatsApp.
        </p>
      </div>
    </section>
  );
}
