import { motion } from "framer-motion";
import { deleteEmployee } from "../services/api";

export default function EmployeeCard({ emp }) {

  return (
    <motion.div
      className="bg-white/10 backdrop-blur-lg p-4 rounded-xl shadow-lg relative"
      whileHover={{ scale: 1.05 }}
    >
      <h2 className="text-xl font-bold">{emp.name}</h2>
      <p>ID: {emp.employee_id}</p>
      <p>Dept: {emp.department}</p>
      <p>Type: {emp.type}</p>
      <p className="text-green-400 font-semibold">
        Salary: ₹{emp.salary}
      </p>

    </motion.div>
  );
}
