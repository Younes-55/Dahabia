import React, { useState } from 'react';
import { StarIcon } from './icons/StarIcon';
import { StarFilledIcon } from './icons/StarFilledIcon';

interface StarRatingProps {
  rating: number;
  onRate?: (rating: number) => void;
  size?: 'sm' | 'md' | 'lg';
  readOnly?: boolean;
}

const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-8 h-8',
};

const StarRating: React.FC<StarRatingProps> = ({ rating, onRate, size = 'md', readOnly = false }) => {
  const [hoverRating, setHoverRating] = useState(0);
  const isInteractive = !readOnly && onRate;

  return (
    <div className={`flex ${isInteractive ? 'cursor-pointer' : ''}`} dir="ltr">
      {[1, 2, 3, 4, 5].map((star) => {
        const displayRating = hoverRating || rating;
        const isFilled = displayRating >= star;
        return (
          <div
            key={star}
            onMouseEnter={() => isInteractive && setHoverRating(star)}
            onMouseLeave={() => isInteractive && setHoverRating(0)}
            onClick={() => isInteractive && onRate(star)}
            aria-label={`Rate ${star} stars`}
          >
            {isFilled ? (
              <StarFilledIcon className={`${sizeClasses[size]} text-yellow-400`} />
            ) : (
              <StarIcon className={`${sizeClasses[size]} text-gray-300`} />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StarRating;
