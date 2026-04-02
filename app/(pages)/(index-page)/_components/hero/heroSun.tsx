import React from 'react';
import Image from 'next/image';

export default function HeroSun() {
  return (
    <div className="relative h-[474px] w-[474px]">
      <div className="absolute left-1/2 -translate-x-1/2 z-[20] h-[200px] w-[200px] flex-shrink-0 rounded-[474px] bg-[#C1CCE8] blur-[50px] break-625:h-[474px] break-625:w-[474px]" />
      <div className="absolute left-1/2 -translate-x-1/2 z-[20] h-[200px] w-[200px] flex-shrink-0 rounded-[474px] bg-[#FFFFFF] break-625:h-[474px] break-625:w-[474px]" />
      <div className="absolute left-1/2 top-1/2 h-[675px] w-[1400px] -translate-x-1/2 -translate-y-1/2 break-625:h-[2850px] break-625:w-[2800px]">
        <Image
          src="/Hero/rays.svg"
          alt="Sun Rays"
          width={2800}
          height={1575}
          className="absolute left-0 top-0 z-[10] origin-center animate-spin-slow"
        />
      </div>
    </div>
  );
}
