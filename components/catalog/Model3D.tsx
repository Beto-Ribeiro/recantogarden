"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Model3DAsset } from "@/lib/types";
import type { ModelViewerElement } from "@/types/model-viewer";
import { Icon } from "@/components/ui/Icon";
import { WhiteContactOrbitButton } from "@/components/microkit/WhiteContactOrbitButton";

interface Model3DProps {
  model: Model3DAsset;
  productName: string;
}

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function Model3D({ model, productName }: Model3DProps) {
  const [active, setActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const viewerRef = useRef<ModelViewerElement>(null);

  async function activate3D() {
    setError(null);
    if (!hasWebGLSupport()) {
      setError(
        "Seu navegador ou dispositivo não oferece suporte WebGL no momento. Mantemos a imagem ilustrativa."
      );
      return;
    }

    setLoading(true);
    try {
      await import("@google/model-viewer");
      setActive(true);
    } catch {
      setError("Não foi possível carregar o visualizador 3D agora.");
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!active) return;
    const el = viewerRef.current;
    if (!el) return;

    const onLoad = () => setLoading(false);
    const onError = () => {
      setLoading(false);
      setActive(false);
      setError(
        "Falha ao carregar o modelo 3D. Exibindo imagem estática alternativa."
      );
    };

    el.addEventListener("load", onLoad);
    el.addEventListener("error", onError);
    return () => {
      el.removeEventListener("load", onLoad);
      el.removeEventListener("error", onError);
    };
  }, [active]);

  return (
    <section
      aria-labelledby="heading-3d"
      className="rounded-[var(--radius-card)] border border-line bg-surface p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Icon name="cube" size={18} className="text-green" />
          <h2
            id="heading-3d"
            className="font-serif text-lg font-semibold text-ink"
          >
            Visualização 3D em vaso
          </h2>
        </div>

        {active ? (
          <button
            type="button"
            onClick={() => {
              setActive(false);
              setLoading(false);
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-line px-4 text-xs font-medium text-ink hover:bg-surface-2 cursor-pointer"
          >
            <Icon name="close" size={14} />
            <span>Fechar 3D</span>
          </button>
        ) : null}
      </div>

      <div className="rg-studio-stage relative mt-3 aspect-[4/4] w-full overflow-hidden rounded-[var(--radius-card)] border border-line">
        {/* Arco decorativo discreto do palco botânico */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-6 bottom-0 rounded-t-full border border-b-0 border-green/12"
        />

        {active ? (
          <>
            <model-viewer
              ref={viewerRef}
              src={model.src}
              poster={model.poster}
              alt={model.alt}
              camera-controls
              auto-rotate
              touch-action="pan-y"
              interaction-prompt="auto"
              interaction-prompt-threshold={1600}
              shadow-intensity="0.85"
              exposure="1.05"
              max-camera-orbit="auto auto 150%"
              loading="eager"
              style={{ width: "100%", height: "100%", display: "block" }}
            />
            {loading ? (
              <div
                aria-live="polite"
                className="pointer-events-none absolute inset-x-4 bottom-4 rounded-full bg-surface/92 px-4 py-2 text-center text-xs font-medium text-ink"
              >
                Carregando modelo 3D de {productName}...
              </div>
            ) : null}
          </>
        ) : (
          <div className="relative h-full w-full">
            <Image
              src={model.poster}
              alt={model.alt}
              fill
              sizes="(max-width: 1023px) 92vw, 44vw"
              className="object-contain p-4"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-[#131915]/40 via-transparent to-transparent p-5">
              <WhiteContactOrbitButton
                onClick={activate3D}
                variant="accent"
              >
                {loading ? "Preparando 3D..." : "Ver em 3D"}
              </WhiteContactOrbitButton>
            </div>
          </div>
        )}
      </div>

      {error ? (
        <p role="status" className="mt-3 text-xs font-medium text-accent">
          {error}
        </p>
      ) : (
        <p className="mt-3 text-xs leading-relaxed text-muted">
          {active
            ? "Arraste para girar e use pinça ou rolagem para aproximar. "
            : ""}
          Representação ilustrativa de um vaso único: aparência, escala e cores
          reais podem variar.
        </p>
      )}
    </section>
  );
}
