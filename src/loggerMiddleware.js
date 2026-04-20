const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Current State: ", store.getState());
  console.log("Action: ", action);
  next(action); // dispatches next action to the reducer
  console.log("New State: ", store.getState());
};

export default loggerMiddleware;
