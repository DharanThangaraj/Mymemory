import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // Add Task
  const addTask = () => {
    if (task.trim() === "") return;

    setTodos([...todos, { id: Date.now(), text: task }]);
    setTask("");
  };

  // Delete Task
  const deleteTask = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // Start Edit
  const startEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  // Save Edited Task
  const saveEdit = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, text: editText } : t
      )
    );
    setEditId(null);
    setEditText("");
  };

  return (
    <div className="container">
      <h2>Todo List</h2>

      <div className="input-box">
        <input
          type="text"
          value={task}
          placeholder="Enter task..."
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.map((t) => (
          <li key={t.id}>
            {editId === t.id ? (
              <>
                <input
                  className="edit-input"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />

                <button className="save" onClick={() => saveEdit(t.id)}>
                  Save
                </button>
              </>
            ) : (
              <>
                <span>{t.text}</span>

                <div className="actions">
                  <button className="edit" onClick={() => startEdit(t.id, t.text)}>
                    Edit
                  </button>

                  <button className="delete" onClick={() => deleteTask(t.id)}>
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
