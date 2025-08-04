// src/components/SignIn.jsx
import React, { useState } from "react";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Welcome back, ${email}!`);
  };

  return (
    <div style={styles.page}>
      <div style={styles.background} />

      <div style={styles.card}>

        <h1 style={styles.title}>Welcome Back</h1>
        <p style={styles.subtitle}>Sign in to continue your journey</p>

        <form style={styles.form} onSubmit={handleSubmit}>

          <label style={styles.label} htmlFor="email">
            Email Address
          </label>
          <input
            style={styles.input}
            type="email"
            id="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />

          <button style={styles.button} type="submit">
            Sign In
          </button>
        </form>

        <p style={styles.footer}>
          Don't have an account?{" "}
          <a href="/register" style={styles.link}>
            Register now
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
    width: "380px",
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

  // animations in JS — add these keyframes to global styles in index.css or use styled-components for a real project
  // For now you can add these styles in your index.css:
  /*
    @keyframes backgroundPulse {
      0%, 100% { filter: blur(80px) brightness(1) }
      50% { filter: blur(100px) brightness(1.1) }
    }

    @keyframes fadeInUp {
      0% { opacity: 0; transform: translateY(30px); }
      100% { opacity: 1; transform: translateY(0); }
    }

    input:focus {
      background: rgba(255,255,255,0.4);
      box-shadow: 0 0 12px 2px rgba(255,75,43,0.6);
    }

    button:hover {
      transform: scale(1.05);
      box-shadow: 0 12px 30px rgba(255,75,43,0.7);
    }
  */
};

export default SignIn;
