import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addBook, buyBook, removeBook, returnBook } from "./BookSlice";

const Book = () => {

    const books = useSelector(state => state.books);
    let dispatch = useDispatch();

    let [addBookName, setAddBookName] = useState("");
    let [bookQty, setBookQty] = useState(0);

    let [removeBookName, setRemoveBookName] = useState("");

    let [buyBookName, setBuyBookName] = useState("");
    let [buyBookQty, setBuyBookQty] = useState(0);

    let [returnBookName, setReturnBookName] = useState("");
    let [returnBookQty, setReturnBookQty] = useState(0);

    return (
        <>
            <h3>Book Admin Console:</h3>
            {
                Object.entries(books).map(([book, qty]) =>
                    <h4>{book}: {qty}</h4>
                )
            }
            <input type="text" placeholder="Enter book name" onChange={e => setAddBookName(e.target.value)} />
            <input type="number" placeholder="Enter qty" onChange={e => setBookQty(parseInt(e.target.value))} />
            <button onClick={() => dispatch(addBook({ book: addBookName, qty: bookQty }))}>Add</button><br />

            <input type="text" placeholder="Enter book name" onChange={e => setRemoveBookName(e.target.value)} />
            <button onClick={() => dispatch(removeBook({ book: removeBookName }))}>Remove</button><br />
            <hr />
            <h3>Book User Console</h3>
            <input type="text" placeholder="Enter book to buy" onChange={e => setBuyBookName(e.target.value)} />
            <input type="number" placeholder="Enter qty" onChange={e => setBuyBookQty(parseInt(e.target.value))} />
            <button onClick={() => dispatch(buyBook({ book: buyBookName, qty: buyBookQty }))}>Buy</button><br />

            <input type="text" placeholder="Enter book to return" onChange={e => setReturnBookName(e.target.value)} />
            <input type="number" placeholder="Enter qty" onChange={e => setReturnBookQty(parseInt(e.target.value))} />
            <button onClick={() => dispatch(returnBook({ book: returnBookName, qty: returnBookQty }))}>Return</button><br />



        </>
    )
}

export default Book;