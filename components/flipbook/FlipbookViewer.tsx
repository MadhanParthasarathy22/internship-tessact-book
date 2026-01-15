'use client';

import React, { useState, useRef, useMemo } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import Page from './Page';
import { pageImages, flipbookConfig } from '@/lib/flipbook-config';

export default function FlipbookViewer() {
  const [currentPage, setCurrentPage] = useState(0);
  const flipBookRef = useRef<any>(null);
  const resetTransformRef = useRef<(() => void) | null>(null);

  const handlePageChange = (e: { data: number }) => {
    setCurrentPage(e.data);
    // Reset zoom when page changes
    if (resetTransformRef.current) {
      resetTransformRef.current();
    }
  };

  // Create array of individual Page components with blank placeholders
  // Structure: [blank, Page1, Page2, Page3, ..., Page102, blank]
  // React-pageflip will automatically pair consecutive pages into spreads
  const pages = useMemo(() => {
    const result = [];

    // First element: blank Page (isEmpty=true)
    result.push({
      number: 0,
      imageSrc: '',
      isEmpty: true,
      isCover: false,
    });

    // Pages 1-102: regular Pages with images
    pageImages.forEach((imageSrc, index) => {
      const pageNumber = index + 1;
      result.push({
        number: pageNumber,
        imageSrc: imageSrc,
        isEmpty: false,
        isCover: pageNumber === 1 || pageNumber === pageImages.length,
      });
    });

    // Last element: blank Page (isEmpty=true)
    result.push({
      number: 0,
      imageSrc: '',
      isEmpty: true,
      isCover: false,
    });

    return result;
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-100">
      <div className="w-full max-w-6xl" style={{ height: '90vh', minHeight: '600px' }}>
        <TransformWrapper
          minScale={1}
          maxScale={2}
          wheel={{ step: 0.1 }}
          pinch={{ step: 5 }}
          doubleClick={{ disabled: true }}
          panning={{ disabled: false }}
          limitToBounds={true}
          centerOnInit={true}
        >
          {({ resetTransform }) => {
            // Store resetTransform function for use in handlePageChange
            resetTransformRef.current = resetTransform;
            
            return (
              <TransformComponent
                wrapperClass="w-full h-full"
                contentClass="w-full h-full flex justify-center items-center"
              >
                <HTMLFlipBook
                  ref={flipBookRef}
                  width={flipbookConfig.width}
                  height={flipbookConfig.height}
                  size="stretch"
                  minWidth={flipbookConfig.minWidth}
                  maxWidth={flipbookConfig.maxWidth}
                  minHeight={flipbookConfig.minHeight}
                  maxHeight={flipbookConfig.maxHeight}
                  showCover={flipbookConfig.showCover}
                  mobileScrollSupport={flipbookConfig.mobileScrollSupport}
                  maxShadowOpacity={flipbookConfig.maxShadowOpacity}
                  flippingTime={flipbookConfig.flippingTime}
                  onFlip={handlePageChange}
                  className="demo-book"
                >
                  {pages.map((page, index) => {
                  // Determine if page is on left or right side based on position
                  // When react-pageflip shows two consecutive pages:
                  // - Even index (0, 2, 4, ...) = left side
                  // - Odd index (1, 3, 5, ...) = right side
                  const isLeft = index % 2 === 0;
                  const isRight = index % 2 === 1;

                  return (
                    <Page
                      key={index}
                      number={page.number}
                      imageSrc={page.imageSrc}
                      isEmpty={page.isEmpty}
                      isCover={page.isCover}
                      isLeft={isLeft}
                      isRight={isRight}
                    />
                  );
                })}
              </HTMLFlipBook>
            </TransformComponent>
            );
          }}
        </TransformWrapper>
      </div>
    </div>
  );
}
