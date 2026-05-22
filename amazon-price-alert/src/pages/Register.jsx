import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const originalBodyBg = document.body.style.backgroundColor;
    const originalHtmlBg = document.documentElement.style.backgroundColor;

    document.body.style.backgroundColor = "#ffffff";
    document.documentElement.style.backgroundColor = "#ffffff";

    return () => {
      document.body.style.backgroundColor = originalBodyBg;
      document.documentElement.style.backgroundColor = originalHtmlBg;
    };
  }, []);

  const handleRegister = async () => {
    setError(null);
    setSuccess(false);

    if (!username || !email || !password || !phoneNumber) {
      setError("All fields are required.");
      return;
    }

    try {
      await axios.post("https://pricealert-backend.onrender.com/user/register/", {
        username,
        email,
        password,
        phone_number: phoneNumber,
      });

      setSuccess(true);
      
      setTimeout(() => {
        navigate("/");
      }, 2000);

    } catch (err) {
      if (err.response && err.response.data) {
        const serverErrors = err.response.data;
        const firstKey = Object.keys(serverErrors)[0];
        setError(`${firstKey}: ${serverErrors[firstKey]}`);
      } else {
        setError("Registration failed. Please check your network connection.");
      }
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.sub}>Join Price Alert to monitor targeted product deals</p>

        {error && <p style={styles.error}>{error}</p>}
        {success && <p style={styles.success}>Account created successfully! Redirecting...</p>}

        <div style={styles.field}>
          <label style={styles.label}>Username</label>
          <input
            style={styles.input}
            type="text"
            placeholder="Choose a username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Email Address</label>
          <input
            style={styles.input}
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Phone Number</label>
          <div style={styles.phoneWrapper}>
            <span style={styles.prefix}>+91</span>
            <input
              style={styles.phoneInput}
              type="tel"
              placeholder="10-digit number"
              maxLength="10"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
            />
          </div>
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Password</label>
          <input
            style={styles.input}
            type="password"
            placeholder="Create a strong password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button style={styles.btnPrimary} onClick={handleRegister}>
          Sign Up
        </button>

        <hr style={styles.divider} />

        <p style={styles.footText}>
          Already have an account?{" "}
          <span style={styles.link} onClick={() => navigate("/")}>
            Sign In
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
    backgroundColor: "#ffffff",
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
    boxSizing: "border-box"
  },
  title: { 
    fontSize: "20px", 
    fontWeight: "600", 
    marginBottom: "4px",
    color: "#111111", 
    textAlign: "center",
    margin: 0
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
  phoneWrapper: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #cccccc", 
    borderRadius: "8px", 
    backgroundColor: "#ffffff",
    overflow: "hidden"
  },
  prefix: {
    padding: "0 12px",
    fontSize: "14px",
    color: "#666666",
    backgroundColor: "#eeeeee",
    alignSelf: "stretch",
    display: "flex",
    alignItems: "center",
    borderRight: "1px solid #cccccc"
  },
  phoneInput: {
    width: "100%", 
    padding: "12px",
    fontSize: "16px",
    border: "none",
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
  success: { 
    fontSize: "13px", 
    color: "#27ae60", 
    marginBottom: "1rem",
    textAlign: "center"
  },
};

export default Register;