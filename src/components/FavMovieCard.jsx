import { FaPlay, FaStar, FaHeart, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import { ImageWithLoading } from "./Movie-And-Series-Media-Page-Components/MovieAndSeriesMediaComponents";
import { useFavorites } from './../contexts/favorites/FavContext';

const FavMovieCard = ({
  className,
  fav: { id, poster_path, title, vote_average, release_date, genres },
}) => {
  const { removeMovieBtn } = useFavorites();

  return (
    <div className={`group relative block h-full ${className}`}>
      {/* Favorite / Remove Button */}
      <button
        type="button"
        aria-label="Remove from favorites"
        onClick={() => removeMovieBtn(id)}
        className="group/btn absolute left-3 top-3 z-20 flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-red-600 text-white shadow-lg backdrop-blur-md transition-all  duration-300 hover:scale-110 hover:bg-black/85 hover:text-red-500 active:scale-95"
      >
        <FaHeart className="text-base transition-transform duration-200 group-hover/btn:hidden cursor-pointer" />
        <FaTimes className="hidden text-base transition-transform duration-200 group-hover/btn:block " />
      </button>
      <Link
        to={`/movies/${id}`}
        className={`group block h-full cursor-pointer ${className}`}
      >
        {/* Poster */}
        <div className="relative mb-4 aspect-2/3 overflow-hidden bg-gray-900">
          <ImageWithLoading
            src={`https://media.themoviedb.org/t/p/original${poster_path}`}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110 group-active:scale-110"
          />

          {/* Rating */}
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 rounded bg-black/85 px-3 py-2 text-xs font-bold text-yellow-400">
            <FaStar />
            {vote_average?.toFixed(1)}
          </div>

          {/* Hover Overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/65 opacity-0 transition duration-300 group-hover:opacity-100 group-active:opacity-100">
            <div className="flex size-16 items-center justify-center rounded-full border border-white/70 text-white transition duration-300 group-hover:scale-110 group-hover:border-red-600 group-hover:bg-red-600 group-active:scale-110 group-active:border-red-600 group-active:bg-red-600">
              <FaPlay className="text-2xl" />
            </div>
          </div>
        </div>

        {/* Movie Information */}
        <div>
          <h3 className="mb-2  truncate text-base font-bold transition group-hover:text-red-500 group-active:text-red-500">
            {title}
          </h3>

          <div className="flex items-center gap-2 text-xs tracking-wide text-gray-500">
            <span>{release_date.slice(0, 4)}</span>
            <span>•</span>
            <span className="truncate">{genres[0]?.name}</span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default FavMovieCard;
