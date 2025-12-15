import { useState } from "react";
import "../styles/filter.css";

const FilterBar = ({ onFilterChange }) => {
  const [month, setMonth] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");

  const handleChange = () => {
    onFilterChange({ month, type, category });
  };

  return (
    <div className="filter-bar">
      <select value={month} onChange={(e) => { setMonth(e.target.value); handleChange(); }}>
        <option value="">All Months</option>
        {[...Array(12)].map((_, i) => (
          <option key={i + 1} value={i + 1}>
            Month {i + 1}
          </option>
        ))}
      </select>

      <select value={type} onChange={(e) => { setType(e.target.value); handleChange(); }}>
        <option value="">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => { setCategory(e.target.value); handleChange(); }}
      />
    </div>
  );
};

export default FilterBar;
