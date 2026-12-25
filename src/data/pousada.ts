import type { Arredor, Contato, Foto, FotoGaleria, Mimo, Quarto } from "@/types/pousada";

export const DIARIA_MINIMA = 130;
export const DIARIA_MAXIMA = 210;
export const CAFE_DA_MANHA = 40;

// Um formatador só para todos os preços: criar um por valor deixa a página lenta no celular
const formatadorPreco = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const formatarPreco = (valor: number): string => formatadorPreco.format(valor);

export const CONTATO: Contato = {
  telefone: "(79) 98119-8298",
  email: "aruamarpousada@gmail.com",
  endereco: ["Rua Evaldo Campos Junior, 564", "Bairro: Aruana, Aracaju - SE, 49000-203"],
  checkIn: "Check-in a partir das 13h",
  checkOut: "Check-out até 11h",
  instagram: "https://www.instagram.com/pousadaaruamar",
  instagramUsuario: "@pousadaaruamar",
  mapa: "https://www.google.com/maps/search/?api=1&query=Rua+Evaldo+Campos+Junior+564+Aruana+Aracaju+SE",
};


export const linkWhatsApp = (telefone: string = CONTATO.telefone, mensagem?: string): string => {
  const numero = telefone.replace(/\D/g, "");
  const base = `https://wa.me/55${numero}`;
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base;
};

/** Mensagem enviada por todos os botões de WhatsApp do site. */
export const MENSAGEM_PADRAO =
  "Olá! Vim pelo Site / Instagram e gostaria de saber mais sobre as reservas e suítes na Pousada Aruamar.";

// URL da página individual de cada suíte (as rotas continuam /quarto-individual, /quarto-duplo…)
export const caminhoQuarto = (quartoId: string): string => `/quarto-${quartoId}`;

export const FOTO_HERO: Foto = {
  src: "/fotos/foto-pousada-vista-do-mar.jpeg",
  alt: "Fachada da Pousada Aruamar com o telhado azul",
  placeholder: "Foto da fachada da pousada",
};

/** Fotos do mosaico da seção "A pousada". */
export const GALERIA: FotoGaleria[] = [
  { src: "/fotos/novas/varanda.jpg", alt: "Varanda com vista para o pátio", placeholder: "Varanda com vista para o pátio", tamanho: "grande", posicao: "center 60%" },
  { src: "/fotos/novas/mesas.jpg", alt: "Salão do café com mesas e parede de vidro", placeholder: "Salão do café com mesas e parede de vidro", tamanho: "alta", posicao: "62% center" },
  { src: "/fotos/novas/cafe.jpg", alt: "Mesas postas para o café da manhã", placeholder: "Mesas postas para o café da manhã", tamanho: "normal", posicao: "center 45%" },
  { src: "/fotos/novas/lobby.jpg", alt: "Área de convivência com sofá e plantas", placeholder: "Área de convivência com sofá e plantas", tamanho: "normal", posicao: "center 40%" },
  { src: "/fotos/novas/vidro.jpg", alt: "Salão com vista para o jardim", placeholder: "Salão com vista para o jardim", tamanho: "normal", posicao: "center" },
  { src: "/fotos/novas/caminho.jpg", alt: "Caminho de entrada ao lado do jardim", placeholder: "Caminho de entrada ao lado do jardim", tamanho: "normal", posicao: "center 42%" },
  { src: "/fotos/novas/suite-casal-solteiro.jpg", alt: "Suíte com cama de casal, cama de solteiro e toalhas", placeholder: "Suíte com cama de casal, cama de solteiro e toalhas", tamanho: "larga", posicao: "center 66%" },
];

export const MIMOS: Mimo[] = [
  { titulo: "Ar-condicionado", texto: "Em todas as suítes, com controle individual." },
  { titulo: "Wi-Fi de fibra", texto: "Estável em toda extensão da pousada." },
  { titulo: "Estacionamento", texto: "Vaga gratuita para hóspedes." },
];

