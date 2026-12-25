import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFlutuante from "@/components/WhatsAppFlutuante";
import { CONTATO } from "@/data/pousada";
import { metadadosPagina } from "@/lib/seo";

export const metadata = metadadosPagina({
  titulo: "Política de privacidade | Pousada Aruamar",
  descricao: "Quais dados o site da Pousada Aruamar usa, para quê, com quem são compartilhados e como pedir a exclusão.",
  caminho: "/politica-de-privacidade",
});

const SECOES: { titulo: string; textos: string[] }[] = [
  {
    titulo: "O que o site recebe de você",
    textos: [
      "O site não tem cadastro nem formulário e não pede nome, documento ou cartão. As datas que você escolhe no simulador são enviadas à QuartoVerde, o sistema de reservas da pousada, só para consultar vaga e preço.",
      "O número de conexão do seu aparelho (IP) é usado por cerca de um minuto para limitar consultas repetidas. A Vercel, que hospeda o site, também registra acessos e mede a velocidade das páginas.",
    ],
  },
  {
    titulo: "Quando você chama no WhatsApp",
    textos: [
      "O botão abre o WhatsApp com uma mensagem pronta, que pode trazer as datas, a suíte e o link por onde você chegou ao site. Nada é enviado antes de você tocar em enviar. A partir daí, a conversa segue também as regras do WhatsApp, e a pousada usa os seus dados para atender e fazer a reserva.",
    ],
  },
  {
    titulo: "Google",
    textos: [
      "O site usa a tag do Google Ads, que pode gravar cookies e informa ao Google quando alguém toca em um botão de WhatsApp. Serve para a pousada saber se os anúncios funcionam. O mapa da página inicial também é carregado do Google.",
      "Você pode bloquear ou apagar os cookies nas configurações do navegador. O site continua funcionando.",
    ],
  },
  {
    titulo: "Seus direitos",
    textos: [
      "Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir para ver, corrigir ou apagar os dados que a pousada tem sobre você.",
    ],
  },
];

export default function PoliticaDePrivacidade() {
  return (
    <div>
      <Header />
      <main className="pagina-texto">
        <h1 className="titulo">Política de privacidade</h1>
        {SECOES.map((s) => (
          <section key={s.titulo}>
            <h2>{s.titulo}</h2>
            {s.textos.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </section>
        ))}
        <p>
          Escreva para <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a>. Texto atualizado em 24/12/2026.
        </p>
      </main>
      <Footer />
      <WhatsAppFlutuante />
    </div>
  );
}
