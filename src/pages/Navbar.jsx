import React from "react";
import { ShoppingCart } from "lucide-react";

function Navbar() {

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-900 text-white shadow-md z-50">
      <div className="flex justify-between items-center px-8 py-4">
        {/* Brand */}
        <h1
         
          className="text-2xl font-extrabold tracking-wide cursor-pointer"
        >
          MOTION<span className="text-gray-400">.</span>
        </h1>

        {/* Links */}
        <div className="flex gap-6 text-sm font-medium items-center">
              <a
            href="#home"
            className="hover:text-gray-300 transition-colors duration-200"
          >
            Home
          </a>

          {/* 👇 Scrolls smoothly to the Cards section */}
          <a
            href="#products"
            className="hover:text-gray-300 transition-colors duration-200"
          >
            Products
          </a>

          <a
            href="#contact"
            className="hover:text-gray-300 transition-colors duration-200"
          >
            Contact
          </a>

          <ShoppingCart className="cursor-pointer hover:text-gray-400 transition-colors duration-200" />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
