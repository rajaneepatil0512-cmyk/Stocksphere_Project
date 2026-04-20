import React, { useState } from "react";
import axios from "axios";

const fundsData = [
  {
    id: 1,
    name: "Axis Bluechip Fund",
    category: "Large Cap",
    returns: "12.5%",
    risk: "Moderate",
  },
  {
    id: 2,
    name: "SBI Small Cap Fund",
    category: "Small Cap",
    returns: "18.2%",
    risk: "High",
  },
  {
    id: 3,
    name: "HDFC Balanced Advantage",
    category: "Hybrid",
    returns: "10.1%",
    risk: "Low",
  },
  {
    id: 4,
    name: "ICICI Technology Fund",
    category: "Sectoral",
    returns: "22.3%",
    risk: "High",
  },
];

const MutualFunds = () => {
  const [search, setSearch] = useState("");
  const [loadingId, setLoadingId] = useState(null);
  const [message, setMessage] = useState("");

  const filteredFunds = fundsData.filter((fund) =>
    fund.name.toLowerCase().includes(search.toLowerCase())
  );

  // Invest Function
  const handleInvest = async (fund) => {
    try {
      setLoadingId(fund.id);
      setMessage("");

      const investmentData = {
        fundName: fund.name,
        category: fund.category,
        returns: fund.returns,
        risk: fund.risk,
        date: new Date().toLocaleString(),
      };

      await axios.post("http://localhost:3000/investments", investmentData);

      setMessage(`✅ Invested in ${fund.name}`);
    } catch (error) {
      console.error(error);
      setMessage("❌ Failed to invest");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 md:px-10 py-4">
      
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-2xl sm:text-2xl md:text-2xl text-indigo-600">
          Mutual Funds Investment 💰
        </h1>
        <p className="text-gray-600 mt-3">
          Invest smartly in top performing mutual funds
        </p>
      </div>

      {/* Message */}
      {message && (
        <div className="text-center mb-4 text-green-600 font-medium">
          {message}
        </div>
      )}

      {/* Search */}
      <div className="max-w-xl mx-auto mb-8">
        <input
          type="text"
          placeholder="Search Mutual Fund..."
          className="w-full px-4 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredFunds.map((fund) => (
          <div
            key={fund.id}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
          >
            <h2 className="text-lg font-semibold text-gray-800">
              {fund.name}
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Category: {fund.category}
            </p>

            <div className="flex justify-between mt-4">
              <div>
                <p className="text-xs text-gray-500">Returns</p>
                <p className="text-green-600 font-bold">{fund.returns}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Risk</p>
                <p
                  className={`font-bold ${
                    fund.risk === "High"
                      ? "text-red-500"
                      : fund.risk === "Moderate"
                      ? "text-yellow-500"
                      : "text-green-500"
                  }`}
                >
                  {fund.risk}
                </p>
              </div>
            </div>

            <button
              onClick={() => handleInvest(fund)}
              disabled={loadingId === fund.id}
              className={`w-full mt-6 py-2 rounded-xl text-white ${
                loadingId === fund.id
                  ? "bg-gray-400"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {loadingId === fund.id ? "Investing..." : "Invest Now"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MutualFunds;