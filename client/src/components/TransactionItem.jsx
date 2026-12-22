// List ki aik line
export default function TransactionItem({ transaction, onEdit, onDelete }) {
  const { _id, title, amount, type, category, date } = transaction;

  return (
    <li className="item">
      <div className="details">
        <strong>{title}</strong>
        <small>
          {category} · {date.slice(0, 10)}
        </small>
      </div>

      <span className={type}>
        {type === "income" ? "+" : "-"} Rs {amount.toLocaleString()}
      </span>

      <div className="actions">
        <button className="secondary" onClick={() => onEdit(transaction)}>Edit</button>
        <button className="danger" onClick={() => onDelete(_id)}>Delete</button>
      </div>
    </li>
  );
}
