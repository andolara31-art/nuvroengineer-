import { useEffect, useRef, useState } from "react";

export type DemoMode = "menu" | "web" | "reply";
export type AIStatus = "idle" | "loading" | "ok" | "fallback";

const MESSAGES: Record<string, string> = {
  limite:
    "Llegaste al límite de pruebas por ahora. Te mostramos un ejemplo preparado; probá de nuevo en unos minutos.",
  no_apto: "Ese tipo de negocio no aplica para la demostración. Probá con otro.",
  corto: "Escribí un poco más de detalle para generar el ejemplo.",
};
const GENERIC =
  "La IA no respondió esta vez. Te mostramos un ejemplo preparado para que igual lo probés.";

/*
  Llama a /api/demo-ia (la llave de DeepSeek vive solo en el servidor).
  Si algo falla, devuelve el ejemplo preparado para que la demo nunca quede vacía.
*/
export function useDemoAI<T>(mode: DemoMode) {
  const [status, setStatus] = useState<AIStatus>("idle");
  const [message, setMessage] = useState("");
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function run(
    input: string,
    fallback: () => T,
    negocio?: string,
  ): Promise<{ data: T; ai: boolean } | null> {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const timer = window.setTimeout(() => controller.abort(), 25000);
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/demo-ia", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, input, negocio }),
        signal: controller.signal,
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json?.data) {
        setStatus("ok");
        return { data: json.data as T, ai: true };
      }
      if (json?.error === "no_apto" || json?.error === "corto") {
        setStatus("idle");
        setMessage(MESSAGES[json.error]);
        return null;
      }
      setStatus("fallback");
      setMessage(MESSAGES[json?.error] || GENERIC);
      return { data: fallback(), ai: false };
    } catch {
      if (abortRef.current !== controller) return null;
      setStatus("fallback");
      setMessage(GENERIC);
      return { data: fallback(), ai: false };
    } finally {
      window.clearTimeout(timer);
    }
  }

  return { status, message, run, setMessage };
}

export function colones(amount: number) {
  return `₡${Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ")}`;
}

export const ACCENTS: Record<string, string> = {
  rojo: "#b42318",
  naranja: "#c4320a",
  verde: "#087443",
  azul: "#2046f0",
  cafe: "#6b3e26",
  rosa: "#c11574",
  morado: "#6927da",
  negro: "#1a1a1a",
};

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export function nowTime() {
  return new Date().toLocaleTimeString("es-CR", {
    hour: "numeric",
    minute: "2-digit",
  });
}
