import { ReduxContext } from "./hooks";

// passes store down through context
export function Provider({ store, children }) {
  return (
    <ReduxContext.Provider value={store}>{children}</ReduxContext.Provider>
  );
}

