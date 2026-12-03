"use client";

import { useState } from "react";

/** Compartir un artículo sin botones de redes que rastreen: en el móvil abre el
 *  menú nativo (WhatsApp, X, Telegram…); donde no lo hay, copia el enlace. */
export default function ShareButton({
  title,
  url,
  labels,
  className,
}: {
  title: string;
  url: string;
  labels: { share: string; copied: string };
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function share() {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch (err) {
        // Cancelado por el usuario: no se hace nada más
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Sin permiso para el portapapeles: no hay nada útil que hacer
    }
  }

  return (
    <button type="button" onClick={share} className={className} aria-live="polite">
      {copied ? labels.copied : labels.share}
    </button>
  );
}
