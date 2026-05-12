import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addMovie, bookMovie, cancelMovie, removeMovie } from "./MovieSlice";

const Movie = () => {

    const movies = useSelector(state => state.movies);
    let dispatch = useDispatch();

    let [addMovieName, setAddMovieName] = useState("");
    let [movieTickets, setMovieTickets] = useState(0);

    let [removeMovieName, setRemoveMovieName] = useState("");

    let [bookMovieName, setBookMovieName] = useState("");
    let [bookMovieTickets, setBookMovieTickets] = useState(0);

    let [cancelMovieName, setCancelMovieName] = useState("");
    let [cancelMovieTickets, setCancelMovieTickets] = useState(0);

    return (
        <>
            <h3>Movie Admin Console:</h3>
            {
                Object.entries(movies).map(([movie, tickets]) =>
                    <h4>{movie}: {tickets}</h4>
                )
            }
            <input type="text" placeholder="Enter movie name" onChange={e => setAddMovieName(e.target.value)} />
            <input type="number" placeholder="Enter tickets" onChange={e => setMovieTickets(parseInt(e.target.value))} />
            <button onClick={() => dispatch(addMovie({ movie: addMovieName, tickets: movieTickets }))}>Add</button><br />

            <input type="text" placeholder="Enter movie name" onChange={e => setRemoveMovieName(e.target.value)} />
            <button onClick={() => dispatch(removeMovie({ movie: removeMovieName }), addMovie())}>Remove</button><br />
            <hr />
            <h3>Movie User Console</h3>
            <input type="text" placeholder="Enter movie to book" onChange={e => setBookMovieName(e.target.value)} />
            <input type="number" placeholder="Enter tickets" onChange={e => setBookMovieTickets(parseInt(e.target.value))} />
            <button onClick={() => dispatch(bookMovie({ movie: bookMovieName, tickets: bookMovieTickets }))}>Book</button><br />

            <input type="text" placeholder="Enter movie to cancel" onChange={e => setCancelMovieName(e.target.value)} />
            <input type="number" placeholder="Enter tickets" onChange={e => setCancelMovieTickets(parseInt(e.target.value))} />
            <button onClick={() => dispatch(cancelMovie({ movie: cancelMovieName, tickets: cancelMovieTickets }))}>Cancel</button><br />

        </>
    )
}

export default Movie;