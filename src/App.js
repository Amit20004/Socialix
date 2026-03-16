import React, { useEffect, useState } from "react";
import Login from "./components/CreateAccountForm";
import LogoAnimation from "./components/LogoAnimation";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Profile from "./components/Profile";

function App() {

  const [show, setShow] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>

      <ToastContainer />

      {!show ? (
        <LogoAnimation />
      ) : (
        <Routes>

          {/* Login */}
          <Route
            path="/login"
            element={!token ? <Login /> : <Navigate to="/" />}
          />

          {/* Home */}
          <Route
            path="/"
            element={token ? <Home /> : <Navigate to="/login" />}
          />

          {/* Profile */}
          <Route
            path="/profile"
            element={token ? <Profile /> : <Navigate to="/login" />}
          />

        </Routes>
      )}

    </Router>
  );
}

export default App;