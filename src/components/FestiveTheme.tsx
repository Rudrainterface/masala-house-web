"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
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

const collections = [
  {
    title: "Biryani Night",
    subtitle: "Hyderabadi feast spices",
    image: "/images/recipes/hyderabadi-biryani.png",
    href: "#recipes",
    tag: "Chef pick",
  },
  {
    title: "Fresh Masalas",
    subtitle: "Ground today, packed warm",
    image: "/images/festive/spices.jpg",
    href: "#products",
    tag: "In store",
  },
  {
    title: "Festive Breakfast",
    subtitle: "Dosa, idli and batters",
    image: "/images/recipes/crispy-masala-dosa.png",
    href: "#specials",
    tag: "Morning",
  },
  {
    title: "Celebration Pantry",
    subtitle: "Almonds, cashews, millets",
    image: "/images/specials/almonds.png",
    href: "#specials",
    tag: "Gifting",
  },
];

export function useFestive() {
  return useContext(FestiveContext);
}

export function FestiveLights() {
  const { active } = useFestive();
  if (!active) return null;

  return (
    <div className="festive-lights" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <span
          key={i}
          className={`festive-bulb ${i % 3 === 0 ? "crimson" : "gold"}`}
          style={{ animationDelay: `${(i % 8) * 0.16}s` }}
        />
      ))}
    </div>
  );
}

export function FestiveCollections() {
  const { active, phase } = useFestive();
  if (!active) return null;

  return (
    <section className="festive-rail" aria-label="Festive collections">
      <div className="festive-rail-inner">
        <div className="festive-rail-head">
          <div>
            <p className="festive-kicker">
              {phase === "newyear" ? "New Year table" : "Christmas kitchen"}
            </p>
            <h2>Festive collections</h2>
          </div>
          <a href="#specials" className="festive-rail-link">
            See all
          </a>
        </div>

        <div className="festive-rail-track">
          {collections.map((item) => (
            <a key={item.title} href={item.href} className="festive-card">
              <img src={item.image} alt={item.title} />
              <span className="festive-card-tag">{item.tag}</span>
              <span className="festive-card-copy">
                <strong>{item.title}</strong>
                <em>{item.subtitle}</em>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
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
  const bannerDesktop = isNewYear
    ? "Welcome 2027  ·  A new year of fresh flavour from Masala House"
    : "Festive Edit  ·  Christmas and New Year flavours from Masala House";
  const bannerMobile = isNewYear ? "Welcome 2027" : "Festive Edit · Masala House";

  const dust = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: (i * 19 + 5) % 100,
        size: 2 + (i % 3),
        duration: 11 + (i % 6),
        delay: (i % 8) * 0.7,
        drift: `${(i % 2 === 0 ? 1 : -1) * (10 + (i % 16))}px`,
      })),
    []
  );

  return (
    <div className="festive-root" aria-hidden="true">
      <div className="festive-banner">
        <span className="festive-banner-line" />
        <p className="hidden sm:block">{bannerDesktop}</p>
        <p className="sm:hidden">{bannerMobile}</p>
        <span className="festive-banner-line" />
      </div>

      <div className="festive-dust">
        {dust.map((particle) => (
          <span
            key={particle.id}
            className="festive-dust-particle"
            style={{
              left: `${particle.left}%`,
              width: particle.size,
              height: particle.size,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
              ["--drift" as string]: particle.drift,
            }}
          />
        ))}
      </div>
    </div>
  );
}
