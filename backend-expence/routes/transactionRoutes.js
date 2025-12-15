const express = require("express");
const Transaction = require("../models/Transaction");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

/* ===================== CRUD APIs ===================== */

// ➕ Add Transaction
router.post("/", authMiddleware, async (req, res) => {
  try {
    const transaction = await Transaction.create({
      ...req.body,
      userId: req.user.id
    });
    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 📄 Get All Transactions (Latest First)
router.get("/", authMiddleware, async (req, res) => {
  try {
    const transactions = await Transaction.find({
      userId: req.user.id
    }).sort({ date: -1 });

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✏️ Update Transaction
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const updatedTransaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedTransaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ❌ Delete Transaction
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await Transaction.findByIdAndDelete(req.params.id);
    res.json({ message: "Transaction deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ===================== ANALYTICS APIs ===================== */

// 📊 Total Income, Expense & Balance
router.get("/summary", authMiddleware, async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.id });

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((t) => {
      if (t.type === "income") totalIncome += t.amount;
      else totalExpense += t.amount;
    });

    res.json({
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🥧 Category-wise Expense (Pie Chart)
router.get("/category", authMiddleware, async (req, res) => {
  try {
    const categoryData = await Transaction.aggregate([
      {
        $match: {
          userId: req.user.id,
          type: "expense"
        }
      },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" }
        }
      }
    ]);

    res.json(categoryData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 📈 Monthly Income vs Expense (Bar / Line Chart)
router.get("/monthly", authMiddleware, async (req, res) => {
  try {
    const monthlyData = await Transaction.aggregate([
      {
        $match: { userId: req.user.id }
      },
      {
        $group: {
          _id: {
            month: { $month: "$date" },
            type: "$type"
          },
          total: { $sum: "$amount" }
        }
      },
      {
        $sort: { "_id.month": 1 }
      }
    ]);

    res.json(monthlyData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
