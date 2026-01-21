function TodoList({tasks}) { ////////// the todolist function here w tasks as props
if (tasks.length === 0) { ///////// if we dont have no tasks here so return this 
 return <p>no tasks yet .. </p>; //////// the text to be shown when no tasks
  }
  return (
    <ul>
      {tasks.map((task, index) => ( //////// searching through tasks using map function
        <li key={index}>{task}</li> 
      ))}
    </ul>
  );
}
export default TodoList; //////// exporting the todolist function here