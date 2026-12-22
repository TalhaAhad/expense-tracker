import { useEffect, useState } from "react";
import {
  getTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction,
} from "./api.js";
import Summary from "./components/Summary.jsx";
import Filters from "./components/Filters.jsx";
import TransactionForm from "./components/TransactionForm.jsx";
import TransactionItem from "./components/TransactionItem.jsx";

const CATEGORIES = ["Food", "Transport", "Bills", "Shopping", "Health", "Salary", "Other"];

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [filters, setFilters] = useState({ month: "", category: "" }); // khali = sab dikhao
  const [editing, setEditing] = useState(null); // jo entry edit ho rahi hai, warna null
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Server se list lao
  async function loadTransactions() {
    try {
      setTransactions(await getTransactions(filters));
      setError("");
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  // Page khulte hi, aur har dafa filter badalne par, list dobara lao
  useEffect(() => {
    loadTransactions();
  }, [filters]);

  // Edit ho raha ho to entry badlo, warna nayi banao. true = kaam ho gaya
  async function handleSave(data) {
    try {
      if (editing) {
        await updateTransaction(editing._id, data);
      } else {
        await addTransaction(data);
      }
      setEditing(null);
      await loadTransactions();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTransaction(id);
      if (editing?._id === id) setEditing(null); // mitayi hui entry ka form band karo
      await loadTransactions();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="app">
      <h1>Expense Tracker</h1>
      <Summary transactions={transactions} />

      {/* key badalne se form naya ban jata hai, is liye edit par sahi values aati hain */}
      <TransactionForm
        key={editing?._id ?? "new"}
        editing={editing}
        categories={CATEGORIES}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />

      {error && <p className="error" role="alert">{error}</p>}

      <Filters filters={filters} categories={CATEGORIES} onChange={setFilters} />

      {loading && <p className="message">Loading...</p>}
      {!loading && !error && transactions.length === 0 && (
        <p className="message">No transactions found.</p>
      )}

      <ul className="list">
        {transactions.map((transaction) => (
          <TransactionItem
            key={transaction._id}
            transaction={transaction}
            onEdit={setEditing}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </main>
  );
}
