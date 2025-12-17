import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import { FaEye, FaHeartCircleCheck, FaRegStarHalfStroke } from "react-icons/fa6";

export default function TopRated() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("/Movies.json")   // ✅ public file access
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter(
          (movie) => Number(movie.rating) > 7
        );
        setMovies(filtered);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="py-15 text-white">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={movies.length >= 4}
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
      >
        {movies.map((movie) => (
          <SwiperSlide key={movie.id}>
            <div className="font-montserrat transition-transform duration-300 hover:scale-105">
              <img
                src={movie.card_picture}
                alt={movie.title}
                className="h-60 mx-auto object-contain rounded-lg"
              />

              <div className="p-4 space-y-2">
                <div className="flex justify-between">
                  <h3>{movie.title}</h3>
                  <div className="flex items-center gap-2">
                    <FaEye className="text-gray-500" />
                    <FaHeartCircleCheck className="text-rose-600" />
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-400 px-4">
                {movie.released_date}
              </p>

              <div className="flex justify-between p-4">
                <p className="text-sm text-black font-extrabold bg-yellow-400 rounded px-2">
                  {movie.platform}
                </p>
                <p className="text-sm text-gray-400 flex items-center gap-2">
                  <FaRegStarHalfStroke className="text-yellow-400" />
                  {movie.rating}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
