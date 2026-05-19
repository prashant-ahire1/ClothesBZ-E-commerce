import React, { useMemo } from 'react'
import { SvgEmptyStar } from '../common/SvgEmptyStar';
import SvgStarIcon from '../common/SvgStarIcon';

const Rating = ({ rating }) => {

  const ratingNumber = useMemo(() => {
    const safeRating = Number(rating) || 0;
    return Array(Math.floor(safeRating)).fill();
  }, [rating]);

  const emptyStars = 5 - ratingNumber.length;

  return (
    <div className='flex items-center'>
      {ratingNumber.map((_, index) => (
        <SvgStarIcon key={index} />
      ))}

      {Array(emptyStars > 0 ? emptyStars : 0)
        .fill()
        .map((_, index) => (
          <SvgEmptyStar key={'empty-' + index} />
        ))}

      <p className='px-2 text-gray-500'>{rating}</p>
    </div>
  )
}

export default Rating;