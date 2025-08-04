// src/components/Register.jsx
import React, { useState } from "react";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert(`Welcome, ${form.name}! Registration successful.`);
  };

  return (
    <div style={styles.page}>
      <div style={styles.background} />

      <div style={styles.card}>
        <h1 style={styles.title}>Create Account</h1>
        <p style={styles.subtitle}>Join BookAndGo and start your journey</p>

        <form style={styles.form} onSubmit={handleSubmit}>

          <label style={styles.label} htmlFor="name">
            Full Name
          </label>
          <input
            style={styles.input}
            type="text"
            id="name"
            name="name"
            placeholder="Your full name"
            value={form.name}
            onChange={handleChange}
            required
            autoComplete="name"
          />

          <label style={styles.label} htmlFor="email">
            Email Address
          </label>
          <input
            style={styles.input}
            type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            required
            autoComplete="email"
          />

          <label style={styles.label} htmlFor="password">
            Password
          </label>
          <input
            style={styles.input}
            type="password"
            id="password"
            name="password"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
            required
            autoComplete="new-password"
          />

          <label style={styles.label} htmlFor="confirmPassword">
            Confirm Password
          </label>
          <input
            style={styles.input}
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            placeholder="••••••••"
            value={form.confirmPassword}
            onChange={handleChange}
            required
            autoComplete="new-password"
          />

          <button style={styles.button} type="submit">
            Register
          </button>
        </form>

        <p style={styles.footer}>
          Already have an account?{" "}
          <a href="/signin" style={styles.link}>
            Sign In
          </a>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: {
    position: "relative",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    overflow: "hidden",
    padding: "20px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },

  background: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "120%",
    height: "120%",
    background:
      "radial-gradient(circle at center, rgba(255, 255, 255, 0.2), transparent 70%)," +
      "radial-gradient(circle at top right, rgba(255, 255, 255, 0.15), transparent 60%)," +
      "radial-gradient(circle at bottom left, rgba(255, 255, 255, 0.15), transparent 60%)",
    filter: "blur(80px)",
    zIndex: 0,
    animation: "backgroundPulse 15s ease-in-out infinite",
  },

  card: {
    position: "relative",
    zIndex: 1,
    background: "rgba(255, 255, 255, 0.15)",
    borderRadius: "25px",
    padding: "50px 40px",
    width: "420px",
    boxShadow:
      "0 8px 32px 0 rgba(31, 38, 135, 0.37), 0 0 0 1px rgba(255, 255, 255, 0.18)",
    backdropFilter: "blur(12px)",
    color: "#fff",
    textAlign: "center",
    animation: "fadeInUp 1s ease forwards",
  },

  title: {
    fontSize: "2.8rem",
    fontWeight: "900",
    marginBottom: "8px",
    letterSpacing: "2px",
  },

  subtitle: {
    fontSize: "1.1rem",
    fontWeight: "400",
    marginBottom: "35px",
    color: "rgba(255,255,255,0.8)",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  label: {
    textAlign: "left",
    fontWeight: "600",
    fontSize: "1rem",
    letterSpacing: "1px",
  },

  input: {
    padding: "14px 20px",
    borderRadius: "15px",
    border: "none",
    fontSize: "1rem",
    outline: "none",
    background: "rgba(255, 255, 255, 0.25)",
    color: "#fff",
    boxShadow: "inset 0 0 8px rgba(255,255,255,0.15)",
    transition: "background 0.3s ease, box-shadow 0.3s ease",
  },

  button: {
    marginTop: "15px",
    padding: "16px 0",
    fontWeight: "700",
    fontSize: "1.2rem",
    borderRadius: "20px",
    border: "none",
    cursor: "pointer",
    background:
      "linear-gradient(90deg, #ff416c 0%, #ff4b2b 100%)",
    color: "#fff",
    boxShadow:
      "0 8px 20px rgba(255, 75, 43, 0.5)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },

  footer: {
    marginTop: "30px",
    fontSize: "1rem",
    color: "rgba(255,255,255,0.8)",
  },

  link: {
    color: "#ff4b2b",
    fontWeight: "700",
    textDecoration: "none",
  },
};

export default Register;
