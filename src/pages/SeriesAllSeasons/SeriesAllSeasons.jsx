import { Link } from "react-router-dom";
import { useSeriesDetails } from "../../contexts/Series/SeriesDetailsProvider";
import { Season } from "../SeriesDetails/Seasons";
import Loading from "../../components/Loading";

const SeriesAllSeasons = () => {
  const { seasons, name, seriesID, loading } = useSeriesDetails();

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="w-[93%] mx-auto my-8 pb-12">
      <Link
        to={-1}
        className="inline-flex items-center my-4 uppercase text-[10px] tracking-[1.2px] text-gray-400 border-b border-white/10 pb-2 font-bold transition-colors duration-200 hover:text-[#e50924] hover:border-[#e50924] active:text-[#e50924] active:border-[#e50924]"
      >
        ← Back to {name}
      </Link>

      <div className="my-10 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[2.5px] text-[#e50924]">
          The Complete Journey
        </p>

        <h1 className="text-3xl md:text-4xl font-bold">All Seasons</h1>

        <p className="mt-3 text-sm text-gray-500">
          Explore all seasons of{" "}
          <span className="font-semibold text-gray-400">{name}</span>
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-x-5 gap-y-9">
        {seasons?.map((season) => (
          <div
            key={season.id || season.season_number}
            className="w-[46%] sm:w-[31%] md:w-[23%] lg:w-[19%] xl:w-[17%]"
          >
            <Season
              to={`/series/${seriesID}/season/${season?.season_number}`}
              season={season}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SeriesAllSeasons;
