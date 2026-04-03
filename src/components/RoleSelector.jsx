import { useAppState } from "../state/AppContext";

export function RoleSelector() {
  const {
    state: { role },
    dispatch
  } = useAppState();

  return (
    <label className="field">
      <span className="field-label">Role</span>
      <select
        className="field-input"
        value={role}
        onChange={(e) =>
          dispatch({ type: "SET_ROLE", payload: e.target.value })
        }
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </label>
  );
}

