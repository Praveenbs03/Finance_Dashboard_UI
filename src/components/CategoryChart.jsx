export function CategoryChart({ transactions }) {
  const byCategory = new Map();

  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      const current = byCategory.get(t.category) ?? 0;
      byCategory.set(t.category, current + t.amount);
    });

  const entries = Array.from(byCategory.entries()).sort(
    (a, b) => b[1] - a[1]
  );

  if (!entries.length) {
    return (
      <div className="card">
        <h3>Spending by category</h3>
        <p className="empty-state">
          No expenses yet. Once you add expenses, you will see a breakdown here.
        </p>
      </div>
    );
  }

  const total = entries.reduce((sum, [, value]) => sum + value, 0);

  return (
    <div className="card">
      <h3>Spending by category</h3>
      <div className="chart chart-categories">
        {entries.map(([category, value]) => {
          const percent = Math.round((value / total) * 100);
          return (
            <div key={category} className="category-row">
              <div className="category-label">
                <span className="category-dot" />
                <span>{category}</span>
              </div>
              <div className="category-bar">
                <div
                  className="category-bar-fill"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="category-value">{percent}%</span>
            </div>
          );
        })}
      </div>
      <p className="chart-caption">
        Percentage of your total expenses attributed to each category.
      </p>
    </div>
  );
}

