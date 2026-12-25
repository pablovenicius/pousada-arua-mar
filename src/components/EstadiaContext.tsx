"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { PRIMEIRA_NOITE } from "@/data/tarifas";
import { dataMais, diaSeguinte, maisTarde } from "@/lib/datas";
import type { Cotacao, NoiteCalendario, RespostaCalendario, RespostaCotacao } from "@/types/vagas";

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

/** Chegada hoje, saída amanhã (nunca antes da primeira noite com preço). */
function datasDeHoje() {
  const checkin = maisTarde(dataMais(0), PRIMEIRA_NOITE);
  return { checkin, checkout: diaSeguinte(checkin) };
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
  // Começa sempre em hoje, 1 noite, 1 pessoa. Se hoje estiver lotado, o simulador avisa.
  const [{ checkin, checkout }, setDatas] = useState(datasDeHoje);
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
    });
    return () => controle.abort();
  }, []);

  // Aba que ficou aberta de um dia para o outro: a chegada que já passou volta para hoje
  useEffect(() => {
    const aoVoltar = () => {
      if (document.visibilityState !== "visible") return;
      const hoje = datasDeHoje();
      setDatas((atual) => (atual.checkin < hoje.checkin ? hoje : atual));
    };
    document.addEventListener("visibilitychange", aoVoltar);
    return () => document.removeEventListener("visibilitychange", aoVoltar);
  }, []);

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
