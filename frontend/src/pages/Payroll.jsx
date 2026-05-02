import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function Payroll() {
  const [total, setTotal] = useState(0);
  const [employees, setEmployees] = useState([]);

  // ✅ Fetch payroll data
  const fetchPayroll = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/employees");
      
      // handle both formats (array OR {employees: []})
      const data = res.data.employees || res.data;

      setEmployees(data);

      // calculate total salary
      let sum = 0;
      data.forEach((emp) => {
        sum += emp.salary || emp["Total Salary"] || 0;
      });

      setTotal(sum);

    } catch (err) {
      console.error("Error fetching payroll:", err);
    }
  };

  useEffect(() => {
    fetchPayroll();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-900 to-indigo-900 text-white p-6">

      {/* Title */}
      <motion.h1
        className="text-4xl font-bold text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        💰 Payroll Summary
      </motion.h1>

      {/* Total Payroll Card */}
      <motion.div
        className="max-w-xl mx-auto bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-xl text-center mb-10"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
      >
        <h2 className="text-2xl mb-2">Total Payroll</h2>
        <p className="text-3xl font-bold text-green-400">
          ₹ {total}
        </p>
      </motion.div>

      {/* Employee Salary List */}
      <div className="grid md:grid-cols-3 gap-6">
        {employees.map((emp, index) => (
          <motion.div
            key={index}
            className="bg-white/10 backdrop-blur-lg p-4 rounded-xl shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            <h2 className="text-xl font-bold">{emp.name || emp.Name}</h2>
            <p>ID: {emp.employee_id || emp.ID}</p>
            <p>Dept: {emp.department || emp.Department}</p>
            <p>Type: {emp.type}</p>

            <p className="text-green-400 font-semibold">
              Salary: ₹ {emp.salary || emp["Total Salary"] || 0}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}