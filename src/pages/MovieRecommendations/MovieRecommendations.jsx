import { Link } from "react-router-dom";
import { useMovieDetails } from "../../contexts/Movie/MovieDetailsProvider";
import Loading from "../../components/Loading";
import MovieCard from "../../components/MovieCard";

const MovieRecommendations = () => {
  const { movieID, movieDetails, recommended, loading } = useMovieDetails();

  if (loading) {
    return <Loading />;
  }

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
      <div className="mx-auto mb-12 mt-12 max-w-3xl text-center">
        <span className="text-xs font-bold uppercase tracking-[3px] text-[#e50924]">
          You May Also Like
        </span>

        <h1 className="mt-3 text-3xl font-bold md:text-5xl">
          Movie Recommendations
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500">
          Discover movies similar to{" "}
          <span className="font-semibold text-[#e50924]">
            {movieDetails?.title}
          </span>
          . Find your next favorite movie.
        </p>
      </div>

      {/* Recommendations Count */}
      <div className="mb-7 flex items-center justify-between border-b border-gray-500/20 pb-4">
        <h2 className="text-lg font-semibold md:text-xl">Recommended Movies</h2>

        <span className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs font-bold text-[#e50924]">
          {recommended?.length || 0} Movies
        </span>
      </div>

      {/* Movies */}
      {recommended?.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {recommended.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="flex min-h-75 flex-col items-center justify-center rounded-2xl border border-gray-500/10 bg-gray-500/5 px-5 text-center">
          <h2 className="text-xl font-bold">No Recommendations Found</h2>

          <p className="mt-3 text-sm text-gray-500">
            There are no recommended movies available at the moment.
          </p>

          <Link
            to={`/movies/${movieID}`}
            className="mt-6 rounded-full bg-[#e50924] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-red-700 active:bg-red-700 active:scale-95"
          >
            Back to Movie
          </Link>
        </div>
      )}
    </div>
  );
};

export default MovieRecommendations;
