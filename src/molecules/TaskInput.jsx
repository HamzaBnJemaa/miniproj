import { useState, useContext } from "react";
import { TodoContext } from "../context/TodoContext";

function TaskInput() {
  const [text, setText] = useState("");
  const { addTodo } = useContext(TodoContext);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  };
  return (
    <form onSubmit={handleSubmit} style={{ 
      display:'flex', 
      gap: '2cm',
      marginBottom:'1cm'
    }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        style={{
          flex: 1,
          padding: '0.6rem',
          border: '1px solid #ddd',
          borderRadius: '4px',
          fontSize: '1rem'
        }}
      />
      <button
        type="submit"
        style={{
          padding: '0 1.2rem',
          backgroundColor: '#006386ff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '1rem'
        }}
      >
        Add
      </button>
    </form>
  );
}

export default TaskInput;
