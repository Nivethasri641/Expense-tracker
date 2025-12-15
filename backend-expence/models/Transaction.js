const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    title: String,
    amount: Number,
    category: String,
    type: {
      type: String,
      enum: ["income", "expense"]
    },
    date: {
      type: Date,
      default: Date.now
    },
    notes: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Transaction", transactionSchema);
