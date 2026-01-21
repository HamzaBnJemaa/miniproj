import { useState, useEffect } from "react";
import TaskInput from "../molecules/TaskInput"; //////////// importing the taskinput from here
import TodoList from "../organisms/TodoList"; /////////// importing the todolist from here

function Home() {
  const [tasks, setTasks] = useState([]); ///////// creating state for tasks
  const [input, setInput] = useState("");   ///////// creating state for input too
  const [loading, setLoading] = useState(true); /////// same here for loading

  // useEffect → lifecycle (componentDidMount)
  useEffect(() => { /////// using useeffect here
 setTimeout(() => {
  
    setTasks(["prepare ", "warm up"]); {/*already taks set */}  
      setLoading(false);
    },2000); /////  loading delay 2 secs
  }, []);
  function addTask(){
    setTasks([...tasks, input]);
    setInput("");
  }
  if(loading) {
    return <p>Loading match...</p>; {/* loading text when loading is true*/} 
  }
  return (
    <>
      <TaskInput 
        value={input}
        onChange={(e) => setInput(e.target.value)} /////////// calling the input
        onAdd={addTask} />
      <TodoList tasks={tasks} />  
    </>
  );
}
export default Home;
