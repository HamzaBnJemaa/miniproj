import Home from "./pages/Home";
import { TodoProvider } from "./context/TodoContext";
function App() {
  return (
    <TodoProvider>
      <Home />
    </TodoProvider>
  );
}

export default App;
