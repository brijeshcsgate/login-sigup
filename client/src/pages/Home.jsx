import React from "react";

// Dashboard-style Home page shown after login
const Home = ({ user }) => {
  if (!user) return null;

  return (
    <div className="welcome">
      <h1 style={{ marginBottom: "0.75rem" }}>Dashboard / Home</h1>
      <p>
        Welcome, <strong>{user.name}</strong>
      </p>
      <p>{user.email}</p>

      <div style={{ marginTop: "1.5rem", textAlign: "left" }}>
        <h3 style={{ marginBottom: "0.5rem", fontSize: "1rem" }}>Your stuff</h3>
        <ul style={{ paddingLeft: "1.25rem", margin: 0, fontSize: "0.9rem" }}>
          <li>Example item 1</li>
          <li>Example item 2</li>
          <li>Example item 3</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;


