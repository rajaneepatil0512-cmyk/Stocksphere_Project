import React, { useEffect, useState } from "react";
import axios from "axios";

const UserData = () => {
  const [users, setUsers] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Fetch Users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:3000/userdata");
      setUsers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle Input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add User
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:3000/userdata", {
        ...formData,
      });

      setOpenModal(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
      fetchUsers();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">

      {/* Header */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-2xl sm:text-2xl text-indigo-600">
          User Data 📋
        </h1>

        <button
          onClick={() => setOpenModal(true)}
          className="px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700"
        >
          + Add User
        </button>
      </div>

      {/* Table */}
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow overflow-x-auto">

        <table className="min-w-full text-sm text-gray-700">

          <thead className="bg-indigo-600 text-white text-xs uppercase">
            <tr>
              <th className="px-4 py-3 text-center">ID</th>
              <th className="px-4 py-3 text-center">Name</th>
              <th className="px-4 py-3 text-center">Email</th>
              <th className="px-4 py-3 text-center">Subject</th>
              <th className="px-4 py-3 text-center">Message</th>
            </tr>
          </thead>

          <tbody className="divide-y">

            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-center">{user.id}</td>
                <td className="px-4 py-3">{user.name}</td>
                <td className="px-4 py-3">{user.email}</td>
                <td className="px-4 py-3">{user.subject}</td>
                <td className="px-4 py-3">{user.message}</td>
              </tr>
            ))}

          </tbody>
        </table>
      </div>

      {/* Modal */}
      {openModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-lg">

            <h2 className="text-xl font-semibold text-indigo-600 mb-4">
              Add User
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-xl"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-xl"
                required
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-xl"
                required
              />

              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-xl"
                rows="3"
                required
              />

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="w-full py-2 bg-indigo-600 text-white rounded-xl"
                >
                  Save
                </button>

                <button
                  type="button"
                  onClick={() => setOpenModal(false)}
                  className="w-full py-2 bg-gray-200 rounded-xl"
                >
                  Cancel
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default UserData;