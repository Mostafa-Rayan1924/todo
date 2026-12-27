import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

import Auth from "./components/auth/Auth";
import CheckUser from "./components/constants/ChcekUser";
import TodosPage from "./components/Todos/TodosPage";
import AuthContext from "./components/constants/AuthContext";
import ThemeProvider from "./components/constants/ThemeContext";
import ThemedToaster from "./components/constants/ThemedToaster";

const RootLayout = () => {
  return (
    <AuthContext>
      <Outlet />
    </AuthContext>
  );
};

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <Auth />,
      },
      {
        element: <CheckUser />,
        children: [
          {
            path: "/homepage",
            element: <TodosPage />,
          },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <RouterProvider router={router} />
    <ThemedToaster />
  </ThemeProvider>,
);
