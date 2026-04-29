import { useState, useEffect } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

const styles = {
  page: {
    minHeight: "100vh",
    background: "#FAF8F5",
    display: "flex",
    justifyContent: "center",
    padding: "3rem 1rem",
    fontFamily: "'DM Sans', sans-serif",
  },
  card: {
    background: "#FFFFFF",
    border: "1px solid #EAE6DF",
    borderRadius: "16px",
    padding: "2.5rem",
    width: "100%",
    maxWidth: "560px",
    alignSelf: "flex-start",
    boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
  },
  heading: {
    margin: "0 0 0.25rem",
    fontSize: "1.75rem",
    fontWeight: "700",
    color: "#1A1714",
    letterSpacing: "-0.03em",
    fontFamily: "'Lora', serif",
  },
  subheading: {
    margin: "0 0 2rem",
    fontSize: "0.875rem",
    color: "#9E9890",
  },
  statsRow: {
    display: "flex",
    gap: "12px",
    marginBottom: "2rem",
  },
  statBox: {
    flex: 1,
    background: "#FAF8F5",
    borderRadius: "10px",
    padding: "0.875rem 1rem",
    textAlign: "center",
  },
  statNumber: {
    display: "block",
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "#1A1714",
  },
  statLabel: {
    fontSize: "0.75rem",
    color: "#9E9890",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  },
  divider: {
    border: "none",
    borderTop: "1px solid #EAE6DF",
    margin: "1.5rem 0",
  },
};

export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("smart-tasks");
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("smart-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAdd = (text) => {
    const newTask = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggle = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;

  return (
    <div style={styles.page}>
      <link
        href="https://fonts.googleapis.com/css2?family=Lora:wght@700&family=DM+Sans:wght@400;500;700&display=swap"
        rel="stylesheet"
      />

      <div style={styles.card}>
        <h1 style={styles.heading}>Smart Task Tracker</h1>
        <p style={styles.subheading}>Stay focused. Get things done.</p>

        <div style={styles.statsRow}>
          <div style={styles.statBox}>
            <span style={styles.statNumber}>{total}</span>
            <span style={styles.statLabel}>Total</span>
          </div>
          <div style={styles.statBox}>
            <span style={styles.statNumber}>{completed}</span>
            <span style={styles.statLabel}>Completed</span>
          </div>
          <div style={styles.statBox}>
            <span style={styles.statNumber}>{total - completed}</span>
            <span style={styles.statLabel}>Remaining</span>
          </div>
        </div>

        <TaskInput onAdd={handleAdd} />

        <hr style={styles.divider} />

        <TaskList
          tasks={tasks}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
