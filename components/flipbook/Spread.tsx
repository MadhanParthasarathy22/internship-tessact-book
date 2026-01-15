'use client';

import React, { forwardRef } from 'react';
import Page from './Page';

interface SpreadProps {
  leftPage: {
    number: number;
    imageSrc: string;
  } | null;
  rightPage: {
    number: number;
    imageSrc: string;
  } | null;
  spreadIndex: number;
  isFirstSpread?: boolean;
  isLastSpread?: boolean;
}

const Spread = forwardRef<HTMLDivElement, SpreadProps>(
  ({ leftPage, rightPage, spreadIndex, isFirstSpread = false, isLastSpread = false }, ref) => {
    return (
      <div
        ref={ref}
        className="spread"
        data-density="soft"
      >
        <div className="spread-content">
          {/* Left page */}
          <div className={`spread-page spread-page-left ${!leftPage ? 'spread-page-empty' : ''}`}>
            {leftPage ? (
              <Page
                number={leftPage.number}
                imageSrc={leftPage.imageSrc}
                isLeft={true}
                isRight={false}
                isEmpty={false}
                isCover={isFirstSpread || isLastSpread}
              />
            ) : null}
          </div>
          
          {/* Right page */}
          <div className={`spread-page spread-page-right ${!rightPage ? 'spread-page-empty' : ''}`}>
            {rightPage ? (
              <Page
                number={rightPage.number}
                imageSrc={rightPage.imageSrc}
                isLeft={false}
                isRight={true}
                isEmpty={false}
                isCover={isFirstSpread || isLastSpread}
              />
            ) : null}
          </div>
        </div>
      </div>
    );
  }
);

Spread.displayName = 'Spread';

export default Spread;