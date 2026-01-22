import { useState, useEffect } from "react";
import TaskInput from "../molecules/TaskInput";
import TodoList from "../organisms/TodoList";

function Home() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setTasks(["Prepare presentation", "Warm up exercise"]);
      setLoading(false);
    }, 2000);
  }, []);

  function addTask() {
    if (input.trim() !== "") {
      setTasks([...tasks, input]);
      setInput("");
    }
  }

  if (loading) {
    return <p style={{textAlign: 'center', fontSize: '18px', color: '#667eea', marginTop: '40px'}}>Loading your tasks...</p>;
  }

  return (
    <>
      <TaskInput 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onAdd={addTask}
      />
      <TodoList tasks={tasks} />
    </>
  );
}

export default Home;
