import React, { createContext, useState } from 'react';
  const TodoContext = createContext();

function TodoProvider({ children }) {
   const [todos, setTodos] = useState([
    { id: 1, text: 'Learn JS', completed: false },
    { id: 2, text: 'Learn REACT JS', completed: false },
    { id: 3, text: 'Learn CSS', completed: true },
    { id: 4, text: 'Learn project structure', completed: false },
    { id: 5, text: 'Learn State Management', completed: true },
    {id : 6, text: 'go play football', completed: false },
    {id : 7, text: 'go touch some grass', completed: false },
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
