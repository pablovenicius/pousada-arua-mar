"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CAFE_DA_MANHA, MENSAGEM_PADRAO, QUARTOS, formatarPreco, linkWhatsApp } from "@/data/pousada";
import {
  PESSOA_EXTRA,
  PRIMEIRA_NOITE,
  TARIFAS_ATUALIZADAS_EM,
  ULTIMA_NOITE,
  calcularEstadia,
} from "@/data/tarifas";
import { dataBr, diaMes, diaSeguinte } from "@/lib/datas";
import { useEstadia, useNoNavegador } from "./EstadiaContext";
import IconWhatsApp from "./IconWhatsApp";
import Icone from "./Icones";
import { reportWhatsAppClick } from "@/lib/gtag";
import { proximaVaga, situacaoDaEstadia } from "@/lib/estadia";

// O calendário fica fora do código inicial: é baixado depois que a página abre ou no primeiro toque nas datas
const baixarCalendario = () => import("./CalendarioEstadia").then((m) => m.default);
type Calendario = Awaited<ReturnType<typeof baixarCalendario>>;

const rotulo: CSSProperties = { fontSize: 13, color: "var(--texto-3)" };
const rotuloClaro: CSSProperties = { fontSize: 13, color: "var(--noite-texto)" };

const botaoQtd: CSSProperties = {
  width: 40,
  height: 40,
  borderRadius: "var(--raio-controle)",
  border: "1px solid var(--linha-forte)",
  background: "var(--cartao)",
  color: "var(--texto)",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
};

/**
 * Simulador: o hóspede escolhe datas, número de pessoas e café.
 * Vaga e valor vêm da QuartoVerde (/api/cotacao). Sem resposta de lá, o valor sai do calendário
 * de preços do site (data/tarifas.ts): diária de 1 ou 2 pessoas + R$ 40 por pessoa extra.
 * As escolhas ficam no EstadiaContext e também mudam o preço mostrado na seção de suítes.
 */
