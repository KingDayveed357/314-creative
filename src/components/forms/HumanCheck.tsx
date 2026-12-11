"use client";

import { useEffect, useRef } from "react";

/**
 * Cloudflare Turnstile, rendered inside a form so its token is sent as "cf-turnstile-response".
 * Invisible unless Cloudflare needs the visitor to interact. Renders nothing when
 * NEXT_PUBLIC_TURNSTILE_SITE_KEY isn't set (local development).
 *
 * `resetKey` should change after every submission: tokens are single-use, so the widget fetches
 * a fresh one for the next attempt.
 */

type Turnstile = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
    onTurnstileLoad?: () => void;
  }
}

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
let loading: Promise<Turnstile> | null = null;

function loadTurnstile(): Promise<Turnstile> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  loading ??= new Promise((resolve, reject) => {
    window.onTurnstileLoad = () => resolve(window.turnstile!);
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileLoad";
    s.async = true;
    s.onerror = () => {
      loading = null;
      reject(new Error("Turnstile failed to load"));
    };
    document.head.appendChild(s);
  });
  return loading;
}

export function HumanCheck({
  resetKey,
  error,
  errorClassName,
  className,
}: {
  className?: string;
  resetKey: unknown;
  error?: string;
  errorClassName?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<{ api: Turnstile; id: string } | null>(null);
  const first = useRef(true);

  useEffect(() => {
    if (!siteKey || !box.current) return;
    let cancelled = false;
    loadTurnstile()
      .then((api) => {
        if (cancelled || !box.current) return;
        const id = api.render(box.current, {
          sitekey: siteKey,
          appearance: "interaction-only",
          size: "flexible",
          theme: "light",
        });
        widget.current = { api, id };
      })
      .catch((err) => console.warn(err));
    return () => {
      cancelled = true;
      if (widget.current) widget.current.api.remove(widget.current.id);
      widget.current = null;
    };
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (widget.current) widget.current.api.reset(widget.current.id);
  }, [resetKey]);

  if (!siteKey && !error) return null;
  return (
    <div className={className}>
      {siteKey && <div ref={box} />}
      {error && (
        <p id="e-human" role="alert" className={errorClassName}>
          {error}
        </p>
      )}
    </div>
  );
}
