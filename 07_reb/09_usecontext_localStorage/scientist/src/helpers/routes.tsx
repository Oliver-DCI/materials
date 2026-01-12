import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import ScientistDetail from "../pages/ScientistDetail";
import NotfoundPage from "../pages/NotfoundPage";
import BookToBuy from "../pages/BookToBuy";
import BookToRead from "../pages/BookToRead";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/buy-books", element: <BookToBuy /> },
      { path: "/read-books", element: <BookToRead /> },
      { path: "/person/:id", element: <ScientistDetail /> },
      { path: "*", element: <NotfoundPage /> },
    ],
  },
]);
