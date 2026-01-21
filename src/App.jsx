import Main from "./templates/Main"; /////// importing the main layout from here
import Home from "./pages/Home"; ///////// importing the home page from here

function App() {
  return (
  <Main>
    <Home />  /////////// showing the home page here
   </Main> /////////////// showing the main layout here 
  );
}
export default App;
