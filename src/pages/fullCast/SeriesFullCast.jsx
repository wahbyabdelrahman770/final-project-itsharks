import { Link } from "react-router-dom";
import { useSeriesDetails } from "../../contexts/Series/SeriesDetailsProvider";
import { useTheme } from "../../contexts/ThemeProvider";
import ActorCard from "../../components/ActorCard";

const SeriesFullCast = () => {
  const { seriesDetails, seriesID, cast, crew } = useSeriesDetails();
  const { theme } = useTheme();

  const isLight = theme === "light";

  return (
    <div className="relative min-h-screen pb-12">
      <div className="w-[93%] mx-auto">
        <Link
          to={`/series/${seriesID}`}
          className="inline-flex items-center mt-8 uppercase text-[10px] tracking-[1.2px] border-b border-white/10 pb-2 font-bold transition-colors duration-200 hover:text-[#e50924] hover:border-[#e50924] active:text-[#e50924]"
        >
          ← Back to {seriesDetails?.name}
        </Link>

        <div className="my-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e50924]">
            Meet the People Behind the Series
          </p>

          <h1
            className={`text-3xl md:text-4xl font-bold ${
              isLight ? "text-gray-900" : "text-white"
            }`}
          >
            Cast and Crew
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Discover the talented people behind{" "}
            <span className="font-semibold text-[#e50924]">
              {seriesDetails?.name}
            </span>
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {cast.length !== 0 && (
            <section className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-7">
                <h2
                  className={`text-2xl font-bold ${
                    isLight ? "text-gray-900" : "text-white"
                  }`}
                >
                  Cast
                </h2>
                <span className="rounded-full bg-[#e50924]/10 px-3 py-1 text-xs font-bold text-[#e50924]">
                  {cast.length}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-8">
                {cast.map((person) => (
                  <ActorCard
                    key={person.credit_id}
                    actorID={person.id}
                    imgSrc={
                      person?.profile_path
                        ? `https://media.themoviedb.org/t/p/original${person.profile_path}`
                        : "/placeholderImg.avif"
                    }
                    actorName={person?.name}
                    actorRole={person?.character}
                  />
                ))}
              </div>
            </section>
          )}

          {crew.length !== 0 && (
            <section className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-7">
                <h2
                  className={`text-2xl font-bold ${
                    isLight ? "text-gray-900" : "text-white"
                  }`}
                >
                  Crew
                </h2>
                <span className="rounded-full bg-[#e50924]/10 px-3 py-1 text-xs font-bold text-[#e50924]">
                  {crew.length}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-8">
                {crew.map((person) => (
                  <ActorCard
                    key={person.credit_id}
                    actorID={person.id}
                    imgSrc={
                      person?.profile_path
                        ? `https://media.themoviedb.org/t/p/original${person.profile_path}`
                        : "/placeholderImg.avif"
                    }
                    actorName={person?.name}
                    actorRole={person?.job}
                  />
                ))}
              </div>
            </section>
          )}
        </div>

        {cast.length === 0 && crew.length === 0 && (
          <div className="flex min-h-[300px] items-center justify-center">
            <p className="text-lg font-semibold text-gray-500">
              No cast or crew information available.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SeriesFullCast;
