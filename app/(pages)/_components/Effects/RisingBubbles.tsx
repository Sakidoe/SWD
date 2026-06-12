import styles from './RisingBubbles.module.scss';

/* Rising bubbles for underwater sections (original inline SVG).
   Pure CSS animations — overlay is pointer-events-none and clipped. */

interface Bubble {
  left: string;
  size: number;
  dur: number;
  delay: number;
  rise: string;
  sway: number;
  opacity: number;
  hideOnMobile?: boolean;
}

const bubbles: Bubble[] = [
  { left: '4%', size: 14, dur: 11, delay: 0, rise: '-95vh', sway: 8, opacity: 0.5 },
  { left: '10%', size: 9, dur: 14, delay: 3.5, rise: '-80vh', sway: 12, opacity: 0.4 },
  { left: '18%', size: 18, dur: 12, delay: 6, rise: '-105vh', sway: 7, opacity: 0.55, hideOnMobile: true },
  { left: '27%', size: 8, dur: 15, delay: 1.5, rise: '-75vh', sway: 14, opacity: 0.35 },
  { left: '36%', size: 12, dur: 13, delay: 8, rise: '-90vh', sway: 10, opacity: 0.45, hideOnMobile: true },
  { left: '46%', size: 16, dur: 10.5, delay: 4.5, rise: '-100vh', sway: 8, opacity: 0.5 },
  { left: '55%', size: 9, dur: 14.5, delay: 10, rise: '-78vh', sway: 13, opacity: 0.4, hideOnMobile: true },
  { left: '64%', size: 13, dur: 12.5, delay: 2.2, rise: '-92vh', sway: 9, opacity: 0.5 },
  { left: '73%', size: 10, dur: 13.5, delay: 7, rise: '-85vh', sway: 11, opacity: 0.4 },
  { left: '82%', size: 20, dur: 11.5, delay: 5, rise: '-108vh', sway: 6, opacity: 0.55, hideOnMobile: true },
  { left: '90%', size: 11, dur: 14, delay: 9, rise: '-82vh', sway: 12, opacity: 0.45 },
  { left: '96%', size: 8, dur: 15.5, delay: 0.8, rise: '-72vh', sway: 14, opacity: 0.35, hideOnMobile: true },
];

function BubbleSvg({ size }: { size: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" fill="none" stroke="#9EE7E5" strokeWidth="2" />
      {/* highlight */}
      <path
        d="M7 9 q 1.5 -3.5 5 -4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  );
}

export default function RisingBubbles({ className }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ''}`}
      aria-hidden="true"
    >
      {bubbles.map((b, i) => (
        <span
          key={i}
          className={`${styles.bubble} ${b.hideOnMobile ? 'hidden sm:block' : ''}`}
          style={
            {
              left: b.left,
              '--dur': `${b.dur}s`,
              '--delay': `${b.delay}s`,
              '--rise': b.rise,
              '--op': b.opacity,
            } as React.CSSProperties
          }
        >
          <span
            className={styles.sway}
            style={{ '--sway': `${b.sway}px` } as React.CSSProperties}
          >
            <BubbleSvg size={b.size} />
          </span>
        </span>
      ))}
    </div>
  );
}
