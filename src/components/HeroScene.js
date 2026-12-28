"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import piezas from "@/assets/hero/piezas.webp";
import montaje from "@/assets/hero/montaje.webp";
import listo from "@/assets/hero/listo.webp";

/*
  Decide qué se ve en el banner:
  - De entrada, una imagen fija del mueble (aparece al instante).
  - Con la página ya cargada, la escena 3D ocupa su lugar en el mismo encuadre.
  - Si el visitante ha pedido menos movimiento, ahorra datos o su equipo no tiene
    aceleración gráfica, se quedan las imágenes y cambian con cada fase del montaje.
*/
const AssemblyScene = dynamic(() => import("@/components/three/AssemblyScene"), { ssr: false });

const POSTERS = [piezas, montaje, listo];

function canRun3D() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (navigator.connection?.saveData) return false;
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  // Sin tarjeta gráfica el navegador dibuja el 3D con el procesador y deja la página bloqueada
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const gpu = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(gpu);
}

// Espera a que la página haya cargado y el navegador esté libre
function whenIdle(callback) {
  let id = 0;
  const schedule = () => {
    id = window.requestIdleCallback
      ? window.requestIdleCallback(callback, { timeout: 2000 })
      : window.setTimeout(callback, 200);
  };
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
  return () => {
    window.removeEventListener("load", schedule);
    if (window.cancelIdleCallback) window.cancelIdleCallback(id);
    else window.clearTimeout(id);
  };
}

export default function HeroScene({ progressRef, stage, className = "" }) {
  // "espera" → "3d" (cargando) → "lista", o bien "fija" si no se usa el 3D
  const [mode, setMode] = useState("espera");

  useEffect(() => whenIdle(() => setMode(canRun3D() ? "3d" : "fija")), []);

  const onReady = useCallback(() => setMode("lista"), []);
  const onFail = useCallback(() => setMode("fija"), []);

  const posters = mode === "fija" ? POSTERS : POSTERS.slice(0, 1);
  const current = mode === "fija" ? stage : 0;

  return (
    <div className={className} aria-hidden="true">
      {posters.map((src, i) => (
        <Image
          key={src.src}
          src={src}
          alt=""
          fill
          loading="eager"
          decoding={i === 0 ? "sync" : "async"} // la primera se pinta junto con el texto
          fetchPriority={i === 0 ? "high" : "low"}
          sizes="(min-width: 1024px) max(64vw, 120vh), max(100vw, 63vh)"
          className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${
            mode !== "lista" && i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      {(mode === "3d" || mode === "lista") && (
        <AssemblyScene
          progressRef={progressRef}
          onReady={onReady}
          onFail={onFail}
          className={`absolute inset-0 ${mode === "lista" ? "" : "invisible"}`}
        />
      )}
    </div>
  );
}
