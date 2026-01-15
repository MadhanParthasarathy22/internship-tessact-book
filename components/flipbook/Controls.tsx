'use client';

import React from 'react';

interface ControlsProps {
  currentPage: number;
  totalPages: number;
  onPrevious: () => void;
  onNext: () => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
}

export default function Controls({
  currentPage,
  totalPages,
  onPrevious,
  onNext,
  canGoPrevious,
  canGoNext,
}: ControlsProps) {
  return (
    <div className="flex items-center justify-center gap-4 p-4 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg">
      <button
        onClick={onPrevious}
        disabled={!canGoPrevious}
        className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
        aria-label="Previous page"
      >
        Previous
      </button>
      
      <span className="text-gray-700 font-medium">
        Page {currentPage + 1} of {totalPages}
      </span>
      
      <button
        onClick={onNext}
        disabled={!canGoNext}
        className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
        aria-label="Next page"
      >
        Next
      </button>
    </div>
  );
}
