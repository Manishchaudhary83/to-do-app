import { useState } from "react";
import "./list.css";

function App() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState([]);

  const submit = () => {
    if (input.trim() === "") return;

    setTasks([...tasks, input]);
    setInput("");
  };

  const deleteTask = (index) => {
  const updatedList = tasks.filter((_, i) => i !== index);
  setTasks(updatedList);    
  };


  return (
    <div className="todo-box">
      <h2>To-do App</h2>

      <input
        type="text"
        value={input}
        placeholder="Enter a task..."
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={submit}>Add Task</button>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}
          <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
