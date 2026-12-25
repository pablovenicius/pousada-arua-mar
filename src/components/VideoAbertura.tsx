"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Vídeo de fundo da abertura: praia de Aruana e pousada, sem som.
 * No celular usa a versão em pé e no computador a deitada. A foto aparece antes de o vídeo carregar
 * e fica no lugar dele para quem pediu menos movimento, economiza dados ou está com internet lenta.
 * O vídeo só começa a baixar depois que a página terminou de carregar, para não atrasar o resto.
 */
export default function VideoAbertura() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);
  const [mostrar, setMostrar] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const conexao = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || conexao?.saveData) return;
    if (conexao?.effectiveType && conexao.effectiveType !== "4g") return;
    let espera = 0;
    const comecar = () => {
      espera = window.setTimeout(() => {
        video.muted = true;
        const celular = window.matchMedia("(max-width: 860px)").matches;
        // No celular, o HEVC é mais nítido e mais leve. Quem não toca HEVC recebe o H.264
        if (celular && video.canPlayType('video/mp4; codecs="hvc1.1.6.L120.90"') === "probably") {
          video.src = "/video/abertura-celular-hevc.mp4";
          video.onerror = () => {
            video.onerror = null;
            video.src = "/video/abertura-celular.mp4";
            video.play().catch(() => {});
          };
        } else {
          video.src = celular ? "/video/abertura-celular.mp4" : "/video/abertura-computador.mp4";
        }
        // Se o navegador bloquear o início automático, a foto continua no lugar
        video.play().catch(() => {});
      }, 1200);
    };
    if (document.readyState === "complete") comecar();
    else window.addEventListener("load", comecar, { once: true });
    return () => {
      window.clearTimeout(espera);
      window.removeEventListener("load", comecar);
    };
  }, []);

  function alternar() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  return (
    <>
      <div className="abertura-fundo" aria-hidden="true">
        <picture>
          <source media="(max-width: 860px)" type="image/avif" srcSet="/video/abertura-celular.avif" />
          <source media="(max-width: 860px)" srcSet="/video/abertura-celular.webp" />
          <source type="image/avif" srcSet="/video/abertura-computador.avif" />
          <img src="/video/abertura-computador.webp" alt="" fetchPriority="high" />
        </picture>
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          data-visivel={mostrar}
          onPlaying={() => {
            setMostrar(true);
            setTocando(true);
          }}
          onPause={() => setTocando(false)}
        />
      </div>
      {mostrar && (
        <button type="button" className="abertura-pausa" onClick={alternar} aria-label={tocando ? "Pausar vídeo" : "Tocar vídeo"}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {tocando ? <path d="M9 5v14M15 5v14" /> : <path d="M8 5l11 7-11 7z" />}
          </svg>
        </button>
      )}
    </>
  );
}
