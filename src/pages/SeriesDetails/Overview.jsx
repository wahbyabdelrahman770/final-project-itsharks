import { Link } from "react-router-dom";
import { useSeriesDetails } from "../../contexts/Series/SeriesDetailsProvider";
import { Button, Modal } from "@heroui/react";
import PlayIcon from "../../components/PlayIcon";
import { IframeWithLoading } from "../../components/Movie-And-Series-Media-Page-Components/MovieAndSeriesMediaComponents";
import { useFavorites } from "../../contexts/favorites/FavContext";
import { useAuth } from "../../contexts/Auth/AuthContext";

const Overview = () => {
  const {
    seriesDetails,
    background,
    poster,
    trailerLink,
    firstAirDate,
    rating,
    rated,
  } = useSeriesDetails();

  const { user } = useAuth();
  const { favoriteSeries, addSeriesToFavorites, removeSeriesFromFavorites } = useFavorites();

  const inFavorites = favoriteSeries.some(series => series.id === seriesDetails?.id);

  return (
    <div
      className="w-full min-h-screen bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url(${window.innerWidth < 600 ? poster : background})`,
      }}
    >
      <div className="w-full min-h-screen py-8 px-10 pt-32 relative flex items-end gap-x-8 bg-[linear-gradient(90deg,#090b10_8%,#090b10d6_42%,#090b103d_75%),linear-gradient(0deg,#090b10_0%,transparent_32%)]">
        <Link
          to="/series"
          className="absolute top-[5%] left-[5%] text-[#898989] hover:text-white active:text-white duration-150"
        >
          &lt; Back to series
        </Link>

        <section className="w-[20%] min-w-37.5 hidden lg:block">
          <img src={poster} className="w-full" />
        </section>

        <section className="flex flex-col items-start">
          <div className="flex justify-start items-center gap-x-1">
            <span className="inline-block w-6 h-[2.05px] bg-[#e50924]"></span>
            <p className="text-[#d8d9dc] text-[14px] font-semibold">
              FEATURED SERIES
            </p>
          </div>

          <h1 className="my-3 text-[clamp(50px,5vw,95px)] text-white font-serif">
            {seriesDetails?.name}
          </h1>
          <p className="text-[#7f858f] uppercase text-[14px] mb-2">
            {seriesDetails?.original_name}
          </p>
          {seriesDetails?.tagline && (
            <p className="my-6 font-serif text-[#c0c4cb] text-[17px] italic">{`"${seriesDetails.tagline}"`}</p>
          )}

          <div className="text-[#d4d6db] text-[1rem] font-semibold flex flex-row items-center flex-wrap gap-2">
            ⭐<span className="text-yellow-300 font-bold">{rating}</span>
            <span className="text-xs">/10</span>
            <span className="text-xs text-[#cec9c9]"> • </span>
            <span>{firstAirDate}</span>
            <span className="text-xs text-[#cec9c9]"> • </span>
            <span>{seriesDetails.number_of_seasons} Seasons</span>
            <span className="text-xs text-[#cec9c9]"> • </span>
            <span className="border p-1">{rated}</span>
          </div>

          <div className="w-full my-6 flex flex-row items-center flex-wrap gap-2">
            {seriesDetails?.genres
              ? seriesDetails.genres.map((genre) => (
                <p
                  key={genre.name}
                  className="uppercase text-[#e1e2e5] border-[0.5px] rounded-[20px] p-[6px_12px] text-[13px]"
                >
                  {genre.name}
                </p>
              ))
              : ""}
          </div>

          <p className="text-[#afb3bc] max-w-152.5 text-[14px]">
            {seriesDetails?.overview}
          </p>

          <div className="w-full mt-7 flex flex-row justify-start items-center gap-x-4">
            {trailerLink && (
              <Modal>
                <Button className="inline-flex items-center gap-2 rounded-lg h-[stretch] bg-red-600 px-2 py-1 md:px-4 md:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all duration-150 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-red-600 active:scale-95 hover:shadow-[0px_0px_17px_2px_#ff0000] active:shadow-[0px_0px_17px_2px_#ff0000] cursor-pointer">
                  <PlayIcon fill="white" className="w-6 h-6" /> Watch Trailer
                </Button>
                <Modal.Backdrop>
                  <Modal.Container size="cover">
                    <Modal.Dialog className="bg-[#000000e6] flex justify-center items-center rounded-none">
                      <Modal.CloseTrigger />
                      <IframeWithLoading
                        src={trailerLink}
                        className="md:w-full h-62.5 md:h-full"
                      ></IframeWithLoading>
                    </Modal.Dialog>
                  </Modal.Container>
                </Modal.Backdrop>
              </Modal>
            )}

            {user && !inFavorites && <button onClick={() => { addSeriesToFavorites(seriesDetails.id); }} className="inline-flex items-center gap-2 rounded-lg h-[stretch] bg-[#5309c3] px-2 py-1 md:px-4 md:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all duration-150 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-red-600 active:scale-95 hover:shadow-[0px_0px_17px_2px_#0200ff] active:shadow-[0px_0px_17px_2px_#0200ff] cursor-pointer">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
              </svg>
              Add To Favorites
            </button>}

            {user && inFavorites && <button onClick={() => { removeSeriesFromFavorites(seriesDetails.id); }} className="inline-flex items-center gap-2 rounded-lg h-[stretch] bg-black px-2 py-1 md:px-4 md:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all duration-150 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-red-600 active:scale-95 hover:shadow-[0px_0px_17px_2px_#0200ff] active:shadow-[0px_0px_17px_2px_#0200ff] cursor-pointer">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path fill="currentColor" d="M3.28 2.22a.75.75 0 0 0-1.06 1.06l18.5 18.5a.75.75 0 1 0 1.06-1.06l-3.234-3.234c1.91-1.94 3.454-4.294 3.454-7.236 0-2.928-2.464-5.25-5.437-5.25A5.5 5.5 0 0 0 12 7.052 5.5 5.5 0 0 0 7.688 5c-.752 0-1.466.15-2.115.42L3.28 2.22Zm-.99 6.666C2.264 9.005 2.25 9.127 2.25 9.25c0 3.925 2.438 7.111 4.739 9.256a25.175 25.175 0 0 0 4.244 3.17c.143.085.276.161.383.219l.022.012.007.004.003.001a.752.752 0 0 0 .704 0l.003-.001.007-.004.022-.012a15.247 15.247 0 0 0 .383-.218 25.18 25.18 0 0 0 3.095-2.208L2.29 8.886Z" />
              </svg>
              Remove from Favorites
            </button>}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Overview;
