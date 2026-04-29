import React from 'react';

function TaskItem({ task, onDelete, onComplete }) {
  return (
    <li style={{ listStyle: 'none', padding: '10px' }}>
      {task.title}
      {' '}
      {(task.completed ? 'Completed' : 'Not completed')}
      {' '}
      {task.completed && (
        <button onClick={() => onDelete(task.id)}>Delete</button>
      )}
      {!(task.completed) && (
        <button onClick={() => onComplete(task.id)}>Complete</button>
      )}
    </li>
  );
}

function TaskList({ tasks, onDelete, onComplete }) {
  return (
    <ul style={{ listStyle: 'none', padding: '10px' }}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onDelete={onDelete} onComplete={onComplete} />
      ))}
    </ul>
  );
}

export default TaskList;
