import { Link } from "react-router-dom";
import { useSeriesDetails } from "../../contexts/Series/SeriesDetailsProvider";
import SeriesCard from "../../components/SeriesCard";

const SeriesRecommendations = () => {
  const { seriesID, seriesDetails, recommendedSeries } = useSeriesDetails();

  return (
    <div className="min-h-screen pb-12">
      <div className="w-[93%] mx-auto">
        <Link
          to={`/series/${seriesID}`}
          className="inline-flex items-center gap-2 mt-8 uppercase text-[10px] tracking-[1.2px] text-gray-400 border-b border-white/10 pb-2 font-bold transition-all duration-200 hover:text-[#e50924] hover:border-[#e50924] active:text-[#e50924] active:border-[#e50924]"
        >
          ← Back to {seriesDetails?.name}
        </Link>

        <div className="my-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e50924]">
            Discover More
          </p>

          <h1 className="text-3xl md:text-4xl font-bold">
            All Recommendations
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Because you watched{" "}
            <span className="font-semibold text-gray-300">
              {seriesDetails?.name}
            </span>
          </p>
        </div>

        {recommendedSeries?.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-8">
            {recommendedSeries.map((series) => (
              <SeriesCard key={series.id} series={series} />
            ))}
          </div>
        ) : (
          <div className="flex min-h-75 flex-col items-center justify-center text-center">
            <p className="text-xl font-semibold text-gray-400">
              No recommendations found
            </p>
            <p className="mt-2 text-sm text-gray-600">
              We couldn't find any recommended series at the moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SeriesRecommendations;
