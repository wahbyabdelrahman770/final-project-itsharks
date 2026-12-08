import { Link } from "react-router-dom";
import { FaUsers, FaClapperboard } from "react-icons/fa6";
import { useMovieDetails } from "../../contexts/Movie/MovieDetailsProvider";
import ActorCard from "../../components/ActorCard";

const MovieFullCast = () => {
  const { movieDetails, movieID, cast, crew } = useMovieDetails();

  return (
    <div className="relative min-h-screen px-5 pb-20 pt-8 md:px-10">
      {/* Back To Movie */}
      <Link
        to={`/movies/${movieID}`}
        className="group inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[1.5px] text-gray-500 transition-colors duration-300 hover:text-red-500 active:text-red-500"
      >
        <span className="transition-transform duration-300 group-hover:-translate-x-1 group-active:-translate-x-1">
          ←
        </span>
        Back to {movieDetails?.title}
      </Link>

      {/* Page Heading */}
      <div className="mx-auto mb-14 mt-10 max-w-4xl text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e50924]">
          Behind The Movie
        </p>

        <h1 className="text-3xl font-bold md:text-5xl">Cast & Crew</h1>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500">
          Meet the talented people who brought{" "}
          <span className="font-semibold text-[#e50924]">
            {movieDetails?.title}
          </span>{" "}
          to life.
        </p>
      </div>

      {/* Cast & Crew */}
      <div className="mx-auto flex max-w-375 flex-col gap-16 lg:flex-row lg:items-start lg:gap-10">
        {/* Cast Section */}
        {cast.length > 0 && (
          <section className="min-w-0 flex-1">
            <div className="mb-8 flex items-center justify-between border-b border-gray-500/20 pb-4">
              <div className="flex items-center gap-3">
                <FaUsers className="text-xl text-[#e50924]" />

                <h2 className="text-2xl font-bold">Cast</h2>
              </div>

              <span className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs font-bold text-[#e50924]">
                {cast.length} Members
              </span>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-9">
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
                  className="w-[calc(50%-0.5rem)] md:w-[calc(33.333%-0.75rem)]"
                />
              ))}
            </div>
          </section>
        )}

        {/* Crew Section */}
        {crew.length > 0 && (
          <section className="min-w-0 flex-1">
            <div className="mb-8 flex items-center justify-between border-b border-gray-500/20 pb-4">
              <div className="flex items-center gap-3">
                <FaClapperboard className="text-xl text-[#e50924]" />

                <h2 className="text-2xl font-bold">Crew</h2>
              </div>

              <span className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs font-bold text-[#e50924]">
                {crew.length} Members
              </span>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-9">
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
                  className="w-[calc(50%-0.5rem)] md:w-[calc(33.333%-0.75rem)]"
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default MovieFullCast;
