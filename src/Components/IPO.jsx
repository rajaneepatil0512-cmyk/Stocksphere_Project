import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";

const IPO = () => {
  const [ipos, setIpos] = useState([]);

  // Static IPO Data (like second code)
  useEffect(() => {
    const data = [
      {
        id: 1,
        company: "Reliance Technologies",
        sector: "Technology",
        openDate: "25 Feb 2026",
        closeDate: "28 Feb 2026",
        price: "500 - 550",
        lot: 25,
      },
      {
        id: 2,
        company: "Alpha Finance",
        sector: "Finance",
        openDate: "10 Mar 2026",
        closeDate: "13 Mar 2026",
        price: "300 - 350",
        lot: 40,
      },
      {
        id: 3,
        company: "Beta Pharmaceuticals",
        sector: "Healthcare",
        openDate: "5 Apr 2026",
        closeDate: "8 Apr 2026",
        price: "450 - 500",
        lot: 30,
      },
      {
        id: 4,
        company: "Gamma Energy",
        sector: "Energy",
        openDate: "20 Apr 2026",
        closeDate: "23 Apr 2026",
        price: "250 - 280",
        lot: 50,
      },
    ];

    setIpos(data);
  }, []);

  // Apply Function (Fixed like second code)
  const handleApply = async (ipo) => {
    try {
      const response = await axios.post(
        "http://localhost:3000/ipoApplications",
        {
          ipoId: ipo.id,
          company: ipo.company,
          sector: ipo.sector,
          price: ipo.price,
          lot: ipo.lot,
          status: "Applied",
          appliedAt: new Date().toISOString(),
        }
      );

      alert(`Applied for ${ipo.company} 🚀`);
      console.log(response.data);
    } catch (error) {
      console.error("Error applying IPO:", error);
      alert("Application failed ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-4">

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-2xl text-gray-800">
          Upcoming IPOs 📈
        </h1>
        <p className="text-gray-500 mt-2">
          Stay updated with the latest IPO opportunities
        </p>
      </div>

      {/* IPO Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {ipos.map((ipo) => (
          <div
            key={ipo.id}
            className="bg-white rounded-2xl shadow-md p-6 border hover:shadow-xl transition"
          >
            <h2 className="text-xl font-semibold text-gray-800">
              {ipo.company}
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              {ipo.sector}
            </p>

            <div className="space-y-2 text-sm text-gray-600">
              <p>📅 Open: {ipo.openDate}</p>
              <p>📅 Close: {ipo.closeDate}</p>
              <p>💰 Price Band: ₹{ipo.price}</p>
              <p>📦 Lot Size: {ipo.lot}</p>
            </div>

            <div className="mt-4">
              <span className="px-3 py-1 text-xs bg-yellow-100 text-yellow-700 rounded-full">
                Upcoming
              </span>
            </div>

            <button
              onClick={() => handleApply(ipo)}
              className="mt-6 w-full py-2 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
            >
              Apply Now
            </button>
          </div>
        ))}

      </div>

      {/* CTA */}
      <div className="mt-16 text-center">
        <h3 className="text-xl font-semibold text-gray-800">
          Don’t miss out on profitable IPOs 🚀
        </h3>
        <p className="text-gray-500 mt-2">
          Apply early and maximize your investment potential.
        </p>

        <NavLink 
          to="/ipodetails"
          onClick={() => alert("Redirecting to IPO Details 🚀")}
          className="mt-6 inline-block px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl shadow-md hover:bg-indigo-700 transition"
        >
          IPO Details 🚀
        </NavLink>
      </div>

    </div>
  );
};

export default IPO;