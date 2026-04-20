import React from 'react'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="text-gray-600 bg-white border-t">

      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-4 py-10 
                      grid grid-cols-1 
                      sm:grid-cols-2 
                      md:grid-cols-2 
                      lg:grid-cols-4 
                      gap-8">

        {/* Logo + Description */}
        <div className="text-center sm:text-left">
          <NavLink className="flex items-center justify-center sm:justify-start text-gray-900 font-medium">
            <img
              src="Assets/bullogo1.jpg"
              className="w-14 h-auto rounded-md"
              alt="logo"
            />
            <span className="ml-2 text-xl">Stocksphere</span>
          </NavLink>

          <p className="mt-3 text-sm text-gray-500 leading-relaxed">
            Subscribe to our updates. Stay informed with the latest news,
            insights, and resources delivered straight to your inbox.
          </p>
        </div>

        {/* Market */}
        <div className="text-center sm:text-left">
          <h3 className="font-semibold text-gray-900 mb-3">Market</h3>
          <nav className="space-y-2">
            <NavLink to="/home" className="block hover:text-blue-500">Live Stocks</NavLink>
            <NavLink to="/mutualfund" className="block hover:text-blue-500">Mutual Funds</NavLink>
            <NavLink to="/ipo" className="block hover:text-blue-500">IPO</NavLink>
            <NavLink to="/dailyreport" className="block hover:text-blue-500">Daily Market Updates</NavLink>
          </nav>
        </div>

        {/* Useful Links */}
        <div className="text-center sm:text-left">
          <h3 className="font-semibold text-gray-900 mb-3">Useful Links</h3>
          <nav className="space-y-2">
            <NavLink to="/about" className="block hover:text-blue-500">About Us</NavLink>
            <NavLink to="/policy" className="block hover:text-blue-500">Privacy Policy</NavLink>
            <NavLink to="/terms" className="block hover:text-blue-500">Terms</NavLink>
            <NavLink to="/contact" className="block hover:text-blue-500">Contact</NavLink>
          </nav>
        </div>

        {/* Contact */}
        <div className="text-center sm:text-left">
          <h3 className="font-semibold text-gray-900 mb-3">Contact</h3>

          <p className="flex items-center justify-center sm:justify-start gap-2 mb-2">
            <i className="fas fa-home text-blue-500"></i>
            Mumbai, India
          </p>

          <p className="flex items-center justify-center sm:justify-start gap-2 mb-2">
            <i className="fas fa-envelope text-blue-500"></i>
            support@stockmarketpro.com
          </p>

          <p className="flex items-center justify-center sm:justify-start gap-2">
            <i className="fas fa-phone text-blue-500"></i>
            +91 98765 43210
          </p>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-4 
                        flex flex-col sm:flex-row 
                        items-center justify-between gap-3">

          <p className="text-sm text-gray-500 text-center sm:text-left">
            © 2026 StockMarketPro - All Rights Reserved.
          </p>

          <div className="flex gap-4">
            <NavLink className="text-gray-500 hover:text-blue-500"><i className="fab fa-facebook-f"></i></NavLink>
            <NavLink className="text-gray-500 hover:text-blue-500"><i className="fa-brands fa-x-twitter"></i></NavLink>
            <NavLink className="text-gray-500 hover:text-blue-500"><i className="fab fa-instagram"></i></NavLink>
            <NavLink className="text-gray-500 hover:text-blue-500"><i className="fab fa-linkedin-in"></i></NavLink>
          </div>

        </div>
      </div>

    </footer>
  )
}

export default Footer