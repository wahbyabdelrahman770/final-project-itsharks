import { useState, useRef, useLayoutEffect } from "react";
import { Link } from "react-router-dom";
import Loading from "../../components/Loading";
import { useSeriesDetails } from "../../contexts/Series/SeriesDetailsProvider";
import formatDate from "../../utils/dateFormatter";
import { useSeriesSeasonDetails } from "../../contexts/Series/SeriesSeasonProvider";
import ActorCard from "../../components/ActorCard";
import { Button, Modal } from "@heroui/react";
import { IframeWithLoading } from "../../components/Movie-And-Series-Media-Page-Components/MovieAndSeriesMediaComponents";
import PlayIcon from "../../components/PlayIcon";
import Media from "../../components/Movie-And-Series-Details/Media";

export function ShowMoreText({ text, maxLines = 3, className = "" }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isClamped, setIsClamped] = useState(false);
  const textRef = useRef(null);

  const clampStyle = isExpanded
    ? {}
    : {
      display: "-webkit-box",
      WebkitLineClamp: maxLines,
      WebkitBoxOrient: "vertical",
      overflow: "hidden",
    };

  useLayoutEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const checkClamped = () => {
      if (isExpanded) return;
      setIsClamped(el.scrollHeight > el.clientHeight);
    };

    checkClamped();

    const observer = new ResizeObserver(checkClamped);
    observer.observe(el);

    return () => observer.disconnect();
  }, [text, maxLines, isExpanded]);

  return (
    <div>
      <p ref={textRef} style={clampStyle} className={className}>
        {text}
      </p>

      {(isClamped || isExpanded) && (
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="cursor-pointer text-red-500 hover:underline active:underline"
        >
          {isExpanded ? "Show less" : "Show more"}
        </button>
      )}
    </div>
  );
}

const Episode = ({
  episode: {
    id,
    air_date,
    episode_number,
    name,
    overview,
    runtime,
    still_path,
    vote_average,
  },
}) => {
  const imgPath = still_path
    ? `https://media.themoviedb.org/t/p/original${still_path}`
    : "/placeholderImg.avif";

  return (
    <div className="w-full rounded-2xl border border-white/5  p-3 sm:p-4 transition-colors duration-300 hover:border-white/15 active:border-white/15">
      <div className="flex flex-col sm:flex-row gap-4">
        <img
          className="w-full sm:w-44 aspect-video sm:aspect-4/3 rounded-xl object-cover"
          src={imgPath}
          alt={name}
          loading="lazy"
        />

        <div className="min-w-0 flex-1 ">
          <p className="mb-2 text-base sm:text-lg font-bold">
            <span className="mr-1 text-[#e50924]">{episode_number}.</span>
            {name}
          </p>

          <p className="mb-3 text-xs text-gray-600">
            {formatDate(air_date)} <span className="mx-1">•</span>
            {runtime ? `${runtime} min` : "Runtime unavailable"}
          </p>

          {overview && (
            <ShowMoreText
              text={overview}
              className="text-sm leading-6 text-gray-500"
            />
          )}
        </div>

        <div className="flex sm:flex-col items-center gap-1 sm:items-end shrink-0">
          <span className="text-yellow-400">
            ⭐ {vote_average ? Number(vote_average).toFixed(1) : "N/A"}
          </span>
        </div>
      </div>
    </div>
  );
};

