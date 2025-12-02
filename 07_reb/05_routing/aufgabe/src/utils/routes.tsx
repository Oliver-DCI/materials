import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import PageNotFound from "../pages/PageNotFound";
import Home from "../pages/Home";
import ChildOne from "../pages/ChildOne";
import ChildTwo from "../pages/ChildTwo";
import LastChild from "../pages/LastChild";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      // first home
      { index: true, element: <Home /> },
      { path: "one", element: <ChildOne /> },
      { path: "two", element: <ChildTwo /> },
      { path: "last", element: <LastChild /> },

      //last-child
      { path: "*", element: <PageNotFound /> },
    ],
  },
]);
