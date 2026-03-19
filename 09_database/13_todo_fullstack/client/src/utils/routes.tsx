import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Register from "../pages/Register";
import Login from "../pages/Login";
import AdminDashboard from "../pages/AdminDashboard";
import Profile from "../pages/Profile";
import NotfoundPage from "../pages/NotfoundPage";
import Todo from "../pages/Todo";
import ProtectedRoute from "../components/ProtectedRoute";
import Users from "../pages/Users";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,

    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/admin",
        element: (
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "/profile",
        element: (
          <ProtectedRoute allowedRoles={["admin", "user"]}>
            <Profile />
          </ProtectedRoute>
        ),
      },
      {
        path: "/users",
        element: (
          <ProtectedRoute allowedRoles={["admin"]}>
            <Users />
          </ProtectedRoute>
        ),
      },
      {
        path: "/todo",
        element: (
          <ProtectedRoute allowedRoles={["admin", "user"]}>
            <Todo />
          </ProtectedRoute>
        ),
      },
      {
        path: "*",
        element: <NotfoundPage />,
      },
    ],
  },
]);
