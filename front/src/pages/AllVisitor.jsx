import React, { useEffect, useState } from "react";
import API from "../services/Api";

export default function AllVisitor() {
  const [visitors, setVisitors] = useState([]);

  const fetchVisitor = async () => {
    try {
      const res = await API.get("/auth/all");
      setVisitors(res.data);
    } catch (error) {
      console.error("Error To Fetch Data", error);
    }
  };

  useEffect(() => {
    fetchVisitor();
  }, []);

  return (
    <div className="min-h-screen bg-black p-6">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-yellow-500 text-center mb-8">
          All Visitors
        </h1>

        <div className="bg-gray-900 border border-yellow-500 rounded-xl shadow-xl overflow-hidden">

          <table className="w-full text-white">

            <thead>
              <tr className="bg-yellow-500 text-black">

                <th className="p-4 text-left">No</th>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Email</th>
                <th className="p-4 text-left">Role</th>

              </tr>
            </thead>

            <tbody>

              {visitors.length > 0 ? (

                visitors.map((vist, index) => (

                  <tr
                    key={vist._id}
                    className="border-b border-gray-700 hover:bg-gray-800 transition"
                  >

                    <td className="p-4">{index + 1}</td>

                    <td className="p-4">{vist.name}</td>

                    <td className="p-4">{vist.email}</td>

                    <td className="p-4">
                      <span className="bg-yellow-500 text-black px-3 py-1 rounded-full font-semibold">
                        {vist.role}
                      </span>
                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td
                    colSpan="4"
                    className="text-center py-8 text-gray-400"
                  >
                    No Visitors Found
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