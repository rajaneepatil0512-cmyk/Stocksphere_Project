import React from "react";

const PrivacyPolicy = () => {

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/privacy_policy.pdf";
    link.download = "PrivacyPolicy.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-3 sm:px-6 md:px-8 py-4 sm:py-4">

      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row items-center md:items-center md:justify-between gap-3">

          {/* Left Spacer (only for md+) */}
          <div className="hidden md:block md:w-1/3"></div>

          {/* Title (Perfect Center) */}
          <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-indigo-600 text-center md:w-1/3">
            Privacy Policy 🔐
          </h1>

          {/* Button (Right Side) */}
          <div className="w-full md:w-1/3 flex justify-center md:justify-end">
            <button
              onClick={handleDownload}
              className="w-full sm:w-auto px-4 py-2 text-sm sm:text-base bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition duration-300 shadow-md"
            >
              Download
            </button>
          </div>

        </div>

        {/* Intro */}
        <p className="text-gray-600 text-sm sm:text-base mb-6 leading-relaxed text-center md:text-left">
          Your privacy is important to us. This Privacy Policy explains how we collect,
          use, and protect your information when you use our Stock Market platform.
        </p>

        {/* Sections */}
        <div className="space-y-6">

          {/* Section 1 */}
          <div>
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-2">
              1. Information We Collect
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              We may collect personal information such as your name, email address,
              and transaction details when you use our services. We also collect
              non-personal data like browser type and usage patterns.
            </p>
          </div>

          {/* Section 2 */}
          <div>
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-2">
              2. How We Use Your Information
            </h2>
            <ul className="pl-5 text-gray-600 text-sm sm:text-base space-y-1">
              <li>To provide and maintain our services</li>
              <li>To improve user experience</li>
              <li>To process transactions securely</li>
              <li>To communicate updates and offers</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div>
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-2">
              3. Data Security
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              We implement strong security measures to protect your data from unauthorized
              access, alteration, or disclosure.
            </p>
          </div>

          {/* Section 4 */}
          <div>
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-2">
              4. Sharing of Information
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              We do not sell or rent your personal information. We may share data
              with trusted partners only for providing essential services.
            </p>
          </div>

          {/* Section 5 */}
          <div>
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-2">
              5. Cookies
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Our platform may use cookies to enhance user experience and analyze
              website traffic.
            </p>
          </div>

          {/* Section 6 */}
          <div>
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-2">
              6. Your Rights
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              You have the right to access, update, or delete your personal data
              at any time.
            </p>
          </div>

          {/* Section 7 */}
          <div>
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-2">
              7. Policy Updates
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              We may update this Privacy Policy from time to time. Changes will be
              posted on this page.
            </p>
          </div>

          {/* Section 8 */}
          <div>
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-2">
              8. Contact Us
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              If you have any questions, contact us at{" "}
              <span className="text-indigo-600 font-medium break-all">
                support@stocksphere.com
              </span>
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default PrivacyPolicy;