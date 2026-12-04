import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "../Auth/AuthContext";

export const FavContext = createContext({});

const STORAGE_KEY = "favorites";
const TMDB_OPTIONS = {
    method: "GET",
    headers: {
        accept: "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_TOKEN}`,
    },
};

const readStorage = () => {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
        return {};
    }
};

const fetchDetails = (type, ids) =>
    Promise.all(
        ids.map(async (id) => {
            try {
                const res = await fetch(`https://api.themoviedb.org/3/${type}/${id}`, TMDB_OPTIONS);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return await res.json();
            } catch (e) {
                console.error(`Failed to fetch ${type} ${id}`, e);
                return null;
            }
        })
    ).then(results => results.filter(Boolean));

const FavoritesProvider = ({ children }) => {
    const { user } = useAuth();
    const userID = user?.id;

    const [favoriteMoviesIDs, setFavoriteMoviesIDs] = useState([]);
    const [favoriteSeriesIDs, setFavoriteSeriesIDs] = useState([]);
    const [favoriteMovies, setFavoriteMovies] = useState([]);
    const [favoriteSeries, setFavoriteSeries] = useState([]);
    const [loaded, setLoaded] = useState(false); // prevents overwriting storage before it's read

    // Load this user's favorites from localStorage
    useEffect(() => {
        setLoaded(false);
        if (userID) {
            const saved = readStorage()[userID] || { movies: [], series: [] };
            setFavoriteMoviesIDs(saved.movies || []);
            setFavoriteSeriesIDs(saved.series || []);
            setLoaded(true);
        } else {
            setFavoriteMoviesIDs([]);
            setFavoriteSeriesIDs([]);
        }
    }, [userID]);

    // Persist whenever the IDs change
    useEffect(() => {
        if (!userID || !loaded) return;
        const all = readStorage();
        all[userID] = { movies: favoriteMoviesIDs, series: favoriteSeriesIDs };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    }, [favoriteMoviesIDs, favoriteSeriesIDs, userID, loaded]);

    // Fetch movie details whenever the IDs change
    useEffect(() => {
        let cancelled = false;
        fetchDetails("movie", favoriteMoviesIDs).then(data => {
            if (!cancelled) setFavoriteMovies(data);
        });
        return () => { cancelled = true; };
    }, [favoriteMoviesIDs]);


    useEffect(() => {
        let cancelled = false;
        fetchDetails("tv", favoriteSeriesIDs).then(data => {
            if (!cancelled) setFavoriteSeries(data);
        });
        return () => { cancelled = true; };
    }, [favoriteSeriesIDs]);

    const addMovieToFavorites = (id) => setFavoriteMoviesIDs(prev => (prev.includes(id) ? prev : [...prev, id]));
    const removeMovieFromFavorites = (id) => setFavoriteMoviesIDs(prev => prev.filter(x => x !== id));
    const addSeriesToFavorites = (id) => setFavoriteSeriesIDs(prev => (prev.includes(id) ? prev : [...prev, id]));
    const removeSeriesFromFavorites = (id) => setFavoriteSeriesIDs(prev => prev.filter(x => x !== id));

    return (
        <FavContext.Provider
            value={{
                addMovieToFavorites,
                removeMovieFromFavorites,
                addSeriesToFavorites,
                removeSeriesFromFavorites,
                favoriteMoviesIDs,
                favoriteSeriesIDs,
                favoriteMovies,
                favoriteSeries,
            }}
        >
            {children}
        </FavContext.Provider>
    );
};

export default FavoritesProvider;

export const useFavorites = () => useContext(FavContext);