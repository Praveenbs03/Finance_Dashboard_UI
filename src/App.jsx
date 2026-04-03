import { useEffect } from "react";
import { useAppState } from "./state/AppContext";
import { RoleSelector } from "./components/RoleSelector";
import { SummaryCards } from "./components/SummaryCards";
import { TimeSeriesChart } from "./components/TimeSeriesChart";
import { CategoryChart } from "./components/CategoryChart";
import { TransactionsSection } from "./components/TransactionsSection";
import { InsightsPanel } from "./components/InsightsPanel";
import { ThemeToggle } from "./components/ThemeToggle";

function computeSummary(transactions) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  const balance = income - expenses;
  return { income, expenses, balance };
}

function App() {
  const {
    state: { transactions, theme },
    dispatch
  } = useAppState();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const summary = computeSummary(transactions);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1 className="app-title">Finance Dashboard</h1>
          <p className="app-subtitle">
            Track your balance, transactions, and spending patterns.
          </p>
        </div>
        <div className="header-controls">
          <RoleSelector />
          <ThemeToggle
            value={theme}
            onChange={(next) =>
              dispatch({ type: "SET_THEME", payload: next })
            }
          />
        </div>
      </header>

      <main className="app-main">
        <section className="grid-2">
          <SummaryCards summary={summary} />
          <TimeSeriesChart transactions={transactions} />
        </section>

        <section className="grid-2 stack-on-mobile">
          <CategoryChart transactions={transactions} />
          <InsightsPanel transactions={transactions} />
        </section>

        <TransactionsSection />
      </main>
    </div>
  );
}

export default App;

