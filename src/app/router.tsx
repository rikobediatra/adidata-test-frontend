import { createBrowserRouter } from "react-router-dom";
import LoginPage from "@/pages/LoginPage";
import UsersPage from "@/pages/UserPage";
import NotFoundPage from "@/pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/list-users",
    element: <UsersPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
]);