function formatCurrency(value) {
  return value.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  });
}

export function SummaryCards({ summary }) {
  const { balance, income, expenses } = summary;

  return (
    <div className="card summary-grid">
      <div className="summary-card">
        <h3>Total Balance</h3>
        <p className="summary-value">{formatCurrency(balance)}</p>
        <p className="summary-caption">
          Income minus expenses for all time.
        </p>
      </div>
      <div className="summary-card">
        <h3>Total Income</h3>
        <p className="summary-value positive">{formatCurrency(income)}</p>
        <p className="summary-caption">Money coming into your accounts.</p>
      </div>
      <div className="summary-card">
        <h3>Total Expenses</h3>
        <p className="summary-value negative">{formatCurrency(expenses)}</p>
        <p className="summary-caption">Money you have spent.</p>
      </div>
    </div>
  );
}

