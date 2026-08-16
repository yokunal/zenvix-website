"use client";

import React, { useState, useEffect, useSyncExternalStore, useCallback } from "react";

// ============================================================================
// TIMING CONFIGURATION (Target total: 2.5s)
// ============================================================================
export const INTRO_HOLD_DURATION_MS = 2000;     // Time animation displays before fade-out begins (2.0s)
export const INTRO_FADEOUT_DURATION_MS = 400;   // Duration of smooth fade-out transition (0.4s)
export const INTRO_TOTAL_DURATION_MS = INTRO_HOLD_DURATION_MS + INTRO_FADEOUT_DURATION_MS; // 2400ms

function safeGetItem(key: string): string | null {
  try {
    if (typeof window !== "undefined" && window.sessionStorage) {
      return sessionStorage.getItem(key);
    }
  } catch {
    // Ignore storage access errors in private/sandboxed modes
  }
  return null;
}

function safeSetItem(key: string, value: string): void {
  try {
    if (typeof window !== "undefined" && window.sessionStorage) {
      sessionStorage.setItem(key, value);
    }
  } catch {
    // Ignore storage access errors
  }
}

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getClientSnapshot(): boolean {
  if (typeof window === "undefined") return true;
  if (document.documentElement.classList.contains("intro-already-seen")) {
    return false;
  }
  const hasSeenIntro = safeGetItem("zenvix_intro_seen");
  try {
    const searchParams = new URLSearchParams(window.location.search);
    const forceReplay =
      searchParams.get("intro") === "true" || window.location.hash === "#intro";

    if (hasSeenIntro === "true" && !forceReplay) {
      return false;
    }
  } catch {
    // fallback
  }
  return true;
}

function getServerSnapshot(): boolean {
  return true;
}

