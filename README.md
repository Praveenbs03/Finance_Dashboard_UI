# Finance Dashboard UI (React)

A simple, responsive finance dashboard built with React and Vite. It uses mock data only and focuses on frontend structure, state management, and user experience.

## Features mapped to requirements

- **Dashboard overview**
  - Summary cards for **Total Balance**, **Total Income**, and **Total Expenses**
  - Time-based visualization: **daily net amount bar chart**
  - Categorical visualization: **spending by category horizontal bars**
- **Transactions section**
  - List with **date, description, category, type, amount**
  - **Search by description/category**
  - **Filter by type** (all / income / expense)
  - **Sorting** (date asc/desc, amount asc/desc)
- **Role-based UI (frontend only)**
  - `Viewer` role: can only see data
  - `Admin` role: can **add, edit, delete** transactions
  - Role is switched via a dropdown in the header
- **Insights**
  - Highest spending category
  - Month-over-month expense comparison (when data exists)
  - Overall savings rate across the dataset
- **State management**
  - Centralized `AppContext` with `useReducer`
  - Manages **transactions**, **filters**, **role**, and **theme**
- **UI & UX**
  - Responsive layout (cards, charts, and table adapt to small screens)
  - Mobile-friendly transaction list (table collapses into stacked rows)
  - Clear empty states (no data / no matching filters)
- **Optional enhancements**
  - **Dark / light mode toggle** in the header (pure CSS variables)

## Tech stack & decisions

- **React 18** + **Vite** for a fast, modern dev setup.
- **Plain CSS** (`src/index.css`) using CSS variables for theming and a card-based layout, instead of a CSS framework, to better show hand-crafted styling.
- **Context + reducer** pattern for predictable and scalable state management without external libraries.
- **Mock in-memory data** only — no backend or persistence, as the focus is UI and behavior.

## Getting started

Prerequisites:

- Node.js 18+ and npm installed.

Steps:

```bash
npm install
npm run dev
```

Then open the URL printed in the terminal (usually `http://localhost:5173`).

## How to use the dashboard

- **Switch role**
  - Use the **Role** dropdown in the top-right of the header.
  - `Viewer`: read-only; cannot see add/edit/delete controls.
  - `Admin`: can add a new transaction or edit/delete existing ones.
- **Add a transaction (Admin)**
  - In `Admin` mode, click **“+ Add transaction”** in the Transactions card.
  - Fill in **date, type, amount, description, category**, then click **Save**.
- **Edit / delete (Admin)**
  - Click **Edit** on a row to update it, or **Delete** to remove it.
- **Filter & search**
  - Use the search box to filter by **description or category**.
  - Change **type** filter and **sort order** from the dropdowns above the table.

## Folder structure (simplified)

- `src/main.jsx` – React entry point, wraps the app in `AppProvider`.
- `src/App.jsx` – High-level layout; wires summary, charts, transactions, and insights.
- `src/state/AppContext.jsx` – Global state (transactions, filters, role, theme).
- `src/components/`
  - `SummaryCards.jsx` – Total balance/income/expenses cards.
  - `TimeSeriesChart.jsx` – Daily net amount mini bar chart.
  - `CategoryChart.jsx` – Expense breakdown by category.
  - `TransactionsSection.jsx` – Filters, table, and admin add/edit UI.
  - `InsightsPanel.jsx` – Derived insights from the data.
  - `RoleSelector.jsx` – Simple role dropdown.
  - `ThemeToggle.jsx` – Dark/light mode switch.

## Assumptions & limitations

- All data is **mocked in the frontend** and reset on page reload.
- Currency is formatted as **INR** and dates use an `en-IN` locale.
- Role selection is purely a **UI simulation** (no real authentication or authorization).

This setup is intentionally simple but structured to be easy to extend (e.g., plug in a backend, add local storage, or integrate a charting library later).

