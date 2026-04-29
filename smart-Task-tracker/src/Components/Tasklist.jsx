import TaskItem from "./TaskItem";

const styles = {
  empty: {
    textAlign: "center",
    padding: "2.5rem 1rem",
    color: "#C4BEAF",
    fontSize: "0.9rem",
    lineHeight: "1.6",
  },
  icon: {
    fontSize: "2rem",
    display: "block",
    marginBottom: "0.5rem",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
};

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div style={styles.empty}>
        <span style={styles.icon}>🗒️</span>
        No tasks yet. Add one above!
      </div>
    );
  }

  return (
    <ul style={{ ...styles.list, listStyle: "none", margin: 0, padding: 0 }}>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
