import { useState, useRef, useLayoutEffect } from "react";
import { Link } from "react-router-dom";
import Loading from "../../components/Loading";
import { useSeriesDetails } from "../../contexts/Series/SeriesDetailsProvider";
import formatDate from "../../utils/dateFormatter";
import { useSeriesSeasonDetails } from "../../contexts/Series/SeriesSeasonProvider";
import { useTheme } from "../../contexts/ThemeProvider";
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
          className="mt-1 cursor-pointer text-xs font-semibold text-red-500 transition-colors hover:text-red-400 hover:underline active:text-red-400 active:underline"
        >
          {isExpanded ? "Show less" : "Show more"}
        </button>
      )}
    </div>
  );
}

const Episode = ({
  episode: {
    air_date,
    episode_number,
    name,
    overview,
    runtime,
    still_path,
    vote_average,
  },
  isDark,
}) => {
  const imgPath = still_path
    ? `https://media.themoviedb.org/t/p/original${still_path}`
    : "/placeholderImg.avif";

  return (
    <div
      className={`w-full rounded-2xl border p-3 sm:p-4 transition-colors duration-300 hover:border-red-500/40 active:border-red-500/40 ${isDark
        ? "border-white/10 bg-[#181920]"
        : "border-black/10 bg-white shadow-xs"
        }`}
    >
      <div className="flex flex-col sm:flex-row gap-4">
        <img
          className={`w-full sm:w-44 aspect-video sm:aspect-4/3 rounded-xl border object-cover ${isDark ? "border-white/10" : "border-black/10"
            }`}
          src={imgPath}
          alt={name}
          loading="lazy"
        />

        <div className="min-w-0 flex-1">
          <p
            className={`mb-2 text-base sm:text-lg font-bold ${isDark ? "text-white" : "text-[#111216]"
              }`}
          >
            <span className="mr-1.5 text-[#e50924]">{episode_number}.</span>
            {name}
          </p>

          <p
            className={`mb-3 text-xs ${isDark ? "text-gray-500" : "text-gray-600"
              }`}
          >
            {formatDate(air_date)} <span className="mx-1">•</span>
            {runtime ? `${runtime} min` : "Runtime unavailable"}
          </p>

          {overview && (
            <ShowMoreText
              text={overview}
              className={`text-sm leading-6 ${isDark ? "text-gray-400" : "text-gray-600"
                }`}
            />
          )}
        </div>

        <div className="flex sm:flex-col items-center gap-1 sm:items-end shrink-0">
          <span
            className={`rounded-full border px-2.5 py-1 text-xs font-bold ${isDark
              ? "border-yellow-400/20 bg-yellow-400/10 text-yellow-400"
              : "border-amber-500/25 bg-amber-500/10 text-amber-700"
              }`}
          >
            ⭐ {vote_average ? Number(vote_average).toFixed(1) : "N/A"}
          </span>
        </div>
      </div>
    </div>
  );
};

