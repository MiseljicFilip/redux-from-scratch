import { createStore } from "./lib/redux/createStore";
import { counterReducer } from "./features/counterReducer";

const store = createStore(counterReducer);

console.log("initial state:", store.getState());

const unsubscribe = store.subscribe(() => {
  console.log("→ state changed:", store.getState());
});

store.dispatch({ type: "counter/increment" });
store.dispatch({ type: "counter/increment" });
store.dispatch({ type: "counter/decrement" });
store.dispatch({ type: "counter/reset" });

unsubscribe();
store.dispatch({ type: "counter/increment" }); // no log, unsubscribed
