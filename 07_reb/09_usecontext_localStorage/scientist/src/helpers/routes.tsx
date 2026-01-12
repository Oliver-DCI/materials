import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import ScientistDetail from "../pages/ScientistDetail";
import NotfoundPage from "../pages/NotfoundPage";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/person/:id", element: <ScientistDetail /> },
      { path: "*", element: <NotfoundPage /> },
    ],
  },
]);
