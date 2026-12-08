import { Link } from "react-router-dom";
import { BsArrowsFullscreen } from "react-icons/bs";
import { Modal, Button } from "@heroui/react";
import {
  IframeWithLoading,
  ImageWithLoading,
} from "../Movie-And-Series-Media-Page-Components/MovieAndSeriesMediaComponents";
import { useTheme } from "../../contexts/ThemeProvider";

const Media = ({ backdrops, posters, videos }) => {
  const { theme } = useTheme();
  const first3Videos = videos.slice(0, 3);
  const shownMedia =
    backdrops.length !== 0
      ? backdrops.slice(0, 3)
      : posters.length !== 0
        ? posters.slice(0, 2)
        : null;

  const mediaCardClasses = `group relative overflow-hidden rounded-2xl bg-gray-900 transition-colors duration-300 ${theme === "light"
    ? "border border-gray-300/90 hover:border-red-500/70 active:border-red-500/70"
    : "border-0"
    }`;

  const fullscreenBtnClasses =
    "absolute bottom-3 right-3 z-10 flex size-10 min-w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/65 p-0 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-red-500 hover:bg-red-600 active:scale-110 active:border-red-500 active:bg-red-600";

  return (
    <div className="mx-auto mb-12 w-[93%]">
      {/* Media Gallery Header */}
      <div className="mb-5 flex flex-col">
        <span className="text-[0.8rem] font-bold uppercase tracking-[2px] text-[#e50924]">
          Behind the frame
        </span>
        <section className="flex flex-row items-end justify-between">
          <p className="mt-2 font-serif text-[1.9rem] font-medium">
            Media Gallery
          </p>
          <Link
            to="media"
            className={`border-b pb-1.5 text-[10px] font-bold uppercase tracking-[1.2px] transition-colors duration-200 hover:border-b-[#e50924] hover:text-[#e50924] active:border-b-[#e50924] active:text-[#e50924] ${theme === "light" ? "border-b-gray-300" : "border-b-[#ffffff1a]"
              }`}
          >
            View All Media →
          </Link>
        </section>
      </div>

      {/* Media Grid */}
      {shownMedia && (
        <div className="mb-10 flex w-full flex-col gap-3 md:flex-row">
          {/* Main Large Image */}
          <div
            className={`mx-auto max-w-full md:max-w-2/3 ${mediaCardClasses}`}
          >
            <ImageWithLoading
              src={`https://media.themoviedb.org/t/p/original${shownMedia[0]?.file_path}`}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 group-active:scale-105"
              alt=""
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-black/60 via-black/15 to-transparent" />
            <Modal>
              <Button className={fullscreenBtnClasses}>
                <BsArrowsFullscreen className="text-sm" />
              </Button>
              <Modal.Backdrop>
                <Modal.Container size="cover">
                  <Modal.Dialog className="flex items-center justify-center rounded-none bg-[#000000e6]">
                    <Modal.CloseTrigger />
                    <ImageWithLoading
                      src={`https://media.themoviedb.org/t/p/original${shownMedia[0]?.file_path}`}
                      className="max-h-[85vh] w-full rounded-xl object-contain md:w-3/4"
                      alt=""
                    />
                  </Modal.Dialog>
                </Modal.Container>
              </Modal.Backdrop>
            </Modal>
          </div>

          {/* Side Stacked Images */}
          <div className="flex w-full flex-col gap-3 md:w-1/3">
            {shownMedia[1] && (
              <div className={`mx-auto w-full ${mediaCardClasses}`}>
                <ImageWithLoading
                  src={`https://media.themoviedb.org/t/p/original${shownMedia[1]?.file_path}`}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 group-active:scale-105"
                  alt=""
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-black/60 via-black/15 to-transparent" />
                <Modal>
                  <Button className={fullscreenBtnClasses}>
                    <BsArrowsFullscreen className="text-sm" />
                  </Button>
                  <Modal.Backdrop>
                    <Modal.Container size="cover">
                      <Modal.Dialog className="flex items-center justify-center rounded-none bg-[#000000e6]">
                        <Modal.CloseTrigger />
                        <ImageWithLoading
                          src={`https://media.themoviedb.org/t/p/original${shownMedia[1]?.file_path}`}
                          className="max-h-[85vh] w-full rounded-xl object-contain md:w-3/4"
                          alt=""
                        />
                      </Modal.Dialog>
                    </Modal.Container>
                  </Modal.Backdrop>
                </Modal>
              </div>
            )}

            {shownMedia[2] && (
              <div className={`mx-auto w-full ${mediaCardClasses}`}>
                <ImageWithLoading
                  src={`https://media.themoviedb.org/t/p/original${shownMedia[2]?.file_path}`}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 group-active:scale-105"
                  alt=""
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-black/60 via-black/15 to-transparent" />
                <Modal>
                  <Button className={fullscreenBtnClasses}>
                    <BsArrowsFullscreen className="text-sm" />
                  </Button>
                  <Modal.Backdrop>
                    <Modal.Container size="cover">
                      <Modal.Dialog className="flex items-center justify-center rounded-none bg-[#000000e6]">
                        <Modal.CloseTrigger />
                        <ImageWithLoading
                          src={`https://media.themoviedb.org/t/p/original${shownMedia[2]?.file_path}`}
                          className="max-h-[85vh] w-full rounded-xl object-contain md:w-3/4"
                          alt=""
                        />
                      </Modal.Dialog>
                    </Modal.Container>
                  </Modal.Backdrop>
                </Modal>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Videos & Trailers Section */}
      {videos.length != 0 && (
        <div className="mb-5 flex flex-col">
          <span className="text-[0.8rem] font-bold uppercase tracking-[2px] text-[#e50924]">
            Press Play
          </span>
          <section className="flex flex-row items-end justify-between">
            <p className="mt-2 font-serif text-[1.9rem] font-medium">
              Videos & Trailers
            </p>
            <Link
              to="media"
              className={`border-b pb-1.5 text-[10px] font-bold uppercase tracking-[1.2px] transition-colors duration-200 hover:border-b-[#e50924] hover:text-[#e50924] active:border-b-[#e50924] active:text-[#e50924] ${theme === "light" ? "border-b-gray-300" : "border-b-[#ffffff1a]"
                }`}
            >
              View All Media →
            </Link>
          </section>
        </div>
      )}

      {/* Videos Grid */}
      <div className="mt-3 flex flex-col items-center gap-4 md:flex-row">
        {first3Videos.map((video) => (
          <div
            key={video.name}
            className={`h-62.5 w-[95%] overflow-hidden rounded-2xl bg-gray-900 transition-colors duration-300 md:w-1/3 ${theme === "light"
              ? "border border-gray-300/90 hover:border-red-500/70 active:border-red-500/70"
              : "border-0"
              }`}
          >
            <IframeWithLoading
              src={`https://www.youtube.com/embed/${video.key}`}
              title={video.name}
              className="h-full w-full"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Media;