const Credits = ({ firstThreeCast, firstThreeCrew }) => {
  if (firstThreeCast.length === 0 && firstThreeCrew.length === 0) {
    return null;
  }

  return (
    <div className="w-[93%] mx-auto mt-12 mb-8">
      <div className="mb-7">
        <span className="text-[#e50924] text-xs font-bold tracking-[2.5px] uppercase">
          Faces of the Story
        </span>

        <section className="flex flex-row justify-between items-end gap-3">
          <h2 className="mt-2 font-serif text-3xl font-medium">Cast & Crew</h2>

          <Link
            to="credits"
            className="shrink-0 text-gray-500 uppercase text-[9px] tracking-[1.2px] border-b border-gray-300 pb-1.5 font-bold transition-colors duration-200 hover:text-[#e50924] hover:border-[#e50924] active:text-[#e50924] active:border-[#e50924]"
          >
            View Full Cast and Crew →
          </Link>
        </section>
      </div>

      <div className="flex flex-wrap justify-center gap-x-4 gap-y-8">
        {firstThreeCast?.map((person) => (
          <div
            key={person.credit_id || person.id}
            className="w-[42%] sm:w-[25%] md:w-[16%] lg:w-[13%]"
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

        {firstThreeCrew?.map((person) => (
          <div
            key={person.credit_id || person.id}
            className="w-[42%] sm:w-[25%] md:w-[16%] lg:w-[13%]"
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
  );
};

const VISIBLE_EPISODES = 3;

const Season = () => {
  const {
    seriesID,
    seasonDetails,
    loading,
    air_date,
    episodes,
    overview,
    poster,
    vote_average,
    cast,
    crew,
    trailerLink,
    backdrops,
    posters,
    logos,
    videos,
  } = useSeriesSeasonDetails();

  const { name } = useSeriesDetails();

  const listRef = useRef(null);
  const [listMaxHeight, setListMaxHeight] = useState(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const update = () => {
      const items = list.children;

      if (items.length <= VISIBLE_EPISODES) {
        setListMaxHeight(undefined);
        return;
      }

      const last = items[VISIBLE_EPISODES - 1];
      setListMaxHeight(last.offsetTop + last.offsetHeight);
    };

    update();

    const observer = new ResizeObserver(update);
    Array.from(list.children).forEach((child) => observer.observe(child));

    return () => observer.disconnect();
  }, [loading, episodes]);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="pb-12">
      <div className="w-[93%] mx-auto">
        <Link
          to={`/series/${seriesID}`}
          className="inline-flex items-center mt-8 uppercase text-[10px] tracking-[1.2px] text-gray-500 border-b border-white/10 pb-2 font-bold transition-colors duration-200 hover:text-[#e50924] hover:border-[#e50924] active:text-[#e50924] active:border-[#e50924]"
        >
          ← Back to {name}
        </Link>
      </div>

      {/* Season Information */}
      <div className="w-[93%] mx-auto my-10 flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
        <section className="w-full md:w-[28%] lg:w-[24%] shrink-0 flex flex-col items-center">
          <div className="w-[65%] sm:w-[45%] md:w-full overflow-hidden rounded-2xl border border-white/10 shadow-xl shadow-black/20">
            <img
              src={poster || "/placeholderImg.avif"}
              alt={seasonDetails?.name}
              className="w-full aspect-2/3 object-cover"
            />
          </div>

          <div className="mt-5 text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-[#e50924]">
              {name}
            </p>

            <h1 className="text-2xl md:text-3xl font-bold ">
              {seasonDetails?.name}
            </h1>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-3 text-xs">
            <span className="rounded-full bg-white/5 px-4 py-2 text-gray-500">
              {formatDate(air_date)}
            </span>

            <span className="rounded-full bg-yellow-400/10 px-4 py-2 font-bold text-yellow-400">
              ⭐ {vote_average ? Number(vote_average).toFixed(1) : "N/A"}
            </span>
          </div>

          {overview && (
            <div className="mt-5 w-full rounded-xl bg-white/3 p-4">
              <ShowMoreText
                className="text-center text-sm leading-7 text-gray-500"
                text={overview}
              />
            </div>
          )}

          {trailerLink && (
            <Modal>
              <Button className="mt-6 py-4 px-5 w-full max-w-60 bg-[#e50924]  text-xs font-semibold uppercase rounded-xl cursor-pointer flex justify-center gap-3 items-center transition-all duration-200 hover:shadow-[0px_0px_17px_2px_#eb3c3c] hover:-translate-y-1 active:shadow-[0px_0px_17px_2px_#eb3c3c] active:-translate-y-1">
                <PlayIcon fill="white" className="w-5 h-5" />
                Watch Trailer
              </Button>

              <Modal.Backdrop>
                <Modal.Container size="cover">
                  <Modal.Dialog className="bg-[#000000e6] flex justify-center items-center rounded-none">
                    <Modal.CloseTrigger />
                    <IframeWithLoading
                      src={trailerLink}
                      className="md:w-full h-62.5 md:h-full"
                    />
                  </Modal.Dialog>
                </Modal.Container>
              </Modal.Backdrop>
            </Modal>
          )}
        </section>

        {/* Episodes */}
        <section className="min-w-0 flex-1 w-full">
          <div className="mb-6 flex items-end justify-between gap-3">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-[#e50924]">
                Episode Guide
              </p>

              <h2 className="text-2xl md:text-3xl font-bold ">Episodes</h2>
            </div>

            <span className="rounded-full bg-white/5 px-4 py-2 text-xs font-bold text-gray-500">
              {episodes?.length || 0} Episodes
            </span>
          </div>

          <div
            ref={listRef}
            style={{ maxHeight: listMaxHeight }}
            className="flex flex-col gap-y-3 overflow-y-auto pr-2"
          >
            {episodes?.map((episode) => (
              <Episode key={episode.id} episode={episode} />
            ))}
          </div>
        </section>
      </div>

      <Credits
        firstThreeCast={cast.slice(0, 3)}
        firstThreeCrew={crew.slice(0, 3)}
      />

      <Media
        backdrops={backdrops}
        posters={posters}
        logos={logos}
        videos={videos}
      />
    </div>
  );
};

export default Season;
