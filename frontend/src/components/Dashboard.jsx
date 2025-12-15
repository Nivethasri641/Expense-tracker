import React from "react";
import Navbar from "./Navbar";
import Analytics from "./Analytics";
import AddTransaction from "./AddTransaction";
import TransactionList from "./TransactionList";
import "../styles/dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Navbar />

      <div className="dashboard-section">
        <Analytics />
      </div>
      <div className="dashboard-section">
        <AddTransaction />
      </div>

      <div className="dashboard-section">
        <TransactionList />
      </div>
    </div>
  );
};

export default Dashboard;
