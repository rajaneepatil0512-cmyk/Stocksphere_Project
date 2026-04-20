import React, { useState } from "react";
import axios from "axios";
import { User } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Save to db.json
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setSuccess("");

      const data = {
        ...form,
        date: new Date().toLocaleString(),
      };

      await axios.post("http://localhost:3000/contacts", data);

      setSuccess("✅ Message saved successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      setSuccess("❌ Failed to send message");
    } finally {
      setLoading(false);
      setTimeout(() => setSuccess(""), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 md:px-10 py-4">
      
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-2xl sm:text-2xl md:text-2xl text-indigo-600">
          Contact Us 📞
        </h1>
        <p className="text-gray-600 mt-3">
          Have questions about stocks or investments? Reach out to us!
        </p>
      </div>

      {/* Main Section */}
      <div className="max-w-6xl mx-auto grid gap-8 lg:grid-cols-2">
        
        {/* Contact Info */}
        <div className="bg-white p-6 rounded-2xl shadow-md text-center">
          
          {/* New User Logo */}
          <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center rounded-full bg-indigo-100">
            <User size={40} className="text-indigo-600" />
          </div>

          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Get in Touch
          </h2>

          <p className="text-gray-600 mb-4">
            We're here to help you with stock market insights, IPO queries, and investment guidance.
          </p>

          <div className="space-y-2 text-gray-700">
            <p>📍 Mumbai, India</p>
            <p>📧 support@stocksphere.com</p>
            <p>📞 +91 98765 43210</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Send Message
          </h2>

          {success && (
            <p className="mb-4 text-center text-green-600">{success}</p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            />

            <textarea
              name="message"
              rows="4"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            />

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-xl text-white font-semibold transition shadow-md ${
                loading
                  ? "bg-gray-400"
                  : "bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg"
              }`}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;