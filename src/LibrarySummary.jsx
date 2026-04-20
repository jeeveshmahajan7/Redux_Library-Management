import { useSelector, useDispatch } from "react-redux";
import { calculateTotal, removeBook } from "./actions";

const LibrarySummary = () => {
  const dispatch = useDispatch();
  const books = useSelector((state) => state.books);
  const totalBooks = useSelector((state) => state.totalBooks);

  const removeBookHandler = (bookIsbn) => {
    dispatch(removeBook(bookIsbn));
    dispatch(calculateTotal());
  };

  const booksListing = books.map((book) => (
    <li key={book.isbn}>
      {book.title} by {book.author} (ISBN: {book.isbn}){" "}
      <button onClick={() => removeBookHandler(book.isbn)}>Remove</button>
    </li>
  ));

  return (
    <div>
      <h2>Library Summary</h2>
      <p>Total Books: {totalBooks || 0}</p>
      <ul>{booksListing}</ul>
    </div>
  );
};

export default LibrarySummary;
