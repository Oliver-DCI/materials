import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import PostDetails from "../pages/PostDetails";
import Tags from "../pages/Tags";
import UserDetails from "../pages/UserDetails";
import TagDetails from "../pages/TagDetails";
import PageNotFound from "../pages/PageNotFound";
import Posts from "../pages/Posts";
import Users from "../pages/Users";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },

      { path: "posts", element: <Posts /> },
      { path: "posts/:id", element: <PostDetails /> },

      { path: "users", element: <Users /> },
      { path: "users/:id", element: <UserDetails /> },

      { path: "tags", element: <Tags /> },
      { path: "tags/:id", element: <TagDetails /> },

      { path: "*", element: <PageNotFound /> },
    ],
  },
]);
