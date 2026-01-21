import React from 'react'
import Input  from '../atoms/Input' //////////we imported the input from her location as we will use it from her location folder and path
import label from '../atoms/Label' ///////////// same here
import Button from '../atoms/Button' ///////// same here

const TaskInput = ({value , onChange , onAdd}) => { ////////// creating new function 
  return (
    <div>
        <input value = {value} onChange ={onChange}/> ///////// calling the input here to use it w value added
        <button text = "Add Task" onClick = {onAdd}/>  //////////// calling the button here 
    </div>
  );
}
export default TaskInput //////////// now exporting it here & so on