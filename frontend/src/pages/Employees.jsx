import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [total, setTotal] = useState(0);

  // ✅ Fetch employees data
  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/employees");

      // handle both formats (array OR {employees: []})
      const data = res.data.employees || res.data;

      setEmployees(data);

      // calculate total employees
      setTotal(data.length);

    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // 🔍 Filter by name or department
  const filtered = employees.filter((emp) => {
    const name = emp.name || emp.Name || "";
    const dept = emp.department || emp.Department || "";
    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      dept.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-900 to-indigo-900 text-white p-6">

      {/* Title */}
      <motion.h1
        className="text-4xl font-bold text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        👥 Employees
      </motion.h1>

      {/* Total Employees Card */}
      <motion.div
        className="max-w-xl mx-auto bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-xl text-center mb-10"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
      >
        <h2 className="text-2xl mb-2">Total Employees</h2>
        <p className="text-5xl font-bold text-green-400">{total}</p>
      </motion.div>

      {/* Search Bar */}
      <div className="max-w-md mx-auto mb-8">
        <input
          type="text"
          placeholder="🔍 Search by name or department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      {/* Employee Cards Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {filtered.length > 0 ? (
          filtered.map((emp, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-lg p-4 rounded-xl shadow-lg"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              {/* Avatar */}
              <div className="w-12 h-12 rounded-full bg-indigo-500 flex items-center justify-center text-xl font-bold mb-3">
                {(emp.name || emp.Name || "?")[0].toUpperCase()}
              </div>

              <h2 className="text-xl font-bold">{emp.name || emp.Name}</h2>
              <p className="text-white/70">ID: {emp.employee_id || emp.ID}</p>
              <p className="text-white/70">Dept: {emp.department || emp.Department}</p>
              <p className="text-white/70">Type: {emp.type || emp.Type}</p>

              {/* Status Badge */}
              <span
                className={`mt-2 inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                  (emp.status || emp.Status) === "Active"
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {emp.status || emp.Status || "Active"}
              </span>
            </motion.div>
          ))
        ) : (
          <motion.p
            className="col-span-3 text-center text-white/50 text-lg mt-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            No employees found.
          </motion.p>
        )}
      </div>
    </div>
  );
}

export default EmployeesPage;
