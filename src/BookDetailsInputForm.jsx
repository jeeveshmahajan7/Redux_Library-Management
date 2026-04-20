import { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook, calculateTotal } from "./actions";

const BookDetailsInputForm = () => {
  const dispatch = useDispatch();
  const [bookTitle, setBookTitle] = useState("");
  const [bookAuthor, setBookAuthor] = useState("");
  const [bookIsbn, setBookIsbn] = useState("");

  const handleBookAddition = () => {
    const bookDetails = {
      title: bookTitle,
      author: bookAuthor,
      isbn: bookIsbn,
    };
    dispatch(addBook(bookDetails));
    setBookTitle("");
    setBookAuthor("");
    setBookIsbn("");
    dispatch(calculateTotal());
  };

  return (
    <div>
      <h1>Library Management</h1>
      <input
        type="text"
        placeholder="Title"
        onChange={(e) => setBookTitle(e.target.value)}
        value={bookTitle}
      />
      <input
        type="text"
        placeholder="Author"
        onChange={(e) => setBookAuthor(e.target.value)}
        value={bookAuthor}
      />
      <input
        type="text"
        placeholder="ISBN"
        onChange={(e) => setBookIsbn(e.target.value)}
        value={bookIsbn}
      />
      <button onClick={handleBookAddition}>Add Book</button>
    </div>
  );
};

export default BookDetailsInputForm;
