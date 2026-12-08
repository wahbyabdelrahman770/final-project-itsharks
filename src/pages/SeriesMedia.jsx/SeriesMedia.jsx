import { Link } from "react-router-dom";
import {
  BackDrops,
  Logos,
  Posters,
  Videos,
} from "../../components/Movie-And-Series-Media-Page-Components/MovieAndSeriesMediaComponents";
import { useSeriesDetails } from "../../contexts/Series/SeriesDetailsProvider";
import { useState } from "react";

const SeriesMedia = () => {
  const {
    seriesID,
    seriesDetails,
    backdrops,
    posters,
    logos,
    videos: { results: videos = [] } = {},
  } = useSeriesDetails();

  const [activePage, setActivePage] = useState("backdrops");

  const tabs = [
    { id: "backdrops", label: "Backdrops", count: backdrops.length },
    { id: "posters", label: "Posters", count: posters.length },
    { id: "logos", label: "Logos", count: logos.length },
    { id: "videos", label: "Videos", count: videos.length },
  ];

  return (
    <div className="w-[93%] md:w-[96%] mx-auto min-h-screen pb-12">
      <Link
        to={`/series/${seriesID}`}
        className="inline-flex items-center mt-8 uppercase text-[10px] tracking-[1.2px] text-gray-400 border-b border-white/10 pb-2 font-bold transition-colors duration-200 hover:text-[#e50924] hover:border-[#e50924] active:text-[#e50924] active:border-[#e50924]"
      >
        ← Back to {seriesDetails?.name}
      </Link>

      <div className="my-10 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e50924]">
          Explore the Series
        </p>

        <h1 className="text-3xl md:text-4xl font-bold">Media Gallery</h1>

        <p className="mt-3 text-sm text-gray-500">
          Explore images, posters, logos and videos from{" "}
          <span className="font-semibold text-gray-300">
            {seriesDetails?.name}
          </span>
        </p>
      </div>

      <section className="my-8 flex flex-wrap justify-center gap-2 rounded-2xl border border-white/10 bg-gray-500/10 p-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActivePage(tab.id)}
            className={`flex flex-1 min-w-27.5 items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${activePage === tab.id
              ? "bg-[#e50924] text-white shadow-lg shadow-red-500/20"
              : "text-gray-500 hover:bg-white/5 hover:text-red-500 active:bg-white/5 active:text-red-500"
              }`}
          >
            {tab.label}
            <span
              className={`text-[10px] ${activePage === tab.id ? "text-white/80" : "text-gray-500"
                }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </section>

      <div className="mt-8 min-h-75">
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

export default SeriesMedia;
