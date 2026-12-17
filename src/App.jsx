import './styles/Main.css'
import { AppRoutes } from './routes/AppRoutes'
import { AuthProvider } from "./context/AuthProvider";
import { CursosProvider } from "./context/CursosProvider";

function App() {
  return (
    <AuthProvider>
      <CursosProvider>
        <AppRoutes />
      </CursosProvider>
    </AuthProvider>
  );
}

export default App
