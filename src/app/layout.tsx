import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GOOGLE_ADS_ID } from "@/lib/gtag";
import OrigemVisita from "@/components/OrigemVisita";
import "./globals.css";

// Interface: Instrument Sans (humana e clara). Títulos grandes: Newsreader (serifada de leitura, sem itálico).
const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--fonte-titulo",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--fonte-texto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pousada Aruamar — hospedagem a 400 metros da praia em Aracaju",
  description:
    "Suítes da Individual à Quádrupla no bairro Aruana, a 400 metros da praia. Diárias a partir de R$ 130,00 na baixa temporada, recepção 24 horas e café da manhã à parte.",
};

// Viewport responsivo padrão: o site se adapta automaticamente ao tamanho da
// tela (celular ou PC), sem zoom manual e sem miniaturizar o layout do desktop.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f4ee",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${newsreader.variable} ${instrumentSans.variable}`}>
      <body>
        {children}
        <SpeedInsights />
        <OrigemVisita />

        {/* Tag do Google (Google Ads) — carregada uma única vez, em todas as páginas */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`} strategy="afterInteractive" />
        <Script id="google-ads-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GOOGLE_ADS_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
