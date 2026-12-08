import { Link } from "react-router-dom";
import { useSeriesDetails } from "../../contexts/Series/SeriesDetailsProvider";
import { useTheme } from "../../contexts/ThemeProvider";
import { FaPlay, FaStar } from "react-icons/fa";
import { ImageWithLoading } from "../../components/Movie-And-Series-Media-Page-Components/MovieAndSeriesMediaComponents";

export const Season = ({
  to,
  season: { id, name, poster_path, air_date, vote_average, episode_count },
}) => {
  const { theme } = useTheme();

  return (
    <Link
      to={to}
      className="group relative block h-full transition-transform duration-300 ease-out hover:-translate-y-2 active:-translate-y-2"
    >
      <div
        className={`relative mb-3.5 aspect-2/3 overflow-hidden rounded-2xl bg-gray-900 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-red-500/15 group-active:shadow-xl group-active:shadow-red-500/15 ${theme === "light"
          ? "border border-gray-300/90 shadow-md group-hover:border-red-500/70 group-active:border-red-500/70"
          : "border border-white/5"
          }`}
      >
        <ImageWithLoading
          src={
            poster_path
              ? `https://media.themoviedb.org/t/p/original${poster_path}`
              : "/placeholderImg.avif"
          }
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-active:scale-110"
        />

        {vote_average > 0 && (
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 rounded-lg bg-black/85 px-3 py-2 text-xs font-bold text-yellow-400 backdrop-blur-sm">
            <FaStar />
            {vote_average?.toFixed(1)}
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-all duration-300 group-hover:opacity-100 group-active:opacity-100">
          <div className="flex size-14 items-center justify-center rounded-full border border-white/70 transition-all duration-300 group-hover:scale-110 group-hover:border-[#e50924] group-hover:bg-[#e50924] group-active:scale-110 group-active:border-[#e50924] group-active:bg-[#e50924]">
            <FaPlay className="ml-1 text-xl text-white" />
          </div>
        </div>
      </div>

      <div className="px-0.5">
        <h3 className="mb-1 truncate text-base font-bold transition-colors duration-200 group-hover:text-red-500 group-active:text-red-500">
          {name}
        </h3>

        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-gray-500">
          <span>{air_date?.slice(0, 4) || "Unknown"}</span>
          <span>•</span>
          <span>{episode_count} Episodes</span>
        </div>
      </div>
    </Link>
  );
};

const Seasons = () => {
  const { seasons } = useSeriesDetails();
  const { theme } = useTheme();

  const firstFiveSeasons = seasons.slice(0, 5);

  return (
    <div className="w-[93%] mx-auto my-12">
      <div className="mb-7">
        <span className="text-[#e50924] text-xs font-bold tracking-[2.5px] uppercase">
          The Complete Journey
        </span>

        <section className="mt-2 flex flex-row justify-between items-end gap-3">
          <div className="flex items-center gap-3">
            <h2
              className={`font-serif text-3xl md:text-4xl font-semibold ${theme === "light" ? "text-gray-900" : "text-white"
                }`}
            >
              Seasons
            </h2>

            <span className="rounded-full bg-[#e50924]/10 px-3 py-1 text-xs font-bold text-[#e50924]">
              {seasons.length}
            </span>
          </div>

          {seasons.length > 5 && (
            <Link
              to="seasons"
              className="shrink-0 uppercase text-[9px] tracking-[1.2px] border-b border-white/10 pb-1.5 font-bold transition-colors duration-200 hover:text-[#e50924] hover:border-[#e50924] active:text-[#e50924] active:border-[#e50924]"
            >
              View All Seasons →
            </Link>
          )}
        </section>
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-8">
        {firstFiveSeasons?.map((season) => (
          <div
            key={season.id || season.season_number}
            className="w-[44%] sm:w-[30%] md:w-[18%]"
          >
            <Season to={`season/${season?.season_number}`} season={season} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Seasons;
