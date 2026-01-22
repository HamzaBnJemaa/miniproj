import styles from './Input.module.css'; 

function Input({value, onChange}){ 
 return <input value={value} onChange={onChange} />;
 }
export default Input;