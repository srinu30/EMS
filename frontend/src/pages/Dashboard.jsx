import { useEffect, useState } from "react";
import { getEmployees } from "../services/api";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeCard from "../components/EmployeeCard";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);

  const fetchData = async () => {
    const res = await getEmployees();
    setEmployees(res.data.employees || res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white p-6">

      <h1 className="text-4xl font-bold text-center mb-8">
        🚀 Employee Dashboard
      </h1>

      <EmployeeForm refresh={fetchData} />

      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {employees.map((emp, i) => (
          <EmployeeCard key={i} emp={emp} />    
        ))}
      </div>

    </div>
  );
}
