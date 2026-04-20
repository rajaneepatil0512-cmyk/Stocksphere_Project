import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";

const Signin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3000/signin", formData);

      alert("Login Successfully!");
      navigate("/dashboard"); // redirect after login
    } catch (err) {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* Left Side */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex-col justify-center px-16">
        <h1 className="text-4xl font-bold mb-4">
          TradePro 📈
        </h1>
        <p className="text-lg text-white/80">
          Smart trading platform for modern investors.
        </p>

        <div className="mt-10 space-y-4 text-sm text-white/70">
          <p>✔ Real-time stock insights</p>
          <p>✔ AI-based recommendations</p>
          <p>✔ Secure & fast trading</p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex w-full lg:w-1/2 items-center justify-center bg-gray-50 px-6 py-10">

        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Welcome Back 👋
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Login to continue your trading journey
          </p>

          <form className="space-y-6" onSubmit={handleSubmit}>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                name="email"
                required
                value={formData.email}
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
                value={formData.password}
                onChange={handleChange}
                className="peer w-full border-b-2 border-gray-300 bg-transparent py-2 pr-10 focus:outline-none focus:border-indigo-600"
              />

              {/* Eye Icon */}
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

            {/* Forgot */}
            <div className="text-right">
              <a href="#" className="text-sm text-indigo-600 hover:underline">
                Forgot password?
              </a>
            </div>

            {/* Button */}
           <button
              type="submit"   // IMPORTANT
              className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition shadow-md hover:shadow-lg"
            >
              Login
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="px-3 text-gray-400 text-sm">or</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Social */}
          <div className="space-y-3">
            <button className="w-full py-2 border rounded-xl hover:bg-gray-50 transition">
              Continue with Google
            </button>
            <button className="w-full py-2 border rounded-xl hover:bg-gray-50 transition">
              Continue with Apple
            </button>
          </div>

          {/* Signup */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Don’t have an account?{" "}
            <NavLink to="/signup" className="text-indigo-600 hover:underline">
              Signup
            </NavLink>
          </p>

        </div>
      </div>

    </div>
  );
};

export default Signin;