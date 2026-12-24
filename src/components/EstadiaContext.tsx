"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { PRIMEIRA_NOITE } from "@/data/tarifas";
import type { Cotacao, NoiteCalendario, RespostaCalendario, RespostaCotacao } from "@/types/vagas";

/** AAAA-MM-DD de hoje + N dias, no fuso do navegador. */
export function dataMais(dias: number): string {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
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

const nadaMuda = () => () => {};

/** false na renderização do servidor e na hidratação; true depois, no navegador. */
export function useNoNavegador(): boolean {
  return useSyncExternalStore(nadaMuda, () => true, () => false);
}

interface Estadia {
  checkin: string;
  checkout: string;
  hospedes: number;
  cafe: boolean;
  setCheckin: (v: string) => void;
  setCheckout: (v: string) => void;
  setHospedes: (v: number) => void;
  setCafe: (v: boolean) => void;
  /** Vagas e diárias da QuartoVerde por noite; null = sem integração ou sem resposta (vale a tabela). */
  calendario: Record<string, NoiteCalendario> | null;
  /** Situação da estadia escolhida para N pessoas: "consultando", a cotação, ou null (vale a tabela). */
  cotacaoPara: (pessoas: number) => Cotacao | "consultando" | null;
}

/** Espera antes de consultar, para não pedir a cada toque quando as datas mudam em sequência. */
const ESPERA_MS = 200;

async function buscar<T>(url: string, signal: AbortSignal): Promise<T | null> {
  try {
    const r = await fetch(url, { signal });
    return r.ok ? ((await r.json()) as T) : null;
  } catch {
    return null; // sem rede ou QuartoVerde fora do ar: o site segue com a tabela
  }
}

const EstadiaCtx = createContext<Estadia | null>(null);

/**
 * Datas, hóspedes e café escolhidos pelo visitante, compartilhados entre o simulador
 * e a seção de suítes. Assim o preço da suíte é sempre o das datas simuladas.
 */
export function EstadiaProvider({ children }: { children: ReactNode }) {
  // Exemplo inicial: 1 noite, 1 pessoa, daqui a 7 dias (nunca antes da primeira noite com preço).
  const [exemplo] = useState(() => maisTarde(dataMais(7), PRIMEIRA_NOITE));
  const [{ checkin, checkout }, setDatas] = useState(() => ({ checkin: exemplo, checkout: diaSeguinte(exemplo) }));
  const setCheckin = (v: string) => setDatas((d) => ({ ...d, checkin: v }));
  const setCheckout = (v: string) => setDatas((d) => ({ ...d, checkout: v }));
  const [hospedes, setHospedes] = useState(1);
  const [cafe, setCafe] = useState(false);
  const [calendario, setCalendario] = useState<Record<string, NoiteCalendario> | null>(null);
  // null = ainda não se sabe se a integração está ligada
  const [ativo, setAtivo] = useState<boolean | null>(null);
  const [cotacao, setCotacao] = useState<{ estadia: string; pessoas: Cotacao[] | null } | null>(null);
  const estadia = `${checkin}|${checkout}`;

  useEffect(() => {
    const controle = new AbortController();
    buscar<RespostaCalendario>("/api/calendario", controle.signal).then((r) => {
      if (controle.signal.aborted) return;
      setAtivo(r ? r.ativo : true);
      if (!r?.ativo) return;
      setCalendario(r.noites);
      // O exemplo inicial não pode cair num dia lotado: vai para a primeira noite livre depois dele.
      // Só troca se o visitante ainda não escolheu datas.
      const livre = (d: string) => r.noites[d]?.p[0] != null && !r.noites[d].min;
      if (!r.noites[exemplo] || livre(exemplo)) return;
      const novo = Object.keys(r.noites).sort().find((d) => d > exemplo && livre(d));
      if (!novo) return;
      const intacto = (e: { checkin: string; checkout: string }) => e.checkin === exemplo && e.checkout === diaSeguinte(exemplo);
      setDatas((atual) => (intacto(atual) ? { checkin: novo, checkout: diaSeguinte(novo) } : atual));
    });
    return () => controle.abort();
  }, [exemplo]);

  useEffect(() => {
    if (!ativo || checkout <= checkin) return;
    const controle = new AbortController();
    const espera = setTimeout(async () => {
      const r = await buscar<RespostaCotacao>(`/api/cotacao?checkin=${checkin}&checkout=${checkout}`, controle.signal);
      if (!controle.signal.aborted) setCotacao({ estadia: `${checkin}|${checkout}`, pessoas: r?.ativo ? r.pessoas : null });
    }, ESPERA_MS);
    return () => {
      clearTimeout(espera);
      controle.abort();
    };
  }, [ativo, checkin, checkout]);

  const cotacaoPara = (pessoas: number): Cotacao | "consultando" | null => {
    if (!ativo || checkout <= checkin) return null;
    if (cotacao?.estadia !== estadia) return "consultando";
    return cotacao.pessoas?.[pessoas - 1] ?? null;
  };

  return (
    <EstadiaCtx.Provider
      value={{ checkin, checkout, hospedes, cafe, setCheckin, setCheckout, setHospedes, setCafe, calendario, cotacaoPara }}
    >
      {children}
    </EstadiaCtx.Provider>
  );
}

export function useEstadia(): Estadia {
  const ctx = useContext(EstadiaCtx);
  if (!ctx) throw new Error("useEstadia precisa estar dentro de <EstadiaProvider>");
  return ctx;
}
