import { createSlice } from "@reduxjs/toolkit";
import { useEffect } from "react";


const loadMovies = () => {
    let movies = JSON.parse(localStorage.getItem("movies"));
    if (movies)
        return movies;
    movies = {
        Premam: 50,
        Dhurandhar: 60,
        Jawan: 45
    };
    localStorage.setItem("movies", JSON.stringify(movies));
    return movies;
};

const initialMovies = loadMovies();
const movieSlice = createSlice({
    name: "movies",
    initialState: initialMovies,
    reducers: {
        addMovie: (state, action) => {
            let { movie, tickets } = action.payload;
            state[movie] = tickets;
            localStorage.setItem("movies", JSON.stringify(state));
        },
        removeMovie: (state, action) => {
            let { movie } = action.payload;
            delete state[movie];
            localStorage.setItem("movies", JSON.stringify(state));
        },
        bookMovie: (state, action) => {
            let { movie, tickets } = action.payload;
            if (tickets <= state[movie]) {
                state[movie] = state[movie] - tickets;
                localStorage.setItem("movies", JSON.stringify(state));
            }
        },
        cancelMovie: (state, action) => {
            let { movie, tickets } = action.payload;
            state[movie] = state[movie] + tickets;
            localStorage.setItem("movies", JSON.stringify(state));
        }
    }
})

export const { addMovie, removeMovie, bookMovie, cancelMovie } = movieSlice.actions;
export default movieSlice.reducer;