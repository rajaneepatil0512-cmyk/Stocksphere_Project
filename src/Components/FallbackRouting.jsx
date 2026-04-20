import React from "react";
import { NavLink } from "react-router-dom";

const FallbackRouting = () => {
  return (
    <div className="flex flex-col justify-center items-center text-center px-4">

      <img
        src="/Assets/Pagenotfound1.avif"
        alt="Page Not Found"
        className="w-full max-w-md object-contain"
      />

      <p className="text-gray-600">
        The page you are looking for cannot be found.
      </p>

      <NavLink
        to="/home"
        className="px-4 py-2 bg-indigo-600 text-white rounded-xl mb-4 sm:mb-6 md:mb-6 mt-3"
      >
        Go To Homepage
      </NavLink>

    </div>
  );
};

export default FallbackRouting;