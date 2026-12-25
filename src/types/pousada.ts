export interface Mimo {
  titulo: string;
  texto: string;
}

export interface Quarto {
  id: string;
  nome: string;
  /** Número máximo de hóspedes da suíte (usado na barra de reserva). */
  capacidade: number;
  pessoas: string;
  preco: number;
  camas: string;
  idealPara: string;
  texto: string;
  foto: Foto;
  /** Mais fotos do quarto, mostradas na página da suíte. */
  maisFotos?: Foto[];
  /** Parágrafos próprios da página da suíte. */
  detalhes: string[];
}

export interface Arredor {
  lugar: string;
  /** Tempo em minutos (desenha a barra proporcional na seção Localização). */
  minutos: number;
  tipo: "a-pe" | "carro";
  /** Texto mostrado no lugar do tempo (ex.: "400 m" para a praia). */
  rotulo?: string;
}

export interface Foto {
  /** Caminho em /public, ex.: "/fotos/hero.jpg". Vazio mostra o placeholder. */
  src?: string;
  alt: string;
  placeholder: string;
}

export interface FotoGaleria extends Foto {
  /** Espaço da foto no mosaico da seção "A pousada". */
  tamanho: "grande" | "alta" | "larga" | "normal";
  /** Parte da foto que fica à vista (object-position). */
  posicao?: string;
}

export interface Contato {
  telefone: string;
  email: string;
  endereco: [string, string];
  checkIn: string;
  checkOut: string;
  instagram: string;
  instagramUsuario: string;
  mapa: string;
}
