import { useMemo, useState } from "react";
import { useAppState } from "../state/AppContext";

const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });

const formatAmount = (value, type) =>
  `${type === "expense" ? "-" : "+"}₹${value.toLocaleString("en-IN")}`;

function TransactionForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    initial ?? {
      date: new Date().toISOString().slice(0, 10),
      description: "",
      amount: "",
      category: "",
      type: "expense"
    }
  );

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.description || !form.category || !form.date || !form.amount) {
      return;
    }
    const amount = Number(form.amount);
    if (Number.isNaN(amount) || amount <= 0) return;
    onSubmit({ ...form, amount });
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label className="field">
          <span className="field-label">Date</span>
          <input
            type="date"
            name="date"
            className="field-input"
            value={form.date}
            onChange={handleChange}
          />
        </label>
        <label className="field">
          <span className="field-label">Type</span>
          <select
            name="type"
            className="field-input"
            value={form.type}
            onChange={handleChange}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>
        <label className="field">
          <span className="field-label">Amount (₹)</span>
          <input
            type="number"
            name="amount"
            className="field-input"
            value={form.amount}
            onChange={handleChange}
            min="1"
          />
        </label>
      </div>
      <div className="form-row">
        <label className="field">
          <span className="field-label">Description</span>
          <input
            type="text"
            name="description"
            className="field-input"
            value={form.description}
            onChange={handleChange}
            placeholder="e.g. Groceries, Rent"
          />
        </label>
        <label className="field">
          <span className="field-label">Category</span>
          <input
            type="text"
            name="category"
            className="field-input"
            value={form.category}
            onChange={handleChange}
            placeholder="e.g. Food, Housing"
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit" className="button primary">
          Save
        </button>
        <button
          type="button"
          className="button subtle"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export function TransactionsSection() {
  const {
    state: { transactions, filter, role },
    dispatch
  } = useAppState();

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const filtered = useMemo(() => {
    let result = [...transactions];

    if (filter.query) {
      const q = filter.query.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

    if (filter.type !== "all") {
      result = result.filter((t) => t.type === filter.type);
    }

    switch (filter.sortBy) {
      case "date-asc":
        result.sort((a, b) => (a.date < b.date ? -1 : 1));
        break;
      case "amount-desc":
        result.sort((a, b) => b.amount - a.amount);
        break;
      case "amount-asc":
        result.sort((a, b) => a.amount - b.amount);
        break;
      default:
        result.sort((a, b) => (a.date > b.date ? -1 : 1));
    }

    return result;
  }, [transactions, filter]);

  const editing = editingId
    ? transactions.find((t) => t.id === editingId) ?? null
    : null;

  function updateFilter(patch) {
    dispatch({ type: "SET_FILTER", payload: patch });
  }

  function handleAdd(tx) {
    dispatch({ type: "ADD_TRANSACTION", payload: tx });
    setIsAdding(false);
  }

  function handleUpdate(tx) {
    dispatch({ type: "UPDATE_TRANSACTION", payload: { ...tx, id: editingId } });
    setEditingId(null);
  }

  function handleDelete(id) {
    if (!window.confirm("Delete this transaction?")) return;
    dispatch({ type: "DELETE_TRANSACTION", payload: id });
  }

  return (
    <section className="card">
      <div className="transactions-header">
        <div>
          <h2>Transactions</h2>
          <p className="section-subtitle">
            Search, filter, and explore all your activity.
          </p>
        </div>
        {role === "admin" && !isAdding && !editing && (
          <button
            type="button"
            className="button primary"
            onClick={() => setIsAdding(true)}
          >
            + Add transaction
          </button>
        )}
      </div>

      <div className="transactions-filters">
        <input
          type="search"
          placeholder="Search description or category"
          className="field-input"
          value={filter.query}
          onChange={(e) => updateFilter({ query: e.target.value })}
        />
        <select
          className="field-input"
          value={filter.type}
          onChange={(e) => updateFilter({ type: e.target.value })}
        >
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expenses</option>
        </select>
        <select
          className="field-input"
          value={filter.sortBy}
          onChange={(e) => updateFilter({ sortBy: e.target.value })}
        >
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Amount high → low</option>
          <option value="amount-asc">Amount low → high</option>
        </select>
      </div>

      {role === "viewer" && (
        <p className="role-hint">
          You are in <strong>Viewer</strong> mode. Switch to{" "}
          <strong>Admin</strong> to add or edit transactions.
        </p>
      )}

      {isAdding && role === "admin" && (
        <TransactionForm
          onSubmit={handleAdd}
          onCancel={() => setIsAdding(false)}
        />
      )}

      {editing && role === "admin" && (
        <TransactionForm
          initial={editing}
          onSubmit={handleUpdate}
          onCancel={() => setEditingId(null)}
        />
      )}

      <div className="table-wrapper">
        {filtered.length === 0 ? (
          <p className="empty-state">
            No transactions match your filters. Try clearing the search or
            changing type/sort.
          </p>
        ) : (
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th className="align-right">Amount</th>
                {role === "admin" && <th />}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td>{formatDate(t.date)}</td>
                  <td>{t.description}</td>
                  <td>{t.category}</td>
                  <td className={t.type === "income" ? "pill-income" : "pill-expense"}>
                    {t.type}
                  </td>
                  <td className="align-right">
                    <span
                      className={
                        t.type === "income" ? "amount income" : "amount expense"
                      }
                    >
                      {formatAmount(t.amount, t.type)}
                    </span>
                  </td>
                  {role === "admin" && (
                    <td className="row-actions">
                      <button
                        type="button"
                        className="button subtle small"
                        onClick={() => {
                          setEditingId(t.id);
                          setIsAdding(false);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="button subtle small danger"
                        onClick={() => handleDelete(t.id)}
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}

