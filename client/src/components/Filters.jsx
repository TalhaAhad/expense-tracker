// Mahina aur category chunne ke liye
export default function Filters({ filters, categories, onChange }) {
  return (
    <section className="filters">
      <label>
        Month
        <input
          type="month"
          value={filters.month}
          onChange={(event) => onChange({ ...filters, month: event.target.value })}
        />
      </label>

      <label>
        Category
        <select
          value={filters.category}
          onChange={(event) => onChange({ ...filters, category: event.target.value })}
        >
          <option value="">All</option>
          {categories.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>

      <button className="secondary" onClick={() => onChange({ month: "", category: "" })}>
        Clear
      </button>
    </section>
  );
}
