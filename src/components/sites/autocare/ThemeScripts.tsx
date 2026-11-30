"use client";
import { useEffect } from "react";
import type { ThemeScript } from "@/lib/pages";

// Runs the original theme JS in source order (inline + external) after hydration.
export function ThemeScripts({ scripts, bodyClass }: { scripts: ThemeScript[]; bodyClass: string }) {
  useEffect(() => {
    document.body.className = bodyClass;
    let cancelled = false;
    (async () => {
      for (const s of scripts) {
        if (cancelled) return;
        const el = document.createElement("script");
        if (s.src) {
          el.src = s.src;
          el.async = false;
          await new Promise((done) => { el.onload = el.onerror = done; document.body.appendChild(el); });
        } else {
          el.textContent = s.code ?? "";
          document.body.appendChild(el);
        }
      }
      // shortcut: theme listens for these events, which fired before injection; re-dispatch once.
      document.dispatchEvent(new Event("DOMContentLoaded"));
      window.dispatchEvent(new Event("load"));
    })();
    return () => { cancelled = true; };
  }, [scripts, bodyClass]);
  return null;
}
