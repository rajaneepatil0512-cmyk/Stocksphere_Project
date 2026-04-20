import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { LogIn, UserPlus } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 lg:px-8 py-4">

        {/* Logo */}
        <NavLink
          to="/"
          className="flex items-center gap-2 text-gray-900 font-medium flex-shrink-0"
        >
          <img
            src="Assets/Logo1.jpg"
            className="w-14 h-10 object-cover rounded-md"
            alt="logo"
          />
          <span className="text-base md:text-lg lg:text-xl font-semibold">
            StockSphere
          </span>
        </NavLink>

        {/* Hamburger (Mobile & Tablet < 1024) */}
        <button
          className="lg:hidden text-3xl text-gray-700"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        {/* Nav Links */}
        <nav
          className={`
            absolute lg:static top-16 left-0 w-full lg:w-auto
            bg-white lg:bg-transparent shadow-md lg:shadow-none

            flex flex-col lg:flex-row
            items-start lg:items-center
            gap-2 md:gap-3 lg:gap-6

            px-4 lg:px-0 py-4 lg:py-0

            transition-all duration-300
            ${open ? "flex" : "hidden lg:flex"}
          `}
        >
          <NavLink className="px-2 py-2 hover:text-gray-900" to="/home">Home</NavLink>
          <NavLink className="px-2 py-2 hover:text-gray-900" to="/about">About Us</NavLink>
          <NavLink className="px-2 py-2 hover:text-gray-900" to="/products">Products</NavLink>
          <NavLink className="px-2 py-2 hover:text-gray-900" to="/pricing">Pricing</NavLink>
          <NavLink className="px-2 py-2 hover:text-gray-900" to="/ipo">IPO</NavLink>
          <NavLink className="px-2 py-2 hover:text-gray-900" to="/dailyreport">Daily Report</NavLink>
          <NavLink className="px-2 py-2 hover:text-gray-900" to="/userdata">UserData</NavLink>

          {/* Mobile Buttons */}
          <div className="flex flex-col gap-3 w-full lg:hidden mt-3">
            <NavLink
              to="/signin"
              className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 border rounded-lg"
            >
              <LogIn size={16} />
              Sign In
            </NavLink>

            <NavLink
              to="/signup"
              className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg"
            >
              <UserPlus size={16} />
              Sign Up
            </NavLink>
          </div>
        </nav>

        {/* Desktop Buttons (>=1024px) */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-4 flex-shrink-0">

          {/* Sign In */}
          <NavLink to="/signin">
            <motion.div
              whileHover={{ x: 3 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex items-center gap-2 px-4 xl:px-5 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-100 cursor-pointer"
            >
              <LogIn size={16} />
              Sign In
            </motion.div>
          </NavLink>

          {/* Sign Up */}
          <NavLink to="/signup">
            <motion.div
              whileHover={{ x: 3 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex items-center gap-2 px-4 xl:px-5 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg shadow-md hover:bg-indigo-700 cursor-pointer"
            >
              <UserPlus size={16} />
              Sign Up
            </motion.div>
          </NavLink>

        </div>
      </div>
    </header>
  );
};

export default Navbar;