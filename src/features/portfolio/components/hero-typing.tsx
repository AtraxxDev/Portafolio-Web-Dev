'use client';

import { useState, type CSSProperties } from 'react';

export function HeroTyping({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0);
  const text = phrases[index] ?? phrases[0];
  if (phrases.length < 2) return <span className="block">{text}</span>;

  return (
    <span className="block min-h-lh">
      <span className="sr-only">{phrases.join(', ')}</span>
      <span aria-hidden="true" className="hidden motion-reduce:block">
        {phrases[0]}
      </span>
      <span
        key={index}
        aria-hidden="true"
        ref={(node) => node?.setAttribute('data-typed-role', '')}
        onAnimationEnd={(event) => {
          if (event.animationName === 'type-role') {
            setIndex((current) => (current + 1) % phrases.length);
          }
        }}
        className="box-content inline-block max-w-full overflow-hidden border-r-2 border-transparent align-bottom whitespace-nowrap motion-reduce:hidden"
        style={
          {
            '--role-width': `${text.length}ch`,
            '--role-steps': text.length,
          } as CSSProperties
        }
      >
        {text}
      </span>
    </span>
  );
}
