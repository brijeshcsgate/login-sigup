import React from "react";

// About page shown after login
const About = ({ user }) => {
  if (!user) return null;

  return (
    <div>
      <h1>About</h1>
      <p style={{ marginTop: "1rem" }}>
        This is a simple MERN authentication demo with three screens:
      </p>
      <ul style={{ paddingLeft: "1.25rem" }}>
        <li>Login / Signup page</li>
        <li>Home (dashboard) page</li>
        <li>About page (this one)</li>
      </ul>
      <p style={{ marginTop: "1rem" }}>
        Logged in as <strong>{user.name}</strong> ({user.email}).
      </p>
    </div>
  );
};

export default About;


