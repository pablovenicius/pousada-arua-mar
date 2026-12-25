/** Dados estruturados (JSON-LD) que o Google lê. Não aparece na tela. */
export default function FichaGoogle({ dados }: { dados: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, "\\u003c") }}
    />
  );
}
