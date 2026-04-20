export const ADD_BOOK = "book/added";
export const REMOVE_BOOK = "book/removed";
export const CALCULATE_TOTAL = "book/calculateTotal";

// action creators
export const addBook = (bookDetails) => {
  return {
    type: ADD_BOOK,
    payload: bookDetails,
  };
};

export const removeBook = (bookId) => {
  return {
    type: REMOVE_BOOK,
    payload: bookId,
  };
};

export const calculateTotal = () => {
  return {
    type: CALCULATE_TOTAL,
  };
};
