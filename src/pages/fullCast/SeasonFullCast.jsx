import { Link } from "react-router-dom";
import { useSeriesSeasonDetails } from "../../contexts/Series/SeriesSeasonProvider";
import { useSeriesDetails } from "../../contexts/Series/SeriesDetailsProvider";
import ActorCard from "../../components/ActorCard";

const SeasonFullCast = () => {
  const { seasonDetails, seriesID, seasonNumber, cast, crew } =
    useSeriesSeasonDetails();
  const { name } = useSeriesDetails();

  return (
    <div className="relative w-[93%] mx-auto pb-12">
      <Link
        to={`/series/${seriesID}/season/${seasonNumber}`}
        className="inline-flex mt-8 text-gray-500 uppercase text-[9px] tracking-[1.2px] border-b border-gray-300 pb-1.5 font-bold transition-colors duration-200 hover:text-[#e50924] hover:border-[#e50924] active:text-[#e50924] active:border-[#e50924]"
      >
        ← Back to {seasonDetails?.name}
      </Link>

      <div className="my-10 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[2.5px] text-[#e50924]">
          Faces of the Story
        </p>

        <h1 className="text-3xl md:text-4xl font-bold">Cast & Crew</h1>

        <p className="mt-3 text-sm text-gray-500">
          Discover the people behind{" "}
          <span className="font-semibold text-gray-700">
            {name} {seasonDetails?.name}
          </span>
        </p>
      </div>

      <div className="flex flex-col lg:flex-row justify-center items-start gap-12">
        {cast.length !== 0 && (
          <div className="w-full lg:w-[48%]">
            <div className="mb-7 text-center">
              <h2 className="text-2xl font-semibold">Cast</h2>
              <div className="w-10 h-1 rounded-full bg-[#e50924] mx-auto mt-3" />
            </div>

            <div className="flex flex-wrap justify-center gap-x-4 gap-y-8">
              {cast.map((person) => (
                <div
                  key={person.credit_id || person.id}
                  className="w-[42%] sm:w-[25%] md:w-[22%] lg:w-[30%] xl:w-[24%]"
                >
                  <ActorCard
                    actorID={person.id}
                    imgSrc={
                      person?.profile_path
                        ? `https://media.themoviedb.org/t/p/original${person.profile_path}`
                        : "/placeholderImg.avif"
                    }
                    actorName={person?.name}
                    actorRole={person?.character}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {crew.length !== 0 && (
          <div className="w-full lg:w-[48%]">
            <div className="mb-7 text-center">
              <h2 className="text-2xl font-semibold">Crew</h2>
              <div className="w-10 h-1 rounded-full bg-[#e50924] mx-auto mt-3" />
            </div>

            <div className="flex flex-wrap justify-center gap-x-4 gap-y-8">
              {crew.map((person) => (
                <div
                  key={person.credit_id || person.id}
                  className="w-[42%] sm:w-[25%] md:w-[22%] lg:w-[30%] xl:w-[24%]"
                >
                  <ActorCard
                    actorID={person.id}
                    imgSrc={
                      person?.profile_path
                        ? `https://media.themoviedb.org/t/p/original${person.profile_path}`
                        : "/placeholderImg.avif"
                    }
                    actorName={person?.name}
                    actorRole={person?.job}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SeasonFullCast;
