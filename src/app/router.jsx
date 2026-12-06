import { createBrowserRouter, Navigate } from "react-router-dom";
import { PATHS } from "./paths.js";
import NotFoundPage from "../pages/NotFoundPage.jsx";
import LoginPage from "../pages/auth/LoginPage.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to={PATHS.login} replace />,
  },
  {
    path: PATHS.login,
    element: <LoginPage />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
