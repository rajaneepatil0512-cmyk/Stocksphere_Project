import React from "react";
import axios from "axios";
import { motion } from "framer-motion";

const Products = () => {
  const products = [
    {
      id: 1,
      name: "Beginner Pack",
      description: "Perfect for new investors to start trading with small investments.",
      price: "₹5,000",
      icon: "📘",
    },
    {
      id: 2,
      name: "Advanced Pack",
      description: "Advanced tools and analytics for serious traders.",
      price: "₹15,000",
      icon: "📊",
    },
    {
      id: 3,
      name: "Pro Trader Pack",
      description: "All-in-one package with premium insights and strategies.",
      price: "₹25,000",
      icon: "🚀",
    },
    {
      id: 4,
      name: "Algo Trading Pack",
      description: "Automated trading strategies for experienced investors.",
      price: "₹50,000",
      icon: "🤖",
    },
  ];

  const handleSubscribe = async (product) => {
    try {
      const response = await axios.post(
        "http://localhost:3000/subscriptions",
        {
          productId: product.id,
          productName: product.name,
          price: product.price,
          date: new Date().toISOString(),
        }
      );

      alert("Subscription Successful 🚀");
      console.log(response.data);
    } catch (error) {
      console.error("Error subscribing:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 px-6 py-4">

      {/* Hero Section */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-2xl mb-4 text-gray-800">
          Trading Products
        </h1>
        <p className="text-gray-500 text-lg">
          Choose the right plan to level up your trading journey 📈
        </p>
      </div>

      {/* Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">

        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl border border-gray-100 transition-all"
          >

            {/* Icon */}
            <div className="text-4xl mb-4">{product.icon}</div>

            {/* Title */}
            <h2 className="text-xl font-semibold mb-2">
              {product.name}
            </h2>

            {/* Description */}
            <p className="text-gray-500 text-sm mb-4">
              {product.description}
            </p>

            {/* Price */}
            <p className="text-xl font-bold text-indigo-600 mb-6">
              {product.price}
            </p>

            {/* Button */}
            <button
              onClick={() => handleSubscribe(product)}
              className="w-full py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
            >
              Subscribe Now
            </button>
          </motion.div>
        ))}

      </div>

      {/* CTA Section */}
      <div className="mt-20 text-center bg-indigo-600 text-white rounded-3xl py-10 max-w-5xl mx-auto shadow-lg">
        <h3 className="text-2xl mb-2">
          Start Investing Today 🚀
        </h3>
        <p className="text-white/80">
          Pick a plan that suits your trading goals and grow faster.
        </p>
      </div>

    </div>
  );
};

export default Products;