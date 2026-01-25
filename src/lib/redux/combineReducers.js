export function combineReducers(reducers) {
  const keys = Object.keys(reducers);

  return function (state = {}, action) {
    const nextState = {};

    keys.forEach((key) => {
      nextState[key] = reducers[key](state[key], action);
    });

    return nextState;
  };
}
