import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

function TodoList() {
const { todos, toggleTodo, removeTodo } = useContext(TodoContext);
  
  return (
    <div style={{ 
        border: '3px solid #006386ff',
      borderRadius: '10px',
      overflow: 'hidden'
    }}>
      {todos.length === 0 ? (
        <p style={{ 
          textAlign: 'center', 
          padding: '1.5rem',
          color: '#666'
        }}>
          No tasks yet. Add one above!
        </p>
      ) : (
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {todos.map(todo => (
            <li 
              key={todo.id}
              style={{
                padding: '0.8rem 1rem',
                borderBottom: '1px solid #eee',
                backgroundColor: todo.completed ? '#f8f9fa' : 'white',
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem',
                transition: 'background-color 0.2s'
              }}
            >
              <div 
                onClick={() => toggleTodo(todo.id)}
                style={{
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  flex: 1
                }}
              >
                <span style={{
                  display: 'inline-block',
                  width: '20px',
                  height: '20px',
                  border: '2px solid #005472ff',
                  borderRadius: '4px',
                  backgroundColor: todo.completed ? '#006386ff' : 'transparent',
                  position: 'relative'
                }}>
                  {todo.completed && (
                    <span style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      color: 'white',
                      fontSize: '12px'
                    }}>D</span>
                  )}
                </span>
                <span style={{
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  color: todo.completed ? '#888' : '#00425aff',
                }}>
                  {todo.text}
                </span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeTodo(todo.id);
                }}
                style={{
                  backgroundColor: '#ad1020ff',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '4px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background-color 0.2s'
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#FFFFFF" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2zM18 4h-2.5l-.71-.71c-.18-.18-.44-.29-.7-.29H9.91c-.26 0-.52.11-.7.29L8.5 4H6c-.55 0-1 .45-1 1s.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1"/>
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoList;
