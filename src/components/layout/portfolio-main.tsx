'use client';

import { usePathname } from 'next/navigation';
import { useLayoutEffect, useRef, type ReactNode } from 'react';

const reveals = '[data-reveal]';
const activeReveals = '[data-reveal-pending], [data-reveal-visible]';

function clearReveal(element: HTMLElement) {
  delete element.dataset.revealPending;
  delete element.dataset.revealVisible;
  element.style.removeProperty('--reveal-delay');
}

function visitReveals(node: Node, visit: (element: HTMLElement) => void) {
  if (!(node instanceof HTMLElement)) return;
  if (node.matches(reveals)) visit(node);
  node.querySelectorAll<HTMLElement>(reveals).forEach(visit);
}

export function PortfolioMain({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const main = ref.current;
    if (!main || typeof IntersectionObserver !== 'function') return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const seen = new WeakSet<HTMLElement>();
    const observer = new IntersectionObserver(
      (entries, instance) => {
        const visible = entries.filter(
          ({ intersectionRatio, target }) =>
            intersectionRatio >= 0.08 && main.contains(target),
        );
        const step = Math.min(88, 680 / Math.max(visible.length - 1, 1));
        visible.forEach(({ target }, index) => {
          const element = target as HTMLElement;
          instance.unobserve(element);
          if (!element.hasAttribute('data-reveal-pending')) return;

          delete element.dataset.revealPending;
          if (preference.matches) return;
          element.style.setProperty(
            '--reveal-delay',
            `${Math.round(index * step)}ms`,
          );
          element.dataset.revealVisible = '';
        });
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0.08 },
    );

    function watch(element: HTMLElement) {
      if (seen.has(element)) return;
      seen.add(element);
      if (preference.matches || element.contains(document.activeElement))
        return;
      element.dataset.revealPending = '';
      observer.observe(element);
    }

    function unwatch(element: HTMLElement) {
      observer.unobserve(element);
      seen.delete(element);
      clearReveal(element);
    }

    const changes = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.removedNodes) {
          if (!main.contains(node)) visitReveals(node, unwatch);
        }
        for (const node of record.addedNodes) {
          if (main.contains(node)) visitReveals(node, watch);
        }
      }
    });
    changes.observe(main, { childList: true, subtree: true });
    main.querySelectorAll<HTMLElement>(reveals).forEach(watch);

    function finishReveal(event: AnimationEvent) {
      if (
        event.animationName === 'reveal-up' &&
        event.target instanceof HTMLElement
      ) {
        clearReveal(event.target);
      }
    }

    function revealFocused(event: FocusEvent) {
      if (!(event.target instanceof HTMLElement)) return;
      const element = event.target.closest<HTMLElement>(activeReveals);
      if (!element) return;
      observer.unobserve(element);
      clearReveal(element);
    }

    function cancelAnimations() {
      if (preference.matches) {
        observer.disconnect();
        main?.querySelectorAll<HTMLElement>(activeReveals).forEach(clearReveal);
      }
    }

    main.addEventListener('animationend', finishReveal);
    main.addEventListener('focusin', revealFocused);
    preference.addEventListener('change', cancelAnimations);
    return () => {
      changes.disconnect();
      observer.disconnect();
      main.querySelectorAll<HTMLElement>(activeReveals).forEach(clearReveal);
      main.removeEventListener('animationend', finishReveal);
      main.removeEventListener('focusin', revealFocused);
      preference.removeEventListener('change', cancelAnimations);
    };
  }, [pathname]);

  return (
    <main
      ref={ref}
      id="main-content"
      tabIndex={-1}
      className="grow scroll-mt-24 lg:scroll-mt-4 [&_section[id]]:scroll-mt-24 lg:[&_section[id]]:scroll-mt-4"
    >
      {children}
    </main>
  );
}
