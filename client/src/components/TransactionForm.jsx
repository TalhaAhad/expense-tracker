import { useState } from "react";

// Nayi entry ki shuruaati values
function getEmptyForm() {
  return {
    title: "",
    amount: "",
    type: "expense",
    category: "Food",
    date: new Date().toLocaleDateString("en-CA"), // aaj ki tareekh: 2026-12-22
  };
}

// Edit ke liye purani entry ki values
function getEditForm({ title, amount, type, category, date }) {
  return { title, amount, type, category, date: date.slice(0, 10) };
}

// Add aur edit, dono ke liye yahi form hai
export default function TransactionForm({ editing, categories, onSave, onCancel }) {
  const [form, setForm] = useState(editing ? getEditForm(editing) : getEmptyForm());

  // Har box isi function se chalta hai. Box ka "name" batata hai ke kya badalna hai.
  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault(); // page ko refresh hone se roko

    const saved = await onSave(form);
    if (saved) setForm({ ...form, title: "", amount: "" }); // agli entry ke liye tayyar
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{editing ? "Edit transaction" : "Add transaction"}</h2>

      <label className="wide">
        Title
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          required
          autoFocus={Boolean(editing)}
        />
      </label>

      <label>
        Amount (Rs)
        <input
          name="amount"
          type="number"
          min="1"
          step="any"
          value={form.amount}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Date
        <input name="date" type="date" value={form.date} onChange={handleChange} required />
      </label>

      <label>
        Type
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </label>

      <label>
        Category
        <select name="category" value={form.category} onChange={handleChange}>
          {categories.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>

      <div className="wide actions">
        <button type="submit">{editing ? "Save" : "Add"}</button>
        {editing && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
