"use client";

import dynamic from "next/dynamic";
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

const FestiveSanta3D = dynamic(() => import("@/components/FestiveSanta3D"), {
  ssr: false,
});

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
    title: "Hyderabadi feast",
    subtitle: "Biryani masala, whole spices, slow dum flavour",
    image: "/images/recipes/hyderabadi-biryani.png",
    href: "#recipes",
    tag: "Tonight",
    size: "hero",
  },
  {
    title: "Festive breakfast",
    subtitle: "Dosa, idli and fresh batters",
    image: "/images/recipes/crispy-masala-dosa.png",
    href: "#specials",
    tag: "Morning",
    size: "breakfast",
  },
  {
    title: "Fresh masalas",
    subtitle: "Ground today in Bakaram",
    image: "/images/festive/spices.jpg",
    href: "#products",
    tag: "In store",
    size: "masala",
  },
  {
    title: "Celebration pantry",
    subtitle: "Almonds, cashews and dry fruits",
    image: "/images/specials/cashews.png",
    href: "#specials",
    tag: "Gifting",
    size: "pantry",
  },
  {
    title: "Curry night",
    subtitle: "Sambar, rasam and house powders",
    image: "/images/recipes/south-indian-curry.png",
    href: "#recipes",
    tag: "Home table",
    size: "curry",
  },
];

const stories = [
  {
    kicker: "01  ·  The feast",
    title: "A dum biryani that fills the house",
    copy: "Start with whole spices, finish with our biryani masala, and let the table do the celebrating.",
    image: "/images/specials/biryani-masala.png",
    href: "#products",
    cta: "Shop biryani masala",
  },
  {
    kicker: "02  ·  The morning",
    title: "Crisp dosa before the guests arrive",
    copy: "Fresh batters, ready the same day, so breakfast stays easy while the kitchen stays festive.",
    image: "/images/specials/dosa-batter.png",
    href: "#specials",
    cta: "See today’s batters",
  },
  {
    kicker: "03  ·  The gift",
    title: "A pantry box worth wrapping",
    copy: "Dry fruits, millets and house masalas from the Bakaram store, packed for family visits.",
    image: "/images/specials/almonds.png",
    href: "#specials",
    cta: "Browse festive specials",
  },
];

const marqueeItems = [
  "Christmas table",
  "Hyderabadi biryani",
  "Fresh batters",
  "Whole spices",
  "Dry fruit gifting",
  "New Year pantry",
  "Bakaram, Hyderabad",
  "Same-day local delivery",
];

export function useFestive() {
  return useContext(FestiveContext);
}

export function FestiveLights() {
  return (
    <div className="festive-lights" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => (
        <span
          key={i}
          className={`festive-bulb ${i % 3 === 0 ? "crimson" : "gold"}`}
          style={{ animationDelay: `${(i % 8) * 0.16}s` }}
        />
      ))}
    </div>
  );
}

