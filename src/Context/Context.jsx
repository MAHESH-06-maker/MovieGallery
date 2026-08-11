import { createContext, useContext, useEffect, useState } from "react";

export const MovieContext = createContext();
//create the Moviecontext {} empty initially

export const useMovieContext = () => {
    return useContext(MovieContext);
};
// make it availabe for anyone using useContex hook

//create provider and wrap it around main or app so that 
// we can pass the data in the form of {childern} and sent props as value
export const MovieProvider = ({ children }) => {
    const [favorites, setFavorites] = useState(() => {
        const storeFav = localStorage.getItem("favorites");
        return storeFav ? JSON.parse(storeFav) : [];
    });

    //get the fav movies from local storage to display 

    //update the local storage
    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites))
    }, [favorites])

    const addToFavorites = (movie) => {
        setFavorites(prev => [...prev, movie])
    }

    //here filter checks the condition if true then keep it else remvoe it 
    const removeFromFavorites = (movieId) => {
        setFavorites(prev => prev.filter(movie => movie.id != movieId))
    }

    // Returns true or false if already in fav
    const isFavorite = (movieId) => {
        return favorites.some(movie => movie.id === movieId)
    }

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    }

    return (
        <MovieContext.Provider value={value}>
            {children}
        </MovieContext.Provider>
    );
}
