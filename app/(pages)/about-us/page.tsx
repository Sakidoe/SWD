/* Fresh SWD About page: starry-night-to-shore theme; all decorative art inline SVG. */

import ShootingStars from '@components/Effects/ShootingStars';

interface Value {
  title: string;
  blurb: string;
  accent: string;
}

const values: Value[] = [
  {
    title: 'Craft',
    blurb:
      'Every page is built with care, from layout and animation down to load times and accessibility.',
    accent: '#FFC53D',
  },
  {
    title: 'Clarity',
    blurb:
      'Plain language, honest timelines, and regular updates, so you always know where your project stands.',
    accent: '#9EE7E5',
  },
  {
    title: 'Current',
    blurb:
      'Modern frameworks and best practices keep your site fast, secure, and easy to grow.',
    accent: '#E2725B',
  },
];

const milestones = [
  { year: 'Start', text: 'Sakido began with a simple goal: help people get online with websites they are proud to share.' },
  { year: 'Grow', text: 'Early projects for student organizations and clubs shaped how we plan, design, and ship.' },
  { year: 'Today', text: 'We build portfolios, organization sites, and custom web experiences for clients of every size.' },
  { year: 'Next', text: 'We are always learning new tools and taking on new work. Your project could be next.' },
];

/* ---------- Inline SVG art (original) ---------- */

function StarField() {
  const stars: Array<[number, number, number, number]> = [
    [60, 40, 1.6, 0.9],
    [140, 110, 1.1, 0.6],
    [240, 60, 1.8, 0.8],
    [330, 140, 1.2, 0.5],
    [430, 50, 1.5, 0.9],
    [540, 120, 1.1, 0.6],
    [660, 70, 2.0, 1.0],
    [760, 150, 1.2, 0.55],
    [860, 60, 1.5, 0.8],
    [960, 130, 1.1, 0.6],
    [1060, 50, 1.7, 0.9],
    [1180, 120, 1.3, 0.65],
    [1280, 70, 1.6, 0.85],
    [1380, 140, 1.1, 0.5],
    [200, 200, 1.4, 0.7],
    [500, 210, 1.2, 0.6],
    [900, 220, 1.5, 0.75],
    [1250, 210, 1.2, 0.6],
  ];
  return (
    <svg
      viewBox="0 0 1440 280"
      preserveAspectRatio="xMidYMin slice"
      className="absolute inset-x-0 top-0 h-[280px] w-full"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {stars.map(([x, y, r, o], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#FFFFFF" opacity={o} />
      ))}
      {/* a few four-point twinkles */}
      <path d="M380 90 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z" fill="#FFC53D" opacity="0.9" />
      <path d="M1120 170 l2.5 7 7 2.5 -7 2.5 -2.5 7 -2.5 -7 -7 -2.5 7 -2.5 z" fill="#9EE7E5" opacity="0.8" />
      {/* crescent moon */}
      <circle cx="1300" cy="90" r="34" fill="#F4F1E0" />
      <circle cx="1314" cy="80" r="30" fill="#173A52" />
    </svg>
  );
}

function ShoreDivider() {
  return (
    <svg
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className="block h-[60px] w-full sm:h-[100px]"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="1440" height="100" fill="#173A52" />
      <path
        d="M0 60 C 240 20, 480 95, 720 55 S 1200 15, 1440 60 V 100 H 0 Z"
        fill="#4C6792"
      />
    </svg>
  );
}

function CompassRose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="40" cy="40" r="36" fill="none" stroke="#9EE7E5" strokeWidth="2" opacity="0.6" />
      <path d="M40 8 L46 40 L40 72 L34 40 Z" fill="#FFC53D" opacity="0.85" />
      <path d="M8 40 L40 34 L72 40 L40 46 Z" fill="#9EE7E5" opacity="0.7" />
      <circle cx="40" cy="40" r="4" fill="#FFFFFF" />
    </svg>
  );
}

/* ---------- Page ---------- */

export default function AboutUs() {
  return (
    <div className="overflow-hidden">
      {/* Night hero */}
      <div id="about" className="relative bg-background-dark">
        <StarField />
        <ShootingStars className="h-[70%]" />
        <div className="relative z-10 mx-auto flex min-h-[480px] w-full max-w-[1100px] flex-col items-center justify-center px-6 pb-16 pt-[170px] text-center sm:min-h-[560px] sm:px-10">
          <CompassRose className="h-[64px] w-[64px] sm:h-[80px] sm:w-[80px]" />
          <h1 className="mt-6 font-raleway text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            About Sakido
          </h1>
          <p className="mt-6 max-w-[680px] font-raleway text-base leading-[160%] text-white/80 sm:text-lg">
            Sakido Web Development is an independent studio that designs and
            builds websites for small businesses, organizations, and creators.
            We care about clean design, fast performance, and making the whole
            process easy.
          </p>
        </div>
        <ShoreDivider />
      </div>

      {/* Dusk shore content */}
      <div id="about-page" className="relative top-[-1px] bg-sand-background-light pb-28">
        <div className="mx-auto w-full max-w-[1100px] px-6 sm:px-10">
          {/* Story / milestones */}
          <section className="pt-14 sm:pt-20">
            <h2 className="text-center font-raleway text-3xl font-bold text-white sm:text-4xl">
              Our Story
            </h2>
            <div className="mx-auto mt-10 flex max-w-[760px] flex-col gap-0">
              {milestones.map((m, i) => (
                <div key={`${m.year}-${i}`} className="flex gap-5 sm:gap-8">
                  {/* timeline rail */}
                  <div className="flex flex-col items-center">
                    <div className="flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-full border-2 border-highlight-yellow bg-background-dark font-raleway text-xs font-bold text-highlight-yellow sm:h-[60px] sm:w-[60px] sm:text-sm">
                      {m.year}
                    </div>
                    {i < milestones.length - 1 && (
                      <div className="w-[2px] flex-1 bg-white/25" />
                    )}
                  </div>
                  <p className="pb-10 pt-3 font-raleway text-base leading-[160%] text-white/85 sm:text-lg">
                    {m.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Values */}
          <section className="pt-10 sm:pt-16">
            <h2 className="text-center font-raleway text-3xl font-bold text-white sm:text-4xl">
              What We Value
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="rounded-[20px] border border-white/20 bg-white/10 p-7 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1.5"
                >
                  {/* small lighthouse-beam icon, tinted per value */}
                  <svg
                    viewBox="0 0 48 48"
                    className="h-10 w-10"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d="M18 44 L21 14 H27 L30 44 Z" fill={v.accent} />
                    <rect x="19" y="8" width="10" height="8" rx="2" fill="#F4F1E0" />
                    <path d="M19 10 L4 4 v10 Z" fill={v.accent} opacity="0.45" />
                    <path d="M29 10 L44 4 v10 Z" fill={v.accent} opacity="0.45" />
                    <rect x="16" y="42" width="16" height="4" rx="2" fill="#F4F1E0" />
                  </svg>
                  <h3 className="mt-4 font-raleway text-xl font-bold text-white">
                    {v.title}
                  </h3>
                  <p className="mt-2 font-raleway text-sm leading-[160%] text-white/75">
                    {v.blurb}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
