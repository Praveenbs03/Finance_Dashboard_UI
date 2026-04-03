function getInsights(transactions) {
  if (!transactions.length) {
    return ["No data yet. Add a few transactions to see insights."];
  }

  const expenses = transactions.filter((t) => t.type === "expense");
  const income = transactions.filter((t) => t.type === "income");

  const totalIncome = income.reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);

  const byCategory = new Map();
  expenses.forEach((t) => {
    const current = byCategory.get(t.category) ?? 0;
    byCategory.set(t.category, current + t.amount);
  });
  const highestCategory =
    byCategory.size > 0
      ? Array.from(byCategory.entries()).sort((a, b) => b[1] - a[1])[0]
      : null;

  const byMonth = new Map();
  expenses.forEach((t) => {
    const month = t.date.slice(0, 7); // YYYY-MM
    const current = byMonth.get(month) ?? 0;
    byMonth.set(month, current + t.amount);
  });
  const months = Array.from(byMonth.entries()).sort(([a], [b]) =>
    a < b ? -1 : 1
  );
  const last = months[months.length - 1];
  const prev = months[months.length - 2];

  const insights = [];

  if (highestCategory) {
    insights.push(
      `Your highest spending category is ${highestCategory[0]} at ₹${highestCategory[1].toLocaleString(
        "en-IN"
      )}.`
    );
  }

  if (last && prev) {
    const diff = last[1] - prev[1];
    const direction = diff >= 0 ? "higher" : "lower";
    insights.push(
      `This month\u2019s expenses are ₹${Math.abs(
        diff
      ).toLocaleString("en-IN")} ${direction} than the previous month.`
    );
  }

  if (totalIncome > 0) {
    const savingsRate = Math.round(
      ((totalIncome - totalExpenses) / totalIncome) * 100
    );
    insights.push(
      `Your savings rate across all data is ${savingsRate}% of your income.`
    );
  }

  return insights;
}

export function InsightsPanel({ transactions }) {
  const insights = getInsights(transactions);

  return (
    <div className="card">
      <h3>Insights</h3>
      <ul className="insights-list">
        {insights.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

