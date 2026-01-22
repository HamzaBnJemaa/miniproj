import styles from './TodoList.module.css'

function TodoList({tasks}) {
  if (tasks.length === 0) {
    return (
      <div className={styles.todoList}>
        <p className={styles.emptyMessage}>No tasks yet. Add one to get started! 🚀</p>
      </div>
    )
  }

  return (
    <div className={styles.todoList}>
      <h2 className={styles.listTitle}>Your Tasks</h2>
      <ul className={styles.tasksList}>
        {tasks.map((task, index) => (
          <li key={index} className={styles.taskItem}>{task}</li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList