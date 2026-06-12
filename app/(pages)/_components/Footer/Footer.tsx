'use client';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedinIn, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { config } from '@fortawesome/fontawesome-svg-core';
import Image from 'next/image';
config.autoAddCss = false;

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

/* Wave transition into the footer (original inline SVG).
   Positioned above the footer so it laps over whatever section precedes it. */
function FooterWave() {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className="absolute -top-[49px] left-0 h-[50px] w-full sm:-top-[79px] sm:h-[80px]"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M0 45 C 240 10, 480 75, 720 40 S 1200 5, 1440 45 V 80 H 0 Z"
        fill="#0E2638"
      />
    </svg>
  );
}

export default function Footer() {
  const iconStyles =
    'flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-highlight-yellow hover:text-highlight-yellow';
  return (
    <footer className="relative z-10 w-full overflow-x-clip bg-[#0E2638]">
      <FooterWave />
      <div>
        <div className="mx-auto flex w-11/12 max-w-[1200px] flex-col items-center gap-10 py-14 lg:flex-row lg:items-start lg:justify-between">
          {/* Wordmark */}
          <div className="flex flex-col items-center gap-3 lg:items-start">
            <div className="flex items-center gap-3">
              {/* simple moon-over-wave mark (original inline SVG) */}
              <svg
                viewBox="0 0 44 44"
                className="h-10 w-10"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle cx="22" cy="17" r="11" fill="#F4F1E0" />
                <circle cx="27" cy="13" r="9" fill="#0E2638" />
                <path
                  d="M4 32 q 6 -6 12 0 t 12 0 t 12 0"
                  fill="none"
                  stroke="#9EE7E5"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M8 39 q 5 -5 10 0 t 10 0 t 10 0"
                  fill="none"
                  stroke="#2BACD5"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <p className="font-raleway text-xl font-bold tracking-[1px] text-white">
                Sakido Web Development
              </p>
            </div>
            <p className="max-w-[320px] text-center font-raleway text-sm leading-[160%] text-white/60 lg:text-left">
              Blurb — one-line tagline about building websites from dusk till
              dawn.
            </p>
          </div>

          {/* Socials + contact */}
          <div className="flex flex-col items-center gap-5 lg:items-end">
            <div className="flex flex-row items-center gap-4">
              <a
                className={iconStyles}
                href="mailto:huangrichard74@gmail.com"
                aria-label="Email"
              >
                <FontAwesomeIcon icon={faEnvelope} className="h-4 w-4" />
              </a>
              <a
                className={iconStyles}
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FontAwesomeIcon icon={faGithub} className="h-4 w-4" />
              </a>
              <a
                className={iconStyles}
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FontAwesomeIcon icon={faLinkedinIn} className="h-4 w-4" />
              </a>
              <a
                className={iconStyles}
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FontAwesomeIcon icon={faInstagram} className="h-4 w-4" />
              </a>
            </div>

            {/* Back to Top */}
            <div
              className="flex cursor-pointer flex-row items-center gap-2 text-white transition-transform hover:scale-105"
              onClick={scrollToTop}
            >
              <p className="font-raleway text-sm tracking-[1px] sm:text-base">
                BACK TO TOP
              </p>
              <Image
                src="/Footer/arrowUp.svg"
                alt="Arrow Up"
                className="h-4 w-4 sm:h-5 sm:w-5"
                width={24}
                height={24}
              />
            </div>
          </div>
        </div>

        <p className="pb-8 text-center font-raleway text-xs text-white/50 sm:text-sm">
          &copy; 2026 Sakido Web Development, LLC · Blurb rights line
        </p>
      </div>
    </footer>
  );
}
