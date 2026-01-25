import { createContext, useContext, useState, useEffect } from "react";

export const ReduxContext = createContext(null);

function useStore() {
  const store = useContext(ReduxContext);
  if (!store) {
    throw new Error("useStore must be used within a Provider");
  }
  return store;
}

// subscribe to store and re-render when state changes
export function useSelector(selector) {
  const store = useStore();
  const [value, setValue] = useState(() => selector(store.getState()));

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setValue(selector(store.getState()));
    });
    return unsubscribe;
  }, [store, selector]);

  return value;
}

export function useDispatch() {
  const store = useStore();
  return store.dispatch;
}
