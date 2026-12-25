import Image from "next/image";

/** Foto da praia de ponta a ponta, que se move devagar com a rolagem. */
export default function FaixaPraia() {
  return (
    <section className="faixa-praia" aria-labelledby="titulo-praia">
      <div className="faixa-praia-foto">
        <Image src="/fotos/novas/praia.jpg" alt="Praia de Aruana com o mar e a areia ao sol" fill sizes="100vw" />
      </div>
      <h2 id="titulo-praia" className="titulo" data-efeito="texto">
        Aruana no fim da tarde
      </h2>
    </section>
  );
}
