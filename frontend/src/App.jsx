import React, { useState } from "react";

const API_URL = "http://localhost:5000";

// Simple email format validation
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

function App() {
  const [page, setPage] = useState("login"); // "login" or "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setMessage("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!isValidEmail(email)) {
      setMessage("Invalid email format");
      return;
    }

    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    setMessage(data.message);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!isValidEmail(email)) {
      setMessage("Invalid email format");
      return;
    }

    const res = await fetch(`${API_URL}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    setMessage(data.message);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>{page === "login" ? "Login" : "Sign Up"}</h2>

        <form onSubmit={page === "login" ? handleLogin : handleSignup}>
          <div style={styles.field}>
            <label>Email</label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>

          <button type="submit" style={styles.button}>
            {page === "login" ? "Login" : "Sign Up"}
          </button>
        </form>

        {message && <p style={styles.message}>{message}</p>}

        <p style={styles.switchText}>
          {page === "login" ? (
            <>
              No account?{" "}
              <span style={styles.link} onClick={() => { setPage("signup"); resetForm(); }}>
                Sign up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span style={styles.link} onClick={() => { setPage("login"); resetForm(); }}>
                Login
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#f0f0f0",
    fontFamily: "sans-serif",
  },
  card: {
    backgroundColor: "#fff",
    padding: "2rem",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    width: "320px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    marginBottom: "1rem",
    gap: "4px",
  },
  input: {
    padding: "8px",
    fontSize: "1rem",
    border: "1px solid #ccc",
    borderRadius: "4px",
  },
  button: {
    width: "100%",
    padding: "10px",
    fontSize: "1rem",
    backgroundColor: "#333",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    marginTop: "0.5rem",
  },
  message: {
    marginTop: "1rem",
    color: "#444",
    fontSize: "0.9rem",
  },
  switchText: {
    marginTop: "1rem",
    fontSize: "0.9rem",
    textAlign: "center",
  },
  link: {
    color: "#0066cc",
    cursor: "pointer",
    textDecoration: "underline",
  },
};

export default App;
