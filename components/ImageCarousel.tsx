import React, { useState } from 'react';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { ChevronRightIcon } from './icons/ChevronRightIcon';
import { ImageIcon } from './icons/ImageIcon';

interface ImageCarouselProps {
  images: string[];
  productName: string;
  isCard?: boolean;
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({ images, productName, isCard = false }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasMultipleImages = images && images.length > 1;

  const goToPrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const isLastSlide = currentIndex === images.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const goToSlide = (slideIndex: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex(slideIndex);
  };

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-full bg-gray-100 flex items-center justify-center">
        <ImageIcon className="w-12 h-12 text-gray-300" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full group">
      <div className="w-full h-full rounded-md overflow-hidden bg-white">
        <div
          className="flex transition-transform ease-in-out duration-300 h-full"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`${productName} - view ${index + 1}`}
              className="w-full h-full object-contain flex-shrink-0 p-2"
            />
          ))}
        </div>
      </div>
      {hasMultipleImages && (
        <>
          <button
            onClick={goToPrevious}
            className={`absolute top-1/2 -translate-y-1/2 left-1 bg-white/60 p-1 rounded-full text-gray-700 hover:bg-white transition-opacity z-10 ${isCard ? 'opacity-0 group-hover:opacity-100' : ''}`}
            aria-label="Previous image"
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </button>
          <button
            onClick={goToNext}
            className={`absolute top-1/2 -translate-y-1/2 right-1 bg-white/60 p-1 rounded-full text-gray-700 hover:bg-white transition-opacity z-10 ${isCard ? 'opacity-0 group-hover:opacity-100' : ''}`}
            aria-label="Next image"
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
            {images.map((_, slideIndex) => (
              <button
                key={slideIndex}
                onClick={(e) => goToSlide(slideIndex, e)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  currentIndex === slideIndex ? 'bg-white ring-1 ring-gray-500' : 'bg-white/50'
                }`}
                aria-label={`Go to image ${slideIndex + 1}`}
              ></button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};