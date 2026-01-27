import React, { createContext, useState } from 'react';
  const TodoContext = createContext();

function TodoProvider({ children }) {
   const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build Todo App', completed: false },
    { id: 3, text: 'Master Components', completed: true },
  ]);
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(), 
      text: text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };
  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
  )
    );
  };
  const removeTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };
  const value = {
    todos,
    addTodo,
    toggleTodo,
    removeTodo,
  };
  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
}
export { TodoContext, TodoProvider };
