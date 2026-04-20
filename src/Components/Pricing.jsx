import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const Pricing = () => {
  const [plans, setPlans] = useState([]);
  const [yearly, setYearly] = useState(false);

  const fetchPlans = async () => {
    try {
      const res = await axios.get("http://localhost:3000/plans");
      setPlans(res.data);
    } catch (error) {
      console.error("Error fetching plans:", error);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  // NEW: Save subscription to db.json
  const handleSubscribe = async (plan) => {
    try {
      await axios.post("http://localhost:3000/subscribe", {
        planId: plan.id,
        name: plan.name,
        price: yearly ? plan.yearly : plan.monthly,
        type: yearly ? "yearly" : "monthly",
        date: new Date().toISOString(),
      });

      alert(`Subscribed to ${plan.name} successfully ✅`);
    } catch (error) {
      console.error("Error saving subscription:", error);
      alert("Failed to subscribe ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-10 py-4">

      {/* Header */}
      <div className="text-center mb-10 sm:mb-12">
        <h1 className="text-2xl sm:text-3xl md:text-2xl mb-3 text-gray-800">
          Pricing Plans
        </h1>

        <p className="text-gray-500 text-sm sm:text-base max-w-xl mx-auto">
          Simple and transparent pricing for smart traders 📈
        </p>

        {/* Toggle */}
        <div className="flex justify-center mt-6">
          <div className="bg-gray-200 p-1 rounded-full flex w-full max-w-xs sm:max-w-sm">
            <button
              onClick={() => setYearly(false)}
              className={`flex-1 py-2 text-sm sm:text-base rounded-full font-medium transition ${
                !yearly
                  ? "bg-white shadow text-indigo-600"
                  : "text-gray-500"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setYearly(true)}
              className={`flex-1 py-2 text-sm sm:text-base rounded-full font-medium transition ${
                yearly
                  ? "bg-white shadow text-indigo-600"
                  : "text-gray-500"
              }`}
            >
              Yearly
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="
        grid 
        grid-cols-1 
        sm:grid-cols-2 
        lg:grid-cols-3 
        gap-6 sm:gap-8 
        max-w-5xl mx-auto
      ">

        {plans.map((plan, index) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className={`rounded-2xl sm:rounded-3xl p-5 sm:p-6 border transition-all ${
              plan.highlight
                ? "bg-indigo-600 text-white shadow-xl"
                : "bg-white text-gray-800 shadow-md"
            }`}
          >

            {/* Badge */}
            {plan.highlight && (
              <span className="inline-block bg-white text-indigo-600 text-xs px-3 py-1 rounded-full">
                Most Popular
              </span>
            )}

            {/* Title */}
            <h2 className="text-lg sm:text-xl md:text-xl font-semibold mt-3">
              {plan.name}
            </h2>

            {/* Price */}
            <p className="text-2xl sm:text-xl font-bold mt-2">
              ₹{yearly ? plan.yearly : plan.monthly}
              <span className="text-xs sm:text-sm font-normal">
                /{yearly ? "year" : "month"}
              </span>
            </p>

            {/* Features */}
            <ul className="mt-5 sm:mt-6 space-y-2 sm:space-y-3 text-sm sm:text-base">
              {plan.features.map((feature, i) => (
                <li key={i}>✔ {feature}</li>
              ))}
            </ul>

            {/* Button */}
            <button
              onClick={() => handleSubscribe(plan)} // UPDATED
              className={`w-full mt-6 sm:mt-8 py-2.5 sm:py-3 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base transition ${
                plan.highlight
                  ? "bg-white text-indigo-600 hover:bg-gray-100"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              Subscribe Now
            </button>
          </motion.div>
        ))}

      </div>

      {/* CTA */}
      <div className="mt-14 sm:mt-20 text-center px-4">
        <h3 className="sm:text-xl md:text-2xl font-semibold text-gray-800 mb-2">
          Ready to grow your portfolio? 🚀
        </h3>

        <p className="text-gray-500 text-sm sm:text-base max-w-md mx-auto">
          Choose a plan and start smart investing today.
        </p>
      </div>

    </div>
  );
};

export default Pricing;