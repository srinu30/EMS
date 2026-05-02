import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Dashboard", path: "/" },
    { name: "Employees", path: "/employees" },
    { name: "Payroll", path: "/payroll" },
  ];

  return (
    <nav className="bg-indigo-900 shadow-lg sticky top-0 z-50">
      {/* ✅ Changed from bg-white/10 to bg-indigo-900 (solid dark color) */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo — now visible on dark background */}
        <h1 className="text-2xl font-bold tracking-wide text-white">
          ⚡ EMS
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path}>
              <motion.div
                className={`relative px-3 py-1 text-white ${
                  location.pathname === item.path
                    ? "text-orange-400"
                    : "hover:text-orange-300"
                }`}
                whileHover={{ scale: 1.1 }}
              >
                {item.name}

                {location.pathname === item.path && (
                  <motion.div
                    layoutId="underline"
                    className="absolute left-0 right-0 -bottom-1 h-[2px] bg-orange-400"
                  />
                )}
              </motion.div>
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-xl text-white"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          className="md:hidden bg-indigo-800 text-white flex flex-col items-center py-4 gap-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {navItems.map((item) => (
            <Link key={item.path} to={item.path}>
              <button
                onClick={() => setOpen(false)}
                className={`${
                  location.pathname === item.path
                    ? "text-orange-400"
                    : "text-white hover:text-orange-300"
                }`}
              >
                {item.name}
              </button>
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
