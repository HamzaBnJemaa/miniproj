import styles from './MainLayout.module.css'; 
function Main({children}) { 
return (
<div>
<h1>Match Day Tasks</h1>
{children} 
    </div>
  );
}
export default Main;