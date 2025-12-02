import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Register from "../pages/Register";
import Login from "../pages/Login";
import NotFoundPage from "../pages/NotFoundPage";
import Shop from "../pages/Shop";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,

    children: [
      { index: true, element: <Home /> },
      { path: "/register", element: <Register /> },
      { path: "/login", element: <Login /> },
      { path: "*", element: <NotFoundPage /> },
      { path: "shop", element: <Shop /> },
      /*
      Morgen dynamische Routes 
       */
    ],
  },
]);
