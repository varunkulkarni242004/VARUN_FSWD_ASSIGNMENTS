import { useState } from 'react'

export default function App() {
  const [task, setTask] = useState('')
  const [list, setList] = useState([])

  const addTask = () => {
    if (task.trim() !== '') {
      setList([...list, task])
      setTask('')
    }
  }

  const deleteTask = (index) => {
    setList(list.filter((_, i) => i !== index))
  }

  return (
    <div className="container">
      <h1>Task List</h1>
      <div className="inputBox">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task"
        />
        <button onClick={addTask}>Add</button>
      </div>
      <ul>
        {list.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}