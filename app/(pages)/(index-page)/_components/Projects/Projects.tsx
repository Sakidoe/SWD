import Link from 'next/link';
import RisingBubbles from '@components/Effects/RisingBubbles';
import ParallaxDrift from '@components/Effects/ParallaxDrift';
import styles from './Projects.module.scss';

interface Project {
  title: string;
  description: string;
  tags: string[];
  href: string;
  palette: [string, string, string];
}

const projects: Project[] = [
  {
    title: 'Personal Portfolios',
    description:
      "Custom portfolio sites that showcase each client's work, story, and personality, designed to look great on every screen.",
    tags: ['Portfolio', 'Custom Design'],
    href: 'https://richardhuang.vercel.app',
    palette: ['#FFC53D', '#3A9FC4', '#E2725B'],
  },
  {
    title: 'UCDavisBadminton.com',
    description:
      'The website for the UC Davis badminton community, giving players one place to find club info, updates, and ways to get involved.',
    tags: ['Organization Site', 'Responsive'],
    href: 'https://ucdavisbadminton.com',
    palette: ['#9EE7E5', '#FFC53D', '#7FB732'],
  },
  {
    title: 'DUENDavis.com',
    description:
      'A website for DUEN at UC Davis, built to introduce the organization, share what they do, and help new members connect.',
    tags: ['Organization Site', 'Responsive'],
    href: 'https://duendavis.com',
    palette: ['#E2725B', '#9EE7E5', '#FFC53D'],
  },
];

/* ---------- Inline SVG art (original) ---------- */

function WaveDivider() {
  return (
    <svg
      viewBox="0 0 1440 110"
      preserveAspectRatio="none"
      className="block h-[70px] w-full sm:h-[110px]"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* dusk sand behind the waves */}
      <rect width="1440" height="110" fill="#4C6792" />
      <path
        d="M0 70 C 180 20, 360 110, 540 65 S 900 15, 1080 65 S 1380 105, 1440 60 V 110 H 0 Z"
        fill="#7FA3CC"
        opacity="0.6"
      />
      <path
        d="M0 85 C 200 45, 420 115, 640 80 S 1020 40, 1240 85 S 1400 100, 1440 80 V 110 H 0 Z"
        fill="#5C7BA6"
      />
    </svg>
  );
}

function BrowserThumb({ palette }: { palette: [string, string, string] }) {
  const [a, b, c] = palette;
  return (
    <svg
      viewBox="0 0 320 200"
      className="h-auto w-full"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* window */}
      <rect x="2" y="2" width="316" height="196" rx="14" fill="#1D4A66" />
      <rect x="2" y="2" width="316" height="34" rx="14" fill="#16394F" />
      <rect x="2" y="22" width="316" height="14" fill="#16394F" />
      <circle cx="24" cy="19" r="5" fill={c} />
      <circle cx="42" cy="19" r="5" fill={a} />
      <circle cx="60" cy="19" r="5" fill={b} />
      <rect x="90" y="12" width="180" height="14" rx="7" fill="#0E2638" />
      {/* mock content */}
      <rect x="24" y="54" width="130" height="16" rx="8" fill={a} />
      <rect x="24" y="80" width="180" height="9" rx="4.5" fill="#7FA6BC" />
      <rect x="24" y="96" width="150" height="9" rx="4.5" fill="#7FA6BC" opacity="0.7" />
      <rect x="24" y="120" width="84" height="26" rx="13" fill={b} />
      {/* abstract art block */}
      <rect x="216" y="54" width="80" height="92" rx="10" fill="#0E2638" />
      <circle cx="256" cy="88" r="18" fill={c} />
      <path d="M222 146 l22 -26 16 14 18 -22 18 34 z" fill={b} opacity="0.85" />
      {/* bottom cards */}
      <rect x="24" y="160" width="64" height="20" rx="6" fill="#16394F" />
      <rect x="96" y="160" width="64" height="20" rx="6" fill="#16394F" />
      <rect x="168" y="160" width="64" height="20" rx="6" fill="#16394F" />
    </svg>
  );
}

function LittleFish({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 70 40"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M8 20 L24 8 V32 Z" fill="#FFC53D" />
      <ellipse cx="42" cy="20" rx="22" ry="13" fill="#FFC53D" />
      <circle cx="52" cy="17" r="2.5" fill="#173A52" />
      <path d="M36 10 q 6 10 0 20" stroke="#E8A93A" strokeWidth="2" fill="none" />
    </svg>
  );
}

/* ---------- Section ---------- */

export default function Projects() {
  return (
    <section className="relative top-[-1px] w-full overflow-hidden bg-sand-background-light">
      <WaveDivider />
      <div className="relative w-full bg-[#5C7BA6] pb-32 pt-14 sm:pt-20">
        {/* underwater details */}
        <RisingBubbles />
        <ParallaxDrift speed={-0.12} className="absolute right-[10%] top-[60px]">
          <LittleFish className={`h-[26px] w-[46px] sm:h-[34px] sm:w-[60px] ${styles.fish}`} />
        </ParallaxDrift>
        <ParallaxDrift
          speed={0.08}
          className="absolute bottom-[80px] left-[7%] hidden md:block"
        >
          <LittleFish flip className={`h-[28px] w-[50px] ${styles.fish_slow}`} />
        </ParallaxDrift>

        <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-10">
          <h2 className="text-center font-raleway text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Completed Projects
          </h2>
          <p className="mx-auto mt-4 max-w-[640px] text-center font-raleway text-base text-white/70 sm:text-lg">
            A few recent projects, from personal portfolios to websites for
            campus organizations.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Link
                key={project.title}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.card}
              >
                <BrowserThumb palette={project.palette} />
                <div className="px-5 pb-6 pt-4">
                  <h3 className="font-raleway text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 font-raleway text-sm leading-[150%] text-white/70">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[rgba(158,231,229,0.15)] px-3 py-1 font-raleway text-xs font-semibold tracking-[0.5px] text-highlight-blue"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="mt-5 inline-block font-raleway text-sm font-bold tracking-[0.5px] text-highlight-yellow">
                    View project →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
