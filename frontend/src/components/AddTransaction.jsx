import { useState, useContext } from "react";
import { addTransaction } from "../services/api";
import { AuthContext } from "../context/AuthContext";
import "../styles/transactions.css";

const AddTransaction = () => {
  const { user } = useContext(AuthContext);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addTransaction(
        { title, amount, type, category },
        user.token
      );

      alert("Transaction added successfully");

      setTitle("");
      setAmount("");
      setCategory("");
    } catch (err) {
      alert("Error adding transaction");
    }
  };

  return (
    <div className="transaction-form">
      <h3>Add Transaction</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          required
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <input
          type="text"
          placeholder="Category (Food, Salary...)"
          required
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default AddTransaction;
