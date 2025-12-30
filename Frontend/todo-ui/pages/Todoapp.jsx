import { useEffect, useState } from "react";
import "../styles/Todo.css"

const API_URL = "http://localhost:5000/todos";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");


  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch((err) => console.error(err));
  }, []);


  const addTodo = async () => {
    if (!title.trim()) return;

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });

      const newTodo = await res.json();
      setTodos([newTodo, ...todos]);
      setTitle("");
    } catch (error) {
      console.error(error);
    }
  };


  const toggleTodo = async (todo) => {
    try {
      const res = await fetch(`${API_URL}/${todo._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !todo.completed }),
      });

      const updatedTodo = await res.json();

      setTodos(
        todos.map((t) => (t._id === updatedTodo._id ? updatedTodo : t))
      );
    } catch (error) {
      console.error(error);
    }
  };


  const deleteTodo = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      setTodos(todos.filter((t) => t._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="todo-container">
      <h2>TODO App</h2>

 
      <div className="todo-input">
        <input
          type="text"
          placeholder="Add a new todo"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.length === 0 && <p>No todos found</p>}

        {todos.map((todo) => (
          <li key={todo._id} className="todo-item">
            <span
              onClick={() => toggleTodo(todo)}
              className={`todo-text ${
                todo.completed ? "completed" : ""
              }`}
            >
              {todo.title}
            </span>

            <button
              className="delete-btn"
              onClick={() => deleteTodo(todo._id)}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}