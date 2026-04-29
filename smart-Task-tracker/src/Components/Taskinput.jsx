import { useState } from "react";

const styles = {
  row: {
    display: "flex",
    gap: "10px",
    marginBottom: "0.5rem",
  },
  input: {
    flex: 1,
    padding: "0.7rem 1rem",
    fontSize: "0.95rem",
    fontFamily: "inherit",
    border: "1.5px solid #EAE6DF",
    borderRadius: "10px",
    outline: "none",
    background: "#FAF8F5",
    color: "#1A1714",
    transition: "border-color 0.2s",
  },
  btn: {
    padding: "0.7rem 1.25rem",
    fontSize: "0.9rem",
    fontWeight: "600",
    fontFamily: "inherit",
    background: "#1A1714",
    color: "#FAF8F5",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "background 0.2s, transform 0.1s",
    whiteSpace: "nowrap",
  },
};

export default function TaskInput({ onAdd }) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = () => {
    if (!inputValue.trim()) return;
    onAdd(inputValue);
    setInputValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div style={styles.row}>
      <input
        style={styles.input}
        type="text"
        placeholder="What needs to be done?"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className="task-input"
      />
      <button
        style={styles.btn}
        onClick={handleSubmit}
        className="add-btn"
        title="Add task"
      >
        + Add
      </button>

      <style>{`
        .task-input:focus { border-color: #1A1714 !important; }
        .add-btn:hover    { background: #3D3830 !important; }
        .add-btn:active   { transform: scale(0.97); }
      `}</style>
    </div>
  );
}
