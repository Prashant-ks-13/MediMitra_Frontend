import { createBrowserRouter, Navigate } from "react-router-dom";
import { PATHS } from "./paths.js";
import NotFoundPage from "../pages/NotFoundPage.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to={PATHS.login} replace />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
