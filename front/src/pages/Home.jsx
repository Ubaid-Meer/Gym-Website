import React from "react";
import Contact from "./Contact";
import { FaHandshakeSimple,FaArrowDown } from "../icons/icons";

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-10">
        {/* Text */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold text-yellow-500 mb-4">
            Pro Gym & Fitness Center
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            "The pain you feel today will be the strength you feel tomorrow"
            <br />
            "No shortcuts, just hard work"
          </p>

    <a href="/contact">
          <button className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition">
            Join Now
            <FaHandshakeSimple className="inline m-1 text-2xl"/>
          </button>
    </a>
        </div>

        {/* Image */}
        <div className="flex-1">
          <img
            src="/gym.jpg"
            alt="gym"
            className="rounded-xl border border-yellow-500 shadow-lg w-full"
          />
        </div>
      </div>

      {/* Scroll Text */}
      <div className="text-center text-xl text-yellow-500 font-semibold mb-10 underline animate-bounce">
        Scroll Down 
        <FaArrowDown className="inline m-1 "/>
      </div>

      {/* Quotes Section */}
      {/* Quotes Section */}
      <div className="max-w-6xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold text-yellow-500 text-center mb-10">
          Gym Motivation
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-900 border border-gray-800 hover:border-yellow-500 transition rounded-xl p-6 shadow-lg">
            <p className="text-gray-300 text-center">
              “We are what we repeatedly do. Excellence then is not an act but a
              habit.”
            </p>
            <p className="text-yellow-500 text-sm mt-4 text-center">
              — Aristotle
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 hover:border-yellow-500 transition rounded-xl p-6 shadow-lg">
            <p className="text-gray-300 text-center">
              “Continuous improvement is better than delayed perfection.”
            </p>
            <p className="text-yellow-500 text-sm mt-4 text-center">
              — Fitness Mindset
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 hover:border-yellow-500 transition rounded-xl p-6 shadow-lg">
            <p className="text-gray-300 text-center">
              “Confidence comes from discipline and training.”
            </p>
            <p className="text-yellow-500 text-sm mt-4 text-center">
              — Gym Philosophy
            </p>
          </div>
        </div>
      </div>
      <Contact id="#"/>
    </div>
  );
}
