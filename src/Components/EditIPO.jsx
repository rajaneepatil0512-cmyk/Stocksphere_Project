import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditIPO = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Default structure (fix uncontrolled issue)
  const defaultIPO = {
    id: "",
    IPOName: "",
    company: "",
    openDate: "",
    closeDate: "",
    price: "",
    lot: "",
    status: "Upcoming",
  };

  const [ipo, setIpo] = useState(defaultIPO);
  const [loading, setLoading] = useState(true);

  // Fetch Data
  useEffect(() => {
    const getData = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/ipos/${id}`);
        setIpo({ ...defaultIPO, ...res.data });
      } catch (err) {
        console.log("Error fetching IPO", err);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, [id]);

  // Handle Input Change (like dataHandler)
  const dataHandler = (e) => {
    const { name, value } = e.target;
    setIpo({ ...ipo, [name]: value });
  };

  // Update IPO (like updateUser)
  const updateUser = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`http://localhost:3000/ipos/${id}`, ipo);
      alert("IPO Updated Successfully 🚀");
      navigate("/ipodetails");
    } catch (err) {
      console.log("Update failed", err);
      alert("Update failed ❌");
    }
  };

  // Reset Form (like second code)
  const resetForm = (e) => {
    e.preventDefault();
    setIpo(defaultIPO);
  };

  // Loading UI
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading IPO details...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 sm:py-10 flex items-center justify-center">

      {/* Card */}
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-5 sm:p-8">

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-2xl text-center text-indigo-600 mb-6">
          Edit IPO Details ✏️
        </h2>

        {/* Form */}
        <form onSubmit={updateUser} className="space-y-5">

          {/* IPO Name */}
          <div>
            <label className="block text-sm text-gray-600">IPO Name</label>
            <input
              type="text"
              name="IPOName"
              value={ipo.IPOName}
              onChange={dataHandler}
              className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
              required
            />
          </div>

          {/* Company */}
          <div>
            <label className="block text-sm text-gray-600">Company</label>
            <input
              type="text"
              name="company"
              value={ipo.company}
              onChange={dataHandler}
              className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
              required
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600">Open Date</label>
              <input
                type="date"
                name="openDate"
                value={ipo.openDate}
                onChange={dataHandler}
                className="w-full mt-1 px-4 py-2 border rounded-xl"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600">Close Date</label>
              <input
                type="date"
                name="closeDate"
                value={ipo.closeDate}
                onChange={dataHandler}
                className="w-full mt-1 px-4 py-2 border rounded-xl"
              />
            </div>
          </div>

          {/* Price & Lot */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600">Price Band</label>
              <input
                type="text"
                name="price"
                value={ipo.price}
                onChange={dataHandler}
                placeholder="e.g. 300 - 350"
                className="w-full mt-1 px-4 py-2 border rounded-xl"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600">Lot Size</label>
              <input
                type="number"
                name="lot"
                value={ipo.lot}
                onChange={dataHandler}
                className="w-full mt-1 px-4 py-2 border rounded-xl"
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm text-gray-600">Status</label>
            <select
              name="status"
              value={ipo.status}
              onChange={dataHandler}
              className="w-full mt-1 px-4 py-2 border rounded-xl"
            >
              <option>Upcoming</option>
              <option>Open</option>
              <option>Closed</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="submit"
              className="w-full py-2 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition"
            >
              Update IPO
            </button>

            <button
              onClick={resetForm}
              className="w-full py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
            >
              Reset Data
            </button>

            <button
              type="button"
              onClick={() => navigate("/ipodetails")}
              className="w-full py-2 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition"
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default EditIPO;