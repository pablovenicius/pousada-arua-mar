import { SELOS } from "@/data/pousada";

/** Fatos curtos da pousada, numa linha discreta logo abaixo do simulador. */
export default function Selos() {
  return (
    <section
      aria-label="Destaques"
      style={{ maxWidth: 1200, margin: "0 auto", padding: "48px clamp(20px, 4vw, 32px) 0" }}
    >
      <dl
        style={{
          margin: 0,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          borderTop: "1px solid var(--linha)",
        }}
      >
        {SELOS.map((selo) => (
          <div key={selo.rotulo} style={{ padding: "20px 24px 0 0", display: "flex", flexDirection: "column", gap: 4 }}>
            <dt className="num" style={{ fontSize: 24, lineHeight: "32px", fontWeight: 500 }}>
              {selo.valor}
            </dt>
            <dd style={{ margin: 0, fontSize: 15, color: "var(--texto-2)" }}>{selo.rotulo}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
