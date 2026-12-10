'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { GameplayPreview } from './gameplay-preview';
import { bodyLarge, eyebrow, primary, projectHeading, wrap } from './editorial';

type FeaturedSlide = {
  slug: string;
  title: string;
  label: string;
  description: string;
  src: string;
  poster: string;
  badges: ReactNode;
};

const slideDuration = 10_000;

export function FeaturedGameCarousel({ slides }: { slides: FeaturedSlide[] }) {
  const section = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState({ index: 0, previous: -1 });
  const [autoplay, setAutoplay] = useState(true);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const running = autoplay && !keyboardFocus;

  useEffect(() => {
    const element = section.current;
    if (!element) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let onScreen = true;
    function syncAutoplay() {
      setAutoplay(onScreen && !document.hidden && !motion.matches);
    }

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      syncAutoplay();
    });
    syncAutoplay();
    observer.observe(element);
    motion.addEventListener('change', syncAutoplay);
    document.addEventListener('visibilitychange', syncAutoplay);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', syncAutoplay);
      document.removeEventListener('visibilitychange', syncAutoplay);
    };
  }, []);

  useEffect(() => {
    if (!running || slides.length < 2) return;

    const index = current.index;
    const timer = window.setTimeout(() => {
      setCurrent((slide) =>
        slide.index === index
          ? { index: (index + 1) % slides.length, previous: index }
          : slide,
      );
    }, slideDuration);

    return () => window.clearTimeout(timer);
  }, [current.index, running, slides.length]);

  function show(index: number) {
    setCurrent((slide) =>
      index === slide.index ? slide : { index, previous: slide.index },
    );
  }

  return (
    <section
      ref={section}
      id="home"
      aria-labelledby="home-title"
      onFocus={(event) =>
        setKeyboardFocus(event.target.matches(':focus-visible'))
      }
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setKeyboardFocus(false);
        }
      }}
      className="relative isolate flex min-h-[clamp(23rem,95vw,32rem)] items-end overflow-hidden bg-paper sm:min-h-[clamp(29rem,74svh,50rem)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {slides.map(({ slug, src, poster }, index) => (
          <GameplayPreview
            key={slug}
            src={src}
            poster={poster}
            visible={current.index === index}
            playing={running && current.index === index}
          />
        ))}
        <div className="absolute inset-0 bg-linear-to-t from-paper via-paper/70 via-28% to-transparent to-70% sm:via-paper/35 sm:via-18% sm:to-52%" />
        <div className="absolute inset-0 bg-linear-to-r from-paper/65 to-transparent to-80% sm:from-paper/90 sm:via-paper/65 sm:via-30% sm:to-74%" />
      </div>

      <div className={`${wrap} relative pt-10 pb-6 sm:pt-14 sm:pb-8 lg:pt-20`}>
        <div className="grid">
          {slides.map(({ slug, title, label, description, badges }, index) => {
            const active = current.index === index;
            return (
              <div
                key={slug}
                inert={!active}
                aria-hidden={!active}
                data-featured-text={
                  active
                    ? 'active'
                    : current.previous === index
                      ? 'leaving'
                      : 'hidden'
                }
                className="col-start-1 row-start-1"
              >
                <p className={`${eyebrow} text-accent`}>{label}</p>
                <h2
                  id={active ? 'home-title' : undefined}
                  className={`${projectHeading} mt-2 text-ink sm:mt-3`}
                >
                  {title}
                </h2>
                <p
                  className={`${bodyLarge} mt-3 mb-4 max-w-[46ch] text-ink text-shadow-[0_1px_6px_var(--color-paper)] sm:mt-4 sm:mb-5`}
                >
                  {description}
                </p>
                {badges}
                <div className="mt-5 sm:mt-6">
                  <Link href={`/projects/${slug}`} className={primary}>
                    Ver cómo se construyó
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
        <div
          role="group"
          aria-label="Proyectos destacados"
          className="mx-auto mt-5 flex w-full gap-2 sm:mt-7 sm:gap-4"
        >
          {slides.map(({ slug, title }, index) => {
            const active = current.index === index;
            return (
              <button
                key={slug}
                type="button"
                aria-label={title}
                aria-pressed={active}
                onClick={() => show(index)}
                className="group relative flex min-h-11 min-w-0 flex-1 cursor-pointer items-center rounded-xs"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 rounded-sm bg-surface px-2 py-1 text-center text-xs font-semibold whitespace-nowrap text-ink opacity-0 motion-safe:transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  {title}
                </span>
                <span
                  aria-hidden="true"
                  className="relative h-1 w-full overflow-hidden rounded-full bg-rule"
                >
                  {active && running && (
                    <span
                      data-featured-progress
                      className="absolute inset-0 origin-left rounded-full bg-accent"
                      style={{ animationDuration: `${slideDuration}ms` }}
                    />
                  )}
                  {(index < current.index || (active && !running)) && (
                    <span className="absolute inset-0 bg-accent/45" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
