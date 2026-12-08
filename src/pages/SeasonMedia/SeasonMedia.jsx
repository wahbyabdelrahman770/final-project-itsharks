import {
  BackDrops,
  Logos,
  Posters,
  Videos,
} from "../../components/Movie-And-Series-Media-Page-Components/MovieAndSeriesMediaComponents";
import { useSeriesSeasonDetails } from "../../contexts/Series/SeriesSeasonProvider";
import { useTheme } from "../../contexts/ThemeProvider";
import { Link } from "react-router-dom";
import { useState } from "react";

const SeasonMedia = () => {
  const {
    seriesID,
    seasonNumber,
    seasonDetails,
    backdrops,
    posters,
    logos,
    videos,
  } = useSeriesSeasonDetails();

  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [activePage, setActivePage] = useState("backdrops");

  const tabs = [
    { id: "backdrops", label: "Backdrops", count: backdrops.length },
    { id: "posters", label: "Posters", count: posters.length },
    { id: "logos", label: "Logos", count: logos.length },
    { id: "videos", label: "Videos", count: videos.length },
  ];

  return (
    <div
      className={`mx-auto min-h-screen w-[93%] max-w-[1600px] pb-20 transition-colors ${isDark ? "text-white" : "text-[#111216]"
        }`}
    >
      <Link
        to={`/series/${seriesID}/season/${seasonNumber}`}
        className={`group mt-8 inline-flex items-center gap-2 border-b pb-1.5 text-[10px] font-bold uppercase tracking-[1.5px] transition-colors duration-200 hover:border-[#e50924] hover:text-[#e50924] active:border-[#e50924] active:text-[#e50924] ${isDark
          ? "border-white/10 text-gray-400"
          : "border-black/10 text-gray-600"
          }`}
      >
        <span className="transition-transform duration-300 group-hover:-translate-x-1 group-active:-translate-x-1">
          ←
        </span>
        Back to {seasonDetails?.name}
      </Link>

      <div className="mx-auto mb-10 mt-12 max-w-3xl text-center">
        <p className="text-xs font-bold uppercase tracking-[3px] text-[#e50924]">
          Explore the Collection
        </p>

        <h1 className="mt-3 text-3xl font-bold md:text-5xl">Season Media</h1>

        <p
          className={`mx-auto mt-4 max-w-xl text-sm leading-7 ${isDark ? "text-gray-400" : "text-gray-600"
            }`}
        >
          Explore images, posters, logos and videos from{" "}
          <span
            className={`font-semibold ${isDark ? "text-gray-200" : "text-gray-800"
              }`}
          >
            {seasonDetails?.name}
          </span>
        </p>
      </div>

      {/* Media Navigation */}
      <section
        className={`my-8 grid w-full grid-cols-2 gap-1.5 rounded-2xl border p-1.5 transition-colors sm:grid-cols-4 sm:gap-2 sm:p-2 ${isDark
          ? "border-white/10 bg-[#15161b] shadow-lg"
          : "border-black/10 bg-[#f1f2f5] shadow-sm"
          }`}
      >
        {tabs.map((tab) => {
          const isActive = activePage === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActivePage(tab.id)}
              aria-pressed={isActive}
              className={`flex min-w-0 items-center justify-center gap-1.5 rounded-xl px-2.5 py-2.5 text-xs font-bold transition-all duration-200 cursor-pointer sm:gap-2 sm:px-4 sm:py-3 sm:text-sm ${isActive
                ? "bg-[#e50924] text-white shadow-md shadow-red-600/25"
                : isDark
                  ? "text-gray-400 hover:bg-white/5 hover:text-white active:bg-white/5 active:text-white"
                  : "text-gray-600 hover:bg-white hover:text-[#111216] active:bg-white active:text-[#111216]"
                }`}
            >
              <span className="truncate">{tab.label}</span>
              <span
                className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold sm:px-2 ${isActive
                  ? "bg-white/20 text-white"
                  : isDark
                    ? "bg-white/10 text-gray-300"
                    : "bg-gray-200 text-gray-700"
                  }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </section>

      <div className="min-h-75">
        {activePage === "backdrops" && backdrops.length !== 0 && (
          <BackDrops backdrops={backdrops} />
        )}

        {activePage === "posters" && posters.length !== 0 && (
          <Posters posters={posters} />
        )}

        {activePage === "logos" && logos.length !== 0 && <Logos logos={logos} />}

        {activePage === "videos" && videos.length !== 0 && (
          <Videos videos={videos} />
        )}
      </div>
    </div>
  );
};

export default SeasonMedia;