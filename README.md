# Redux from Scratch

Built my own Redux to understand how it works under the hood.

## Why I made this

I wanted to learn Redux by building it myself instead of just using the library. Turns out the core idea is pretty simple — it's just a JavaScript object that holds state, and a way to update it predictably.

## How Redux works

The main idea is that all your app's state lives in one place called the **store**. You can't change state directly — instead you send **actions** (plain objects that describe what happened) and **reducers** (functions) decide how state should change.

### The store

The store is created with `createStore()`. It gives you three things:
- `getState()` — returns current state
- `dispatch(action)` — sends an action to update state
- `subscribe(callback)` — runs your callback whenever state changes

### Actions

Actions are just objects with a `type` field. The type describes what happened:

```javascript
{ type: "counter/increment" }
{ type: "counter/reset" }
```

### Reducers

A reducer is a function that takes current state and an action, and returns new state. It's called a reducer because it "reduces" an action into new state.

## What's in this project

**Redux core** (`src/lib/redux/`):
- `createStore.js` — creates the store with getState, dispatch, subscribe
- `combineReducers.js` — combines multiple reducers into one
- `compose.js` — helper for chaining functions together
- `applyMiddleware.js` — lets you add middleware like loggers

**React integration** (`src/lib/react-redux-lite/`):
- `Provider.jsx` — wraps your app and shares store via React context
- `hooks.js` — useSelector to read state, useDispatch to send actions

**Demo** (`src/`):
- `App.jsx` — counter demo using React
- `playground.js` — same demo but just console logs, no React

## How to run

```bash
npm install
npm run dev
```

Open the browser and click the buttons. Check the console to see `playground.js` output showing how subscribe works.

## What I learned

- Redux is simpler than I thought — it's basically the observer pattern
- The "magic" is just JavaScript closures holding state
- React-Redux uses Context to share the store with components
- useSelector subscribes to the store and re-renders when state changes
