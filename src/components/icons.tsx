type IconProps = { className?: string };

const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function IconFamily({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...s}>
      <circle cx="11" cy="10" r="3.4" />
      <circle cx="21.5" cy="11" r="2.8" />
      <path d="M4.5 25c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5M18 19.2c3 .2 5.4 2.6 5.4 5.8" />
      <path d="M24 6.5c1.6 1 2.6 2.6 2.6 4.4" opacity=".5" />
    </svg>
  );
}

export function IconHands({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...s}>
      <path d="M9 21V12a2 2 0 0 1 4 0v6M13 17V9.5a2 2 0 0 1 4 0V17M17 16.5V11a2 2 0 0 1 4 0v8.5a7.5 7.5 0 0 1-7.5 7.5H12a6 6 0 0 1-6-6v-3.4a2 2 0 0 1 3.6-1.2L11 20" />
    </svg>
  );
}

export function IconLeaf({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...s}>
      <path d="M26 6C13 6 6 11.5 6 20.5c0 2.6.8 4.8 2.2 6.4M26 6c0 11.8-6 16.8-13.4 17.2" />
      <path d="M9 27c1.2-5.4 5.8-10.8 12-13.5" />
    </svg>
  );
}

export function IconTruck({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...s}>
      <path d="M3 9h13v13H3zM16 13h5.5l4.5 4.5V22H16z" />
      <circle cx="8.5" cy="24.5" r="2.2" />
      <circle cx="21.5" cy="24.5" r="2.2" />
      <path d="M6 13h6M6 16.5h4" opacity=".55" />
    </svg>
  );
}

export function IconDrop({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...s}>
      <path d="M16 4c4.5 5.4 7 9 7 12.6A7 7 0 0 1 9 16.6C9 13 11.5 9.4 16 4Z" />
      <path d="M13 17.5c.6 1.8 2 2.8 3.6 2.9" opacity=".55" />
    </svg>
  );
}

export function IconNoChemical({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...s}>
      <circle cx="16" cy="16" r="11" />
      <path d="M8.5 23.5 23.5 8.5" />
      <path d="M16 10.5c2.6 0 4.7 1.7 5.4 4M16 10.5c-2.6 0-4.7 1.7-5.4 4" opacity=".5" />
    </svg>
  );
}

export function IconSun({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...s}>
      <circle cx="16" cy="16" r="5.2" />
      <path d="M16 4.5v3M16 24.5v3M4.5 16h3M24.5 16h3M8 8l2.1 2.1M21.9 21.9 24 24M24 8l-2.1 2.1M10.1 21.9 8 24" />
    </svg>
  );
}

export function IconQuote({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M13 8.5C9 10 6.5 13.4 6.5 17.6c0 3.3 1.9 5.4 4.6 5.4 2.3 0 4-1.6 4-3.8 0-2.1-1.5-3.6-3.5-3.6-.4 0-.8 0-1.1.2.4-1.9 1.8-3.6 3.8-4.7L13 8.5Zm12 0C21 10 18.5 13.4 18.5 17.6c0 3.3 1.9 5.4 4.6 5.4 2.3 0 4-1.6 4-3.8 0-2.1-1.5-3.6-3.5-3.6-.4 0-.8 0-1.1.2.4-1.9 1.8-3.6 3.8-4.7L25 8.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function IconInstagram({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1" fill="currentColor" />
    </svg>
  );
}

export function IconArrow({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="none">
      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
