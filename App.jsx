import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Students from "./pages/Students";
import StudentDetails from "./pages/StudentDetails";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div style={{ background: "#121212", color: "white", minHeight: "100vh" }}>
      
      <nav style={{ padding: "15px", display: "flex", gap: "20px", justifyContent: "center" }}>
        <NavLink to="/" style={{ color: "white" }}>Home</NavLink>
        <NavLink to="/students" style={{ color: "white" }}>Students</NavLink>
        <NavLink to="/dashboard" style={{ color: "white" }}>Dashboard</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
        <Route path="/students/:id" element={<StudentDetails />} />
        <Route path="/dashboard/*" element={<Dashboard />} />
      </Routes>
    </div>
  );
}

export default App;