// Upar ke teen dabbe: aamdani, kharcha aur bachat
export default function Summary({ transactions }) {
  // Aik type (income ya expense) ki saari raqam jama karo
  function getTotal(type) {
    return transactions
      .filter((item) => item.type === type)
      .reduce((total, item) => total + item.amount, 0);
  }

  const income = getTotal("income");
  const expense = getTotal("expense");

  return (
    <section className="summary">
      <div>
        <span>Income</span>
        <strong className="income">Rs {income.toLocaleString()}</strong>
      </div>
      <div>
        <span>Expenses</span>
        <strong className="expense">Rs {expense.toLocaleString()}</strong>
      </div>
      <div>
        <span>Balance</span>
        <strong>Rs {(income - expense).toLocaleString()}</strong>
      </div>
    </section>
  );
}
