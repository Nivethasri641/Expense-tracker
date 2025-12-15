import axios from "axios";

const API = axios.create({
  baseURL: "https://expense-tracker-dnta.onrender.com/api"
});

// AUTH
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);

// TRANSACTIONS
export const getTransactions = (token) =>
  API.get("/transactions", { headers: { Authorization: token } });

export const addTransaction = (data, token) =>
  API.post("/transactions", data, { headers: { Authorization: token } });

export const deleteTransaction = (id, token) =>
  API.delete(`/transactions/${id}`, { headers: { Authorization: token } });

// ANALYTICS
export const getSummary = (token) =>
  API.get("/transactions/summary", { headers: { Authorization: token } });

// Category-wise expense (matches backend /category)
export const getCategorySummary = (token) =>
  API.get("/transactions/category", { headers: { Authorization: token } });

// Optional: monthly data
export const getMonthlyData = (token) =>
  API.get("/transactions/monthly", { headers: { Authorization: token } });
