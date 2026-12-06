"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    __CHARLIE_SITE_LOADED__?: boolean;
  }
}

export function LoadingScreen() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (
      window.__CHARLIE_SITE_LOADED__ ||
      window.sessionStorage.getItem("charlie-site-loaded") === "true"
    ) {
      return;
    }

    window.__CHARLIE_SITE_LOADED__ = true;
    window.sessionStorage.setItem("charlie-site-loaded", "true");
    const showFrame = window.requestAnimationFrame(() => setVisible(true));

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let finished = false;
    let fadeTimer: number | undefined;
    const startedAt = Date.now();
    const finish = () => {
      if (finished) return;
      finished = true;
      setFading(true);
      document.body.style.overflow = previousOverflow;
      fadeTimer = window.setTimeout(() => setVisible(false), 500);
    };

    const onUserScroll = () => finish();
    window.addEventListener("wheel", onUserScroll, { passive: true, once: true });
    window.addEventListener("touchmove", onUserScroll, { passive: true, once: true });

    const minimumDisplay = new Promise<void>((resolve) =>
      window.setTimeout(resolve, 2500),
    );
    const criticalImages = Promise.all(
      ["/charlie-wag.gif", "/token-main.svg"].map(
        (src) =>
          new Promise<void>((resolve) => {
            const image = new window.Image();
            image.onload = () => resolve();
            image.onerror = () => resolve();
            image.src = src;
          }),
      ),
    );
    const progressTimer = window.setInterval(() => {
      const progress = document.querySelector<HTMLElement>("[data-loading-progress]");
      if (progress) {
        const percentage = Math.min(95, Math.floor(((Date.now() - startedAt) / 8500) * 95));
        progress.style.width = `${percentage}%`;
      }
    }, 100);
    const safetyTimer = window.setTimeout(finish, 10000);

    void Promise.all([minimumDisplay, criticalImages]).then(() => finish());

    return () => {
      window.clearTimeout(safetyTimer);
      window.clearTimeout(fadeTimer);
      window.clearInterval(progressTimer);
      window.cancelAnimationFrame(showFrame);
      window.removeEventListener("wheel", onUserScroll);
      window.removeEventListener("touchmove", onUserScroll);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-label="Loading Charlie Bull"
      aria-live="polite"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-500 ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex w-[min(82vw,360px)] flex-col items-center text-center">
        <Image
          src="/charlie-wag.gif"
          alt=""
          width={184}
          height={184}
          unoptimized
          priority
          className="mb-6 size-36 object-contain sm:size-44"
        />
        <p className="font-accent text-3xl tracking-[0.16em] text-foreground">$CHAR</p>
        <p className="mt-2 text-xs tracking-[0.12em] text-muted">Getting things ready...</p>
        <div className="mt-7 h-1.5 w-full overflow-hidden rounded-full bg-surface-raised">
          <div
            data-loading-progress
            className="h-full w-0 rounded-full bg-brand-accent transition-[width] duration-200"
          />
        </div>
      </div>
    </div>
  );
}
