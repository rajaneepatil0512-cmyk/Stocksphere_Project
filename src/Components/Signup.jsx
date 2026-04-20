import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {NavLink} from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Handle Input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Password Match Validation
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

      try {
      await axios.post("http://localhost:3000/users", formData);
      alert("Account Created Successfully!");
      navigate("/signin");
    }catch (err) {
      alert("Error creating account");
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* Left Panel */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex-col justify-center px-16">
        <h1 className="text-4xl font-bold mb-4">
          Join TradePro 🚀
        </h1>
        <p className="text-lg text-white/80">
          Create your account and start your smart trading journey today.
        </p>

        <div className="mt-10 space-y-4 text-sm text-white/70">
          <p>✔ Real-time analytics</p>
          <p>✔ AI trading insights</p>
          <p>✔ Secure portfolio tracking</p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex w-full lg:w-1/2 items-center justify-center bg-gray-50 px-6 py-10">

        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Create Account ✨
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Sign up to get started
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Name */}
            <div className="relative">
              <input
                type="text"
                name="name"
                required
                onChange={handleChange}
                className="peer w-full border-b-2 border-gray-300 bg-transparent py-2 focus:outline-none focus:border-indigo-600"
              />
              <label className="absolute left-0 top-2 text-gray-400 text-sm transition-all 
              peer-focus:-top-3 peer-focus:text-xs peer-focus:text-indigo-600 
              peer-valid:-top-3 peer-valid:text-xs">
                Full Name
              </label>
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                name="email"
                required
                onChange={handleChange}
                className="peer w-full border-b-2 border-gray-300 bg-transparent py-2 focus:outline-none focus:border-indigo-600"
              />
              <label className="absolute left-0 top-2 text-gray-400 text-sm transition-all 
              peer-focus:-top-3 peer-focus:text-xs peer-focus:text-indigo-600 
              peer-valid:-top-3 peer-valid:text-xs">
                Email Address
              </label>
            </div>

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                onChange={handleChange}
                className="peer w-full border-b-2 border-gray-300 bg-transparent py-2 pr-10 focus:outline-none focus:border-indigo-600"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-2 cursor-pointer text-gray-500"
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
              <label className="absolute left-0 top-2 text-gray-400 text-sm transition-all 
              peer-focus:-top-3 peer-focus:text-xs peer-focus:text-indigo-600 
              peer-valid:-top-3 peer-valid:text-xs">
                Password
              </label>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <input
                type={showConfirm ? "text" : "password"}
                name="confirmPassword"
                required
                onChange={handleChange}
                className="peer w-full border-b-2 border-gray-300 bg-transparent py-2 pr-10 focus:outline-none focus:border-indigo-600"
              />
              <span
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-2 top-2 cursor-pointer text-gray-500"
              >
                {showConfirm ? "🙈" : "👁️"}
              </span>
              <label className="absolute left-0 top-2 text-gray-400 text-sm transition-all 
              peer-focus:-top-3 peer-focus:text-xs peer-focus:text-indigo-600 
              peer-valid:-top-3 peer-valid:text-xs">
                Confirm Password
              </label>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition shadow-md hover:shadow-lg"
            >
              Create Account
            </button>
          </form>

          {/* Login */}
          <p className="text-center text-sm text-gray-500 mt-6">
  Already have an account?{" "}
  <NavLink
    to="/signin"
    className="text-indigo-600 hover:underline"
  >
    Sign In
  </NavLink>
</p>
        </div>
      </div>
    </div>
  );
};

export default Signup;