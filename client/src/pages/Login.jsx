import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, signup } from "../api.js";

// Login / Signup page (first page shown)
const Login = ({ setUser }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (isLogin) {
        const res = await login({ email: form.email, password: form.password });
        setUser(res.user);
      } else {
        const res = await signup(form);
        setUser(res.user);
      }
      navigate("/home");
    } catch (err) {
      setError(err.message || "Something went wrong");
    }
  };

  return (
    <>
      <h1>MERN Auth</h1>

      <div className="tabs">
        <button
          className={isLogin ? "active" : ""}
          onClick={() => setIsLogin(true)}
        >
          Login
        </button>
        <button
          className={!isLogin ? "active" : ""}
          onClick={() => setIsLogin(false)}
        >
          Sign Up
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </div>
        )}

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="••••••••"
            required
            minLength={6}
          />
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="primary">
          {isLogin ? "Login" : "Create account"}
        </button>
      </form>
    </>
  );
};

export default Login;


