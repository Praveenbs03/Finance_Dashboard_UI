export function ThemeToggle({ value, onChange }) {
  const isDark = value === "dark";
  return (
    <button
      type="button"
      className="button subtle"
      onClick={() => onChange(isDark ? "light" : "dark")}
      aria-label="Toggle dark mode"
    >
      {isDark ? "☾ Dark" : "☀ Light"}
    </button>
  );
}

