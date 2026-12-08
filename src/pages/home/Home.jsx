import PopularSeries from "../../components/home/PopularSeries";
import HeroCarousel from "./../../components/home/HeroCarousel";
import PopularMovies from "./../../components/home/PopularMovies";
import ExploreGenres from "./../../components/home/ExploreByGenres";
import TrendMovie from "./../../components/home/TrendMovie";

const Home = () => {
  return (
    <div>
      <HeroCarousel />
      <TrendMovie />
      <PopularMovies />
      <PopularSeries />
      <ExploreGenres />
    </div>
  );
};

export default Home;
