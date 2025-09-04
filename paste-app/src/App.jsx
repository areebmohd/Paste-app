import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home.jsx";
import Navbar from "./components/Navbar.jsx";
import Pastes from "./components/Pastes.jsx";
import { useState } from "react";

function App() {
  const [viewPaste, setViewPaste] = useState(false);

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <div className="flex flex-col gap-8 items-center">
          <Navbar />
          <Home viewPaste={viewPaste} setViewPaste={setViewPaste} />
        </div>
      ),
    },
    {
      path: "/pastes",
      element: (
        <div className="flex flex-col gap-8 items-center">
          <Navbar />
          <Pastes viewPaste={viewPaste} setViewPaste={setViewPaste} />
        </div>
      ),
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
