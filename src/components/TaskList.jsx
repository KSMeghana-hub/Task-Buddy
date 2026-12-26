import React from 'react'

export default function TaskList({ tasks, updateTasks, deleteTasks }) {
  const togglecomplete = (index) => {
    const updatedTask = {
      ...tasks[index],
      completed: !tasks[index].completed
    }

    updateTasks(updatedTask, index)
  }

  return (
    <ul className='task-list'>
      {tasks.map((task, index) => (
        <li
          key={index}
          className={task.completed ? 'completed' : ""}
        >
          <div>
            <span>{task.text}</span>
            <small>({task.priority}, {task.category})</small>
          </div>

          <div>
            <button onClick={() => togglecomplete(index)}>
              {task.completed ? "Undo" : "Complete"}
            </button>

            <button onClick={() => deleteTasks(index)}>
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}