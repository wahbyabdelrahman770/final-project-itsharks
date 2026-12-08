import {
  BackDrops,
  Logos,
  Posters,
  Videos,
} from "../../components/Movie-And-Series-Media-Page-Components/MovieAndSeriesMediaComponents";
import { useSeriesSeasonDetails } from "../../contexts/Series/SeriesSeasonProvider";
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

  const [activePage, setActivePage] = useState("backdrops");

  const tabs = [
    { id: "backdrops", label: "Backdrops", count: backdrops.length },
    { id: "posters", label: "Posters", count: posters.length },
    { id: "logos", label: "Logos", count: logos.length },
    { id: "videos", label: "Videos", count: videos.length },
  ];

  return (
    <div className="w-[93%] mx-auto pb-12">
      <Link
        to={`/series/${seriesID}/season/${seasonNumber}`}
        className="inline-flex mt-8 text-gray-500 uppercase text-[9px] tracking-[1.2px] border-b border-gray-300 pb-1.5 font-bold transition-colors duration-200 hover:text-[#e50924] hover:border-[#e50924] active:text-[#e50924] active:border-[#e50924]"
      >
        ← Back to {seasonDetails?.name}
      </Link>

      <div className="my-10 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[2.5px] text-[#e50924]">
          Explore the Collection
        </p>

        <h1 className="text-3xl md:text-4xl font-bold">Season Media</h1>

        <p className="mt-3 text-sm text-gray-500">
          Explore images, posters, logos and videos from{" "}
          <span className="font-semibold text-gray-700">
            {seasonDetails?.name}
          </span>
        </p>
      </div>

      <section className="my-8 flex flex-wrap justify-center gap-2 rounded-2xl border border-gray-200 bg-[#f1f2f5] p-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActivePage(tab.id)}
            className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${activePage === tab.id
              ? "bg-[#e50924] text-white shadow-md shadow-red-500/20"
              : "text-gray-500 hover:bg-white hover:text-[#e50924] active:bg-white active:text-[#e50924]"
              }`}
          >
            {tab.label}

            <span
              className={`rounded-full px-2 py-0.5 text-[10px] ${activePage === tab.id
                ? "bg-white/20 text-white"
                : "bg-gray-200 text-gray-500"
                }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </section>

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
  );
};

export default SeasonMedia;
