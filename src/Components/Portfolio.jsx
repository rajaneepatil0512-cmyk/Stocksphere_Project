import React, { useEffect, useState } from "react";
import axios from "axios";

const Portfolio = () => {
  const [holdings, setHoldings] = useState([]);

  // Fetch Data
  useEffect(() => {
    fetchPortfolio();
  }, []);

  const fetchPortfolio = async () => {
    try {
      const res = await axios.get("http://localhost:3000/portfolio");
      setHoldings(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Calculations
  const totalInvestment = holdings.reduce(
    (acc, item) => acc + item.buyPrice * item.quantity,
    0
  );

  const currentValue = holdings.reduce(
    (acc, item) => acc + item.currentPrice * item.quantity,
    0
  );

  const totalPL = currentValue - totalInvestment;

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 md:px-8 py-6">

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-6">
        <h1 className="text-xl sm:text-2xl md:text-2xl text-indigo-600">
          Portfolio 📊
        </h1>
        <p className="text-gray-500 text-sm sm:text-base">
          Track your investments and performance
        </p>
      </div>

      {/* Summary Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">

        <div className="bg-white p-4 sm:p-5 rounded-xl shadow">
          <h3 className="text-gray-500 text-xs sm:text-sm">Total Investment</h3>
          <p className="text-lg sm:text-xl md:text-xl font-bold text-indigo-600">
            ₹{totalInvestment}
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-xl shadow">
          <h3 className="text-gray-500 text-xs sm:text-sm">Current Value</h3>
          <p className="text-lg sm:text-xl md:text-xl font-bold text-green-600">
            ₹{currentValue}
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-xl shadow">
          <h3 className="text-gray-500 text-xs sm:text-sm">Profit / Loss</h3>
          <p
            className={`text-lg sm:text-xl md:text-xl font-bold ${
              totalPL >= 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            ₹{totalPL}
          </p>
        </div>

      </div>

      {/* Table */}
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow overflow-x-auto">

        <table className="min-w-full text-xs sm:text-sm text-gray-700">

          {/* Header */}
          <thead className="bg-indigo-600 text-white uppercase text-xs">
            <tr>
              <th className="px-3 sm:px-4 py-3 text-center">Stock</th>
              <th className="px-3 sm:px-4 py-3 text-center">Qty</th>
              <th className="px-3 sm:px-4 py-3 text-center">Buy</th>
              <th className="px-3 sm:px-4 py-3 text-center">Current</th>
              <th className="px-3 sm:px-4 py-3 text-center">Investment</th>
              <th className="px-3 sm:px-4 py-3 text-center">Value</th>
              <th className="px-3 sm:px-4 py-3 text-center">P/L</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody className="divide-y">

            {holdings.map((item) => {
              const investment = item.buyPrice * item.quantity;
              const value = item.currentPrice * item.quantity;
              const pl = value - investment;

              return (
                <tr key={item.id} className="hover:bg-gray-50">

                  <td className="px-3 sm:px-4 py-3 font-semibold">
                    {item.stock}
                  </td>

                  <td className="px-3 sm:px-4 py-3 text-center">
                    {item.quantity}
                  </td>

                  <td className="px-3 sm:px-4 py-3 text-center">
                    ₹{item.buyPrice}
                  </td>

                  <td className="px-3 sm:px-4 py-3 text-center">
                    ₹{item.currentPrice}
                  </td>

                  <td className="px-3 sm:px-4 py-3 text-center">
                    ₹{investment}
                  </td>

                  <td className="px-3 sm:px-4 py-3 text-center">
                    ₹{value}
                  </td>

                  <td
                    className={`px-3 sm:px-4 py-3 text-center font-semibold ${
                      pl >= 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    ₹{pl}
                  </td>

                </tr>
              );
            })}

          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Portfolio;