import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Scrollbar } from "swiper/modules";

import { useSeries } from "../../contexts/Series/SeriesContext";

import Loading from "../Loading";
import ErrorState from "../ErrorState";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/scrollbar";
import SeriesCard from "../SeriesCard";


function PopularSeries() {
  const { series, loading, getSeries } = useSeries();

  if (loading) {
    return <Loading />;
  }

  if (!series?.length) {
    return <ErrorState onRetry={getSeries} />;
  }

  return (
    <section className="w-full overflow-hidden px-6 py-16 md:px-12 lg:px-16">
      {/* Section Header */}
      <div className="flex items-end justify-between gap-5">
        <div>
          <p className="mb-3 text-xs font-bold tracking-[3px] text-red-600">
            STORIES WORTH WATCHING
          </p>

          <h2 className="font-serif text-4xl font-bold tracking-tight md:text-5xl">
            Popular TV Series
          </h2>
        </div>

        <Link
          to="/series"
          className="group mb-2 hidden items-center gap-4 border-b border-white/20 pb-2 text-xs font-bold tracking-wider transition hover:border-red-600 active:border-red-600 md:flex"
        >
          VIEW ALL SERIES
          <FaArrowRight className="transition group-hover:translate-x-1 group-active:translate-x-1" />
        </Link>
      </div>

      {/* Series Slider */}
      <Swiper
        modules={[FreeMode, Scrollbar]}
        freeMode={{
          enabled: true,
          sticky: true,
        }}
        slidesPerView={2}
        spaceBetween={16}
        breakpoints={{
          640: {
            slidesPerView: 3,
            spaceBetween: 18,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 5,
            spaceBetween: 20,
          },
          1280: {
            slidesPerView: 5,
            spaceBetween: 24,
          },
          1536: {
            slidesPerView: 6,
            spaceBetween: 24,
          },
        }}
        scrollbar={{
          draggable: true,
          hide: false,
          dragSize: "auto",
        }}
        className="popular-series-swiper w-full overflow-hidden! pb-12! pt-10! [&_.swiper-scrollbar]:h-2! [&_.swiper-scrollbar]:rounded-full! [&_.swiper-scrollbar]:bg-gray-900! [&_.swiper-scrollbar-drag]:rounded-full! [&_.swiper-scrollbar-drag]:bg-gray-700! [&_.swiper-scrollbar-drag]:cursor-grab! [&_.swiper-scrollbar-drag]:active:cursor-grabbing"
      >
        {series.slice(0, 10).map((series) => {
          return (
            <SwiperSlide key={series.id} className="h-auto">
              <SeriesCard series={series} />
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Mobile View All */}
      <Link
        to="/series"
        className="mt-4 flex items-center justify-center gap-3 text-xs font-bold tracking-wider md:hidden"
      >
        VIEW ALL SERIES
        <FaArrowRight />
      </Link>
    </section>
  );
}

export default PopularSeries;