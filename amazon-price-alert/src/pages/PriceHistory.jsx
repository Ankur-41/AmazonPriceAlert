import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function PriceHistory() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [productName, setProductName] = useState(""); 
  const [labels, setLabels] = useState([]);
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  useEffect(() => {
    const fetchPriceHistory = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await API.get(`product/price_history_graph/${productId}/`);
        
        if (response.data && response.data.length > 0) {
          setProductName(response.data[0].product_name || "Product Price Trend");
        } else {
          setProductName("Product Price Trend");
        }

        setLabels(response.data.map((item) => item.date));
        setPrices(response.data.map((item) => item.price));
      } catch (err) {
        console.error(err);
        setError("Failed to load price history.");
      } finally {
        setLoading(false);
      }
    };

    fetchPriceHistory();
  }, [productId]);

  const data = {
    labels,
    datasets: [
      {
        label: "Price Trend (₹)",
        data: prices,
        borderColor: "#111111", 
        backgroundColor: "rgba(17, 17, 17, 0.05)",
        borderWidth: 2,
        tension: 0.3,
        pointBackgroundColor: "#111111",
        pointBorderColor: "#ffffff",
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // Fixed: Allows canvas to scale its height safely on dynamic screen grids
    plugins: {
      legend: {
        labels: {
          color: "#444444",
          font: { family: "sans-serif", size: 12 }
        }
      }
    },
    scales: {
      x: {
        grid: { color: "#eeeeee" },
        ticks: { color: "#666666" }
      },
      y: {
        grid: { color: "#eeeeee" },
        ticks: { color: "#666666" }
      }
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.headerRow}>
          <h2 style={styles.title}>{loading ? "Loading..." : productName}</h2>
          <button style={styles.btnBack} onClick={() => navigate("/products")}>
            Back
          </button>
        </div>
        <p style={styles.sub}>Historical tracking data over time</p>

        {loading && <p style={styles.loadingText}>Loading tracking records...</p>}
        {error && <p style={styles.error}>{error}</p>}
        
        {!loading && !error && (
          <div style={styles.chartWrapper}>
            <div style={styles.chartCanvasContainer}>
              <Line data={data} options={options} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { 
    minHeight: "100vh", 
    width: "100%", // Fixed: Removed 100vw to ensure smooth standard cross-device scrolling
    display: "flex", 
    alignItems: "center", 
    justifyContent: "center", 
    backgroundColor: "#f5f5f5",
    boxSizing: "border-box",
    padding: "1.5rem" // Fixed: Spacing layer protecting physical device limits
  },
  card: { 
    backgroundColor: "#ffffff", 
    border: "1px solid #e0e0e0", 
    borderRadius: "12px", 
    padding: "2rem", 
    width: "100%", 
    maxWidth: "750px", 
    boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
    boxSizing: "border-box"
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "4px",
    gap: "12px"
  },
  title: { 
    fontSize: "20px", 
    fontWeight: "600", 
    color: "#111111",
    margin: 0,
    maxWidth: "70%", 
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  },
  sub: { 
    fontSize: "14px", 
    color: "#666666", 
    marginBottom: "1.5rem"
  },
  chartWrapper: { 
    width: "100%",
    marginTop: "0.5rem",
    overflowX: "auto", // Fixed: Provides lateral finger scroll tracking on small phones
    WebkitOverflowScrolling: "touch"
  },
  chartCanvasContainer: {
    width: "100%",
    minWidth: "500px", // Fixed: Prevents the graph data from squashing flat on narrow phone viewports
    height: "320px" // Fixed: Sets a stable rendering frame size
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
  loadingText: {
    fontSize: "14px",
    color: "#666666",
    textAlign: "center",
    padding: "2rem 0"
  },
  error: { 
    fontSize: "13px", 
    color: "#c0392b", 
    textAlign: "center",
    padding: "1rem 0"
  },
};

export default PriceHistory;