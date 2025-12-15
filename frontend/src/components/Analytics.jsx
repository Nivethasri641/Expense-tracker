import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { getSummary } from "../services/api.js";
import "../styles/analytics.css";
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement);

const AnalyticsPage = () => {
  const { user } = useContext(AuthContext);
  const [summary, setSummary] = useState({});

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const res = await getSummary(user.token);
      setSummary(res.data);
    } catch {
      console.log("Error loading summary");
    }
  };


  // Removed lineData completely

  const pieData = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        data: [summary.totalIncome || 0, summary.totalExpense || 0],
        backgroundColor: ["#2ecc71", "#e74c3c"],
      },
    ],
  };

  return (
    <div className="analytics-page">
      <h2>Analytics Overview</h2>

      <div className="summary-cards">
        <div className="card income-card">
          <h3>Total Income</h3>
          <p>₹{summary.totalIncome}</p>
        </div>

        <div className="card expense-card">
          <h3>Total Expense</h3>
          <p>₹{summary.totalExpense}</p>
        </div>

        <div className="card balance-card">
          <h3>Balance</h3>
          <p>₹{summary.balance}</p>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart">
          <h3>Income vs Expense</h3>
          <div className="pie-wrapper">
          <Pie data={pieData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
