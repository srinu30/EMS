import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Payroll from "./pages/Payroll";
import Employees from "./pages/Employees";

function App() {
  return (
    <Router>
      <Navbar />   {/* 👈 MUST be inside Router */}

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/payroll" element={<Payroll />} />
        <Route path="/employees" element={<Employees />} />
      </Routes>
    </Router>
  );
}

export default App;
