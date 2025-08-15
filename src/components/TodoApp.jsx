import React, { useReducer, useEffect, useState } from "react";
import "./TodoApp.css";

const initialState = JSON.parse(localStorage.getItem("todos")) || [];

function todoReducer(state, action) {
  switch (action.type) {
    case "add":
      return [
        ...state,
        { id: Date.now(), text: action.payload, completed: false }
      ];
    case "toggle":
      return state.map(todo =>
        todo.id === action.id ? { ...todo, completed: !todo.completed } : todo
      );
    case "remove":
      return state.filter(todo => todo.id !== action.id);
    case "edit":
      return state.map(todo =>
        todo.id === action.id ? { ...todo, text: action.payload } : todo
      );
    case "clearCompleted":
      return state.filter(todo => !todo.completed);
    default:
      return state;
  }
}

const TodoApp = () => {
  const [todos, dispatch] = useReducer(todoReducer, initialState);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const filteredTodos = todos.filter(todo => {
    if (filter === "Active") return !todo.completed;
    if (filter === "Completed") return todo.completed;
    return true;
  });

  const tasksLeft = todos.filter(todo => !todo.completed).length;

  const handleAdd = () => {
    if (text.trim()) {
      dispatch({ type: "add", payload: text });
      setText("");
    }
  };

  return (
    <div className="todo-container">
      <h1>Todo List</h1>

      <div className="todo-input">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="New task"
          onKeyDown={e => {
            if (e.key === "Enter") handleAdd();
          }}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul className="todo-list">
        {filteredTodos.map(todo => (
          <li key={todo.id} className="todo-item">
            {editingId === todo.id ? (
              <input
                value={editingText}
                onChange={e => setEditingText(e.target.value)}
                onBlur={() => {
                  dispatch({
                    type: "edit",
                    id: todo.id,
                    payload: editingText
                  });
                  setEditingId(null);
                }}
                autoFocus
              />
            ) : (
              <span
                onClick={() => dispatch({ type: "toggle", id: todo.id })}
                className={todo.completed ? "completed" : ""}
              >
                {todo.text}
              </span>
            )}
            <div className="buttons">
              <button onClick={() => dispatch({ type: "remove", id: todo.id })}>
                ❌
              </button>
              {editingId !== todo.id && (
                <button
                  onClick={() => {
                    setEditingId(todo.id);
                    setEditingText(todo.text);
                  }}
                >
                  ✏️
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div className="filters">
        <button
          className={filter === "All" ? "active" : ""}
          onClick={() => setFilter("All")}
        >
          All
        </button>
        <button
          className={filter === "Active" ? "active" : ""}
          onClick={() => setFilter("Active")}
        >
          Active
        </button>
        <button
          className={filter === "Completed" ? "active" : ""}
          onClick={() => setFilter("Completed")}
        >
          Completed
        </button>
        <button onClick={() => dispatch({ type: "clearCompleted" })}>
          Clear Completed
        </button>
      </div>

      <p className="task-count">{tasksLeft} task(s) left</p>
    </div>
  );
};

export default TodoApp;
