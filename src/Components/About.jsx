import React, { useEffect } from "react";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-14 px-6">
        <div className="max-w-6xl mx-auto text-center">

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xl md:text-4xl"
          >
            About Smart Trading Dashboard
          </motion.h3>

          <p className="mt-4 text-lg text-white/80">
            Empowering traders with real-time market intelligence, analytics, and AI-driven insights.
          </p>

        </div>
      </section>

      {/* OUR MISSION */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        <div data-aos="fade-right">
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-slate-600 leading-relaxed">
            We aim to simplify trading by providing real-time market data,
            advanced analytics, and smart insights to help users make
            confident investment decisions. Our platform bridges the gap
            between complex financial data and actionable intelligence.
          </p>
        </div>

        <div data-aos="fade-left" className="bg-white p-6 rounded-2xl shadow-lg border">
          <h3 className="text-xl font-semibold mb-3">Why Choose Us?</h3>
          <ul className="space-y-3 text-slate-600">
            <li>⚡ Real-time market updates</li>
            <li>📊 Advanced analytics dashboard</li>
            <li>🤖 AI-powered insights</li>
            <li>🔒 Secure & reliable platform</li>
          </ul>
        </div>

      </section>

      {/* STATS SECTION */}
      <section className="bg-white py-16 border-y">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          {[
            { label: "Active Users", value: "50K+" },
            { label: "Market Updates/sec", value: "1.2K" },
            { label: "Assets Tracked", value: "10K+" },
            { label: "Uptime", value: "99.9%" }
          ].map((item, i) => (
            <div key={i} data-aos="zoom-in">
              <h3 className="text-xl font-bold text-indigo-600">{item.value}</h3>
              <p className="text-slate-500 mt-2">{item.label}</p>
            </div>
          ))}

        </div>
      </section>

      {/* OUR VISION */}
      <section className="max-w-6xl mx-auto px-6 py-16">

        <div className="text-center mb-10" data-aos="fade-up">
          <h2 className="text-2xl font-bold">Our Vision</h2>
          <p className="text-slate-600 mt-3">
            Building the future of intelligent trading systems.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {[
            {
              title: "Smart Trading",
              desc: "AI-driven insights for better investment decisions."
            },
            {
              title: "Real-Time Data",
              desc: "Instant market updates with high accuracy feeds."
            },
            {
              title: "User Empowerment",
              desc: "Tools designed to make trading simple and powerful."
            }
          ].map((card, i) => (
            <div
              key={i}
              data-aos="fade-up"
              className="bg-slate-50 p-6 rounded-2xl shadow-sm hover:shadow-md transition border"
            >
              <h3 className="text-xl font-semibold mb-2 text-indigo-600">
                {card.title}
              </h3>
              <p className="text-slate-600">{card.desc}</p>
            </div>
          ))}

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 py-14 text-center px-6">

        <h2 className="text-3xl mb-4 text-white">
          Start Trading Smarter Today
        </h2>

        <p className="text-white/70 mb-6">
          Join thousands of traders using real-time insights.
        </p>

        
      </section>

    </div>
  );
};

export default About;