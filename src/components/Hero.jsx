import { useEffect, useState } from 'react';
import { Flame, ChevronRight, MapPin } from 'lucide-react';
import { HERO_CAROUSEL, MAPS_URL } from '../data/siteData';

const CAROUSEL_INTERVAL = 5000;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const next = HERO_CAROUSEL[(activeIndex + 1) % HERO_CAROUSEL.length];
    const img = new Image();
    img.src = next;
  }, [activeIndex]);

  useEffect(() => {
    if (HERO_CAROUSEL.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % HERO_CAROUSEL.length);
    }, CAROUSEL_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-[60px]"
    >
      <div className="absolute inset-0">
        <img
          src={HERO_CAROUSEL[activeIndex]}
          alt=""
          fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/70 to-surface/20 dark:from-surface dark:via-surface/70 dark:to-surface/20" />
      <div className="absolute inset-x-0 bottom-0 h-1 bg-fire-gradient bg-[length:200%_auto] animate-gradient-x" />

      <div className="relative z-10 flex w-full flex-col items-start px-5 pb-16 pt-10 text-left sm:px-8 sm:pb-20">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-ember-gradient px-4 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-fire">
          <Flame size={14} aria-hidden />
          Now Accepting Orders
        </div>

        <h1 className="max-w-xl text-left text-[clamp(2rem,4.6vw,3.25rem)] leading-tight text-cream">
          Affordable &amp; Delicious.
          <span className="mt-2 block text-[clamp(1.75rem,4vw,2.75rem)] leading-tight fire-text">
            Lechon for Everyone!
          </span>
        </h1>

        <p className="mt-5 max-w-prose text-left text-base font-normal leading-relaxed text-cream/90 sm:text-lg">
          Crispy skin, juicy meat — authentic Filipino lechon baboy for birthdays,
          fiestas, or just because. Pick up or delivery available.
        </p>

        <div className="mt-8 flex w-full max-w-lg flex-col gap-3 sm:flex-row">
          <a href="#menu" className="btn-fire group flex-1">
            See Price List
            <ChevronRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
          <a href="#contact" className="btn-ghost flex-1">
            Contact Us
          </a>
        </div>

        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2.5 text-sm font-semibold text-cream transition hover:border-fire-orange/40 hover:text-white"
        >
          <MapPin size={16} className="text-fire-orange" aria-hidden />
          Lorenzo&apos;s Lechon House — Lipa City
        </a>
      </div>
    </section>
  );
}
