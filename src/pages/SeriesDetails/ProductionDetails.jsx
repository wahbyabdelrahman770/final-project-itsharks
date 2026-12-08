import { useSeriesDetails } from "../../contexts/Series/SeriesDetailsProvider";
import { useTheme } from "../../contexts/ThemeProvider";

const ProductionDetails = () => {
  const {
    seriesDetails,
    formattedFirstAirDate,
    formattedLastAirDate,
    language,
    production_companies,
  } = useSeriesDetails();

  const { theme } = useTheme();
  const isDark = theme === "dark";

  const titleClass = `tracking-[1.2px] text-[10px] font-bold uppercase ${isDark ? "text-gray-400" : "text-gray-500"
    }`;

  const dataClass = `text-[13px] font-semibold mt-1 ${isDark ? "text-white" : "text-[#111216]"
    }`;

  const divClass = `w-full pb-3 flex flex-col justify-start border-b ${isDark ? "border-white/10" : "border-black/10"
    }`;

  const pillClass = `rounded-lg border px-2.5 py-1 text-[12px] font-semibold ${isDark
    ? "border-white/10 bg-white/[0.04] text-gray-200"
    : "border-black/10 bg-[#f8f9fb] text-[#111216]"
    }`;

  return (
    <div
      className={`w-[94%] mx-auto mt-12 mb-4 rounded-2xl border p-6 sm:p-10 md:p-12 transition-colors ${isDark
        ? "border-white/10 bg-[#131419] text-white shadow-[0_18px_45px_rgba(0,0,0,0.35)]"
        : "border-black/10 bg-white text-[#111216] shadow-[0_12px_32px_rgba(17,18,22,0.06)]"
        }`}
    >
      <div className="flex flex-col md:grid md:grid-cols-[1fr_2fr] md:items-start md:gap-8">
        <section className="w-full">
          <div className="flex items-center gap-2.5">
            <span className="h-0.5 w-6 bg-[#e50924]" />
            <p className="text-[#e50924] uppercase text-[11px] font-bold tracking-[2px]">
              Production Details
            </p>
          </div>
          <h1
            className={`mt-5 font-serif text-3xl sm:text-4xl font-semibold ${isDark ? "text-white" : "text-[#111216]"
              }`}
          >
            Series Information
          </h1>
          <p
            className={`mt-3 max-w-xs text-xs leading-6 ${isDark ? "text-gray-400" : "text-gray-600"
              }`}
          >
            Key broadcast dates, season totals, and production specs.
          </p>
        </section>

        <div
          className={`w-full mt-6 md:mt-0 rounded-xl border p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 ${isDark
            ? "border-white/10 bg-[#181920]/80"
            : "border-black/10 bg-[#f8f9fb]"
            }`}
        >
          <section className="w-full space-y-5">
            <div className={divClass}>
              <span className={titleClass}>First Air Date</span>
              <p className={dataClass}>{formattedFirstAirDate}</p>
            </div>

            <div className={divClass}>
              <span className={titleClass}>Created By</span>
              <p className={dataClass}>{seriesDetails?.created_by?.[0]?.name}</p>
            </div>

            <div className={divClass}>
              <span className={titleClass}>Seasons</span>
              <p className={dataClass}>{seriesDetails?.number_of_seasons}</p>
            </div>

            <div className={divClass}>
              <span className={titleClass}>Countries</span>
              <div className="mt-1.5 flex flex-row justify-start items-center flex-wrap gap-2">
                {seriesDetails?.production_countries
                  ? seriesDetails.production_countries.map((country) => (
                    <span key={country.name} className={pillClass}>
                      {country.name}
                    </span>
                  ))
                  : null}
              </div>
            </div>
          </section>

          <section className="w-full space-y-5">
            <div className={divClass}>
              <span className={titleClass}>Last Air Date</span>
              <p className={dataClass}>{formattedLastAirDate}</p>
            </div>

            <div className={divClass}>
              <span className={titleClass}>Status</span>
              <p className={dataClass}>{seriesDetails?.status}</p>
            </div>

            <div className={divClass}>
              <span className={titleClass}>Episodes</span>
              <p className={dataClass}>{seriesDetails?.number_of_episodes}</p>
            </div>

            <div className={divClass}>
              <span className={titleClass}>Language</span>
              <p className={dataClass}>{language}</p>
            </div>
          </section>
        </div>
      </div>

      <div
        className={`mt-10 pt-6 border-t flex flex-col md:flex-row md:items-center justify-start gap-4 md:gap-x-7 ${isDark ? "border-white/10" : "border-black/10"
          }`}
      >
        <span className={`${titleClass} w-full md:w-32 shrink-0`}>
          Produced By
        </span>

        <div className="flex flex-row justify-start items-center flex-wrap gap-2.5 sm:gap-3">
          {production_companies &&
            production_companies.map((company) => (
              <span
                key={company.name}
                className={`rounded-lg border px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-wide ${isDark
                  ? "border-white/10 bg-[#181920] text-gray-200"
                  : "border-black/10 bg-[#f8f9fb] text-[#111216]"
                  }`}
              >
                {company.name}
              </span>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ProductionDetails;