import { useState, useEffect } from "react";
import { addEmployee, updateEmployee } from "../services/api";
import { motion } from "framer-motion";

export default function EmployeeForm({ refresh, editData, setEditData }) {
  const [form, setForm] = useState({
    employee_id: "",
    name: "",
    department: "",
    type: "fulltime",
    base_salary: "",
    bonus: "",
    hours_worked: "",
    hourly_rate: "",
    contract_amount: "",
    duration: "",
  });

  // ✅ Fill form when editing
  useEffect(() => {
    if (editData) {
      setForm({ ...form, ...editData });
    }
  }, [editData]);

  // ✅ Build payload based on type
  const buildPayload = () => {
    const common = {
      employee_id: form.employee_id,
      name: form.name,
      department: form.department,
      type: form.type,
    };

    if (form.type === "fulltime") {
      return {
        ...common,
        base_salary: Number(form.base_salary),
        bonus: Number(form.bonus),
      };
    }

    if (form.type === "parttime") {
      return {
        ...common,
        hours_worked: Number(form.hours_worked),
        hourly_rate: Number(form.hourly_rate),
      };
    }

    if (form.type === "contract") {
      return {
        ...common,
        contract_amount: Number(form.contract_amount),
        duration: form.duration,
      };
    }
  };

  // ✅ Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = buildPayload();

    if (editData) {
      await updateEmployee(editData.employee_id, payload);
      setEditData(null);
    } else {
      await addEmployee(payload);
    }

    // reset
    setForm({
      employee_id: "",
      name: "",
      department: "",
      type: "fulltime",
      base_salary: "",
      bonus: "",
      hours_worked: "",
      hourly_rate: "",
      contract_amount: "",
      duration: "",
    });

    refresh();
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl max-w-lg mx-auto shadow-xl"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <input
        className="input"
        placeholder="ID"
        value={form.employee_id}
        onChange={(e) =>
          setForm({ ...form, employee_id: Number(e.target.value) })
        }
        disabled={editData}
      />

      <input
        className="input"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        className="input"
        placeholder="Department"
        value={form.department}
        onChange={(e) => setForm({ ...form, department: e.target.value })}
      />

      <select
        className="input"
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option value="fulltime">Full Time</option>
        <option value="parttime">Part Time</option>
        <option value="contract">Contract</option>
      </select>

      {/* 🔥 Dynamic Fields */}

      {form.type === "fulltime" && (
        <>
          <input
            className="input"
            placeholder="Base Salary"
            value={form.base_salary}
            onChange={(e) =>
              setForm({ ...form, base_salary: e.target.value })
            }
          />
          <input
            className="input"
            placeholder="Bonus"
            value={form.bonus}
            onChange={(e) =>
              setForm({ ...form, bonus: e.target.value })
            }
          />
        </>
      )}

      {form.type === "parttime" && (
        <>
          <input
            className="input"
            placeholder="Hours Worked"
            value={form.hours_worked}
            onChange={(e) =>
              setForm({ ...form, hours_worked: e.target.value })
            }
          />
          <input
            className="input"
            placeholder="Hourly Rate"
            value={form.hourly_rate}
            onChange={(e) =>
              setForm({ ...form, hourly_rate: e.target.value })
            }
          />
        </>
      )}

      {form.type === "contract" && (
        <>
          <input
            className="input"
            placeholder="Contract Amount"
            value={form.contract_amount}
            onChange={(e) =>
              setForm({ ...form, contract_amount: e.target.value })
            }
          />
          <input
            className="input"
            placeholder="Duration"
            value={form.duration}
            onChange={(e) =>
              setForm({ ...form, duration: e.target.value })
            }
          />
        </>
      )}

      <button className="w-full mt-3 bg-indigo-500 hover:bg-indigo-600 py-2 rounded-lg">
        {editData ? "Update Employee" : "Add Employee"}
      </button>
    </motion.form>
  );
}
