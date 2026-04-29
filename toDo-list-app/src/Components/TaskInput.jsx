import React from "react";

function TaskInput({ value, onChange, onAdd }) {
  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Enter new task"
        style={{ width: "100%", height: "30px", fontSize: "18px" }}
      />
      <button onClick={onAdd}>Add Task</button>
    </div>
  );
}

export default TaskInput;
