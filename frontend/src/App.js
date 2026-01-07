import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      <Routes>
        {/* First-time users go to register */}
        <Route path="/" element={token ? <Dashboard /> : <Register />} />

        {/* Login */}
        <Route
          path="/login"
          element={token ? <Dashboard /> : <Login />}
        />

        {/* Register */}
        <Route
          path="/register"
          element={token ? <Dashboard /> : <Register />}
        />

        {/* Dashboard (protected) */}
        <Route
          path="/dashboard"
          element={token ? <Dashboard /> : <Navigate to="/login" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
