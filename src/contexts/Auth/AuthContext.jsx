import React, { createContext, useContext, useState } from "react";

export const Auth = createContext({});

const AuthContext = ({ children }) => {
  const [favouriteMovies, setFavouriteMovies] = useState(() => {
    const savedFav = localStorage.getItem("saveMovies");

    return savedFav ? JSON.parse(savedFav) : [];
  });
  const [favouriteSeries, setFavouriteSeries] = useState(() => {
    const savedFav = localStorage.getItem("saveSeries");

    return savedFav ? JSON.parse(savedFav) : [];
  });

  const token = import.meta.env.VITE_TOKEN;

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  };

  const movieFavBtn = async (id) => {
    try {
      const apiLink = `https://api.themoviedb.org/3/movie/${id}`;
      const req = await fetch(apiLink, options);
      const res = await req.json();

      let findFav = favouriteMovies.some((f) => f.id === id);
      if (!findFav) {
        const newFav = [...favouriteMovies, res];
        setFavouriteMovies(newFav);
        localStorage.setItem("saveMovies", JSON.stringify(newFav));
      }
    } catch (err) {
      console.log(err.message);
    }
  };

  const removeMovieBtn = (id) => {
    const del = favouriteMovies.filter((f) => f.id !== id);
    setFavouriteMovies(del);
    localStorage.setItem("saveMovies", JSON.stringify(del));
  };

  const seriesFavBtn = async (id) => {
    try {
      const apiLink = `https://api.themoviedb.org/3/tv/${id}`;
      const req = await fetch(apiLink, options);
      const res = await req.json();

      let findFav = favouriteSeries.some((f) => f.id === id);
      if (!findFav) {
        const newFav = [...favouriteSeries, res];
        setFavouriteSeries(newFav);
        localStorage.setItem("saveSeries", JSON.stringify(newFav));
      }
    } catch (err) {
      console.log(err.message);
    }
  };

  const removeSeriesBtn = (id) => {
    const del = favouriteSeries.filter((f) => f.id !== id);
    setFavouriteSeries(del);
    localStorage.setItem("saveSeries", JSON.stringify(del));
  };

  return (
    <Auth.Provider
      value={{
        movieFavBtn,
        seriesFavBtn,
        favouriteMovies,
        favouriteSeries,
        removeMovieBtn,
        removeSeriesBtn,
      }}
    >
      {children}
    </Auth.Provider>
  );
};

export default AuthContext;

export const useAuth = () => useContext(Auth);
