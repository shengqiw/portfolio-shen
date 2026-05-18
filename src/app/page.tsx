"use client";

import React from "react";

// Navbar Component
const Navbar = () => {
  return (
    <nav className="fixed w-full z-50 bg-white bg-opacity-80 shadow-md backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Modern Navbar</h1>
        <ul className="flex space-x-6">
          <li>
            <a href="#home" className="hover:text-blue-500 transition-colors">
              Home
            </a>
          </li>
          <li>
            <a href="#second" className="hover:text-blue-500 transition-colors">
              About
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

// Animated Content for the Landing Section
const AnimatedContent = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <div className="text-center animate-bounce">
        <h2 className="text-4xl font-bold mb-4">Welcome to Our Page</h2>
        <p className="text-lg">Scroll down to explore more.</p>
      </div>
    </div>
  );
};

const Page = () => {
  return (
    <div>
      <Navbar />

      {/* First Section: Landing with Animation */}
      <section id="home" className="pt-20">
        <AnimatedContent />
      </section>

      {/* Second Section: Scrollable Content */}
      <section id="second" className="bg-white min-h-screen px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Second Page</h2>
          <p className="mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <p className="mb-4">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
            nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
            deserunt mollit anim id est laborum.
          </p>
          <p>
            Pellentesque in ipsum id orci porta dapibus. Vivamus suscipit tortor eget felis porttitor
            volutpat. Donec sollicitudin molestie malesuada. Curabitur arcu erat, accumsan id imperdiet
            et, porttitor at sem.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Page;