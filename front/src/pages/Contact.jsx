import React from "react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">

      <div className="bg-gray-900 border border-yellow-500 rounded-2xl shadow-xl p-10 w-full max-w-md text-center">

        <h1 className="text-3xl font-bold text-yellow-500 mb-6">
          Contact Us
        </h1>

        <div className="space-y-4 text-white">

          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <p className="text-yellow-500 font-semibold">Phone</p>
            <p>03xxxxxxxxx</p>
          </div>

          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <p className="text-yellow-500 font-semibold">Email</p>
            <p>example@gmail.com</p>
          </div>

        </div>

        <button className="mt-6 bg-yellow-500 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition">
          Send Message
        </button>

      </div>

    </div>
  );
}