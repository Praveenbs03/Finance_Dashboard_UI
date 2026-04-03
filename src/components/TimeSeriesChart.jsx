const formatDateShort = (value) =>
  new Date(value).toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric"
  });

export function TimeSeriesChart({ transactions }) {
  const daily = new Map();

  transactions.forEach((t) => {
    const current = daily.get(t.date) ?? 0;
    daily.set(
      t.date,
      current + (t.type === "income" ? t.amount : -t.amount)
    );
  });

  const points = Array.from(daily.entries())
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([date, net]) => ({ date, net }));

  if (!points.length) {
    return (
      <div className="card">
        <h3>Balance trend</h3>
        <p className="empty-state">No data yet. Add a transaction to begin.</p>
      </div>
    );
  }

  const maxAbs = Math.max(...points.map((p) => Math.abs(p.net)), 1);

  return (
    <div className="card">
      <h3>Daily net amount</h3>
      <div className="chart chart-bars">
        {points.map((p) => {
          const height = (Math.abs(p.net) / maxAbs) * 100;
          const isPositive = p.net >= 0;
          return (
            <div key={p.date} className="chart-bar-wrapper">
              <div
                className={`chart-bar ${isPositive ? "positive" : "negative"}`}
                style={{ height: `${height}%` }}
                title={`${formatDateShort(p.date)}: ${p.net}`}
              />
              <span className="chart-label">{formatDateShort(p.date)}</span>
            </div>
          );
        })}
      </div>
      <p className="chart-caption">
        Net income vs expenses per day. Taller bars mean bigger movements.
      </p>
    </div>
  );
}

