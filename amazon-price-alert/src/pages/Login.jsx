import { useState, useEffect } from "react";
import API from "../services/api"; // Fixed: Import your central API config instead of raw axios
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    const originalBodyBg = document.body.style.backgroundColor;
    const originalHtmlBg = document.documentElement.style.backgroundColor;

    document.body.style.backgroundColor = "#f5f5f5";
    document.documentElement.style.backgroundColor = "#f5f5f5";

    return () => {
      document.body.style.backgroundColor = originalBodyBg;
      document.documentElement.style.backgroundColor = originalHtmlBg;
    };
  }, []);

  const handleLogin = async () => {
    setError(null);
    try {
      // Fixed: Using the API instance routing so it goes to your computer's Wi-Fi IP
      const response = await API.post(
        "user/login/",
        { username, password }
      );
      localStorage.setItem("access_token", response.data.access);
      localStorage.setItem("refresh_token", response.data.refresh);
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid username or password.");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome back</h2>
        <p style={styles.sub}>Sign in to your Price Alert account</p>

        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.field}>
          <label style={styles.label}>Username</label>
          <input
            style={styles.input}
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Password</label>
          <input
            style={styles.input}
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button style={styles.btnPrimary} onClick={handleLogin}>
          Sign in
        </button>

        <hr style={styles.divider} />

        <p style={styles.footText}>
          Don't have an account?{" "}
          <span style={styles.link} onClick={() => navigate("/register")}>
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: { 
    minHeight: "100vh", 
    width: "100%", 
    display: "flex", 
    alignItems: "center", 
    justifyContent: "center", 
    backgroundColor: "#f5f5f5",
    boxSizing: "border-box",
    padding: "1.5rem" 
  },
  card: { 
    backgroundColor: "#ffffff", 
    border: "1px solid #e0e0e0", 
    borderRadius: "12px", 
    padding: "2rem", 
    width: "100%", 
    maxWidth: "400px", 
    boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
    boxSizing: "border-box"
  },
  title: { 
    fontSize: "20px", 
    fontWeight: "600", 
    marginBottom: "4px",
    color: "#111111", 
    textAlign: "center"
  },
  sub: { 
    fontSize: "14px", 
    color: "#666666", 
    marginBottom: "1.5rem",
    textAlign: "center"
  },
  field: { 
    marginBottom: "1rem" 
  },
  label: { 
    display: "block", 
    fontSize: "13px", 
    fontWeight: "500", 
    color: "#444444", 
    marginBottom: "6px" 
  },
  input: { 
    width: "100%", 
    padding: "12px", 
    fontSize: "16px", 
    border: "1px solid #cccccc", 
    borderRadius: "8px", 
    outline: "none", 
    boxSizing: "border-box",
    backgroundColor: "#ffffff", 
    color: "#111111" 
  },
  btnPrimary: { 
    width: "100%", 
    padding: "12px", 
    fontSize: "14px", 
    fontWeight: "500", 
    backgroundColor: "#111111", 
    color: "#ffffff", 
    border: "none", 
    borderRadius: "8px", 
    cursor: "pointer", 
    marginTop: "8px" 
  },
  divider: { 
    border: "none", 
    borderTop: "1px solid #eeeeee", 
    margin: "1.25rem 0" 
  },
  footText: {
    fontSize: "13px",
    color: "#444444",
    textAlign: "center",
    margin: 0
  },
  link: {
    color: "#111111",
    fontWeight: "600",
    cursor: "pointer",
    textDecoration: "underline"
  },
  error: { 
    fontSize: "13px", 
    color: "#c0392b", 
    marginBottom: "1rem",
    textAlign: "center"
  },
};

export default Login;