export function FestiveStage() {
  return (
    <div className="festive-hero">
      <div className="festive-hero-copy">
        <p className="festive-eyebrow">
          <span className="festive-if-christmas">The festive edit · 23 Dec – 2 Jan</span>
          <span className="festive-if-newyear">Welcome 2027 · The festive edit</span>
        </p>
        <h1 className="festive-hero-title">
          <span className="festive-if-christmas">
            A table worth
            <em> celebrating</em>
          </span>
          <span className="festive-if-newyear">
            A new year of
            <em> fresh flavour</em>
          </span>
        </h1>
        <p className="festive-hero-lead">
          Whole spices, house masalas, batters and dry fruits from Masala House
          in Bakaram. Cook the feast, pack the gifts, and keep the kitchen warm
          through Christmas and New Year.
        </p>

        <FestiveCountdown />

        <div className="festive-hero-actions">
          <a href="#festive-collections" className="festive-btn festive-btn-gold">
            Explore the edit
          </a>
          <a
            href="https://wa.me/919885594984?text=Hello!%20I%20would%20like%20to%20order%20festive%20spices%20from%20Masala%20House."
            target="_blank"
            rel="noopener noreferrer"
            className="festive-btn festive-btn-ghost"
          >
            WhatsApp the store
          </a>
        </div>

        <div className="festive-chips">
          <span>Fresh ground daily</span>
          <span>Same-day local delivery</span>
          <span>Bakaram, Gandhi Nagar</span>
        </div>
      </div>

      <div className="festive-hero-visual" aria-hidden="true">
        <div className="festive-orbit" />
        <figure className="festive-plate festive-plate-main">
          <img src="/images/recipes/hyderabadi-biryani.png" alt="" />
          <figcaption>
            <span>Tonight’s feast</span>
            <strong>Hyderabadi biryani</strong>
          </figcaption>
        </figure>
        <figure className="festive-plate festive-plate-top">
          <img src="/images/recipes/crispy-masala-dosa.png" alt="" />
          <figcaption>Festive breakfast</figcaption>
        </figure>
        <figure className="festive-plate festive-plate-bottom">
          <img src="/images/festive/spices.jpg" alt="" />
          <figcaption>Ground this morning</figcaption>
        </figure>
        <FestiveSantaSlot />
      </div>

      <div className="festive-marquee" aria-hidden="true">
        <div className="festive-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={`${item}-${i}`}>
              {item}
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FestiveCollections() {
  return (
    <section
      id="festive-collections"
      className="festive-only festive-bento"
      aria-label="Festive collections"
    >
      <div className="festive-wrap">
        <div className="festive-section-head">
          <div>
            <p className="festive-kicker">
              <span className="festive-if-christmas">Christmas kitchen</span>
              <span className="festive-if-newyear">New Year table</span>
            </p>
            <h2>Pick a table for the season</h2>
          </div>
          <a href="#specials" className="festive-text-link">
            See all specials
          </a>
        </div>

        <div className="festive-bento-grid">
          {collections.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className={`festive-tile festive-tile-${item.size}`}
            >
              <img src={item.image} alt={item.title} />
              <span className="festive-tile-tag">{item.tag}</span>
              <span className="festive-tile-copy">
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

export function FestiveStories() {
  return (
    <section className="festive-only festive-stories" aria-label="Festive stories">
      <div className="festive-wrap">
        <div className="festive-section-head">
          <div>
            <p className="festive-kicker">How the season tastes</p>
            <h2>Three ways to cook the celebration</h2>
          </div>
        </div>

        <div className="festive-story-list">
          {stories.map((story, index) => (
            <article
              key={story.title}
              className={`festive-story ${index % 2 === 1 ? "reverse" : ""}`}
            >
              <div className="festive-story-media">
                <img src={story.image} alt={story.title} />
              </div>
              <div className="festive-story-copy">
                <p className="festive-kicker">{story.kicker}</p>
                <h3>{story.title}</h3>
                <p>{story.copy}</p>
                <a href={story.href} className="festive-text-link">
                  {story.cta}
                </a>
              </div>
            </article>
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
    const nextPhase = on ? getFestivePhase() : "off";
    setActive(on);
    setPhase(nextPhase);
    document.documentElement.dataset.festive = on ? "on" : "off";
    document.documentElement.dataset.festivePhase = nextPhase;
    return () => {
      delete document.documentElement.dataset.festive;
      delete document.documentElement.dataset.festivePhase;
    };
  }, []);

  const value = useMemo(() => ({ active, phase }), [active, phase]);

  return (
    <FestiveContext.Provider value={value}>
      <FestiveOverlay />
      {children}
    </FestiveContext.Provider>
  );
}

function FestiveSantaSlot() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(document.documentElement.dataset.festive === "on");
  }, []);

  if (!show) return null;
  return <FestiveSanta3D />;
}

function FestiveCountdown() {
  const [parts, setParts] = useState({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });

  useEffect(() => {
    const tick = () => {
      const phase = document.documentElement.dataset.festivePhase;
      const target =
        phase === "newyear"
          ? Date.parse("2027-01-03T00:00:00+05:30")
          : Date.parse("2027-01-01T00:00:00+05:30");
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      setParts({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="festive-countdown">
      <p>
        <span className="festive-if-christmas">New Year begins in</span>
        <span className="festive-if-newyear">The festive edit ends in</span>
      </p>
      <div className="festive-countdown-grid">
        {[
          ["Days", parts.days],
          ["Hours", parts.hours],
          ["Mins", parts.minutes],
          ["Secs", parts.seconds],
        ].map(([label, value]) => (
          <div key={label} className="festive-countdown-cell">
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FestiveOverlay() {
  const dust = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: (i * 17 + 4) % 100,
        size: 2 + (i % 4),
        duration: 10 + (i % 7),
        delay: (i % 9) * 0.55,
        drift: `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 18))}px`,
      })),
    []
  );

  return (
    <div className="festive-root" aria-hidden="true">
      <div className="festive-banner">
        <div className="festive-banner-track">
          {[0, 1].map((copy) => (
            <p key={copy}>
              <span className="festive-if-christmas">
                Festive edit · Christmas and New Year flavours from Masala House
              </span>
              <span className="festive-if-newyear">
                Welcome 2027 · A new year of fresh flavour from Masala House
              </span>
              <i>✦</i>
              Free local delivery in Hyderabad
              <i>✦</i>
              Bakaram · Gandhi Nagar
              <i>✦</i>
            </p>
          ))}
        </div>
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
