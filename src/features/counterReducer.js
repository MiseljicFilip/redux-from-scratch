export const initialState = { value: 0 };

export function counterReducer(state = initialState, action) {
  switch (action.type) {
    case "counter/increment":
      return { value: state.value + 1 };
    case "counter/decrement":
      return { value: state.value - 1 };
    case "counter/reset":
      return initialState;
    default:
      return state;
  }
}
