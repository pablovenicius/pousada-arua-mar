import type { NextConfig } from "next";

/**
 * Cabeçalhos de proteção em todas as páginas. O HTTPS obrigatório (HSTS) já é enviado pela Vercel.
 * A política de conteúdo não limita scripts de propósito: isso poderia bloquear a tag do Google Ads.
 */
const CABECALHOS = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      // O endereço técnico da Vercel leva ao oficial, para o Google não ver dois sites iguais.
      // Vale só para o de produção: os endereços de prévia continuam abrindo.
      {
        source: "/:caminho*",
        has: [{ type: "host", value: "pousada-arua-mar.vercel.app" }],
        destination: "https://www.pousadaaruamar.com.br/:caminho*",
        permanent: true,
      },
      // Página do site antigo que ainda aparece no Google
      { source: "/suites", destination: "/#suites", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: CABECALHOS }];
  },
};

export default nextConfig;
