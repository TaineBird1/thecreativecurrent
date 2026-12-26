import { useId } from "react";

/** The logo's open neon rings, behind the right-hand side of a hero. Desktop only. */
export function CurrentRings() {
  const id = useId();
  return (
    <svg
      viewBox="0 0 1000 1000"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 left-[calc(50%+20rem)] -z-10 hidden w-[46rem] max-w-none -translate-x-1/2 -translate-y-1/2 xl:block"
    >
      <defs>
        <linearGradient id={id} x1="60" y1="620" x2="940" y2="380" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00aeef" />
          <stop offset="0.35" stopColor="#5b5bff" />
          <stop offset="0.65" stopColor="#e05cc8" />
          <stop offset="1" stopColor="#ff8c1a" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id})`} strokeLinecap="round">
        <circle cx="500" cy="500" r="440" strokeWidth="14" opacity="0.14" />
        <circle cx="500" cy="500" r="440" strokeWidth="2.5" />
        <path d="M735 265 A332 332 0 1 0 735 735" strokeWidth="12" opacity="0.12" />
        <path d="M735 265 A332 332 0 1 0 735 735" strokeWidth="2" opacity="0.8" />
      </g>
    </svg>
  );
}
