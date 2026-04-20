import React from "react";

const Terms = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 md:px-10 py-4">
      
      {/* Container */}
      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl p-5 sm:p-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between pb-1 gap-4">

          {/* Left Empty Space */}
          <div className="hidden md:block md:w-1/3"></div>

          {/* Center Title */}
          <h1 className="w-full md:w-1/3 text-center text-xl sm:text-2xl font-semibold text-indigo-600">
            Terms & Conditions 📜
          </h1>

          {/* Right Button */}
          <div className="w-full md:w-1/3 flex justify-center md:justify-end">
            <a
              href="/Terms&Condition.pdf"
              download
              className="px-4 py-2 bg-indigo-600 text-white rounded-xl shadow hover:bg-indigo-700 transition"
            >
              Download
            </a>
          </div>

        </div>

        {/* Content */}
        <div className="space-y-6 text-gray-700 text-sm sm:text-base leading-relaxed">

          {/* Section 1 */}
          <section>
            <h2 className="font-semibold text-lg text-gray-900 mb-2">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing and using this Stock Market platform, you agree to comply
              with these Terms & Conditions. If you do not agree, please do not use
              our services.
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="font-semibold text-lg text-gray-900 mb-2">
              2. Use of Platform
            </h2>
            <p>
              This platform is intended for educational and informational purposes
              only. Users must ensure that they do not misuse the platform for any
              illegal or unauthorized activities.
            </p>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="font-semibold text-lg text-gray-900 mb-2">
              3. Investment Disclaimer
            </h2>
            <p>
              We do not provide financial advice. Stock market investments are
              subject to risk. Users should consult certified financial advisors
              before making any investment decisions.
            </p>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="font-semibold text-lg text-gray-900 mb-2">
              4. User Responsibilities
            </h2>
            <ul className="pl-5 space-y-1">
              <li>Provide accurate information</li>
              <li>Maintain account confidentiality</li>
              <li>Do not engage in fraudulent activities</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="font-semibold text-lg text-gray-900 mb-2">
              5. Data & Privacy
            </h2>
            <p>
              Your data is handled according to our Privacy Policy. We implement
              security measures to protect your information but cannot guarantee
              absolute security.
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="font-semibold text-lg text-gray-900 mb-2">
              6. Limitation of Liability
            </h2>
            <p>
              We are not responsible for any financial losses incurred through the
              use of this platform. All actions taken are at your own risk.
            </p>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="font-semibold text-lg text-gray-900 mb-2">
              7. Modifications
            </h2>
            <p>
              We reserve the right to update these terms at any time. Continued use
              of the platform means you accept the updated terms.
            </p>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="font-semibold text-lg text-gray-900 mb-2">
              8. Contact Us
            </h2>
            <p>
              For any questions regarding these Terms & Conditions, please contact
              us at{" "}
              <span className="text-indigo-600 font-medium">
                support@stocksphere.com
              </span>.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Terms;