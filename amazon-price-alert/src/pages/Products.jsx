import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("access_token");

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

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/product/products/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(response.data);
      setProducts(response.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.headerRow}>
          <h2 style={styles.title}>Tracked Products</h2>
          <button style={styles.btnBack} onClick={() => navigate("/dashboard")}>
            + Add New
          </button>
        </div>
        <p style={styles.sub}>Current active items being monitored</p>

        <div style={styles.listContainer}>
          {products.length === 0 ? (
            <p style={styles.emptyText}>No products found. Start tracking items to view them here.</p>
          ) : (
            products.map((product, index) => (
              <div key={index} style={styles.productItem}>
                <div style={styles.productInfo}>
                  <h3 style={styles.productName}>{product.product_name}</h3>
                  <p style={styles.productPrice}>Target: ₹{product.target_price}</p>
                </div>
                <button 
                  style={styles.btnAction}
                  onClick={() => navigate(`/price-history/${product.id}`)}
                >
                  View Graph
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { 
    minHeight: "100vh", 
    width: "100%", // Fixed: Replaced 100vw to eliminate structural page clipping bounds
    display: "flex", 
    alignItems: "center", 
    justifyContent: "center", 
    backgroundColor: "#f5f5f5",
    boxSizing: "border-box",
    padding: "1.5rem" // Fixed: Acts as a structural spacing frame for low-res screens
  },
  card: { 
    backgroundColor: "#ffffff", 
    border: "1px solid #e0e0e0", 
    borderRadius: "12px", 
    padding: "2rem", 
    width: "100%", 
    maxWidth: "500px", 
    boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column"
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "4px",
    gap: "10px" // Fixed: Avoids interactive element overlap on extremely tight mobile panels
  },
  title: { 
    fontSize: "20px", 
    fontWeight: "600", 
    color: "#111111",
    margin: 0
  },
  sub: { 
    fontSize: "14px", 
    color: "#666666", 
    marginBottom: "1.5rem"
  },
  listContainer: {
    width: "100%"
  },
  productItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 0", // Fixed: Expanded hit targets for mobile interaction safety 
    borderBottom: "1px solid #eeeeee",
    gap: "12px"
  },
  productInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    maxWidth: "70%" // Fixed: Keeps text from overflowing underneath action buttons
  },
  productName: {
    fontSize: "15px",
    fontWeight: "500",
    color: "#111111",
    margin: 0,
    wordBreak: "break-word" // Fixed: Forces long custom product names to wrap cleanly on phone screens
  },
  productPrice: {
    fontSize: "13px",
    color: "#666666",
    margin: 0
  },
  btnAction: { 
    padding: "10px 14px", // Fixed: Tap area optimized for mobile view targets
    fontSize: "13px", 
    fontWeight: "500", 
    backgroundColor: "#111111", 
    color: "#ffffff", 
    border: "none", 
    borderRadius: "6px", 
    cursor: "pointer",
    whiteSpace: "nowrap" // Fixed: Stops button label words from wrapping or fracturing awkwardly
  },
  btnBack: {
    padding: "8px 12px",
    fontSize: "13px",
    fontWeight: "500",
    backgroundColor: "#ffffff",
    color: "#111111",
    border: "1px solid #cccccc",
    borderRadius: "6px",
    cursor: "pointer",
    whiteSpace: "nowrap"
  },
  emptyText: {
    fontSize: "14px",
    color: "#888888",
    textAlign: "center",
    padding: "2rem 0"
  }
};

export default Products;