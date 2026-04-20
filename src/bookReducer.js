import { ADD_BOOK, REMOVE_BOOK, CALCULATE_TOTAL } from "./actions";

let initialState = { books: [], totalBooks: 0 };

const bookReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_BOOK:
      return {
        ...state,
        books: [...state.books, action.payload],
      };
    case REMOVE_BOOK:
      return {
        ...state,
        books: [...state.books.filter((book) => book.isbn !== action.payload)],
      };
    case CALCULATE_TOTAL:
      const total = state.books.length;
      return { ...state, totalBooks: total };
    default:
      return state;
  }
};

export default bookReducer;
