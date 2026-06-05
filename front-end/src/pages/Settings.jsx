import React from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const Settings = () => {
  return (
    <div className="w-full h-screen bg-[#020817] text-white flex">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Topbar
  title="Settings"
  subtitle="Configure flood monitoring system"
/>

        <div className="p-4">

          <div className="space-y-4">

            {[
              "General Settings",
              "Notification Settings",
              "User Management",
              "System Configuration",
              "Security Settings",
              "Backup & Restore",
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[#081120] border border-white/5 rounded-2xl p-5 hover:border-blue-500/30 transition-all cursor-pointer"
              >
                <h2 className="font-semibold">
                  {item}
                </h2>

                <p className="text-white/40 text-sm mt-1">
                  Configure {item.toLowerCase()}
                </p>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
};

export default Settings;