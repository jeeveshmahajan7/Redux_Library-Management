import BookDetailsInputForm from "./BookDetailsInputForm";
import LibrarySummary from "./LibrarySummary";
import { Provider } from "react-redux";
import store from "./store";

function App() {
  return (
    <>
      <Provider store={store}>
        <BookDetailsInputForm />
        <br />
        <LibrarySummary />
      </Provider>
    </>
  );
}

export default App;
