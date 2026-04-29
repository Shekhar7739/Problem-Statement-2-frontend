const styles = {
  item: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "0.875rem 1rem",
    borderRadius: "10px",
    border: "1px solid #EAE6DF",
    background: "#FFFFFF",
    transition: "background 0.15s",
  },

  itemDone: {
    background: "#FAF8F5",
    border: "1px solid #EAE6DF",
  },
  checkbox: {
    width: "18px",
    height: "18px",
    cursor: "pointer",
    accentColor: "#1A1714",
    flexShrink: 0,
  },
  text: {
    flex: 1,
    fontSize: "0.95rem",
    color: "#1A1714",
    lineHeight: "1.4",
  },
  textDone: {
    textDecoration: "line-through",
    color: "#C4BEAF",
  },
  deleteBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "4px 6px",
    borderRadius: "6px",
    fontSize: "1rem",
    color: "#C4BEAF",
    lineHeight: 1,
    transition: "color 0.15s, background 0.15s",
  },
};

export default function TaskItem({ task, onToggle, onDelete }) {
  const itemStyle = task.completed
    ? { ...styles.item, ...styles.itemDone }
    : styles.item;

  const textStyle = task.completed
    ? { ...styles.text, ...styles.textDone }
    : styles.text;

  return (
    <li style={itemStyle} className="task-item">
      <input
        style={styles.checkbox}
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        title="Mark as completed"
      />

      <span style={textStyle}>{task.text}</span>

      <button
        style={styles.deleteBtn}
        onClick={() => onDelete(task.id)}
        title="Delete task"
        className="delete-btn"
      >
        ✕
      </button>

      <style>{`
        .task-item:hover           { background: #F5F2EE !important; }
        .delete-btn:hover          { color: #C0392B !important; background: #FEF0EE !important; }
      `}</style>
    </li>
  );
}
