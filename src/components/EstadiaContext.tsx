"use client";

import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react";
import { PRIMEIRA_NOITE } from "@/data/tarifas";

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
  /** Escolhe as datas a partir de um dia (usado pelo quadro de preços). */
  escolherDia: (dia: string, noites: number) => void;
}

const EstadiaCtx = createContext<Estadia | null>(null);

/**
 * Datas, hóspedes e café escolhidos pelo visitante, compartilhados entre o simulador,
 * a seção de suítes e o quadro de preços. Assim o preço da suíte é sempre o das datas simuladas.
 */
export function EstadiaProvider({ children }: { children: ReactNode }) {
  // Exemplo inicial: 1 noite, 1 pessoa, daqui a 7 dias (nunca antes da primeira noite com preço).
  const [checkin, setCheckin] = useState(() => maisTarde(dataMais(7), PRIMEIRA_NOITE));
  const [checkout, setCheckout] = useState(() => diaSeguinte(maisTarde(dataMais(7), PRIMEIRA_NOITE)));
  const [hospedes, setHospedes] = useState(1);
  const [cafe, setCafe] = useState(false);

  const escolherDia = (dia: string, noites: number) => {
    setCheckin(dia);
    setCheckout(diaSeguinte(dia, noites));
  };

  return (
    <EstadiaCtx.Provider
      value={{ checkin, checkout, hospedes, cafe, setCheckin, setCheckout, setHospedes, setCafe, escolherDia }}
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
