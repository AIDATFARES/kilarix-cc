'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** K monogram with a play triangle on a gold tile (same drawing as public/brand/kilarix-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="14" fill="#f0b429" />
      <rect x="15" y="12" width="8" height="40" rx="2" fill="#1c1010" />
      <path d="M23 33L43 14" stroke="#1c1010" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M30 35l19 9.5-19 9.5z" fill="#1c1010" />
    </svg>
  );
}

/** Kilarix logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="Kilarix home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Kilari<span className="mi-logo__x">x</span></span>
      </span>
    </Link>
  );
}
