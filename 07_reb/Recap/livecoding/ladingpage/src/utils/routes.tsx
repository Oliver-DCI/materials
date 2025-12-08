import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Service from "../pages/Service";
import Shop from "../pages/Shop";
import NotFoundPage from "../pages/NotFoundPage";
import ServiceDetail from "../pages/ServiceDetail";
import ShopDetail from "../pages/ShopDetail";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "service", element: <Service /> },
      { path: "service/:id", element: <ServiceDetail /> },
      { path: "shop", element: <Shop /> },
      { path: "shop/:id", element: <ShopDetail /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
