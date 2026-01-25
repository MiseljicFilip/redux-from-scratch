import { Provider } from "./lib/react-redux-lite/Provider";
import { useSelector, useDispatch } from "./lib/react-redux-lite/hooks";
import { createStore } from "./lib/redux/createStore";
import { counterReducer } from "./features/counterReducer";
import "./index.css";
import "./playground.js"; // runs console demo on load

const store = createStore(counterReducer);

function Counter() {
  const count = useSelector((state) => state.value);
  const dispatch = useDispatch();

  const increment = () => dispatch({ type: "counter/increment" });
  const decrement = () => dispatch({ type: "counter/decrement" });
  const reset = () => dispatch({ type: "counter/reset" });

  return (
    <div className="card">
      <div className="counter-display">{count}</div>
      <div className="button-group">
        <button className="btn btn-primary" onClick={decrement}>
          -1
        </button>
        <button className="btn btn-secondary" onClick={reset}>
          Reset
        </button>
        <button className="btn btn-primary" onClick={increment}>
          +1
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <h1 className="app-title">Redux from Scratch</h1>
        <p className="app-subtitle">
          A minimal Redux implementation with React bindings
        </p>
        <Counter />
        <footer className="footer">
          <p>
            Check <code>src/lib/redux</code> for the implementation
          </p>
        </footer>
      </div>
    </Provider>
  );
}

export default App;
