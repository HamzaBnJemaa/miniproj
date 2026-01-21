function Button({text, onClick}){ //////// the text here is the button label & the onclick is the funciton 
 return <button onClick={onClick}>{text}</button> ///// return the element button w onclick event 
}
   export default Button;  ///// the button function ended here & so on exporting it