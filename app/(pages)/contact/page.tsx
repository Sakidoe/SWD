import Image from 'next/image';
import ContactForm from './_components/ContactForm';
import ShootingStars from '@components/Effects/ShootingStars';

/* ---------- Inline SVG art (original) ---------- */

function StarField() {
  const stars: Array<[number, number, number, number]> = [
    [80, 50, 1.5, 0.9],
    [190, 130, 1.1, 0.6],
    [300, 70, 1.8, 0.8],
    [420, 160, 1.2, 0.5],
    [560, 60, 1.5, 0.9],
    [690, 140, 1.1, 0.6],
    [820, 80, 2.0, 1.0],
    [950, 170, 1.2, 0.55],
    [1080, 60, 1.5, 0.8],
    [1210, 150, 1.1, 0.6],
    [1340, 80, 1.7, 0.9],
    [150, 240, 1.3, 0.6],
    [640, 250, 1.4, 0.7],
    [1150, 260, 1.2, 0.6],
  ];
  return (
    <svg
      viewBox="0 0 1440 300"
      preserveAspectRatio="xMidYMin slice"
      className="absolute inset-x-0 top-0 h-[300px] w-full"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {stars.map(([x, y, r, o], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#FFFFFF" opacity={o} />
      ))}
      <path d="M500 110 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z" fill="#FFC53D" opacity="0.9" />
      <path d="M1000 220 l2.5 7 7 2.5 -7 2.5 -2.5 7 -2.5 -7 -7 -2.5 7 -2.5 z" fill="#9EE7E5" opacity="0.8" />
    </svg>
  );
}

function MessageBottle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 140"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* cork */}
      <rect x="40" y="6" width="20" height="16" rx="4" fill="#C98A4B" />
      {/* neck + body */}
      <path
        d="M42 22 h16 v14 c10 6 18 16 18 30 v52 c0 10 -8 18 -18 18 H42 c-10 0 -18 -8 -18 -18 V66 c0 -14 8 -24 18 -30 Z"
        fill="#9EE7E5"
        opacity="0.35"
        stroke="#9EE7E5"
        strokeWidth="3"
      />
      {/* rolled note */}
      <rect x="38" y="64" width="24" height="46" rx="6" fill="#F4F1E0" transform="rotate(8 50 87)" />
      <line x1="44" y1="76" x2="60" y2="78" stroke="#C4C4C4" strokeWidth="2.5" />
      <line x1="43" y1="86" x2="59" y2="88" stroke="#C4C4C4" strokeWidth="2.5" />
      <line x1="42" y1="96" x2="58" y2="98" stroke="#C4C4C4" strokeWidth="2.5" />
      {/* glass sheen */}
      <path d="M32 60 q -4 24 0 50" stroke="#FFFFFF" strokeWidth="3" opacity="0.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- Page ---------- */

export default function Contact() {
  return (
    <div id="contact" className="relative overflow-hidden bg-background-dark">
      <StarField />
      <ShootingStars className="h-[420px]" />

      {/* drifting paper plane, reusing the hero airplane asset */}
      <div className="absolute right-[4%] top-[120px] z-10 hidden w-[260px] opacity-90 md:block lg:w-[340px]">
        <Image
          src="/Hero/swd_airplane.svg"
          alt="Paper airplane"
          width={568}
          height={177}
          className="h-auto w-full"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1100px] px-6 pb-28 pt-[170px] sm:px-10">
        <h1 className="font-raleway text-4xl font-bold text-white sm:text-5xl md:text-6xl">
          Get in Touch
        </h1>
        <p className="mt-5 max-w-[560px] font-raleway text-base leading-[160%] text-white/80 sm:text-lg">
          Have a project in mind? Whether you need a brand new website, a
          redesign, or help with an existing site, send a message and we will
          get back to you as soon as we can.
        </p>

        <div className="mt-14 flex flex-col gap-12 lg:flex-row lg:gap-16">
          {/* Form */}
          <div className="w-full lg:w-3/5">
            <ContactForm />
          </div>

          {/* Direct info */}
          <div className="flex w-full flex-col items-start gap-8 lg:w-2/5">
            <div className="flex items-center gap-6">
              <MessageBottle className="h-[110px] w-[78px] flex-shrink-0 sm:h-[140px] sm:w-[100px]" />
              <div>
                <h3 className="font-raleway text-xl font-bold text-white">
                  Send a message in a bottle
                </h3>
                <p className="mt-2 font-raleway text-sm leading-[160%] text-white/70">
                  Prefer email? Reach out directly and skip the tide.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <a
                href="mailto:huangrichard74@gmail.com"
                className="font-raleway text-lg font-bold tracking-[0.4px] text-highlight-yellow underline underline-offset-4"
              >
                huangrichard74@gmail.com
              </a>
              <p className="font-raleway text-sm text-white/60">
                Working remotely with clients everywhere
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
