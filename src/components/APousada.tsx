import Image from "next/image";
import { CAFE_DA_MANHA, GALERIA, formatarPreco } from "@/data/pousada";
import Icone, { type NomeIcone } from "./Icones";

const COMODIDADES: { texto: string; icone: NomeIcone }[] = [
  { texto: "Ar-condicionado em todas as suítes", icone: "neve" },
  { texto: "Wi-Fi de fibra", icone: "wifi" },
  { texto: "Estacionamento gratuito", icone: "carro" },
  { texto: `Café da manhã à parte, R$ ${formatarPreco(CAFE_DA_MANHA)} por pessoa/dia`, icone: "cafe" },
];

/** Foto grande de um lado, texto do outro, e embaixo o mosaico de fotos. */
export default function APousada() {
  return (
    <section id="pousada">
      <div className="metade">
        <div className="metade-foto foto" data-efeito="foto">
          <Image
            src="/fotos/novas/fachada.jpg"
            alt="Pátio e fachada da Pousada Aruamar com o telhado azul"
            fill
            sizes="(max-width: 860px) 100vw, 50vw"
          />
        </div>
        <div className="metade-texto">
          <h2 className="titulo titulo-secao">Do jardim ao salão do café</h2>
          <p className="texto-secao">
            O caminho de entrada passa pelo jardim e leva até a recepção. O salão do café tem parede de vidro e vista
            para o verde.
          </p>
          <ul className="comodidades">
            {COMODIDADES.map((c) => (
              <li key={c.texto}>
                <Icone nome={c.icone} />
                {c.texto}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mosaico" role="group" aria-label="Fotos da pousada">
        {GALERIA.map((foto) => (
          <div key={foto.src} className="foto" data-efeito="foto" data-tamanho={foto.tamanho}>
            <Image
              src={foto.src ?? ""}
              alt={foto.alt}
              fill
              sizes={foto.tamanho === "grande" || foto.tamanho === "larga" ? "(max-width: 860px) 100vw, 50vw" : "(max-width: 860px) 50vw, 25vw"}
              style={{ objectPosition: foto.posicao }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
