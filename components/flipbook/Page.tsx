'use client';

import React, { forwardRef } from 'react';
import Image from 'next/image';

interface PageProps {
  number: number;
  imageSrc: string;
  isCover?: boolean;
  isLeft?: boolean;
  isRight?: boolean;
  isEmpty?: boolean;
}

const Page = forwardRef<HTMLDivElement, PageProps>(
  ({ number, imageSrc, isCover = false, isLeft = false, isRight = false, isEmpty = false }, ref) => {
    // If empty, render nothing (completely invisible)
    if (isEmpty) {
      return null;
    }

    // Apply border-radius to outer edges only
    // Left side pages: round left corners (outer edge)
    // Right side pages: round right corners (outer edge)
    const borderRadiusClass = isLeft ? 'rounded-l-[24px]' : isRight ? 'rounded-r-[24px]' : '';
    
    return (
      <div
        className={`page ${isCover ? 'page-cover' : ''} ${isLeft ? 'page-left' : ''} ${isRight ? 'page-right' : ''} ${borderRadiusClass}`}
        ref={ref}
        data-density={isCover ? 'hard' : 'soft'}
      >
        <div className="page-content">
          <Image
            src={imageSrc}
            alt={`Page ${number}`}
            width={594}
            height={840}
            className="page-image"
            priority={number <= 2}
            quality={90}
          />
        </div>
      </div>
    );
  }
);

Page.displayName = 'Page';

export default Page;
