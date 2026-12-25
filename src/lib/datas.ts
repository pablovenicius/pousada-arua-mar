// Contas de data usadas no servidor e no navegador. Datas sempre em AAAA-MM-DD.

/** AAAA-MM-DD de hoje em Aracaju + N dias. Sergipe fica em UTC-3 o ano todo, sem horário de verão. */
export function dataMais(dias: number): string {
  return new Date(Date.now() - 3 * 36e5 + dias * 864e5).toISOString().slice(0, 10);
}

/** Dia seguinte a uma data AAAA-MM-DD. */
export function diaSeguinte(iso: string, dias = 1): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}

/** O dia mais tarde entre dois AAAA-MM-DD. */
export const maisTarde = (a: string, b: string) => (a > b ? a : b);

/** "2026-11-20" → "20/11" */
export const diaMes = (iso: string) => iso.split("-").reverse().slice(0, 2).join("/");

/** "2026-11-20" → "20/11/2026" */
export const dataBr = (iso: string) => iso.split("-").reverse().join("/");
