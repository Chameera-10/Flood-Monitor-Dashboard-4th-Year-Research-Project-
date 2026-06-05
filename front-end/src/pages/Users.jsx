import React from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const Users = () => {
  return (
    <div className="w-full h-screen bg-[#020817] text-white flex">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Topbar
  title="Users"
  subtitle="Manage system users and permissions"
/>

        <div className="p-4 space-y-4">

          <div className="grid grid-cols-4 gap-4">

            <div className="bg-[#081120] rounded-2xl p-4">
              <h1 className="text-4xl font-bold">12</h1>
              <p className="text-white/50">Total Users</p>
            </div>

            <div className="bg-green-500/10 rounded-2xl p-4">
              <h1 className="text-4xl font-bold text-green-400">3</h1>
              <p>Admins</p>
            </div>

            <div className="bg-yellow-500/10 rounded-2xl p-4">
              <h1 className="text-4xl font-bold text-yellow-300">7</h1>
              <p>Operators</p>
            </div>

            <div className="bg-blue-500/10 rounded-2xl p-4">
              <h1 className="text-4xl font-bold text-blue-400">2</h1>
              <p>Viewers</p>
            </div>

          </div>

          <div className="bg-[#081120] rounded-2xl p-4">

            <h2 className="mb-4 font-semibold">
              Users List
            </h2>

            <table className="w-full">

              <thead>
                <tr className="text-left text-white/50">
                  <th>Name</th>
                  <th>Role</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                <tr className="border-t border-white/5">
                  <td className="py-4">Admin User</td>
                  <td>System Admin</td>
                  <td className="text-green-400">Active</td>
                </tr>

                <tr className="border-t border-white/5">
                  <td className="py-4">Operator 01</td>
                  <td>Operator</td>
                  <td className="text-green-400">Active</td>
                </tr>

                <tr className="border-t border-white/5">
                  <td className="py-4">Viewer 01</td>
                  <td>Viewer</td>
                  <td className="text-red-400">Inactive</td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Users;