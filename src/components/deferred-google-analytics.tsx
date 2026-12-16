"use client";

import { useEffect, useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";

const GA_NOW = "lucromei:ga-now";
let urgent = false;

/** /cadastro pede o GA na hora, para o funil não se perder no WebView. */
export function loadGoogleAnalyticsNow() {
  urgent = true;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(GA_NOW));
  }
}

/** Carrega o GA só depois do first paint, para não competir com a 1ª tela no celular. */
export function DeferredGoogleAnalytics({ gaId }: { gaId: string }) {
  const [ready, setReady] = useState(urgent);

  useEffect(() => {
    let cancelled = false;
    const enable = () => {
      if (!cancelled) setReady(true);
    };

    if (urgent) {
      enable();
      return;
    }

    window.addEventListener(GA_NOW, enable);
    window.addEventListener("pointerdown", enable, { once: true, passive: true });
    window.addEventListener("keydown", enable, { once: true });

    let idleId: number | undefined;
    let timeoutId: number | undefined;
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(enable, { timeout: 2500 });
    } else {
      timeoutId = window.setTimeout(enable, 1);
    }

    return () => {
      cancelled = true;
      window.removeEventListener(GA_NOW, enable);
      window.removeEventListener("pointerdown", enable);
      window.removeEventListener("keydown", enable);
      if (idleId != null) window.cancelIdleCallback(idleId);
      if (timeoutId != null) window.clearTimeout(timeoutId);
    };
  }, []);

  if (!ready || !gaId.startsWith("G-")) return null;
  return <GoogleAnalytics gaId={gaId} />;
}
