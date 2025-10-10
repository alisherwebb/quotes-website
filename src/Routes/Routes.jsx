import React, { useContext } from "react";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Mainlayout from "../layouts/Mainlayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import ProtectedRoute from "./ProtectedRoute";
import { mainContext } from "../context/MainContext";
import SignUp from "../pages/SignUp";
import CreateQuote from "../pages/CreateQuote";
import Quote from "../pages/Quote";

function Routes() {
  const { state } = useContext(mainContext);
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <Mainlayout />
        </ProtectedRoute>
      ),
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/create-quote",
          element: <CreateQuote />,
        },
        {
          path: "/quote/:id",
          element: <Quote />,
        },
        {
          path: "*",
          element: <h2>Error Page</h2>,
        },
      ],
    },
    {
      path: "/login",
      element: state.userInfo ? <Navigate to="/" replace={true} /> : <Login />,
    },
    {
      path: "/signup",
      element: state.userInfo ? <Navigate to="/" replace={true} /> : <SignUp />,
    },
  ]);

  return <RouterProvider router={router} />;
}

export default Routes;
