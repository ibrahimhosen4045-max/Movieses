import React from 'react'
import { FaEye } from "react-icons/fa6";
import { FaHeartCircleCheck } from "react-icons/fa6";
import { FaRegStarHalfStroke } from "react-icons/fa6";

export default function MovieCard({movie}) {
  return (
    <div className='font-montserrat transition-transform duration-300 hover:scale-105 '>
      <img src={movie.card_picture} alt={movie.title} 
      className='h-60 mx-auto object-contain rounded-lg'
      />
      <div className='p-4 space-y-2'>
        <div className=' flex justify-between'>
          <h3>{movie.title}</h3>
          <div className=' flex items-center gap-2'>
            <FaEye className='text-gray-500 '/>
            <FaHeartCircleCheck className='text-rose-600'/>
          </div>
        </div>
      </div >
      <p className='text-sm text-gray-400 px-4'>{movie.released_date}</p>
      <div className='flex justify-between p-4'>
        <p className='text-sm text-black font-extrabold bg-yellow-400 rounded px-2'>{movie.platform}</p>
        <p className='text-sm text-gray-400 flex justify-center items-center gap-2'>
          <FaRegStarHalfStroke className='text-yellow-400'/>
          {movie.rating}
        </p>
      </div>
    </div>
  )
}
