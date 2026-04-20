import React, { useState, useEffect } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";

const IPODetails = () => {
  const [ipos, setIpos] = useState([]);
  

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await axios.get("http://localhost:3000/ipos");
         console.log(result.data);
        setIpos(result.data);
      } catch (err) {
        console.log("Data Failed To fetch", err);
      }
    };

    fetchData();
  }, []);

  // Delete IPO
  const deleteIPO = async (id) => {
    if (window.confirm("Are you sure to delete this IPO?")) {
      const result = ipos.filter((ipo) => ipo.id !== id);
       console.log(result);
      setIpos(result);

      try {
        await axios.delete(`http://localhost:3000/ipos/${id}`);
      } catch (err) {
        console.log("Error", err);
      }
    }
  };

  console.log(ipos);
  return (
    <>
      {/* Header */}
      <div className="container-fluid py-3 sm:py-4 px-2 sm:px-3 md:px-5">
        <div className="row align-items-center">

          <div className="col-12 col-md-4"></div>

          <div className="col-12 col-md-4 text-center mt-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-2xl fw-bold text-indigo-600">
              IPO Details 📊
            </h2>
          </div>

        </div>
      </div>

      {/* Table */}
      <div className="container-fluid px-1 sm:px-2 md:px-4">
        <div className="w-full overflow-x-auto rounded-xl shadow-md border border-gray-200">

          <table className="min-w-[900px] w-full text-xs sm:text-sm text-gray-700">

            {/* Header */}
            <thead className="bg-indigo-600 text-white text-xs sm:text-sm uppercase">
              <tr>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-center">ID</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left">IPO Name</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left">Company</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-center">Open Date</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-center">Close Date</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-center">Price</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-center">Lot</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-center">Status</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-center">Actions</th>
              </tr>
            </thead>

            {/* Body */}
            <tbody className="bg-white divide-y divide-gray-200">

              {ipos.map((ipo) => (
                <tr
                  key={ipo.id}
                  className="hover:bg-gray-50 transition"
                >
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-center font-medium">
                    {ipo.id}
                  </td>

                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-left">
                    {ipo.IPOName || "IPO"}
                  </td>

                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-left font-semibold">
                    {ipo.company}
                  </td>

                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-center">
                    {ipo.openDate}
                  </td>

                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-center">
                    {ipo.closeDate}
                  </td>

                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-center text-indigo-600 font-semibold">
                    ₹{ipo.price}
                  </td>

                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-center">
                    {ipo.lot}
                  </td>

                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-center">
                    <span className="px-2 sm:px-3 py-1 text-[10px] sm:text-xs bg-yellow-100 text-yellow-700 rounded-full">
                      {ipo.status || "Upcoming"}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-center">
                    <div className="flex justify-center items-center gap-3 sm:gap-4">

                      {/* Delete */}
                      <i
                        className="bi bi-trash3 text-red-500 hover:text-red-700 cursor-pointer text-base sm:text-lg"
                        onClick={() => {deleteIPO(ipo.id);}}
                      ></i>

                      {/* Edit */}
                      <NavLink to={`/editIpo/${ipo.id}`}>
                        <i className="bi bi-pencil-square text-indigo-500 hover:text-indigo-700 cursor-pointer text-base sm:text-lg"></i>
                      </NavLink>

                    </div>
                  </td>

                </tr>
              ))}

            </tbody>
          </table>

        </div>
      </div>
    </>
  );
};

export default IPODetails;