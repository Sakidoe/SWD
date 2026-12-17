import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import HeartButton from '../HeartButton/heartButton';
import WordCycle from './wordCycle';
// Title Page
export default function HeroInfo() {
  return (
    <div className="flex flex-col items-start gap-[22px] break-625:items-start break-625:gap-[31px]">
      <div className="flex flex-col items-start text-left break-625:items-start break-625:text-left">
        <p className="flex gap-2 font-raleway text-[30px] font-bold leading-[115%] tracking-[0.8px] break-625:text-[40px]">
          <span className="text-white">
            <WordCycle />
          </span>
          <span className="text-white/50">websites by</span>
        </p>
        <h1 className="font-raleway text-[45px] font-bold leading-[115%] tracking-[0.9px] text-white break-625:text-[66px] break-625:leading-[100%] break-625:tracking-[3.52px] md:text-[88px]">
          Sakido
        </h1>
        <p className="mt-[31px] font-raleway text-[16px] font-normal tracking-[0.48px] text-white break-625:text-[20px]">
          Fast, beautiful sites for small businesses, organizations, and creators.
        </p>
      </div>

      <div className="flex flex-row items-start gap-[12px] break-625:flex-col break-625:items-end break-625:gap-[28px] sm:flex-row sm:items-center">
        {/* <Link
          href="https://richardhuang.vercel.app/"
          target="_blank"
          className="inline-flex h-[40px] items-center justify-center gap-[10px] whitespace-nowrap rounded-[100px] bg-highlight-yellow px-[10px] py-[11px] text-center font-raleway text-[18px] font-bold tracking-[0.4px] text-text-dark shadow-[0px_5px_75px_0px_rgba(0,0,0,0.25)] break-625:h-[50px] break-625:px-[40px] break-625:py-0 break-625:text-[20px]"
        >
          Pro
        </Link> */}
        <div className="flex h-[40px] w-[138px] flex-shrink-0 items-center rounded-[100px] bg-white/15 text-center font-raleway text-[18px] font-bold tracking-[0.4px] text-white break-625:h-[50px] break-625:w-[170px] break-625:py-0 break-625:text-[20px]">
          <HeartButton text="Contact" href="huangrichard74@gmail.com" />
        </div>
      </div>
    </div>
  );
}

interface FormLinkProps {
  text: string;
  href: string;
  includeComma: boolean;
}

function FormLink({ text, href, includeComma }: FormLinkProps) {
  return (
    <Link
      href={href}
      // target="_blank"
      className="flex font-raleway text-[18px] font-bold tracking-[0.48px] text-white md:text-[20px]"
    >
      <p className="border-b-2 border-b-white font-bold">{text}</p>
      <Image
        src="/Hero/icon_arrow.svg"
        alt="Arrow icon"
        width={10}
        height={10}
        className="m-1 object-contain transition-transform group-hover:translate-x-1"
      />
      {includeComma && <p>,</p>}
    </Link>
  );
}
