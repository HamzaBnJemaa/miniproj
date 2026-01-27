import React from 'react';
import TaskInput from "../molecules/TaskInput";
import TodoList from "../organisms/TodoList";
import Main from "../templates/Main";

function Home() {
  return (
    <Main>
      <div style={{
        width: '100%',
        maxWidth: '600px',
        margin: '2rem auto',
        padding: '1.5rem',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{
          textAlign: 'center',
          color: '#2c3e50',
          marginBottom: '1.5rem',
          fontSize: '1.8rem'
        }}>Hamza's Todo App</h1>
        <TaskInput />
        <TodoList />
      </div>
    </Main>
  );
}
export default Home;
