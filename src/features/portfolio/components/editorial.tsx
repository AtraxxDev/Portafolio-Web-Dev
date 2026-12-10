import type { ReactNode } from 'react';

export const wrap = 'mx-auto w-full max-w-7xl px-5 sm:px-9 lg:px-14';
export const sectionSpace = 'py-14 md:py-20 lg:py-24';
export const identityHeading =
  'font-display text-[clamp(3.5rem,10vw,8rem)] leading-[.98] font-bold tracking-[.01em] uppercase [word-spacing:.06em] lg:text-[clamp(6.25rem,8.6vw,8rem)]';
export const projectHeading =
  'font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[1.02] font-bold tracking-[.015em] wrap-anywhere [word-spacing:.05em]';
const sectionDisplay =
  'font-display leading-[1.04] font-bold tracking-[.015em] wrap-anywhere [word-spacing:.05em]';
export const heading = `${sectionDisplay} text-[clamp(2rem,3.5vw,3rem)]`;
export const caseSectionHeading = `${sectionDisplay} text-[clamp(1.75rem,2.8vw,2.375rem)]`;
export const subheading =
  'text-[clamp(1.125rem,1.65vw,1.5rem)] leading-tight font-semibold tracking-tight';
export const itemHeading =
  'text-lg leading-tight font-semibold tracking-tight wrap-anywhere sm:text-xl';
export const cardHeading =
  'text-[clamp(1.25rem,2vw,1.75rem)] leading-tight font-bold tracking-tight wrap-anywhere';
export const sectionHeadingGap = 'mt-5 sm:mt-6';
export const bodyLarge = 'text-base leading-relaxed sm:text-lg';
export const bodyDefault = 'text-base leading-relaxed';
export const bodySmall = 'text-sm leading-relaxed';
export const eyebrow =
  'font-mono text-[0.69rem] font-semibold uppercase leading-relaxed tracking-[0.13em]';
const button =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md text-center text-sm leading-snug font-medium motion-safe:transition-colors';
export const primary = `${button} min-w-36 border border-action bg-action px-5 text-action-foreground outline outline-transparent outline-offset-2 [&_svg]:size-3.5 [&_svg]:shrink-0 hover:border-action-hover hover:bg-action-hover focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-action disabled:hover:bg-action`;
export const secondarySurface =
  'border border-rule bg-surface text-ink motion-safe:transition-colors hover:border-accent hover:bg-accent-soft focus-visible:border-accent hover:[&_svg]:text-accent focus-visible:[&_svg]:text-accent';
export const secondary = `${button} px-3.5 ${secondarySurface}`;
export const tertiary =
  'inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink decoration-accent underline-offset-4 motion-safe:transition-colors hover:text-accent hover:underline focus-visible:text-accent focus-visible:underline';

export function SectionHeading({
  id,
  children,
}: {
  id?: string;
  children: ReactNode;
}) {
  return (
    <h2
      id={id}
      data-reveal
      className={`${heading} after:mt-3 after:block after:h-0.5 after:w-10 after:rounded-full after:bg-accent`}
    >
      {children}
    </h2>
  );
}