export const QUARTOS: Quarto[] = [
  {
    id: "individual",
    nome: "Individual",
    capacidade: 1,
    pessoas: "1 pessoa",
    preco: 130,
    camas: "1 cama de casal larga",
    idealPara: "Quem viaja só",
    texto: "Cama de casal larga, mesa e banheiro privativo. Para quem viaja só.",
    foto: { src: "/fotos/suite-individual.jpg", alt: "Suíte Individual com cama de casal, criado-mudo, espelho e mesa com cadeiras", placeholder: "Suíte individual" },
    detalhes: [
      "Mesmo para uma pessoa só, a cama é de casal. A mesa serve para trabalhar ou fazer um lanche no quarto.",
      "A diária é a mesma para 1 ou 2 pessoas. Se alguém for viajar com você, veja também a Suíte Dupla.",
    ],
  },
  {
    id: "duplo",
    nome: "Dupla",
    capacidade: 2,
    pessoas: "2 pessoas",
    preco: 130,
    camas: "1 cama de casal ou 2 de solteiro",
    idealPara: "Casais e amigos",
    texto: "Cama de casal ou duas de solteiro, à sua escolha, com mesa e banheiro privativo.",
    foto: { src: "/fotos/suite-dupla.jpg", alt: "Suíte Dupla com cama de casal, mesa, TV na parede e ar-condicionado", placeholder: "Suíte dupla" },
    detalhes: [
      "Ao reservar, diga no WhatsApp se prefere a cama de casal ou as duas de solteiro.",
      "O preço é por suíte, não por pessoa: duas pessoas pagam a mesma diária de uma.",
    ],
  },
  {
    id: "triplo",
    nome: "Tripla",
    capacidade: 3,
    pessoas: "3 pessoas",
    preco: 170,
    camas: "1 cama de casal + 1 de solteiro",
    idealPara: "Casal com um filho",
    texto: "Cama de casal mais solteiro, mesa e banheiro privativo. Para casal com um filho.",
    foto: { src: "/fotos/suite-tripla.jpg", alt: "Suíte Tripla com cama de casal, cama de solteiro, mesa com cadeiras e ar-condicionado", placeholder: "Suíte tripla" },
    maisFotos: [
      { src: "/fotos/novas/suite-ampla.jpg", alt: "Cama de casal e cama de solteiro lado a lado, com armário", placeholder: "Camas da suíte" },
      { src: "/fotos/novas/suite-casal-solteiro.jpg", alt: "Toalhas sobre a cama de casal, com a cama de solteiro ao fundo", placeholder: "Toalhas sobre a cama" },
    ],
    detalhes: [
      "A cama de casal e a de solteiro ficam no mesmo quarto, então os pais dormem perto da criança.",
      "A terceira pessoa acrescenta R$ 40,00 por noite à diária de casal.",
    ],
  },
  {
    id: "quadruplo",
    nome: "Quádrupla",
    capacidade: 4,
    pessoas: "4 pessoas",
    preco: 210,
    camas: "1 cama de casal + 2 de solteiro",
    idealPara: "Família inteira",
    texto:
      "Cama de casal e duas de solteiro, mesa, banheiro privativo e espaço para a bagagem da família inteira.",
    foto: { src: "/fotos/suite-quadrupla.jpg", alt: "Suíte Quádrupla com duas camas de solteiro, cama de casal e mesa com cadeiras", placeholder: "Suíte quádrupla" },
    detalhes: [
      "Quatro pessoas ficam na mesma suíte, sem precisar reservar dois quartos.",
      "A terceira e a quarta pessoa acrescentam R$ 40,00 cada uma por noite à diária de casal.",
    ],
  },
];

export const ARREDORES: Arredor[] = [
  { lugar: "Praia principal", minutos: 5, tipo: "a-pe", rotulo: "400 m" },
  { lugar: "Restaurantes e bares", minutos: 5, tipo: "a-pe" },
  { lugar: "Food park", minutos: 5, tipo: "a-pe" },
  { lugar: "Shopping", minutos: 3, tipo: "carro" },
  { lugar: "Aeroporto", minutos: 9, tipo: "carro" },
  { lugar: "Rodoviária", minutos: 20, tipo: "carro" },
];
