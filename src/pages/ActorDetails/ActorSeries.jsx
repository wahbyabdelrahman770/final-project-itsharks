import { useRef } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaStar, FaTv, FaArrowLeft, FaArrowRight } from "react-icons/fa";

import "swiper/css";
import { useActor } from "../../contexts/Actor/ActorContext";
import { useTheme } from "../../contexts/ThemeProvider";

const ActorSeries = ({ series = [] }) => {
  const { actorSeriesCount } = useActor();

  const { theme } = useTheme();
  const isDark = theme === "dark";

  const swiperRef = useRef(null);

  if (!series.length) {
    return null;
  }

  return (
    <section className="mt-16">
      {/* Section Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[3px] text-[#e50924]">
            Explore The Career
          </span>

          <h2
            className={`mt-3 text-3xl font-black md:text-4xl ${isDark ? "text-white" : "text-[#111216]"
              }`}
          >
            TV Series
          </h2>

          <p
            className={`mt-3 text-sm ${isDark ? "text-gray-400" : "text-gray-600"
              }`}
          >
            Discover TV shows featuring this actor.
          </p>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous series"
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition duration-300 hover:border-[#e50924] hover:bg-[#e50924] hover:text-white active:border-[#e50924] active:bg-[#e50924] active:text-white ${isDark
              ? "border-white/10 bg-[#202127] text-white"
              : "border-black/10 bg-white text-[#111216] shadow-xs"
              }`}
          >
            <FaArrowLeft />
          </button>

          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next series"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e50924] text-white transition duration-300 hover:bg-red-700 active:bg-red-700"
          >
            <FaArrowRight />
          </button>
        </div>
      </div>

      {/* Series Carousel */}
      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        spaceBetween={18}
        slidesPerView={1.5}
        grabCursor={true}
        breakpoints={{
          480: { slidesPerView: 2.2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
        }}
        className="pb-5!"
      >
        {series.map((show) => (
          <SwiperSlide key={show.credit_id || show.id} className="h-[stretch]!">
            <Link
              to={`/series/${show.id}`}
              className={`group block h-[stretch]! overflow-hidden rounded-xl border transition duration-300 hover:-translate-y-1 hover:border-[#e50924]/50 hover:shadow-[0_10px_35px_#e5092420] active:-translate-y-1 active:border-[#e50924]/50 active:shadow-[0_10px_35px_#e5092420] ${isDark
                ? "border-white/10 bg-[#15161b]"
                : "border-black/10 bg-white shadow-[0_8px_24px_rgba(17,18,22,0.06)]"
                }`}
            >
              {/* Series Poster */}
              <div
                className={`relative aspect-2/3 overflow-hidden ${isDark ? "bg-[#202127]" : "bg-[#eceef2]"
                  }`}
              >
                {show.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w342${show.poster_path}`}
                    alt={show.name || "TV Series"}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110 group-active:scale-110"
                  />
                ) : (
                  <div
                    className={`flex h-full items-center justify-center ${isDark ? "text-gray-500" : "text-gray-400"
                      }`}
                  >
                    <FaTv className="text-5xl" />
                  </div>
                )}

                {/* Series Rating */}
                <div className="absolute right-3 top-3 flex items-center gap-1 rounded-lg bg-black/80 px-2 py-1 text-xs font-bold text-white">
                  <FaStar className="text-yellow-400" />
                  {typeof show.vote_average === "number" && show.vote_count > 0
                    ? show.vote_average.toFixed(1)
                    : "N/A"}
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition duration-300 group-hover:opacity-100 group-active:opacity-100">
                  <span className="rounded-full border border-white/30 bg-[#e50924] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white">
                    View Details
                  </span>
                </div>
              </div>

              {/* Series Information */}
              <div className="flex flex-col justify-between p-4">
                <h3
                  className={`line-clamp-1 font-bold transition group-hover:text-[#e50924] group-active:text-[#e50924] ${isDark ? "text-white" : "text-[#111216]"
                    }`}
                >
                  {show.name || "Untitled Series"}
                </h3>

                <p
                  className={`mt-2 text-sm ${isDark ? "text-gray-400" : "text-gray-600"
                    }`}
                >
                  {show.first_air_date?.slice(0, 4) || "Unknown Year"}
                </p>

                {/* Actor Character */}
                {(show.character || show.job) && (
                  <p
                    className={`mt-2 line-clamp-1 text-xs ${isDark ? "text-red-400" : "text-[#c8071f]"
                      }`}
                  >
                    {show.character || show.job}
                  </p>
                )}
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Series Count */}
      <p
        className={`mt-5 text-right text-xs ${isDark ? "text-gray-500" : "text-gray-500"
          }`}
      >
        {actorSeriesCount.size} TV Series Credits
      </p>
    </section>
  );
};

export default ActorSeries;