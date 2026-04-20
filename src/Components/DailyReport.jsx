import React, { useEffect, useState } from "react";
import axios from "axios";

const DailyReport = () => {
  const [reports, setReports] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");

  // Fetch Data
  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const res = await axios.get("http://localhost:3000/ipoApplications");
      setReports(res.data);
    } catch (err) {
      console.log("Error fetching reports", err);
    }
  };

  // Filter by Date
  const filteredReports = reports.filter((item) => {
    if (!selectedDate) return true;
    return item.appliedAt?.slice(0, 10) === selectedDate;
  });

  // Summary Data
  const totalApplications = filteredReports.length;

  const totalInvestment = filteredReports.reduce((acc, item) => {
    const price = parseInt(item.price?.split("-")[0]) || 0;
    const lot = parseInt(item.lot) || 0;
    return acc + price * lot;
  }, 0);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-6">
        <h1 className="text-2xl sm:text-2xl text-indigo-600">
          Daily Report 📊
        </h1>
        <p className="text-gray-500 mt-1">
          Track your daily IPO applications and investments
        </p>
      </div>

      {/* Filter */}
      <div className="max-w-7xl mx-auto mb-6 flex flex-col sm:flex-row gap-4">
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="px-4 py-2 border rounded-xl w-full sm:w-auto"
        />

        <button
          onClick={() => setSelectedDate("")}
          className="px-4 py-2 bg-gray-200 rounded-xl hover:bg-gray-300"
        >
          Reset
        </button>
      </div>

      {/* Summary Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Total Applications</h3>
          <p className="text-l font-bold text-indigo-600">
            {totalApplications}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Total Investment</h3>
          <p className="text-l font-bold text-green-600">
            ₹{totalInvestment}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Status</h3>
          <p className="text-lg font-semibold text-yellow-600">
            Active Tracking
          </p>
        </div>

      </div>

      {/* Table */}
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow overflow-x-auto">

        <table className="min-w-full text-sm text-gray-700">

          <thead className="bg-indigo-600 text-white text-xs uppercase">
            <tr>
              <th className="px-4 py-3 text-left">Company</th>
              <th className="px-4 py-3 text-center">Price</th>
              <th className="px-4 py-3 text-center">Lot</th>
              <th className="px-4 py-3 text-center">Investment</th>
              <th className="px-4 py-3 text-center">Applied Date</th>
              <th className="px-4 py-3 text-center">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y">

            {filteredReports.length > 0 ? (
              filteredReports.map((item, index) => {
                const price = parseInt(item.price?.split("-")[0]) || 0;
                const investment = price * (item.lot || 0);

                return (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{item.company}</td>
                    <td className="px-4 py-3 text-center">₹{item.price}</td>
                    <td className="px-4 py-3 text-center">{item.lot}</td>
                    <td className="px-4 py-3 text-center font-semibold">
                      ₹{investment}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {item.appliedAt?.slice(0, 10)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                        Applied
                      </span>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-500">
                  No data available
                </td>
              </tr>
            )}

          </tbody>
        </table>

      </div>
    </div>
  );
};

export default DailyReport;