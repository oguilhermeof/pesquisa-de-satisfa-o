
import React, { useState } from 'react';
import { StarIcon } from './icons/StarIcon';
import { RATING_LABELS } from '../constants';

interface RatingProps {
  count: number;
  value: number;
  onChange: (value: number) => void;
}

export const Rating: React.FC<RatingProps> = ({ count, value, onChange }) => {
  const [hoverValue, setHoverValue] = useState<number | undefined>(undefined);
  const stars = Array.from({ length: count }, (_, i) => i + 1);

  const handleMouseOver = (newValue: number) => {
    setHoverValue(newValue);
  };

  const handleMouseLeave = () => {
    setHoverValue(undefined);
  };

  const handleClick = (newValue: number) => {
    onChange(newValue);
  };

  const selectedValue = hoverValue ?? value;

  return (
    <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
      <div className="flex space-x-1">
        {stars.map((starValue) => (
          <button
            type="button"
            key={starValue}
            onClick={() => handleClick(starValue)}
            onMouseOver={() => handleMouseOver(starValue)}
            onMouseLeave={handleMouseLeave}
            className="cursor-pointer p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <StarIcon
              className={`w-8 h-8 transition-colors duration-200 ${
                starValue <= selectedValue
                  ? 'text-yellow-400'
                  : 'text-slate-300'
              }`}
            />
          </button>
        ))}
      </div>
      <div className="text-center sm:text-left h-6">
        {selectedValue > 0 && (
          <span className="text-slate-600 font-medium">
            {selectedValue} - {RATING_LABELS[selectedValue]}
          </span>
        )}
      </div>
    </div>
  );
};
