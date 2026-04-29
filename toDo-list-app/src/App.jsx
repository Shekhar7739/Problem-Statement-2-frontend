import React, { useState, useEffect } from "react";
import TaskInput from "./Components/TaskInput";
import TaskList from "./Components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = () => {
    setTasks([
      ...tasks,
      { id: Math.random(), title: newTask, completed: false },
    ]);
    setNewTask("");
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleCompleteTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  return (
    <div>
      <h1>Smart Task Tracker</h1>
      <TaskInput
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        onAdd={handleAddTask}
      />
      <TaskList
        tasks={tasks}
        onDelete={handleDeleteTask}
        onComplete={handleCompleteTask}
      />
      <p>Total Tasks: {tasks.length}</p>
      <p>Completed Tasks: {tasks.filter((task) => task.completed).length}</p>
    </div>
  );
}

export default App;
