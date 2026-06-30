import React, { useEffect, useState } from "react";
import API from "../services/Api";
export default function AllUsers() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get(
        "/user/Allusers",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(res.data);

    } catch (error) {
      console.error(
        "Error To Fetch Data",
        error
      );
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="min-h-screen bg-black p-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-yellow-500 mb-8 text-center">
          All Gym Users
        </h1>

        <div className="bg-gray-900 rounded-xl border border-yellow-500 shadow-xl overflow-hidden">

          <table className="w-full text-white">

            <thead>
              <tr className="bg-yellow-500 text-black">

                <th className="p-4 text-left">
                  No
                </th>

                <th className="p-4 text-left">
                  User Name
                </th>

                <th className="p-4 text-left">
                  Father Name
                </th>

                <th className="p-4 text-left">
                  Phone
                </th>

                <th className="p-4 text-left">
                  Address
                </th>

                <th className="p-4 text-left">
                  Role
                </th>

              </tr>
            </thead>

            <tbody>

              {users.length > 0 ? (

                users.map((user, index) => (

                  <tr
                    key={user._id}
                    className="border-b border-gray-700 hover:bg-gray-800 transition"
                  >

                    <td className="p-4">
                      {index + 1}
                    </td>

                    <td className="p-4">
                      {user.userName}
                    </td>

                    <td className="p-4">
                      {user.fatherName}
                    </td>

                    <td className="p-4">
                      {user.phone}
                    </td>

                    <td className="p-4">
                      {user.address}
                    </td>

                    <td className="p-4">
                      <span className="bg-yellow-500 text-black px-3 py-1 rounded-full font-semibold">
                        {user.role}
                      </span>
                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center py-8 text-gray-400"
                  >
                    No Users Found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}