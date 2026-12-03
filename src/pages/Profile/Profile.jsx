import { FiUser, FiMail, FiPhone } from "react-icons/fi";
import FavMovieCard from "../../components/FavMovieCard";
import FavSeriesCard from "../../components/FavSeriesCard";
import { useFavorites } from "../../contexts/favorites/FavContext";

const Profile = () => {
  const { favouriteMovies, favouriteSeries } = useFavorites();

  return (
    <section className="min-h-screen px-5 md:px-10 py-16">
      <div className="max-w-325 mx-auto">
        {/* Page Heading */}
        <div className="mb-12">
          <p className="text-red-500 uppercase tracking-[5px] text-xs font-bold mb-4">
            Your Personal Space
          </p>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            My Profile<span className="text-red-600">.</span>
          </h1>

          <p className="text-gray-400 mt-4 max-w-xl">
            Manage your personal information and explore your favorite cinematic
            stories.
          </p>
        </div>

        {/* User Information */}
        <div className=" border border-white/10 rounded-2xl p-6 md:p-10 mb-12">
          <div className="flex flex-col md:flex-row md:items-center gap-7">
            {/* Avatar */}
            <div className="w-28 h-28 rounded-full bg-red-600/10 border border-red-500/30 flex items-center justify-center shrink-0">
              <FiUser className="text-red-500" size={55} />
            </div>

            {/* User Name */}
            <div className="flex-1">
              <p className="text-gray-500 uppercase tracking-widest text-xs mb-2">
                Welcome Back
              </p>

              <h2 className="text-3xl md:text-4xl font-bold">Ahmed Mohamed</h2>

              <p className="text-gray-400 mt-2">
                A passionate movie enthusiast who loves discovering
                unforgettable stories.
              </p>
            </div>

            {/* Edit Button */}
            {/* <button className="flex items-center justify-center gap-2 px-5 py-3 border border-white/20 rounded-xl hover:bg-white/10 transition">
              <FiEdit2 size={16} />
              Edit Profile
            </button> */}
          </div>

          <div className="h-px bg-white/10 my-8" />

          {/* Personal Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center text-red-500">
                <FiUser size={20} />
              </div>

              <div>
                <p className="text-gray-500 text-xs mb-1">Full Name</p>
                <p className="font-medium">Ahmed Mohamed</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center text-red-500">
                <FiMail size={20} />
              </div>

              <div>
                <p className="text-gray-500 text-xs mb-1">Email Address</p>
                <p className="font-medium text-sm">ahmed@example.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center text-red-500">
                <FiPhone size={20} />
              </div>

              <div>
                <p className="text-gray-500 text-xs mb-1">Phone Number</p>
                <p className="font-medium">+20 100 123 4567</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center text-red-500">
                <FiUser size={20} />
              </div>

              <div>
                <p className="text-gray-500 text-xs mb-1">Gender</p>
                <p className="font-medium">Male</p>
              </div>
            </div>
          </div>
        </div>

        {/* Favorite Movies */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-red-500 uppercase tracking-[4px] text-xs font-bold mb-3">
                Your Collection
              </p>

              <h2 className="text-3xl md:text-4xl font-bold">
                Favorite Movies<span className="text-red-600">.</span>
              </h2>

              <p className="text-gray-500 mt-2">
                The movies you love the most.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {favouriteMovies.map((fav) => {
              return <FavMovieCard fav={fav} key={fav.id} />;
            })}
          </div>
        </div>

        {/* Favorite Series */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8 pt-20">
            <div>
              <p className="text-red-500 uppercase tracking-[4px] text-xs font-bold mb-3">
                Your Collection
              </p>

              <h2 className="text-3xl md:text-4xl font-bold">
                Favorite Series<span className="text-red-600">.</span>
              </h2>

              <p className="text-gray-500 mt-2">
                The series you love the most.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {favouriteSeries.map((fav) => {
              return <FavSeriesCard fav={fav} key={fav.id} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
