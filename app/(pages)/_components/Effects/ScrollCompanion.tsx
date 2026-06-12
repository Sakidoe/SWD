'use client';

import { useEffect, useRef, useState } from 'react';

/* A scroll tracker pinned to the right edge of the screen: a star that
   slides straight down a faint vertical track as you scroll, morphing into
   a bubble once the page dives underwater. Position is driven entirely by
   scroll progress, so scrubbing the page scrubs the animation.
   Desktop only (>=1024px) and disabled for prefers-reduced-motion. */

const TRACK_TOP_VH = 14; // where the track starts (below the navbar)
const TRACK_BOTTOM_VH = 88; // where the track ends
const MORPH_START = 0.45; // page progress where star begins becoming bubble
const MORPH_END = 0.62;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export default function ScrollCompanion() {
  const [enabled, setEnabled] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<SVGGElement>(null);
  const bubbleRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const decide = () => setEnabled(desktop.matches && !motion.matches);
    decide();
    desktop.addEventListener('change', decide);
    motion.addEventListener('change', decide);
    return () => {
      desktop.removeEventListener('change', decide);
      motion.removeEventListener('change', decide);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const wrap = wrapRef.current;
    const star = starRef.current;
    const bubble = bubbleRef.current;
    if (!wrap || !star || !bubble) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? clamp01(window.scrollY / max) : 0;

      // straight vertical travel down the track
      const y = TRACK_TOP_VH + p * (TRACK_BOTTOM_VH - TRACK_TOP_VH);
      const morph = clamp01((p - MORPH_START) / (MORPH_END - MORPH_START));
      const spin = (1 - morph) * p * 540; // star twirls in place as it descends

      wrap.style.transform = `translate3d(0, ${y}vh, 0) rotate(${spin}deg)`;
      star.style.opacity = `${1 - morph}`;
      bubble.style.opacity = `${morph}`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed right-[22px] top-0 z-[300] h-screen w-[40px]"
      aria-hidden="true"
    >
      {/* faint vertical track */}
      <div
        className="absolute left-1/2 w-[2px] -translate-x-1/2 rounded-full"
        style={{
          top: `${TRACK_TOP_VH}vh`,
          height: `${TRACK_BOTTOM_VH - TRACK_TOP_VH}vh`,
          background:
            'linear-gradient(to bottom, rgba(255,255,255,0.30), rgba(158,231,229,0.30))',
        }}
      />

      {/* the traveler — centered on the track, offset up by half its size */}
      <div
        ref={wrapRef}
        className="absolute left-1/2 top-[-20px] ml-[-20px]"
        style={{ willChange: 'transform' }}
      >
        <svg
          viewBox="0 0 40 40"
          width="40"
          height="40"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* soft glow shared by both forms */}
          <circle cx="20" cy="20" r="17" fill="#9EE7E5" opacity="0.18" />

          {/* star form */}
          <g ref={starRef}>
            <path
              d="M20 3 L23.7 15.3 L36 20 L23.7 24.7 L20 37 L16.3 24.7 L4 20 L16.3 15.3 Z"
              fill="#FFC53D"
            />
            <path
              d="M20 10 L22 17.5 L30 20 L22 22.5 L20 30 L18 22.5 L10 20 L18 17.5 Z"
              fill="#FFE9B0"
            />
          </g>

          {/* bubble form */}
          <g ref={bubbleRef} style={{ opacity: 0 }}>
            <circle
              cx="20"
              cy="20"
              r="12.5"
              fill="rgba(158, 231, 229, 0.18)"
              stroke="#9EE7E5"
              strokeWidth="2.2"
            />
            <path
              d="M12.5 16 q 2 -5 7.5 -6"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.85"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
