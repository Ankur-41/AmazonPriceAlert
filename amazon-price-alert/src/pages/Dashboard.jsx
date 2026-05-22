import { useState, useEffect } from "react";
import API from "../services/api";
import { logout } from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [productName, setProductName] = useState("");
  const [productUrl, setProductUrl] = useState("");
  const [targetPrice, setTargetPrice] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();

  // Dynamically overrides global DOM layouts to enforce light theme background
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

  const handleAddProduct = async () => {
    setError(null);
    setSuccess(false);
    try {
      await API.post("product/products/", {
        product_name: productName,
        product_url: productUrl,
        target_price: targetPrice,
      });
      setProductName("");
      setProductUrl("");
      setTargetPrice("");
      setSuccess(true);
    } catch (err) {
      setError("Failed to add product. Check your inputs.");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Add a product</h2>
        <p style={styles.sub}>Track a product and get alerted when it hits your target price</p>

        {error && <p style={styles.error}>{error}</p>}
        {success && <p style={styles.success}>Product added successfully.</p>}

        <div style={styles.field}>
          <label style={styles.label}>Product name</label>
          <input 
            style={styles.input} 
            type="text" 
            placeholder="e.g. Samsung 1TB SSD" 
            value={productName} 
            onChange={(e) => setProductName(e.target.value)} 
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Product URL</label>
          <input 
            style={styles.input} 
            type="text" 
            placeholder="https://www.amazon.in/..." 
            value={productUrl} 
            onChange={(e) => setProductUrl(e.target.value)} 
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Target price (₹)</label>
          <input 
            style={styles.input} 
            type="number" 
            placeholder="e.g. 30000" 
            value={targetPrice} 
            onChange={(e) => setTargetPrice(e.target.value)} 
          />
        </div>

        <button style={styles.btnPrimary} onClick={handleAddProduct}>Add product</button>

        <hr style={styles.divider} />

        <button style={styles.btnOutline} onClick={() => navigate("/products")}>View my products</button>
        <button style={styles.btnDanger} onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

const styles = {
  page: { 
    minHeight: "100vh", 
    width: "100%", // Fixed: Prevents calculation discrepancies on systems with visible scrollbars
    display: "flex", 
    alignItems: "center", 
    justifyContent: "center", 
    backgroundColor: "#f5f5f5",
    boxSizing: "border-box",
    padding: "1.5rem" // Fixed: Acts as a structural cushion to shield edges on short mobile viewports
  },
  card: { 
    backgroundColor: "#ffffff", 
    border: "1px solid #e0e0e0", 
    borderRadius: "12px", 
    padding: "2rem", 
    width: "100%", 
    maxWidth: "420px",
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
    padding: "12px", // Fixed: Expanded layout target size for better mobile tap accuracy
    fontSize: "16px", // CRITICAL MOBILE FIX: Overrides mobile engine viewport jumping when input receives focus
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
    cursor: "pointer" 
  },
  btnOutline: { 
    width: "100%", 
    padding: "12px", 
    fontSize: "14px", 
    fontWeight: "500", 
    backgroundColor: "#ffffff", 
    color: "#111111", 
    border: "1px solid #cccccc", 
    borderRadius: "8px", 
    cursor: "pointer", 
    marginBottom: "8px" 
  },
  btnDanger: { 
    width: "100%", 
    padding: "12px", 
    fontSize: "14px", 
    fontWeight: "500", 
    backgroundColor: "#ffffff", 
    color: "#c0392b", 
    border: "1px solid #e0c0c0", 
    borderRadius: "8px", 
    cursor: "pointer" 
  },
  divider: { 
    border: "none", 
    borderTop: "1px solid #eeeeee", 
    margin: "1.25rem 0" 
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

export default Dashboard;