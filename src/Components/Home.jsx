import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const Home = () => {
  const [marketData, setMarketData] = useState([]);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:3000/market");
    setMarketData(res.data);
  };

  const updateMarket = async (item) => {
    const randomChange = (Math.random() * 20 - 10).toFixed(2);
    const newPrice = (item.price + parseFloat(randomChange)).toFixed(2);
    const percent = ((randomChange / item.price) * 100).toFixed(2);

    const updatedData = {
      ...item,
      price: parseFloat(newPrice),
      change: parseFloat(randomChange),
      percent: parseFloat(percent),
    };

    await axios.put(`http://localhost:3000/market/${item.id}`, updatedData);
  };

  useEffect(() => {
    fetchData();

    const interval = setInterval(async () => {
      const res = await axios.get("http://localhost:3000/market");

      for (let item of res.data) {
        await updateMarket(item);
      }

      fetchData();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // AI Prediction (continuous dynamic)
  const getPrediction = (item) => {
    let confidence = Math.min(90, Math.abs(item.percent * 10));

    if (item.percent > 1) {
      return {
        signal: "BUY",
        color: "text-green-600",
        bg: "bg-green-50",
        bar: "bg-green-500",
        confidence,
      };
    } else if (item.percent < -1) {
      return {
        signal: "SELL",
        color: "text-red-600",
        bg: "bg-red-50",
        bar: "bg-red-500",
        confidence,
      };
    } else {
      return {
        signal: "HOLD",
        color: "text-blue-600",
        bg: "bg-blue-50",
        bar: "bg-blue-500",
        confidence: 50,
      };
    }
  };

  // Special Big Cards for Main Indexes
  const isMainIndex = (name) =>
    ["NIFTY", "SENSEX", "BANK NIFTY"].includes(name);

  // Floating Animation
  const floating = {
    animate: {
      y: [0, -6, 0],
      transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
    },
  };

  return (
    <motion.div
      animate={{ backgroundColor: ["#f9fafb", "#f3f4f6", "#f9fafb"] }}
      transition={{ duration: 6, repeat: Infinity }}
      className="min-h-screen text-gray-800"
    >

      {/* HEADER */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-5 text-center">
          <h2 className="text-xl sm:text-2xl font-bold">
            📊 Indian Market Dashboard
          </h2>

          {/* LIVE */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="mt-3 inline-flex items-center gap-2 bg-green-100 text-green-600 px-4 py-1 rounded-full text-sm"
          >
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            LIVE
          </motion.div>
        </div>
      </div>

      {/* CARDS */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        <div
          className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6
        "
        >
          {marketData.map((itemData) => {
            const ai = getPrediction(itemData);
            const isBig = isMainIndex(itemData.name);

            return (
              <motion.div
                key={itemData.id}
                {...floating}
                whileHover={{ scale: 1.05 }}
                className={`
                  bg-white rounded-2xl border shadow-md hover:shadow-xl transition
                  p-5
                  ${isBig ? "lg:col-span-1 lg:p-7" : ""}
                `}
              >
                {/* NAME */}
                <h5 className="text-gray-500 text-sm">
                  {itemData.name}
                </h5>

                {/* PRICE */}
                <h4
                  className={`
                    text-sm sm:text-xl
                    ${isBig ? "text-3xl" : "text-xl sm:text-2xl"}
                  `}
                >
                  ₹ {itemData.price.toLocaleString()}
                </h4>

                {/* CHANGE */}
                <div
                  className={`mt-2 font-semibold ${
                    itemData.change >= 0
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {itemData.change >= 0 ? "▲" : "▼"}{" "}
                  {itemData.change} ({itemData.percent}%)
                </div>

                {/* AI SIGNAL */}
                <div className={`mt-4 p-4 rounded-xl ${ai.bg}`}>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">AI SIGNAL</span>

                    {/* Continuous blinking signal */}
                    <motion.span
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className={`font-bold ${ai.color}`}
                    >
                      {ai.signal}
                    </motion.span>
                  </div>

                  {/* Confidence Bar */}
                  <div className="mt-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        animate={{
                          width: [
                            `${ai.confidence - 5}%`,
                            `${ai.confidence}%`,
                            `${ai.confidence - 3}%`,
                          ],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                        className={`h-2 rounded-full ${ai.bar}`}
                      />
                    </div>

                    <p className="text-xs mt-1 text-gray-500">
                      {ai.confidence.toFixed(0)}% Confidence
                    </p>
                  </div>
                </div>

                <p className="text-gray-400 text-xs mt-3">
                  Updates every 5 seconds
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FEATURES (UNCHANGED) */}
      <section className="bg-white border-t py-10">
        <div className="max-w-6xl mx-auto px-4 text-center">

          <h2 className="text-xl sm:text-2xl font-bold">
            Smart Trading Dashboard
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
            {[
              {
                title: "🤖 AI Predictions",
                desc: "Smart buy/sell signals with confidence scoring.",
              },
              {
                title: "📈 Live Updates",
                desc: "Real-time stock price updates every 5 seconds.",
              },
              {
                title: "⚡Smart Trading Dashboard",
                desc: "A powerful platform for live trading data",
              },
            ].map((f, i) => (
              <motion.div
                key={i}
                {...floating}
                className="bg-gray-100 p-5 rounded-xl border hover:shadow-md"
              >
                <h4 className="font-bold">{f.title}</h4>
                <p className="text-gray-600 text-sm mt-2">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </motion.div>
  );
};

export default Home;