import { Link } from "react-router-dom";
import { ImageWithLoading } from "./Movie-And-Series-Media-Page-Components/MovieAndSeriesMediaComponents";
import { useTheme } from "../contexts/ThemeProvider";

export default function ActorCard({
  actorID,
  imgSrc,
  actorName,
  actorRole,
  className = "",
}) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className={`group relative block h-full transition-transform duration-300 ease-out hover:-translate-y-2 active:-translate-y-2 ${className}`}
    >
      <Link to={`/actor/${actorID}`} className="block h-full cursor-pointer">
        {/* Actor Poster */}
        <div
          className={`relative mb-3.5 aspect-2/3 overflow-hidden rounded-2xl border transition-all duration-300 group-hover:shadow-xl group-hover:shadow-red-500/15 group-active:shadow-xl group-active:shadow-red-500/15 ${isDark
            ? "border-white/10 bg-[#15161b] group-hover:border-red-500/50 group-active:border-red-500/50"
            : "border-gray-300/90 bg-[#eceef2] shadow-md group-hover:border-red-500/70 group-active:border-red-500/70"
            }`}
        >
          <ImageWithLoading
            src={imgSrc}
            alt={actorName || "Cast member"}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-active:scale-110"
          />
        </div>

        {/* Actor Information */}
        <div className="px-0.5">
          <h3
            className={`mb-1 truncate text-base font-bold transition-colors duration-200 ${isDark
              ? "text-white group-hover:text-red-500 group-active:text-red-500"
              : "text-[#111216] group-hover:text-red-600 group-active:text-red-600"
              }`}
          >
            {actorName}
          </h3>

          <p
            className={`truncate text-xs font-medium ${isDark ? "text-red-400" : "text-red-600"
              }`}
          >
            {actorRole}
          </p>
        </div>
      </Link>
    </div>
  );
}