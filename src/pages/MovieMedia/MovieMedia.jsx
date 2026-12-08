import { useMovieDetails } from "../../contexts/Movie/MovieDetailsProvider";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BackDrops,
  Logos,
  Posters,
  Videos,
} from "../../components/Movie-And-Series-Media-Page-Components/MovieAndSeriesMediaComponents";

const MovieMedia = () => {
  const {
    movieID,
    movieDetails,
    backdrops,
    posters,
    logos,
    videos: { results: videos = [] } = {},
  } = useMovieDetails();

  const [activePage, setActivePage] = useState("backdrops");

  return (
    <div className="mx-auto min-h-screen w-[93%] max-w-[1600px] pb-20">
      {/* Back To Movie */}
      <Link
        to={`/movies/${movieID}`}
        className="group mt-8 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[1.5px] text-gray-500 transition-colors duration-300 hover:text-[#e50924] active:text-[#e50924]"
      >
        <span className="transition-transform duration-300 group-hover:-translate-x-1 group-active:-translate-x-1">
          ←
        </span>
        Back to {movieDetails?.title}
      </Link>

      {/* Page Heading */}
      <div className="mx-auto mb-10 mt-12 max-w-3xl text-center">
        <span className="text-xs font-bold uppercase tracking-[3px] text-[#e50924]">
          Behind The Scenes
        </span>

        <h1 className="mt-3 text-3xl font-bold md:text-5xl">Movie Media</h1>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500">
          Explore the visual world of{" "}
          <span className="font-semibold text-[#e50924]">
            {movieDetails?.title}
          </span>
          . Discover exclusive backdrops, posters, logos and videos.
        </p>
      </div>

      {/* Media Navigation */}
      <section className="mb-10 overflow-x-auto rounded-2xl border border-gray-500/10 bg-gray-500/10 p-1.5 shadow-lg">
        <div className="flex min-w-110 items-center justify-between gap-1">
          <button
            onClick={() => setActivePage("backdrops")}
            aria-pressed={activePage === "backdrops"}
            className={`flex-1 cursor-pointer rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-300 sm:text-base ${activePage === "backdrops"
              ? "bg-[#e50924] text-white shadow-lg shadow-red-600/25"
              : "text-gray-500 hover:bg-gray-500/10 hover:text-[#e50924] active:bg-gray-500/10 active:text-[#e50924]"
              }`}
          >
            Backdrops
          </button>

          <button
            onClick={() => setActivePage("posters")}
            aria-pressed={activePage === "posters"}
            className={`flex-1 cursor-pointer rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-300 sm:text-base ${activePage === "posters"
              ? "bg-[#e50924] text-white shadow-lg shadow-red-600/25"
              : "text-gray-500 hover:bg-gray-500/10 hover:text-[#e50924] active:bg-gray-500/10 active:text-[#e50924]"
              }`}
          >
            Posters
          </button>

          <button
            onClick={() => setActivePage("logos")}
            aria-pressed={activePage === "logos"}
            className={`flex-1 cursor-pointer rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-300 sm:text-base ${activePage === "logos"
              ? "bg-[#e50924] text-white shadow-lg shadow-red-600/25"
              : "text-gray-500 hover:bg-gray-500/10 hover:text-[#e50924] active:bg-gray-500/10 active:text-[#e50924]"
              }`}
          >
            Logos
          </button>

          <button
            onClick={() => setActivePage("videos")}
            aria-pressed={activePage === "videos"}
            className={`flex-1 cursor-pointer rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-300 sm:text-base ${activePage === "videos"
              ? "bg-[#e50924] text-white shadow-lg shadow-red-600/25"
              : "text-gray-500 hover:bg-gray-500/10 hover:text-[#e50924] active:bg-gray-500/10 active:text-[#e50924]"
              }`}
          >
            Videos
          </button>
        </div>
      </section>

      {/* Media Content */}
      <div className="min-h-75">
        {activePage === "backdrops" && backdrops.length !== 0 && (
          <BackDrops backdrops={backdrops} />
        )}

        {activePage === "posters" && posters.length !== 0 && (
          <Posters posters={posters} />
        )}

        {activePage === "logos" && logos.length !== 0 && (
          <Logos logos={logos} />
        )}

        {activePage === "videos" && videos.length !== 0 && (
          <Videos videos={videos} />
        )}
      </div>
    </div>
  );
};

export default MovieMedia;
