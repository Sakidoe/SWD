import React from 'react';
import Image from 'next/image';

export default function HeroSun() {
  return (
    <div className="relative h-[474px] w-[474px]">
      <div className="absolute z-[20] h-[200px] w-[200px] flex-shrink-0 rounded-[474px] bg-[#C1CCE8] blur-[50px] break-625:h-[474px] break-625:w-[474px]" />
      <div className="absolute z-[20] h-[200px] w-[200px] flex-shrink-0 rounded-[474px] bg-[#FFFFFF] break-625:h-[474px] break-625:w-[474px]" />
      <div className="absolute left-1/2 top-1/2 h-[1100px] w-[1100px] -translate-x-1/2 -translate-y-1/2 break-625:h-[2800px] break-625:w-[2800px]">
        <Image
          src="/Hero/rays.svg"
          alt="Sun Rays"
          width={2800}
          height={2800}
          className="absolute left-[-150px] top-[-120px] z-[10] origin-center animate-spin-slow break-625:left-[0px] break-625:top-[0px]"
        />
      </div>
    </div>
  );
}
