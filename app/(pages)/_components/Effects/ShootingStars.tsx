import styles from './ShootingStars.module.scss';

/* Shooting stars + twinkles for night-sky sections (original inline SVG).
   Pure CSS animations — overlay is pointer-events-none and clipped. */

interface Streak {
  top: string;
  left: string;
  delay: number;
  dur: number;
  scale: number;
  hideOnMobile?: boolean;
}

interface Twinkle {
  top: string;
  left: string;
  delay: number;
  dur: number;
  size: number;
  color: string;
  hideOnMobile?: boolean;
}

const streaks: Streak[] = [
  { top: '6%', left: '72%', delay: 0, dur: 6.5, scale: 1 },
  { top: '14%', left: '38%', delay: 2.6, dur: 7.5, scale: 0.7 },
  { top: '4%', left: '52%', delay: 4.8, dur: 8, scale: 0.85, hideOnMobile: true },
  { top: '22%', left: '88%', delay: 7.2, dur: 7, scale: 0.6, hideOnMobile: true },
];

const twinkles: Twinkle[] = [
  { top: '10%', left: '12%', delay: 0, dur: 2.8, size: 14, color: '#FFFFFF' },
  { top: '24%', left: '28%', delay: 0.9, dur: 3.4, size: 10, color: '#9EE7E5' },
  { top: '7%', left: '44%', delay: 1.7, dur: 2.6, size: 12, color: '#FFC53D' },
  { top: '18%', left: '62%', delay: 0.4, dur: 3.8, size: 9, color: '#FFFFFF', hideOnMobile: true },
  { top: '9%', left: '80%', delay: 2.2, dur: 3.0, size: 13, color: '#FFFFFF' },
  { top: '30%', left: '74%', delay: 1.2, dur: 3.6, size: 8, color: '#9EE7E5', hideOnMobile: true },
  { top: '34%', left: '8%', delay: 2.8, dur: 3.2, size: 10, color: '#FFC53D', hideOnMobile: true },
];

function StreakSvg() {
  return (
    <svg
      viewBox="0 0 90 70"
      width="90"
      height="70"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="swd-streak" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <line x1="86" y1="4" x2="8" y2="60" stroke="url(#swd-streak)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="8" cy="60" r="3.5" fill="#FFFFFF" />
      <circle cx="8" cy="60" r="7" fill="#FFFFFF" opacity="0.25" />
    </svg>
  );
}

function TwinkleSvg({ size, color }: { size: number; color: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10 0 L12.2 7.8 L20 10 L12.2 12.2 L10 20 L7.8 12.2 L0 10 L7.8 7.8 Z"
        fill={color}
      />
    </svg>
  );
}

export default function ShootingStars({ className }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ''}`}
      aria-hidden="true"
    >
      {streaks.map((s, i) => (
        <span
          key={`streak-${i}`}
          className={`${styles.streak} ${s.hideOnMobile ? 'hidden sm:block' : ''}`}
          style={
            {
              top: s.top,
              left: s.left,
              '--dur': `${s.dur}s`,
              '--delay': `${s.delay}s`,
              '--scale': s.scale,
            } as React.CSSProperties
          }
        >
          <StreakSvg />
        </span>
      ))}
      {twinkles.map((t, i) => (
        <span
          key={`twinkle-${i}`}
          className={`${styles.twinkle} ${t.hideOnMobile ? 'hidden sm:block' : ''}`}
          style={
            {
              top: t.top,
              left: t.left,
              '--dur': `${t.dur}s`,
              '--delay': `${t.delay}s`,
            } as React.CSSProperties
          }
        >
          <TwinkleSvg size={t.size} color={t.color} />
        </span>
      ))}
    </div>
  );
}
