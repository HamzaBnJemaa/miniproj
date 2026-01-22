import React from 'react'
import styles from './TaskInput.module.css'
import Input from '../atoms/Input'
import label from '../atoms/Label'
import Button from '../atoms/Button'

const TaskInput = ({value, onChange, onAdd}) => {
  return (
    <div className={styles.taskInput}>
      <input 
        className={styles.inputField}
        value={value} 
        onChange={onChange}
        placeholder="Add a new task..."
      />
      <Button text="Add Task" onClick={onAdd} />
    </div>
  );
}

export default TaskInput