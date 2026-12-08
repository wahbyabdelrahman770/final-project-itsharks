import { FiUser, FiMail } from "react-icons/fi";
import { useFavorites } from "../../contexts/favorites/FavContext";
import { useAuth } from "../../contexts/Auth/AuthContext";
import MovieCard from "../../components/MovieCard";
import SeriesCard from "../../components/SeriesCard";
import { useTheme } from "../../contexts/ThemeProvider";

const Profile = () => {
  const { favoriteMovies, favoriteSeries } = useFavorites();
  const { user } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      className={`min-h-screen px-5 py-16 transition-colors md:px-10 ${isDark ? "bg-[#090a0e] text-white" : "bg-[#f8f9fb] text-[#111216]"
        }`}
    >
      <div className="mx-auto max-w-325">
        {/* Page Heading */}
        <div className="mb-12">
          <p className="mb-4 text-xs font-bold uppercase tracking-[5px] text-red-500">
            Your Personal Space
          </p>

          <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
            My Profile<span className="text-red-600">.</span>
          </h1>

          <p
            className={`mt-4 max-w-xl ${isDark ? "text-gray-400" : "text-gray-600"
              }`}
          >
            Manage your personal information and explore your favorite cinematic
            stories.
          </p>
        </div>

        {/* User Information */}
        <div
          className={`mb-12 rounded-2xl border p-6 transition-colors md:p-10 ${isDark
            ? "border-white/10 bg-[#131419] shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
            : "border-black/10 bg-white shadow-[0_14px_35px_rgba(17,18,22,0.06)]"
            }`}
        >
          <div className="flex flex-col gap-7 md:flex-row md:items-center">
            {/* Avatar */}
            <div
              className={`flex h-28 w-28 shrink-0 items-center justify-center rounded-full border ${isDark
                ? "border-red-500/30 bg-red-600/10"
                : "border-red-500/25 bg-red-600/10"
                }`}
            >
              <FiUser className="text-red-500" size={55} />
            </div>

            {/* User Name */}
            <div className="flex-1">
              <p
                className={`mb-2 text-xs uppercase tracking-widest ${isDark ? "text-gray-500" : "text-gray-500"
                  }`}
              >
                Welcome Back
              </p>

              <h2 className="text-3xl font-bold md:text-4xl">{user?.name}</h2>

              <p
                className={`mt-2 ${isDark ? "text-gray-400" : "text-gray-600"
                  }`}
              >
                A passionate movie enthusiast who loves discovering
                unforgettable stories.
              </p>
            </div>
          </div>

          <div
            className={`my-8 h-px ${isDark ? "bg-white/10" : "bg-black/10"}`}
          />

          {/* Personal Details */}
          <div className="grid grid-cols-1 gap-6 justify-items-start sm:grid-cols-3 sm:justify-items-center">
            <div className="flex items-center gap-4">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl border text-red-500 ${isDark
                  ? "border-white/10 bg-white/5"
                  : "border-black/10 bg-[#f8f9fb]"
                  }`}
              >
                <FiUser size={20} />
              </div>

              <div>
                <p className="mb-1 text-xs text-gray-500">Name</p>
                <p className="font-medium">{user?.name}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl border text-red-500 ${isDark
                  ? "border-white/10 bg-white/5"
                  : "border-black/10 bg-[#f8f9fb]"
                  }`}
              >
                <FiMail size={20} />
              </div>

              <div>
                <p className="mb-1 text-xs text-gray-500">Email Address</p>
                <p className="text-sm font-medium">{user?.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl border text-red-500 ${isDark
                  ? "border-white/10 bg-white/5"
                  : "border-black/10 bg-[#f8f9fb]"
                  }`}
              >
                <FiUser size={20} />
              </div>

              <div>
                <p className="mb-1 text-xs text-gray-500">Gender</p>
                <p className="font-medium">{user?.gender}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Favorite Movies */}
        <div>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-red-500">
                Your Collection
              </p>

              <h2 className="text-3xl font-bold md:text-4xl">
                Favorite Movies<span className="text-red-600">.</span>
              </h2>

              <p
                className={`mt-2 ${isDark ? "text-gray-500" : "text-gray-600"
                  }`}
              >
                The movies you love the most.
              </p>
            </div>
          </div>

          {favoriteMovies?.length > 0 ? (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
              {favoriteMovies.map((fav) => (
                <MovieCard movie={fav} key={fav.id} />
              ))}
            </div>
          ) : (
            <div
              className={`rounded-2xl border p-8 text-center text-sm ${isDark
                ? "border-white/10 bg-[#131419] text-gray-400"
                : "border-black/10 bg-white text-gray-600"
                }`}
            >
              No favorite movies yet.
            </div>
          )}
        </div>

        {/* Favorite Series */}
        <div>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 pt-20">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-red-500">
                Your Collection
              </p>

              <h2 className="text-3xl font-bold md:text-4xl">
                Favorite Series<span className="text-red-600">.</span>
              </h2>

              <p
                className={`mt-2 ${isDark ? "text-gray-500" : "text-gray-600"
                  }`}
              >
                The series you love the most.
              </p>
            </div>
          </div>

          {favoriteSeries?.length > 0 ? (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
              {favoriteSeries.map((fav) => (
                <SeriesCard series={fav} key={fav.id} />
              ))}
            </div>
          ) : (
            <div
              className={`rounded-2xl border p-8 text-center text-sm ${isDark
                ? "border-white/10 bg-[#131419] text-gray-400"
                : "border-black/10 bg-white text-gray-600"
                }`}
            >
              No favorite series yet.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Profile;