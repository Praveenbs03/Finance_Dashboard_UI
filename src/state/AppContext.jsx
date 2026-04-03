import React, { createContext, useContext, useMemo, useReducer } from "react";

const initialTransactions = [
  {
    id: 1,
    date: "2026-03-28",
    description: "Salary",
    amount: 4200,
    category: "Income",
    type: "income"
  },
  {
    id: 2,
    date: "2026-03-29",
    description: "Groceries",
    amount: 120,
    category: "Food",
    type: "expense"
  },
  {
    id: 3,
    date: "2026-03-30",
    description: "Rent",
    amount: 1500,
    category: "Housing",
    type: "expense"
  },
  {
    id: 4,
    date: "2026-03-31",
    description: "Stocks",
    amount: 300,
    category: "Investments",
    type: "expense"
  },
  {
    id: 5,
    date: "2026-04-01",
    description: "Freelance",
    amount: 800,
    category: "Income",
    type: "income"
  }
];

const AppContext = createContext(null);

const initialState = {
  role: "viewer",
  theme: "light",
  transactions: initialTransactions,
  filter: {
    query: "",
    type: "all",
    sortBy: "date-desc"
  }
};

function appReducer(state, action) {
  switch (action.type) {
    case "SET_ROLE":
      return { ...state, role: action.payload };
    case "SET_THEME":
      return { ...state, theme: action.payload };
    case "SET_FILTER":
      return { ...state, filter: { ...state.filter, ...action.payload } };
    case "ADD_TRANSACTION":
      return {
        ...state,
        transactions: [
          { ...action.payload, id: Date.now() },
          ...state.transactions
        ]
      };
    case "UPDATE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        )
      };
    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload)
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const value = useMemo(
    () => ({
      state,
      dispatch
    }),
    [state]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppProvider");
  }
  return ctx;
}