export default function BarraReserva() {
  const { checkin, checkout, hospedes, cafe, setCheckin, setCheckout, setHospedes, setCafe, calendario, cotacaoPara } =
    useEstadia();
  const [calendarioAberto, setCalendarioAberto] = useState(false);
  const [CalendarioEstadia, setCalendarioEstadia] = useState<Calendario | null>(null);
  // Posição do calendário: logo abaixo do campo de datas, por cima do resto do simulador
  const [posicao, setPosicao] = useState<{ top: number; left: number; width: number } | null>(null);
  const secaoRef = useRef<HTMLElement>(null);
  const datasRef = useRef<HTMLButtonElement>(null);
  const calendarioRef = useRef<HTMLDivElement>(null);

  const abrirCalendario = async () => {
    if (!CalendarioEstadia) {
      const baixado = await baixarCalendario().catch(() => null);
      if (!baixado) return; // sem internet: o próximo toque tenta de novo
      setCalendarioEstadia(() => baixado);
    }
    const secao = secaoRef.current?.getBoundingClientRect();
    const datas = datasRef.current?.getBoundingClientRect();
    if (!secao || !datas) return;
    const esquerda = datas.left - secao.left;
    const celular = secao.width <= 640;
    setPosicao({
      top: datas.bottom - secao.top + 8,
      left: celular ? 0 : esquerda,
      width: celular ? secao.width : Math.min(720, secao.width - esquerda),
    });
    setCalendarioAberto(true);
  };

  // Com as vagas na tela, deixa o calendário pronto para abrir na hora
  useEffect(() => {
    if (calendario) baixarCalendario().catch(() => {});
  }, [calendario]);

  // Fecha ao tocar fora do calendário ou ao mudar o tamanho da tela
  useEffect(() => {
    if (!calendarioAberto) return;
    // Traz o calendário para a tela quando ele abre perto do fim da tela
    const quadro = requestAnimationFrame(() =>
      calendarioRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
    );
    const fora = (e: PointerEvent) => {
      const alvo = e.target as Node;
      if (calendarioRef.current?.contains(alvo) || datasRef.current?.contains(alvo)) return;
      setCalendarioAberto(false);
    };
    const fechar = () => setCalendarioAberto(false);
    document.addEventListener("pointerdown", fora);
    window.addEventListener("resize", fechar);
    return () => {
      cancelAnimationFrame(quadro);
      document.removeEventListener("pointerdown", fora);
      window.removeEventListener("resize", fechar);
    };
  }, [calendarioAberto]);
  // As datas dependem do relógio de quem visita: o valor só aparece depois que a página abre no navegador.
  const noNavegador = useNoNavegador();

  const noites = noNavegador
    ? Math.max(Math.round((Date.parse(checkout) - Date.parse(checkin)) / 864e5), 0) || 0
    : 0;
  const suite = QUARTOS.find((q) => q.capacidade >= hospedes) ?? QUARTOS[QUARTOS.length - 1];
  const estadia = calcularEstadia(checkin, checkout, hospedes);
  const valorCafe = cafe ? noites * hospedes * CAFE_DA_MANHA : 0;
  const situacao = situacaoDaEstadia(estadia, cotacaoPara(hospedes), noites);
  const { vaga } = situacao;
  const total = situacao.total === null ? null : situacao.total + valorCafe;

  const txtHospedes = `${hospedes} ${hospedes === 1 ? "pessoa" : "pessoas"}`;
  const txtNoites = `${noites} ${noites === 1 ? "noite" : "noites"}`;
  const calculo = situacao.calculo + (situacao.calculo && cafe ? ` + café R$ ${formatarPreco(valorCafe)}` : "");

  // Textos do resultado, conforme a estadia
  let tipo = "";
  let destaque = "";
  let detalhe = "";
  if (total !== null) {
    if (vaga === "consultando") tipo = "Consultando vagas";
    else if (vaga === "livre") tipo = "Tem vaga";
    else if (vaga === "ultima") tipo = "Última suíte livre nessas datas";
    else if (estadia.status === "ok" && estadia.especial) tipo = estadia.especial;
    else tipo = estadia.status === "ok" && estadia.baixaTemporada ? "Baixa temporada" : "Alta temporada ou data especial";
    destaque = `R$ ${formatarPreco(total)}`;
    detalhe = calculo;
  } else if (vaga === "consultando") {
    tipo = "Consultando vagas";
    destaque = "—";
  } else if (vaga === "lotado") {
    tipo = "Lotado";
    destaque = `Sem vaga para ${txtHospedes}`;
    detalhe = "No calendário, os dias riscados estão sem vaga";
  } else if (vaga === "minimo") {
    const periodo = situacao.nome ?? "Nessas datas";
    tipo = periodo;
    destaque = `Mínimo de ${situacao.minNoites} noites`;
    detalhe = situacao.nome
      ? `No ${situacao.nome}, a estadia é de pelo menos ${situacao.minNoites} noites`
      : `Aumente a estadia para pelo menos ${situacao.minNoites} noites`;
  } else if (vaga === "sem-preco") {
    tipo = "Data ainda sem preço no site";
    destaque = "Consulte o valor";
    detalhe = `Temos preços de ${dataBr(PRIMEIRA_NOITE)} a ${dataBr(ULTIMA_NOITE)}`;
  } else {
    tipo = "Escolha as datas";
    destaque = "—";
    detalhe = "A saída precisa ser depois da chegada";
  }

  const temVaga = vaga === "livre" || vaga === "ultima";
  const lotado = vaga === "lotado";
  const proxima = lotado ? proximaVaga(calendario, checkin, noites, hospedes) : null;
  const irParaProxima = (chegada: string) => {
    setCheckin(chegada);
    setCheckout(diaSeguinte(chegada, noites));
    // O botão some depois do toque: o foco vai para as datas, sem rolar a página
    datasRef.current?.focus({ preventScroll: true });
  };
  const linhaValor = temVaga
    ? `O site mostra vaga por R$ ${formatarPreco(total ?? 0)} (${calculo}). Quero reservar.`
    : lotado
      ? "O site mostra que não há vaga nessas datas. Abriu alguma vaga ou tem outra data próxima?"
      : total !== null
        ? `Valor no site para essas datas: R$ ${formatarPreco(total)} (${calculo}). Gostaria de confirmar a disponibilidade.`
        : "Gostaria de saber o valor e a disponibilidade para essas datas.";
  const mensagem =
    `${MENSAGEM_PADRAO}\n\nSimulação: Suíte ${suite.nome}, ${txtHospedes}, ` +
    `de ${diaMes(checkin)} a ${diaMes(checkout)} (${txtNoites})${cafe ? ", com café da manhã" : ""}.\n` +
    linhaValor;

  return (
    <section ref={secaoRef} id="reservar" aria-labelledby="titulo-simulador" style={{ position: "relative", display: "flex", flexDirection: "column", gap: 12 }}>
      <h2 id="titulo-simulador" style={{ margin: 0, fontSize: 17, fontWeight: 600, color: "var(--noite)" }}>
        Simule sua estadia
      </h2>

      <form
        aria-label="Simular estadia"
        onSubmit={(e) => e.preventDefault()}
        style={{
          background: "var(--cartao)",
          borderRadius: "var(--raio-cartao)",
          boxShadow: "0 12px 32px -12px rgba(15,46,82,0.28)",
          display: "flex",
          flexWrap: "wrap",
          overflow: "hidden",
        }}
      >
        {/* Datas: um campo só, que abre o calendário de chegada e saída */}
        <button
          ref={datasRef}
          type="button"
          className="sim-campo sim-campo-datas"
          aria-expanded={calendarioAberto}
          aria-controls="calendario-estadia"
          onClick={() => (calendarioAberto ? setCalendarioAberto(false) : abrirCalendario())}
          style={{ font: "inherit", textAlign: "left", background: "transparent", border: 0, borderRight: "1px solid var(--linha)", cursor: "pointer", color: "var(--texto)" }}
        >
          <span style={{ display: "flex", gap: 24 }}>
            <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={rotulo}>Chegada</span>
              <span className="num" style={{ fontSize: 16, fontWeight: 500 }} suppressHydrationWarning>
                {noNavegador ? dataBr(checkin) : "—"}
              </span>
            </span>
            <span aria-hidden="true" style={{ alignSelf: "flex-end", color: "var(--texto-3)", paddingBottom: 2 }}>
              <Icone nome="seta" tamanho={16} />
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={rotulo}>Saída</span>
              <span className="num" style={{ fontSize: 16, fontWeight: 500 }} suppressHydrationWarning>
                {noNavegador ? dataBr(checkout) : "—"}
              </span>
            </span>
          </span>
        </button>

        <div className="sim-campo sim-campo-largo">
          <span style={rotulo}>Hóspedes</span>
          <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <span style={{ fontSize: 16, fontWeight: 500, whiteSpace: "nowrap" }} aria-live="polite">
              {txtHospedes}
            </span>
            <span style={{ display: "flex", gap: 4 }}>
              <button type="button" aria-label="Menos hóspedes" onClick={() => setHospedes(Math.max(1, hospedes - 1))} style={botaoQtd}>
                <Icone nome="menos" tamanho={16} />
              </button>
              <button type="button" aria-label="Mais hóspedes" onClick={() => setHospedes(Math.min(4, hospedes + 1))} style={botaoQtd}>
                <Icone nome="mais" tamanho={16} />
              </button>
            </span>
          </span>
        </div>

        <label className="sim-campo sim-campo-largo" style={{ flexDirection: "row", alignItems: "center", justifyContent: "flex-start", gap: 12, cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={cafe}
            onChange={(e) => setCafe(e.target.checked)}
            style={{ width: 18, height: 18, margin: 0, accentColor: "var(--azul)" }}
          />
          <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontSize: 16, fontWeight: 500 }}>Café da manhã</span>
            <span style={{ ...rotulo, fontSize: 13 }}>R$ {formatarPreco(CAFE_DA_MANHA)} por pessoa/dia</span>
          </span>
        </label>

        {/* Resultado */}
        <div
          className="sim-resultado"
          style={{
            flex: "2 1 320px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            padding: "16px 20px",
            background: "var(--noite)",
            color: "#ffffff",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }} aria-live="polite">
            <span style={{ ...rotuloClaro, color: "var(--coral)", fontWeight: 500 }}>
              {noNavegador ? `${tipo} · ${txtNoites} · Suíte ${suite.nome}` : "Calculando"}
            </span>
            <span className="num" style={{ fontSize: 28, lineHeight: "32px", fontWeight: 500 }}>
              {noNavegador ? destaque : "—"}
            </span>
            {noNavegador && detalhe && (
              <span className="num" style={rotuloClaro}>
                {detalhe}
              </span>
            )}
          </div>
          <div className="sim-acoes">
            {proxima && (
              <button type="button" className="botao botao-coral num" onClick={() => irParaProxima(proxima)}>
                Próxima vaga: {diaMes(proxima)}
                {noites > 1 && ` a ${diaMes(diaSeguinte(proxima, noites))}`}
              </button>
            )}
            {lotado && (
              <button type="button" className={proxima ? "sim-link" : "botao botao-coral"} onClick={abrirCalendario}>
                Escolher outras datas
              </button>
            )}
            <a
              href={linkWhatsApp(undefined, mensagem)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={reportWhatsAppClick}
              className={lotado ? "sim-link" : "botao botao-coral"}
              suppressHydrationWarning
            >
              {!lotado && <IconWhatsApp size={18} />}
              {lotado ? "Perguntar no WhatsApp" : temVaga ? "Reservar no WhatsApp" : "Confirmar no WhatsApp"}
            </a>
          </div>
        </div>
      </form>

      {calendarioAberto && CalendarioEstadia && noNavegador && posicao && (
        <div
          id="calendario-estadia"
          ref={calendarioRef}
          style={{ position: "absolute", top: posicao.top, left: posicao.left, width: posicao.width, zIndex: 30 }}
        >
          <CalendarioEstadia
            checkin={checkin}
            checkout={checkout}
            hospedes={hospedes}
            calendario={calendario}
            onEscolher={(ci, co) => {
              setCheckin(ci);
              setCheckout(co);
              setCalendarioAberto(false);
            }}
            onFechar={() => setCalendarioAberto(false)}
          />
        </div>
      )}

      <p style={{ margin: 0, fontSize: 14, lineHeight: "22px", color: "var(--texto-2)", maxWidth: "64rem" }}>
        {calendario
          ? "Vagas e valores consultados no sistema da pousada. A suíte fica reservada quando a recepção confirma no WhatsApp. "
          : `Valores do calendário de preços da pousada, atualizado em ${dataBr(TARIFAS_ATUALIZADAS_EM)}, sujeitos a disponibilidade. `}
        A diária vale
        para 1 ou 2 pessoas e cada pessoa a mais soma R$ {formatarPreco(PESSOA_EXTRA)} por noite. Na alta temporada e
        nos feriados a diária é maior. Café da manhã à parte, R$ {formatarPreco(CAFE_DA_MANHA)} por pessoa por dia.
      </p>
    </section>
  );
}
