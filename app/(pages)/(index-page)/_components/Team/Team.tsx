import Image from 'next/image';
import ParallaxDrift from '@components/Effects/ParallaxDrift';
import styles from './Team.module.scss';

interface Member {
  name: string;
  role: string;
  blurb: string;
  photo: string;
  accent: string;
}

const members: Member[] = [
  {
    name: 'Richard Huang',
    role: 'Lead Software Developer',
    blurb: '3+ years of experience in professional web development.',
    photo: '/team/richard_prof_portrait.jpeg',
    accent: '#4C6792',
  },
];

/* ---------- Inline SVG art (original) ---------- */

function SwdBoat({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 170 140"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* mast + pennant */}
      <rect x="82" y="10" width="4" height="76" rx="2" fill="#F4F1E0" />
      <path d="M86 10 L108 16 L86 22 Z" fill="#E2725B" />
      {/* main sail with SWD wordmark */}
      <path d="M78 18 L78 82 L28 82 Q44 50 78 18 Z" fill="#F4F1E0" />
      <text
        x="58"
        y="72"
        textAnchor="middle"
        fontSize="15"
        fontWeight="700"
        fill="#4C6792"
        fontFamily="inherit"
      >
        SWD
      </text>
      {/* jib sail */}
      <path d="M90 26 L90 82 L136 82 Q122 52 90 26 Z" fill="#FFC53D" />
      {/* hull */}
      <path
        d="M20 88 L150 88 L132 112 Q85 121 38 112 Z"
        fill="#E2725B"
      />
      <path d="M20 88 L150 88 L146 94 L24 94 Z" fill="#C95B45" />
      <text
        x="85"
        y="107"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        letterSpacing="2"
        fill="#FFF4E0"
        fontFamily="inherit"
      >
        SAKIDO
      </text>
      {/* water lines */}
      <path
        d="M10 122 q 10 -7 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0"
        fill="none"
        stroke="#9EE7E5"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M28 132 q 9 -6 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0"
        fill="none"
        stroke="#7FA3CC"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  );
}

function Starfish({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 60"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M30 2l7.2 17.4L56 21.2 41.6 33.5l4.4 18.3L30 41.6 14 51.8l4.4-18.3L4 21.2l18.8-1.8z"
        fill="#E2725B"
        stroke="#C95B45"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="27" r="2.5" fill="#C95B45" />
      <circle cx="22" cy="32" r="2" fill="#C95B45" />
      <circle cx="38" cy="32" r="2" fill="#C95B45" />
    </svg>
  );
}

function Shell({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 50"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M30 46C12 46 4 32 6 18c1-6 5-12 24-12s23 6 24 12c2 14-6 28-24 28z"
        fill="#F7E0BB"
        stroke="#D9B98C"
        strokeWidth="2"
      />
      <path d="M30 46L14 12M30 46L30 8M30 46L46 12" stroke="#D9B98C" strokeWidth="2" />
    </svg>
  );
}

/* ---------- Section ---------- */

export default function Team() {
  return (
    <section className="relative top-[-1px] w-full overflow-hidden bg-sand-background-light pb-28 pt-16 sm:pt-20">
      {/* scattered beach details, drifting gently with scroll */}
      <ParallaxDrift speed={-0.1} className="absolute left-[6%] top-[40px]">
        <Starfish className="h-[34px] w-[34px] rotate-12 opacity-80 sm:h-[48px] sm:w-[48px]" />
      </ParallaxDrift>
      {/* SWD boat bobbing along the top right */}
      <ParallaxDrift speed={0.05} className="absolute right-[5%] top-[30px] sm:top-[40px]">
        <SwdBoat
          className={`${styles.boat} h-auto w-[100px] sm:w-[150px] lg:w-[170px]`}
        />
      </ParallaxDrift>

      <ParallaxDrift speed={0.07} className="absolute bottom-[60px] right-[8%]">
        <Shell className="h-[30px] w-[36px] -rotate-6 opacity-80 sm:h-[40px] sm:w-[48px]" />
      </ParallaxDrift>
      <ParallaxDrift
        speed={-0.06}
        className="absolute bottom-[120px] left-[12%] hidden md:block"
      >
        <Shell className="h-[28px] w-[34px] rotate-12 opacity-60" />
      </ParallaxDrift>

      <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-10">
        <h2 className="text-center font-raleway text-3xl font-bold text-white sm:text-4xl md:text-5xl">
          Meet the Team
        </h2>
        <p className="mx-auto mt-4 max-w-[640px] text-center font-raleway text-base text-white/80 sm:text-lg">
          Meet the SWD team!
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-6">
          {members.map((member) => (
            <div
              key={member.name}
              className={`${styles.card} w-full max-w-[360px]`}
            >
              <div
                className="relative mx-auto h-[110px] w-[110px] overflow-hidden rounded-full border-[3px] sm:h-[130px] sm:w-[130px]"
                style={{ borderColor: member.accent }}
              >
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  sizes="130px"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-5 text-center font-raleway text-xl font-bold text-sand-text-color">
                {member.name}
              </h3>
              <p
                className="mt-1 text-center font-raleway text-sm font-semibold uppercase tracking-[1.5px]"
                style={{ color: member.accent }}
              >
                {member.role}
              </p>
              <p className="mt-3 text-center font-raleway text-sm leading-[150%] text-[#58452BBF]">
                {member.blurb}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
