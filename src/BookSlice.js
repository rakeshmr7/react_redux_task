import { createSlice } from "@reduxjs/toolkit";

const loadBooks = () => {
    let books = JSON.parse(localStorage.getItem("books"));
    if (books)
        return books;
    books = {
        Java: 50,
        DSA: 40,
        React: 60
    };
    localStorage.setItem("books", JSON.stringify(books));
    return books;
};

const initialBooks = loadBooks();

const bookSlice = createSlice({
    name: "books",
    initialState: initialBooks,
    reducers: {
        addBook: (state, action) => {
            let { book, qty } = action.payload;
            state[book] = qty;
            localStorage.setItem("books", JSON.stringify(state));
        },
        removeBook: (state, action) => {
            let { book } = action.payload;
            delete state[book];
            localStorage.setItem("books", JSON.stringify(state));
        },
        buyBook: (state, action) => {
            let { book, qty } = action.payload;
            if (qty <= state[book]) {
                state[book] = state[book] - qty;
                localStorage.setItem("books", JSON.stringify(state));
            }
        },
        returnBook: (state, action) => {
            let { book, qty } = action.payload;
            state[book] = state[book] + qty;
            localStorage.setItem("books", JSON.stringify(state));
        }
    }
})

export const { addBook, removeBook, buyBook, returnBook } = bookSlice.actions;
export default bookSlice.reducer;