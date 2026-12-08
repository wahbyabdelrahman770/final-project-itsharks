import { FaHeart, FaPlay, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { ImageWithLoading } from "./Movie-And-Series-Media-Page-Components/MovieAndSeriesMediaComponents";
import { getTvGenre } from "../utils/genres";
import { useFavorites } from "../contexts/favorites/FavContext";
import { useAuth } from "../contexts/Auth/AuthContext";
import { useTheme } from "../contexts/ThemeProvider";

const SeriesCard = ({
  className = "",
  series: {
    id,
    poster_path,
    name,
    vote_average,
    first_air_date,
    genre_ids,
    genres,
  },
}) => {
  const { addSeriesToFavorites, removeSeriesFromFavorites, favoriteSeries } =
    useFavorites();
  const { user } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const inFavorites = favoriteSeries.some((series) => series.id === id);

  return (
    <div
      className={`group relative block h-full transition-transform duration-300 ease-out hover:-translate-y-2 active:-translate-y-2 ${className}`}
    >
      {/* Favorite Button */}
      {user && (
        <button
          type="button"
          aria-label={inFavorites ? "Remove from favorites" : "Add to favorites"}
          onClick={() => {
            if (inFavorites) {
              removeSeriesFromFavorites(id);
              toast("Removed from favorites", {
                icon: "💔",
                style: {
                  borderRadius: "12px",
                  background: isDark ? "#18181b" : "#ffffff",
                  color: isDark ? "#ffffff" : "#111216",
                  border: isDark
                    ? "1px solid rgba(255,255,255,0.1)"
                    : "1px solid rgba(0,0,0,0.1)",
                },
              });
            } else {
              addSeriesToFavorites(id);
              toast.success("Added to favorites!", {
                style: {
                  borderRadius: "12px",
                  background: isDark ? "#18181b" : "#ffffff",
                  color: isDark ? "#ffffff" : "#111216",
                  border: isDark
                    ? "1px solid rgba(239,68,68,0.4)"
                    : "1px solid rgba(220,38,38,0.3)",
                },
                iconTheme: {
                  primary: "#ef4444",
                  secondary: "#fff",
                },
              });
            }
          }}
          className={`absolute left-3 top-3 z-20 flex size-10 cursor-pointer items-center justify-center rounded-full border transition-all duration-300 ${inFavorites
            ? "scale-105 border-red-400/50 bg-red-600 text-white shadow-lg shadow-red-600/40"
            : "border-white/20 bg-black/60 text-white/90 backdrop-blur-md hover:scale-110 hover:border-red-500 hover:bg-red-600 hover:text-white active:scale-110 active:border-red-500 active:bg-red-600 active:text-white"
            }`}
        >
          <FaHeart className="text-sm" />
        </button>
      )}

      <Link to={`/series/${id}`} className="block h-full cursor-pointer">
        {/* Poster */}
        <div
          className={`relative mb-3.5 aspect-2/3 overflow-hidden rounded-2xl border transition-all duration-300 group-hover:shadow-xl group-hover:shadow-red-500/15 group-active:shadow-xl group-active:shadow-red-500/15 ${isDark
            ? "border-white/10 bg-[#15161b] group-hover:border-red-500/50 group-active:border-red-500/50"
            : "border-gray-300/90 bg-[#eceef2] shadow-md group-hover:border-red-500/70 group-active:border-red-500/70"
            }`}
        >
          <ImageWithLoading
            src={`https://media.themoviedb.org/t/p/original${poster_path}`}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-active:scale-110"
          />

          {/* Subtle Bottom Gradient */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

          {/* Rating */}
          <div className="absolute right-3 top-3 z-10 flex items-center gap-1 rounded-lg border border-white/10 bg-black/75 px-2.5 py-1 text-xs font-bold text-yellow-400 backdrop-blur-md">
            <FaStar className="text-[11px]" />
            <span>{vote_average?.toFixed(1)}</span>
          </div>

          {/* Hover Overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:opacity-100 group-active:opacity-100">
            <div className="flex size-14 scale-75 items-center justify-center rounded-full border border-white/60 bg-red-600/90 text-white shadow-lg shadow-red-600/40 transition-all duration-300 group-hover:scale-100 group-active:scale-100">
              <FaPlay className="ml-0.5 text-lg text-white" />
            </div>
          </div>
        </div>

        {/* Series Information */}
        <div className="px-0.5">
          <h3
            className={`mb-1 truncate text-base font-bold transition-colors duration-200 ${isDark
              ? "text-white group-hover:text-red-500 group-active:text-red-500"
              : "text-[#111216] group-hover:text-red-600 group-active:text-red-600"
              }`}
          >
            {name}
          </h3>

          <div
            className={`flex items-center gap-2 text-xs font-medium ${isDark ? "text-red-400" : "text-red-600"
              }`}
          >
            <span>{first_air_date?.slice(0, 4)}</span>
            <span className="text-red-500/70">•</span>
            {genre_ids && (
              <span className="truncate">{getTvGenre(genre_ids[0])}</span>
            )}
            {genres && <span className="truncate">{genres[0].name}</span>}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default SeriesCard;