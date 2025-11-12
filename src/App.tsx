import { TaskProvider } from "./context/TaskContext";
import { Dashboard } from "./pages/Dashboard";
import "./styles/main.scss";

function App() {
  return (
    <TaskProvider>
      <Dashboard />
    </TaskProvider>
  );
}

export default App;
