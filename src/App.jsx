import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./pages/layout";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";

function App() {
  const router = createBrowserRouter([
    { path: "/login", element: <Login /> },
    { path: "/register", element: <Register /> },
    {
      path: "",
      element: (
        // <ProtectedRoutes>
        <Layout />
        // </ProtectedRoutes>
      ),
      children: [
        // { path: "/userProfile/:id", element: <UserProfile /> },
      ],
    },
  ]);

  return <RouterProvider router={router}></RouterProvider>;
}

export default App;
