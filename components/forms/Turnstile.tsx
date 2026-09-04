"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

type TurnstileApi = {
  render: (
    element: HTMLElement,
    options: {
      sitekey: string;
      theme?: "light" | "dark" | "auto";
      size?: "normal" | "compact" | "flexible";
      appearance?: "always" | "execute" | "interaction-only";
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export type TurnstileHandle = {
  reset: () => void;
  getToken: () => string;
};

type TurnstileProps = {
  siteKey?: string;
  onTokenChange?: (token: string) => void;
};

const SCRIPT_ID = "cf-turnstile-script";
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

function loadTurnstileScript() {
  if (typeof window === "undefined") return Promise.resolve();

  return new Promise<void>((resolve, reject) => {
    const waitForApi = (attempt = 0) => {
      if (window.turnstile) {
        resolve();
        return;
      }
      if (attempt > 40) {
        reject(new Error("Turnstile failed to load"));
        return;
      }
      window.setTimeout(() => waitForApi(attempt + 1), 50);
    };

    const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      waitForApi();
      return;
    }

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => waitForApi();
    script.onerror = () => reject(new Error("Turnstile failed to load"));
    document.head.appendChild(script);
  });
}

export const Turnstile = forwardRef<TurnstileHandle, TurnstileProps>(
  function Turnstile({ siteKey: siteKeyProp, onTokenChange }, ref) {
    const containerRef = useRef<HTMLDivElement>(null);
    const widgetIdRef = useRef<string | null>(null);
    const tokenRef = useRef("");
    const [siteKey, setSiteKey] = useState(siteKeyProp?.trim() ?? "");
    const [token, setTokenState] = useState("");
    const onTokenChangeRef = useRef(onTokenChange);
    onTokenChangeRef.current = onTokenChange;

    const setToken = useCallback((next: string) => {
      tokenRef.current = next;
      setTokenState(next);
      onTokenChangeRef.current?.(next);
    }, []);

    useImperativeHandle(
      ref,
      () => ({
        reset: () => {
          setToken("");
          if (widgetIdRef.current && window.turnstile) {
            window.turnstile.reset(widgetIdRef.current);
          }
        },
        getToken: () => tokenRef.current,
      }),
      [setToken],
    );

    useEffect(() => {
      if (siteKeyProp?.trim()) {
        setSiteKey(siteKeyProp.trim());
        return;
      }

      let cancelled = false;
      fetch("/api/turnstile-config")
        .then((res) => res.json())
        .then((data: { siteKey?: string }) => {
          if (!cancelled) setSiteKey(String(data.siteKey || "").trim());
        })
        .catch(() => {
          if (!cancelled) setSiteKey("");
        });

      return () => {
        cancelled = true;
      };
    }, [siteKeyProp]);

    useEffect(() => {
      if (!siteKey) return;

      let cancelled = false;

      async function mount() {
        try {
          await loadTurnstileScript();
          if (cancelled || !containerRef.current || !window.turnstile) return;

          if (widgetIdRef.current) {
            window.turnstile.remove(widgetIdRef.current);
            widgetIdRef.current = null;
          }

          widgetIdRef.current = window.turnstile.render(containerRef.current, {
            sitekey: siteKey,
            theme: "light",
            size: "flexible",
            appearance: "always",
            callback: (next) => setToken(next),
            "expired-callback": () => setToken(""),
            "error-callback": () => setToken(""),
          });
        } catch {
          setToken("");
        }
      }

      void mount();

      return () => {
        cancelled = true;
        if (widgetIdRef.current && window.turnstile) {
          window.turnstile.remove(widgetIdRef.current);
          widgetIdRef.current = null;
        }
      };
    }, [setToken, siteKey]);

    return (
      <div className="turnstile-field">
        <div ref={containerRef} className="turnstile-widget" />
        <input type="hidden" name="cf-turnstile-response" value={token} readOnly />
      </div>
    );
  },
);
