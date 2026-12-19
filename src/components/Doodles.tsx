// Hand-drawn style inline SVG doodles. Inline = no extra requests, crisp at any size.
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { title?: string };

const ink = "#1f1a2e";
const base = (title?: string) =>
  title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const, focusable: false as const };

export function Sprout({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...base(title)} {...p}>
      <path d="M16 40h32l-4 18H20z" fill="#e2552d" />
      <path d="M14 40h36" />
      <path d="M32 40V22" />
      <path d="M32 28c-10 0-14-6-14-12 8 0 14 4 14 12z" fill="#2f8f4e" />
      <path d="M32 24c0-8 6-12 14-12 0 7-5 12-14 12z" fill="#57b26f" />
    </svg>
  );
}

export function Coin({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...base(title)} {...p}>
      <circle cx="32" cy="32" r="22" fill="#f6b40e" />
      <circle cx="32" cy="32" r="16" />
      <path d="M25 24h14M25 30h14M27 24c8 0 8 12 0 12h-2l12 10" />
    </svg>
  );
}

export function Gear({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...base(title)} {...p}>
      <path
        d="M29 6h6l1 7 5 2 6-4 4 4-4 6 2 5 7 1v6l-7 1-2 5 4 6-4 4-6-4-5 2-1 7h-6l-1-7-5-2-6 4-4-4 4-6-2-5-7-1v-6l7-1 2-5-4-6 4-4 6 4 5-2z"
        fill="#e2552d"
      />
      <circle cx="32" cy="32" r="8" fill="#fff6e6" />
    </svg>
  );
}

export function Flask({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...base(title)} {...p}>
      <path d="M25 8h14M27 8v16L13 50a4 4 0 0 0 4 6h30a4 4 0 0 0 4-6L37 24V8" fill="#fff" />
      <path d="M19 40h26l6 10a4 4 0 0 1-4 6H17a4 4 0 0 1-4-6z" fill="#0e7c86" />
      <circle cx="28" cy="47" r="2" fill="#fff" />
      <circle cx="36" cy="44" r="1.5" fill="#fff" />
    </svg>
  );
}

export function Globe({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...base(title)} {...p}>
      <circle cx="32" cy="32" r="22" fill="#cfe8f3" />
      <path d="M18 22c6 2 8 6 6 10s2 8 6 8 2 8 0 12M38 12c-2 4 0 8 6 8s8 6 6 10" fill="none" />
      <path d="M22 20c4 0 6 3 5 7-1 3 3 5 6 5s4 4 2 7-1 7-4 9c-6-2-12-8-13-15s0-10 4-13z" fill="#2f8f4e" />
      <path d="M40 14c4 1 9 5 11 10-4 1-7 0-9-3s-3-5-2-7z" fill="#2f8f4e" />
    </svg>
  );
}

export function Pi({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...base(title)} {...p}>
      <rect x="8" y="8" width="48" height="48" rx="12" fill="#4b3fa8" />
      <path d="M18 24c2-3 5-4 8-4h22M26 20v28M40 20v22c0 4 2 6 6 5" stroke="#fff" strokeWidth={3.5} />
    </svg>
  );
}

export function Robot({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...base(title)} {...p}>
      <path d="M32 6v8" />
      <circle cx="32" cy="6" r="3" fill="#f6b40e" />
      <rect x="12" y="14" width="40" height="28" rx="8" fill="#cfe8f3" />
      <circle cx="24" cy="28" r="4" fill="#fff" />
      <circle cx="40" cy="28" r="4" fill="#fff" />
      <circle cx="24" cy="28" r="1.5" fill={ink} />
      <circle cx="40" cy="28" r="1.5" fill={ink} />
      <path d="M8 42h48v8H8z" fill="#e2552d" />
      <circle cx="18" cy="54" r="5" fill="#fff" />
      <circle cx="46" cy="54" r="5" fill="#fff" />
    </svg>
  );
}

export function Book({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...base(title)} {...p}>
      <path d="M32 16c-6-4-14-5-22-4v38c8-1 16 0 22 4 6-4 14-5 22-4V12c-8-1-16 0-22 4z" fill="#fff" />
      <path d="M32 16v38" />
      <path d="M10 12c8-1 16 0 22 4v38c-6-4-14-5-22-4z" fill="#f6b40e" />
      <path d="M38 24h10M38 31h10M38 38h7" />
    </svg>
  );
}

export function Mic({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...base(title)} {...p}>
      <rect x="22" y="6" width="20" height="32" rx="10" fill="#e2552d" />
      <path d="M14 30c0 10 8 18 18 18s18-8 18-18M32 48v10M22 58h20" />
      <path d="M22 18h8M22 26h8" />
    </svg>
  );
}

export function Chat({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...base(title)} {...p}>
      <path d="M8 12h32v22H22l-8 7v-7H8z" fill="#cfe8f3" />
      <path d="M26 30v12h18l8 7v-7h4V20H40" fill="#f6b40e" />
      <path d="M16 21h16M16 27h10" />
    </svg>
  );
}

export function Star({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...base(title)} {...p}>
      <path d="M32 6l7 16 17 2-13 11 4 17-15-9-15 9 4-17L8 24l17-2z" fill="#f6b40e" />
    </svg>
  );
}

export function Stall({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...base(title)} {...p}>
      <path d="M8 22l6-12h36l6 12z" fill="#e2552d" />
      <path d="M8 22c0 4 4 6 8 6s8-2 8-6c0 4 4 6 8 6s8-2 8-6c0 4 4 6 8 6s8-2 8-6" fill="#fff" />
      <path d="M12 28v28h40V28" fill="#fff6e6" />
      <path d="M8 56h48M24 56V40h16v16" />
    </svg>
  );
}

export function Bulb({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...base(title)} {...p}>
      <path d="M32 6a18 18 0 0 0-10 33c2 2 3 4 3 7h14c0-3 1-5 3-7A18 18 0 0 0 32 6z" fill="#f6b40e" />
      <path d="M25 52h14M27 58h10M32 46V32l-5-5M32 32l5-5" />
    </svg>
  );
}

/** wavy underline / squiggle used as a section divider */
export function Squiggle(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 12" fill="none" aria-hidden focusable={false} {...p}>
      <path d="M2 6c10-8 18 8 28 0s18 8 28 0 18 8 28 0 18 8 32 0" stroke="currentColor" strokeWidth="3" strokeLinecap="round" pathLength={1} />
    </svg>
  );
}

export const iconFor = {
  robot: Robot,
  sprout: Sprout,
  coin: Coin,
  stall: Stall,
  flask: Flask,
  globe: Globe,
  book: Book,
  mic: Mic,
  chat: Chat,
  star: Star,
  gear: Gear,
  pi: Pi,
  bulb: Bulb,
} as const;

export const trackIcon = {
  finance: Coin,
  mechatronics: Gear,
  science: Flask,
  math: Pi,
  geography: Globe,
  grow: Sprout,
} as const;
