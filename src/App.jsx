import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./pages/layout";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import Dashboard from "./pages/Dashboard";
import WhatsAppTemplates from "./pages/WhatsAppTemplates";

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
        { path: "/", element: <Dashboard /> },
        { path: "/messaging", element: <div className="p-6"><h1 className="text-2xl font-bold">Messaging</h1><p className="text-gray-600 mt-2">Send and manage your messages</p></div> },
        { path: "/whatsapp-templates", element: <WhatsAppTemplates /> },
        { path: "/otp", element: <div className="p-6"><h1 className="text-2xl font-bold">OTP</h1><p className="text-gray-600 mt-2">Manage OTP verification</p></div> },
        { path: "/bulk-sender", element: <div className="p-6"><h1 className="text-2xl font-bold">Bulk Sender</h1><p className="text-gray-600 mt-2">Send messages to multiple recipients</p></div> },
        { path: "/scheduled-messaging", element: <div className="p-6"><h1 className="text-2xl font-bold">Scheduled Messaging</h1><p className="text-gray-600 mt-2">Schedule your messages for later</p></div> },
        { path: "/contacts", element: <div className="p-6"><h1 className="text-2xl font-bold">Contacts List</h1><p className="text-gray-600 mt-2">Manage your contact list</p></div> },
        { path: "/api", element: <div className="p-6"><h1 className="text-2xl font-bold">API</h1><p className="text-gray-600 mt-2">API documentation and keys</p></div> },
        { path: "/webhooks", element: <div className="p-6"><h1 className="text-2xl font-bold">Webhooks</h1><p className="text-gray-600 mt-2">Configure webhook endpoints</p></div> },
      ],
    },
  ]);

  return <RouterProvider router={router}></RouterProvider>;
}

export default App;