export function IntroOverlay() {
  const shouldPlay = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const [active, setActive] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const dismissIntro = useCallback(() => {
    setIsFadingOut(true);
    safeSetItem("zenvix_intro_seen", "true");
    document.documentElement.classList.add("intro-already-seen");
    document.body.style.overflow = "";
    setTimeout(() => {
      setActive(false);
    }, INTRO_FADEOUT_DURATION_MS);
  }, []);

  useEffect(() => {
    if (!shouldPlay) {
      document.documentElement.classList.add("intro-already-seen");
      return;
    }

    safeSetItem("zenvix_intro_seen", "true");

    // 1. Trigger graceful fade-out after hold duration
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, INTRO_HOLD_DURATION_MS);

    // 2. Unmount overlay from DOM completely
    const unmountTimer = setTimeout(() => {
      setActive(false);
      document.documentElement.classList.add("intro-already-seen");
      document.body.style.overflow = "";
    }, INTRO_TOTAL_DURATION_MS);

    // 3. Absolute failsafe timer (3.5s max under any circumstance)
    const failsafeTimer = setTimeout(() => {
      dismissIntro();
    }, 3500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(unmountTimer);
      clearTimeout(failsafeTimer);
      document.body.style.overflow = "";
    };
  }, [shouldPlay, dismissIntro]);

  if (!shouldPlay || !active) return null;

  return (
    <div
      id="zenvix-intro-overlay"
      aria-hidden="true"
      onClick={dismissIntro}
      onTouchStart={dismissIntro}
      className={`fixed inset-0 flex items-center justify-center bg-[#070807] transition-opacity ease-out select-none cursor-pointer ${
        isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 999999,
        background: "radial-gradient(circle at 50% 50%, #0e120d 0%, #040504 100%)",
        transitionDuration: `${INTRO_FADEOUT_DURATION_MS}ms`,
      }}
    >
      {/* Tap to skip hint / button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          dismissIntro();
        }}
        className="absolute top-6 right-6 z-20 text-[11px] font-mono text-[#858B85] hover:text-white px-3 py-1 rounded-full border border-white/10 bg-black/40 backdrop-blur-sm transition-colors"
      >
        Skip ✕
      </button>

      {/* Subtle ambient depth glow (reduced spread & opacity) */}
      <div className="absolute w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] bg-[#C8FF00]/3 rounded-full blur-[90px] pointer-events-none animate-intro-pulse" />

      {/* SVG Container with subtle 3D depth */}
      <div 
        className="relative z-10 w-full max-w-[340px] sm:max-w-[480px] px-6"
        style={{
          perspective: "1000px",
          transform: "translateZ(0)",
        }}
      >
        <svg
          viewBox="0 0 460 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto overflow-visible"
        >
          <defs>
            {/* Crisp, Subtle Dual-Layer Neon Glow Filter (Sharper Edges & Tighter Rim-Light) */}
            <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
              {/* Layer 1: Tight Edge Definition (1.2px) */}
              <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" result="tightGlow" />
              {/* Layer 2: Soft Subtle Ambient Halo (3.5px) */}
              <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="softGlow" />
              {/* Dim the ambient halo to 40% opacity so it doesn't bloom or blur the glyph */}
              <feComponentTransfer in="softGlow" result="dimSoftGlow">
                <feFuncA type="linear" slope="0.4" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="dimSoftGlow" />
                <feMergeNode in="tightGlow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Subtle 3D shadow */}
            <filter id="shadow-3d" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#000000" floodOpacity="0.85" />
            </filter>
          </defs>

          {/* Group with 3D Depth tilt */}
          <g filter="url(#shadow-3d)" style={{ transform: "rotateX(2deg) rotateY(-2deg)" }}>
            
            {/* 1. Subtle Dark Ambient Track Guide for the Sliced Z */}
            <g opacity="0.3">
              <path
                d="M 30 24 L 125 24 L 125 44 L 105 64 L 56 70 L 83 44 L 30 44 Z"
                fill="#161e14"
              />
              <path
                d="M 100 69 L 72 96 L 125 96 L 125 116 L 30 116 L 30 96 L 51 75 Z"
                fill="#161e14"
              />
            </g>

            {/* 2. Primary Solid Neon Green (#C8FF00) Sliced Z Emblem with Crisp Stroke & Eased Draw */}
            {/* Top Piece: Top Bar + Upper Diagonal */}
            <path
              d="M 30 24 L 125 24 L 125 44 L 105 64 L 56 70 L 83 44 L 30 44 Z"
              fill="#C8FF00"
              stroke="#C8FF00"
              strokeWidth="1.2"
              strokeLinejoin="miter"
              pathLength="100"
              filter="url(#neon-glow)"
              className="anim-draw-blade-top"
            />

            {/* Bottom Piece: Lower Diagonal + Bottom Bar */}
            <path
              d="M 100 69 L 72 96 L 125 96 L 125 116 L 30 116 L 30 96 L 51 75 Z"
              fill="#C8FF00"
              stroke="#C8FF00"
              strokeWidth="1.2"
              strokeLinejoin="miter"
              pathLength="100"
              filter="url(#neon-glow)"
              className="anim-draw-blade-bottom"
            />

            {/* 3. "ZENVIX" Brand Wordmark */}
            <g className="anim-fade-wordmark">
              {/* Wordmark Outline Draw */}
              <text
                x="155"
                y="86"
                fill="none"
                stroke="#C8FF00"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#neon-glow)"
                className="anim-draw-text font-sans font-extrabold"
                style={{
                  fontSize: "52px",
                  letterSpacing: "0.14em",
                }}
              >
                ZENVIX
              </text>

              {/* Wordmark Solid Glow Fill */}
              <text
                x="155"
                y="86"
                fill="#FFFFFF"
                className="anim-fill-text font-sans font-extrabold"
                style={{
                  fontSize: "52px",
                  letterSpacing: "0.14em",
                }}
              >
                ZENVIX
              </text>

              {/* Enterprise Subtitle Tagline */}
              <text
                x="158"
                y="114"
                fill="#858B85"
                className="anim-tagline font-sans font-semibold"
                style={{
                  fontSize: "10.5px",
                  letterSpacing: "0.32em",
                }}
              >
                AUTONOMOUS AI PLATFORM
              </text>
            </g>

          </g>
        </svg>
      </div>
    </div>
  );
}
