import express from "express";
import Transaction from "../models/Transaction.js";

const router = express.Router();

// Request se sirf wohi cheezein lo jo hamein chahiyein
function readBody(req) {
  const { title, amount, type, category, date } = req.body ?? {};
  return { title, amount, type, category, date };
}

// GET /api/transactions?month=2026-12&category=Food   (dono filters marzi ke hain)
router.get("/", async (req, res) => {
  const { month, category } = req.query;
  const filter = {};

  if (category) filter.category = category;

  if (month) {
    // Mahine ki pehli tareekh se le kar agle mahine ki pehli tareekh se pehle tak
    const start = new Date(`${month}-01T00:00:00Z`);
    const end = new Date(start);
    end.setUTCMonth(end.getUTCMonth() + 1);
    filter.date = { $gte: start, $lt: end };
  }

  // Nayi tareekh sab se upar
  const transactions = await Transaction.find(filter).sort({ date: -1, createdAt: -1 });
  res.json(transactions);
});

// POST /api/transactions: nayi entry
router.post("/", async (req, res) => {
  const transaction = await Transaction.create(readBody(req));
  res.status(201).json(transaction);
});

// PUT /api/transactions/:id: poori entry badlo
router.put("/:id", async (req, res) => {
  const transaction = await Transaction.findById(req.params.id);
  if (!transaction) {
    return res.status(404).json({ message: "Transaction not found" });
  }

  transaction.set(readBody(req));
  await transaction.save();
  res.json(transaction);
});

// DELETE /api/transactions/:id: entry mitao
router.delete("/:id", async (req, res) => {
  const transaction = await Transaction.findByIdAndDelete(req.params.id);
  if (!transaction) {
    return res.status(404).json({ message: "Transaction not found" });
  }

  res.json({ message: "Transaction deleted" });
});

export default router;
