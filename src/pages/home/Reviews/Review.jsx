import React from 'react';
import reviews from './Reviews.json';

const Review = () => {
  return (
    <>

      <div className='bg-[#1e1e1e] h-100 p-3 '>
        <h1 className='text-center text-white p-5 text-4xl' >Reviews</h1>
        <div className='flex flex-row gap-6'>
          {reviews.map(r => (
            <div key={r.id} className="bg-gray-900 text-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-center p-1">{r.username} - {r.role}</h3>
              <ul>
                <li><strong>Company:</strong> {r.company}</li>
                <li><strong>Rating:</strong> {r.rating} / 5</li>
                <li>{r.reviewText}</li>
                <li className="text-gray-400 text-sm">{r.date}</li>
              </ul>
            </div>

          ))}
        </div>

      </div >
    </>
  )
}

export default Review;
