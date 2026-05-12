import { configureStore } from "@reduxjs/toolkit";
import movieSlice from "./MovieSlice";
import bookSlice from "./BookSlice";

export const Store = configureStore({
    reducer: {
        movies: movieSlice,
        books: bookSlice
    }
});