import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  FaHome,
  FaUserPlus,
  FaUsers,
  FaVideo,
  MdLogout,
  BiDumbbell,
  IoCloudUploadOutline,
  FaPhone,
  PiSignInFill,
  IoMdPersonAdd
} from "../icons/icons";
export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("visitor");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="bg-black border-b border-yellow-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between ">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-yellow-500 tracking-wide"
        >
          GYM PRO
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6 ">
          <Link
            to="/"
            className="text-white hover:text-yellow-500  hover:underline underline-offset-3  transition"
          >
            Home
          </Link>

          {user ? (
            <>
              <Link
                to="/workout"
                className="text-white hover:text-yellow-500 hover:underline underline-offset-3 transition"
              >
                Workout
                <BiDumbbell className="inline m-1" />
              </Link>

              {user.role === "admin" && (
                <>
                  <Link
                    to="/add-user"
                    className="text-white hover:text-yellow-500 hover:underline underline-offset-3 transition"
                  >
                    Add User
                    <FaUserPlus className="inline  m-1" />
                  </Link>

                  <Link
                    to="/all-users"
                    className="text-white hover:text-yellow-500 hover:underline underline-offset-3 transition"
                  >
                    All Users
                    <FaUsers className="inline m-1" />
                  </Link>

                  <Link
                    to="/all-visitor"
                    className="text-white hover:text-yellow-500 hover:underline underline-offset-3 transition"
                  >
                    All Visitors
                  </Link>

                  <Link
                    to="/upload"
                    className="text-white hover:text-yellow-500 hover:underline underline-offset-3 transition"
                  >
                    Upload Video
                    <IoCloudUploadOutline className="inline m-1" />
                  </Link>
                </>
              )}

              <button
                onClick={handleLogout}
                className="bg-yellow-500 text-black px-4 py-2 rounded-lg  font-semibold hover:bg-yellow-400 transition"
              >
                Logout
                <MdLogout className="inline m-1" />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/signup"
                className="text-white hover:text-yellow-500 bg-gray-700 px-3 py-2 rounded-lg font-semibold transition"
              >
                Sign Up

              <IoMdPersonAdd className="inline m-1 text-xl" />
              </Link>

              <Link
                to="/signin"
                className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition"
              >
                Sign In
                <PiSignInFill className="inline m-1 text-xl" />
              </Link>
            </>
          )}

          <Link
            to="/contact"
            className="text-white hover:text-yellow-500 hover:underline underline-offset-3 transition"
            id="contact"
          >
            Contact
            <FaPhone className="inline m-1" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