const Credits = ({ firstThreeCast, firstThreeCrew, isDark }) => {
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
          <h2
            className={`mt-2 font-serif text-3xl font-medium ${isDark ? "text-white" : "text-[#111216]"
              }`}
          >
            Cast & Crew
          </h2>

          <Link
            to="credits"
            className={`shrink-0 uppercase text-[9px] tracking-[1.2px] border-b pb-1.5 font-bold transition-colors duration-200 hover:text-[#e50924] hover:border-[#e50924] active:text-[#e50924] active:border-[#e50924] ${isDark
              ? "text-gray-400 border-white/15"
              : "text-gray-600 border-black/15"
              }`}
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
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const listRef = useRef(null);
  const [listMaxHeight, setListMaxHeight] = useState(undefined);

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

  const hasMoreEpisodes = (episodes?.length || 0) > VISIBLE_EPISODES;

  return (
    <div
      className={`pb-12 transition-colors ${isDark ? "bg-[#090a0e] text-white" : "bg-[#f8f9fb] text-[#111216]"
        }`}
    >
      <div className="w-[93%] mx-auto">
        <Link
          to={`/series/${seriesID}`}
          className={`inline-flex items-center mt-8 uppercase text-[10px] tracking-[1.2px] border-b pb-2 font-bold transition-colors duration-200 hover:text-[#e50924] hover:border-[#e50924] active:text-[#e50924] active:border-[#e50924] ${isDark
            ? "text-gray-400 border-white/10"
            : "text-gray-600 border-black/10"
            }`}
        >
          ← Back to {name}
        </Link>
      </div>

      {/* Season Information */}
      <div className="w-[93%] mx-auto my-10 flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
        <section className="w-full md:w-[28%] lg:w-[24%] shrink-0 flex flex-col items-center">
          <div
            className={`w-[65%] sm:w-[45%] md:w-full overflow-hidden rounded-2xl border ${isDark
              ? "border-white/10 shadow-xl shadow-black/20"
              : "border-black/10 shadow-lg shadow-black/10"
              }`}
          >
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

            <h1 className="text-2xl md:text-3xl font-bold">
              {seasonDetails?.name}
            </h1>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-3 text-xs">
            <span
              className={`rounded-full border px-4 py-2 ${isDark
                ? "border-white/10 bg-white/5 text-gray-400"
                : "border-black/10 bg-white text-gray-700"
                }`}
            >
              {formatDate(air_date)}
            </span>

            <span
              className={`rounded-full border px-4 py-2 font-bold ${isDark
                ? "border-yellow-400/20 bg-yellow-400/10 text-yellow-400"
                : "border-amber-500/25 bg-amber-500/10 text-amber-700"
                }`}
            >
              ⭐ {vote_average ? Number(vote_average).toFixed(1) : "N/A"}
            </span>
          </div>

          {overview && (
            <div
              className={`mt-5 w-full rounded-xl border p-4 ${isDark
                ? "border-white/10 bg-white/3"
                : "border-black/10 bg-white"
                }`}
            >
              <ShowMoreText
                className={`text-center text-sm leading-7 ${isDark ? "text-gray-400" : "text-gray-600"
                  }`}
                text={overview}
              />
            </div>
          )}

          {trailerLink && (
            <Modal>
              <Button className="mt-6 py-4 px-5 w-full max-w-60 bg-[#e50924] text-white text-xs font-semibold uppercase rounded-xl cursor-pointer flex justify-center gap-3 items-center transition-all duration-200 hover:shadow-[0px_0px_17px_2px_#eb3c3c] hover:-translate-y-1 active:shadow-[0px_0px_17px_2px_#eb3c3c] active:-translate-y-1">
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

              <h2 className="text-2xl md:text-3xl font-bold">Episodes</h2>
            </div>

            <span
              className={`rounded-full border px-4 py-2 text-xs font-bold ${isDark
                ? "border-white/10 bg-white/5 text-gray-400"
                : "border-black/10 bg-white text-gray-700"
                }`}
            >
              {episodes?.length || 0} Episodes
            </span>
          </div>

          <div
            className={`relative rounded-2xl border p-3 sm:p-4 transition-colors ${isDark
              ? "border-white/10 bg-[#131419]/80 shadow-lg shadow-black/25"
              : "border-black/10 bg-[#eef0f4] shadow-sm"
              }`}
          >
            <div
              ref={listRef}
              style={{ maxHeight: listMaxHeight }}
              className="flex flex-col gap-y-3 overflow-y-auto pr-1.5"
            >
              {episodes?.map((episode) => (
                <Episode key={episode.id} episode={episode} isDark={isDark} />
              ))}
            </div>

            {hasMoreEpisodes && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-3 bottom-3 h-10 rounded-b-xl bg-linear-to-t to-transparent sm:inset-x-4 sm:bottom-4 ${isDark
                  ? "from-[#131419] via-[#131419]/75"
                  : "from-[#eef0f4] via-[#eef0f4]/80"
                  }`}
              />
            )}
          </div>
        </section>
      </div>

      <Credits
        firstThreeCast={cast.slice(0, 3)}
        firstThreeCrew={crew.slice(0, 3)}
        isDark={isDark}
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