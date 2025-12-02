import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import Dog from "../pages/Dog";
import PageNotFound from "../pages/PageNotFound";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,

    children: [
      { index: true, element: <Home /> },
      { path: "/dog/:breed", element: <Dog /> },
      { path: "*", element: <PageNotFound /> },
    ],
  },
]);
