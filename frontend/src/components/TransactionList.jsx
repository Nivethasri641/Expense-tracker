import { useEffect, useState, useContext } from "react";
import { getTransactions, deleteTransaction } from "../services/api.js";
import { AuthContext } from "../context/AuthContext";
import "../styles/transactions.css";

const TransactionList = () => {
  const { user } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);

  // Fetch all transactions
  const fetchData = async () => {
    try {
      const res = await getTransactions(user.token);
      setTransactions(res.data);
    } catch (err) {
      console.log("Error fetching transactions");
    }
  };

  // Delete a transaction
  const handleDelete = async (id) => {
    try {
      await deleteTransaction(id, user.token);
      setTransactions(transactions.filter((t) => t._id !== id));
    } catch (err) {
      alert("Error deleting transaction");
    }
  };

  useEffect(() => {
    fetchData();
  }, 
 );

  return (
    <div className="transactions-container">
      <h3>Transaction History</h3>

      <div className="transaction-list">
        {transactions.map((t) => (
          <div className="transaction-card" key={t._id}>
            <div>
              <h4 className="t-title">{t.title}</h4>
              <p className="t-category">{t.category}</p>
              <p className="t-date">
                {new Date(t.date).toLocaleDateString()}
              </p>
            </div>

            <div className="t-right">
              <p
                className={
                  t.type === "income"
                    ? "t-amount income"
                    : "t-amount expense"
                }
              >
                ₹{t.amount}
              </p>

              <button className="delete-btn" onClick={() => handleDelete(t._id)}>
                ✖
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;
