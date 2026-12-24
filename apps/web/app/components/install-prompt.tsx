"use client";

import { useEffect, useState } from "react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const DISMISS_KEY = "frankyshots-install-dismissed-at";
const DISMISS_DAYS = 14;

function recentlyDismissed() {
  try {
    const at = Number(localStorage.getItem(DISMISS_KEY) || 0);
    return Date.now() - at < DISMISS_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as { standalone?: boolean }).standalone === true
  );
}

function isIosSafari() {
  const ua = window.navigator.userAgent;
  const isIos = /iphone|ipad|ipod/i.test(ua);
  const isSafari = /safari/i.test(ua) && !/crios|fxios|edgios/i.test(ua);
  return isIos && isSafari;
}

export default function InstallPrompt() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIosHint, setShowIosHint] = useState(false);
  const [visible, setVisible] = useState(false);

  // Register the service worker (needed for install + offline).
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (isStandalone() || recentlyDismissed()) return;

    let timer: ReturnType<typeof setTimeout> | undefined;

    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
      timer = setTimeout(() => setVisible(true), 3000);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);

    const onInstalled = () => {
      setVisible(false);
      setDeferred(null);
      setShowIosHint(false);
    };
    window.addEventListener("appinstalled", onInstalled);

    if (isIosSafari()) {
      setShowIosHint(true);
      timer = setTimeout(() => setVisible(true), 3000);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
      if (timer) clearTimeout(timer);
    };
  }, []);

  if (!visible || (!deferred && !showIosHint)) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {}
    setVisible(false);
  };

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    const choice = await deferred.userChoice;
    setDeferred(null);
    if (choice.outcome === "accepted") {
      setVisible(false);
    } else {
      dismiss();
    }
  };

  return (
    <div
      role="dialog"
      aria-label="Frankyshots app install karo"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md border border-white/20 bg-black/95 p-4 text-white shadow-2xl backdrop-blur sm:inset-x-auto sm:right-6 sm:mx-0"
    >
      <div className="flex items-start gap-3">
        <img
          src="/images/logo.png"
          alt=""
          className="h-12 w-12 shrink-0 rounded-lg object-contain"
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">
            Frankyshots ko app ki tarah save karo
          </p>
          <p className="mt-1 text-xs leading-relaxed text-white/70">
            {showIosHint && !deferred
              ? "Neeche Share button dabao, phir “Add to Home Screen” chuno — website phone par app ban jayegi."
              : "Ek tap mein phone ki home screen par aa jayega — bina Play Store, bilkul free."}
          </p>
          {deferred && (
            <button
              type="button"
              onClick={install}
              className="mt-3 bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/80"
            >
              Install karo
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Band karo"
          className="shrink-0 px-1 text-lg leading-none text-white/60 transition hover:text-white"
        >
          ×
        </button>
      </div>
    </div>
  );
}
