import React, { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleAddTask = () => {
    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIndex] = input;
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      setTasks([...tasks, input]);
    }
    setInput("");
  };

  const handleEdit = (index) => {
    setInput(tasks[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };
  return (
    <div className="container">
      <h2>TO DO LIST</h2>
      <div className="input-group">
        <input
          type="text"
          value={input}
          placeholder="enter a task"
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={handleAddTask}>
          {editIndex !== null ? "update" : "Add"}
        </button>
      </div>
      <ul className="task-list">
        {tasks.length === 0 && <li>No task yet</li>}
        {tasks.map((task, index) => (
          <li key={index}>
            <span>{task}</span>
            <button onClick={() => handleEdit(index)}>EDIT</button>
            <button onClick={() => handleDelete(index)}>DELETE</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
