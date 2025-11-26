import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";

// App with routing between Login (/), Home (/home) and About (/about)
const App = () => {
  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>
      <div className="container">
        <div className="card">
          {user && (
            <nav
              style={{
                marginBottom: "1.5rem",
                display: "flex",
                gap: "1rem",
                alignItems: "center",
                justifyContent: "space-between"
              }}
            >
              <div style={{ display: "flex", gap: "1rem" }}>
                <Link to="/home" style={{ color: "#e5e7eb", textDecoration: "none" }}>
                  Home
                </Link>
                <Link to="/about" style={{ color: "#e5e7eb", textDecoration: "none" }}>
                  About
                </Link>
              </div>
              <button
                onClick={() => setUser(null)}
                style={{
                  padding: "0.4rem 0.9rem",
                  borderRadius: "999px",
                  border: "1px solid #4b5563",
                  background: "transparent",
                  color: "#e5e7eb",
                  cursor: "pointer"
                }}
              >
                Logout
              </button>
            </nav>
          )}

          <Routes>
            <Route
              path="/"
              element={
                user ? (
                  <Navigate to="/home" replace />
                ) : (
                  <Login setUser={setUser} />
                )
              }
            />
            <Route
              path="/home"
              element={
                user ? <Home user={user} /> : <Navigate to="/" replace />
              }
            />
            <Route
              path="/about"
              element={
                user ? <About user={user} /> : <Navigate to="/" replace />
              }
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;


