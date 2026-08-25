import type { SVGProps } from "react";

/** Spiky celebration star — the signature confetti shape of the brand. */
function starPoints(spikes: number, outer: number, inner: number): string {
  const points: string[] = [];
  const step = Math.PI / spikes;
  // start pointing up
  let angle = -Math.PI / 2;
  for (let i = 0; i < spikes * 2; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    points.push(
      `${(50 + Math.cos(angle) * radius).toFixed(2)},${(50 + Math.sin(angle) * radius).toFixed(2)}`,
    );
    angle += step;
  }
  return points.join(" ");
}

const BURST = starPoints(6, 50, 20);
const SPARK = starPoints(4, 50, 12);

export function Burst(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden {...props}>
      <polygon points={BURST} />
    </svg>
  );
}

export function Spark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden {...props}>
      <polygon points={SPARK} />
    </svg>
  );
}

export function Balloon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden {...props}>
      <ellipse cx="50" cy="38" rx="28" ry="33" />
      <path d="M44 70h12l-3 8h-6z" />
      <path
        d="M50 78c0 8 8 8 8 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Note(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden {...props}>
      <path d="M40 20 78 12v14L40 34z" />
      <rect x="34" y="24" width="8" height="46" rx="4" />
      <rect x="72" y="14" width="8" height="42" rx="4" />
      <ellipse cx="30" cy="72" rx="14" ry="11" />
      <ellipse cx="68" cy="58" rx="14" ry="11" />
    </svg>
  );
}

export function Heart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden {...props}>
      <path d="M50 84 16 52a20 20 0 0 1 28-28l6 6 6-6a20 20 0 0 1 28 28z" />
    </svg>
  );
}

export function Rings(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="8"
      aria-hidden
      {...props}
    >
      <circle cx="38" cy="58" r="24" />
      <circle cx="66" cy="58" r="24" />
    </svg>
  );
}
