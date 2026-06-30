import React, { useState } from "react";
import API from "../services/Api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
export default function AddUser() {
  const [userForm, setUserForm] = useState({
    userName: "",
    fatherName: "",
    phone: "",
    address: "",
    role: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserForm({
      ...userForm,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/user/add",
        userForm,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("User Added Successfully");
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">

      <div className="w-full max-w-2xl bg-gray-900 border border-yellow-500 rounded-2xl shadow-xl p-8">

        <h1 className="text-3xl font-bold text-center text-yellow-500 mb-8">
          User Admission Form
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <input
            type="text"
            name="userName"
            placeholder="Enter User Name"
            value={userForm.userName}
            onChange={handleChange}
            className="w-full p-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
          />

          <input
            type="text"
            name="fatherName"
            placeholder="Enter Father Name"
            value={userForm.fatherName}
            onChange={handleChange}
            className="w-full p-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Enter Phone Number"
            value={userForm.phone}
            onChange={handleChange}
            className="w-full p-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
          />

          <input
            type="text"
            name="address"
            placeholder="Enter Address"
            value={userForm.address}
            onChange={handleChange}
            className="w-full p-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
          />

          <select
            name="role"
            value={userForm.role}
            onChange={handleChange}
            className="w-full p-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
          >
            <option value="">Select Role</option>
            <option value="admin">Admin</option>
            <option value="trainer">Trainer</option>
            <option value="member">Member</option>
          </select>

          <button
            type="submit"
            className="w-full bg-yellow-500 text-black py-3 rounded-lg font-bold hover:bg-yellow-400 transition duration-300"
          >
            Admit User
          </button>

        </form>
      </div>

    </div>
  );
}