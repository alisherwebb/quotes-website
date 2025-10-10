import React, { useContext, useEffect, useLayoutEffect } from "react";
import Routes from "./Routes/Routes";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase/firebase.config";
import { mainContext } from "./context/MainContext";

function App() {
  const { state, dispatch } = useContext(mainContext);

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch({ type: "LOGIN", payload: user });
      } else {
        dispatch({ type: "LOGOUT" });
      }
    });
  }, []);

  if (!state.isAuth) {
    return (
      <div className="flex h-screen w-screen justify-center items-center">
        <span className="loading loading-spinner loading-xl"></span>
      </div>
    );
  }

  return <>{state.isAuth && <Routes />}</>;
}

export default App;
