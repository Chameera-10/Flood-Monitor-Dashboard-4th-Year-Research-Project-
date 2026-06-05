import React from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const FloodAlerts = () => {
  return (
    <div className="w-full h-screen bg-[#020817] text-white flex">

      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">

        <Topbar
  title="Flood Alerts"
  subtitle="Monitor and manage flood warning notifications"
/>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">

          
          <div className="grid grid-cols-4 gap-4">

            <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4">
              <p className="text-white/60 text-sm">Critical</p>
              <h1 className="text-4xl font-bold text-red-400 mt-2">2</h1>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-4">
              <p className="text-white/60 text-sm">Warning</p>
              <h1 className="text-4xl font-bold text-yellow-300 mt-2">3</h1>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4">
              <p className="text-white/60 text-sm">Info</p>
              <h1 className="text-4xl font-bold text-blue-400 mt-2">5</h1>
            </div>

            <div className="bg-[#081120] border border-white/5 rounded-2xl p-4">
              <p className="text-white/60 text-sm">Total Alerts</p>
              <h1 className="text-4xl font-bold mt-2">10</h1>
            </div>

          </div>

          
          <div className="bg-[#081120] border border-white/5 rounded-2xl p-4">

            <h2 className="text-lg font-semibold mb-4">
              Active Flood Alerts
            </h2>

            <div className="space-y-3">

              {[
                ["Kelani River", "Nugegoda", "Critical"],
                ["Gin River", "Gampaha", "Warning"],
                ["Kalu River", "Kalutara", "Safe"],
                ["Nilwala River", "Matara", "Safe"],
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-[#0b1528] border border-white/5 rounded-xl p-4 flex justify-between"
                >
                  <div>
                    <h3 className="font-medium">{item[0]}</h3>
                    <p className="text-xs text-white/40">
                      {item[1]}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs
                    ${
                      item[2] === "Critical"
                        ? "bg-red-500/20 text-red-400"
                        : item[2] === "Warning"
                        ? "bg-yellow-500/20 text-yellow-300"
                        : "bg-green-500/20 text-green-300"
                    }`}
                  >
                    {item[2]}
                  </span>
                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default FloodAlerts;