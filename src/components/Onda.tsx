/**
 * A linha ondulada do telhado azul da pousada: o detalhe próprio do site.
 * Usada só acima dos títulos de seção, sempre do mesmo jeito.
 */
export default function Onda({ cor = "var(--coral)" }: { cor?: string }) {
  return (
    <svg width="48" height="10" viewBox="0 0 48 10" fill="none" aria-hidden="true" style={{ display: "block" }}>
      <path
        d="M1 6c3.5 0 3.5-4 7-4s3.5 4 7 4 3.5-4 7-4 3.5 4 7 4 3.5-4 7-4 3.5 4 7 4 3.5-4 4-4"
        stroke={cor}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
