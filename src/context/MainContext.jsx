import React, { createContext, useReducer } from "react";

export const mainContext = createContext();

const initialState = {
  isAuth: false,
  userInfo: null,
  likedQuotes: JSON.parse(localStorage.getItem("liked-quotes")) || [],
};

const reducer = function (state, action) {
  switch (action.type) {
    case "LOGIN":
      return { ...state, isAuth: true, userInfo: action.payload };
    case "LOGOUT":
      return { ...state, isAuth: true, userInfo: null };
    case "LIKED":
      return { ...state, likedQuotes: action.payload };
    default:
      return state;
  }
};

function MainContext({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <mainContext.Provider value={{ state, dispatch }}>
      {children}
    </mainContext.Provider>
  );
}

export default MainContext;
