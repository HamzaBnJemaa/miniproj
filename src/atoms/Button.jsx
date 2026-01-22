import styles from './Button.module.css'; ///// importing design from the css module
function Button({text, onClick}){ //////// the text here is the button label & the onclick is the funciton 
 return <button className={styles.button} onClick={onClick}>{text}</button> ///// return the element button w onclick event 
} ////////////////////// the classname here refers to the design
   export default Button;  ///// the button function ended here & so on exporting it