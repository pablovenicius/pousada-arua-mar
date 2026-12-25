import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GOOGLE_ADS_ID } from "@/lib/gtag";
import OrigemVisita from "@/components/OrigemVisita";
import { SITE } from "@/lib/seo";
import "./globals.css";

// Interface: Instrument Sans (humana e clara). Títulos grandes: Newsreader (serifada de leitura, sem itálico).
const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--fonte-titulo",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--fonte-texto",
  display: "swap",
});

export const metadata: Metadata = { metadataBase: new URL(SITE) };

// Viewport responsivo padrão: o site se adapta automaticamente ao tamanho da
// tela (celular ou PC), sem zoom manual e sem miniaturizar o layout do desktop.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f4ee",
};

// Ao atualizar a página, ela volta para o topo: o navegador não repõe a rolagem e o # do endereço sai.
// Roda antes de a página aparecer. Ao sair, devolve o controle ao navegador, para voltar e avançar
// continuarem parando onde a pessoa estava.
const VOLTAR_AO_TOPO = `
if ((performance.getEntriesByType("navigation")[0] || {}).type === "reload") {
  history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  // Alguns navegadores repõem a rolagem mesmo assim: até a pessoa mexer na página, volta para o topo
  var topo = function () { if (scrollY) scrollTo({ top: 0, behavior: "instant" }); };
  var soltar = function () { removeEventListener("scroll", topo); };
  addEventListener("scroll", topo);
  ["pointerdown", "touchstart", "wheel", "keydown", "click"].forEach(function (t) { addEventListener(t, soltar, { once: true, passive: true, capture: true }); });
  addEventListener("load", function () { topo(); setTimeout(soltar, 1500); });
  var devolver = function () { history.scrollRestoration = "auto"; };
  addEventListener("pagehide", devolver);
  addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a[href]")) devolver(); }, true);
}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${newsreader.variable} ${instrumentSans.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: VOLTAR_AO_TOPO }} />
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
