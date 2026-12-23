"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { m } from "framer-motion";
import {
  getFestivePhase,
  isFestiveSeason,
  type FestivePhase,
} from "@/lib/festive";

type FestiveState = {
  active: boolean;
  phase: FestivePhase;
};

const FestiveContext = createContext<FestiveState>({
  active: false,
  phase: "off",
});

export function useFestive() {
  return useContext(FestiveContext);
}

export function FestiveLights() {
  const { active } = useFestive();
  if (!active) return null;

  return (
    <div className="festive-lights" aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => (
        <span
          key={i}
          className={`festive-bulb ${i % 2 === 0 ? "gold" : "crimson"}`}
          style={{ animationDelay: `${(i % 7) * 0.18}s` }}
        />
      ))}
    </div>
  );
}

export function FestiveProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState<FestivePhase>("off");

  useEffect(() => {
    const on = isFestiveSeason();
    setActive(on);
    setPhase(on ? getFestivePhase() : "off");
    document.documentElement.dataset.festive = on ? "on" : "off";
    return () => {
      delete document.documentElement.dataset.festive;
    };
  }, []);

  const value = useMemo(() => ({ active, phase }), [active, phase]);

  return (
    <FestiveContext.Provider value={value}>
      {active && <FestiveOverlay phase={phase} />}
      {children}
    </FestiveContext.Provider>
  );
}

function FestiveOverlay({ phase }: { phase: FestivePhase }) {
  const isNewYear = phase === "newyear";
  const [showSanta, setShowSanta] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setShowSanta(window.scrollY < window.innerHeight * 0.45);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const bannerDesktop = isNewYear
    ? "Happy New Year 2027  ·  Warm wishes from Masala House"
    : "Season's Greetings  ·  Merry Christmas & Happy New Year from Masala House";
  const bannerMobile = isNewYear
    ? "Happy New Year 2027"
    : "Merry Christmas & Happy New Year";

  const flakes = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        left: (i * 17 + 7) % 100,
        size: 4 + (i % 5),
        duration: 9 + (i % 7),
        delay: (i % 9) * 0.55,
        drift: `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 18))}px`,
        gold: i % 4 === 0,
      })),
    []
  );

  return (
    <div className="festive-root" aria-hidden="true">
      <div className="festive-banner">
        <span className="festive-banner-spark">✦</span>
        <p className="hidden sm:block">{bannerDesktop}</p>
        <p className="sm:hidden">{bannerMobile}</p>
        <span className="festive-banner-spark">✦</span>
      </div>

      <div className="festive-snow">
        {flakes.map((flake) => (
          <span
            key={flake.id}
            className={`festive-snowflake ${flake.gold ? "gold" : ""}`}
            style={{
              left: `${flake.left}%`,
              width: flake.size,
              height: flake.size,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              ["--drift" as string]: flake.drift,
            }}
          />
        ))}
      </div>

      {showSanta && (
        <m.div
          className="festive-santa"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <SantaMark />
          <span className="festive-santa-label">
            {isNewYear ? "Happy 2027" : "Ho Ho Ho"}
          </span>
        </m.div>
      )}
    </div>
  );
}

function SantaMark() {
  return (
    <svg
      className="festive-santa-svg"
      viewBox="0 0 120 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="60" cy="128" rx="28" ry="6" fill="rgba(0,0,0,0.18)" />
      <path
        d="M34 86c0-18 11-30 26-30s26 12 26 30v22c0 8-8 14-26 14s-26-6-26-14V86z"
        fill="#DC143C"
      />
      <path d="M34 104h52v8c0 6-10 10-26 10s-26-4-26-10v-8z" fill="#800020" />
      <circle cx="60" cy="62" r="22" fill="#F6D7B0" />
      <path
        d="M38 66c4 16 14 24 22 24s18-8 22-24c-6 4-14 6-22 6s-16-2-22-6z"
        fill="#F5F5DC"
      />
      <circle cx="52" cy="60" r="2.2" fill="#3b1d12" />
      <circle cx="68" cy="60" r="2.2" fill="#3b1d12" />
      <path
        d="M54 70c2 2 10 2 12 0"
        stroke="#C47A5A"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M36 50c4-18 16-28 24-28 10 0 22 10 26 28-8-4-16-6-26-6s-16 2-24 6z"
        fill="#DC143C"
      />
      <path d="M34 50h52c0 6-10 10-26 10s-26-4-26-10z" fill="#F5F5DC" />
      <circle cx="86" cy="28" r="7" fill="#FDB813" />
      <path
        d="M86 48c8 2 14 8 16 16"
        stroke="#F6D7B0"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <g className="santa-wave">
        <path
          d="M92 58c8-2 16-10 18-18"
          stroke="#F6D7B0"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="112" cy="36" r="6" fill="#F6D7B0" />
      </g>
      <rect x="48" y="108" width="24" height="16" rx="3" fill="#FDB813" />
      <path d="M60 108v16M48 116h24" stroke="#800020" strokeWidth="2" />
    </svg>
  );
}
