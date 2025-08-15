import React from "react";
import TodoApp from "./components/TodoApp";
import  "./App.css"
const App = () => {
  return (
    <div className="app-container">
      <h1>Todo List</h1>
      <TodoApp />
    </div>
  );
};

export default App;
