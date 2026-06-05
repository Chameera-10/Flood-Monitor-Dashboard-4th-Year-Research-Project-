import React from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import RainfallChart from "../components/RainfallChart";
import LocationBreakdown from "../components/LocationBreakdown";

const RainfallAnalytics = () => {
  return (
    <div className="w-full h-screen bg-[#020817] text-white flex">

      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">

        <Topbar
          title="Rainfall Analytics"
          subtitle="Detailed rainfall statistics and analytics"
        />

        <div className="flex-1 overflow-y-auto p-6">

          {/* FILTERS */}
          <div className="flex justify-between items-center mb-5">

            <div className="flex gap-3">

              <button className="px-5 py-2 rounded-xl bg-blue-600 text-sm font-medium">
                24 Hours
              </button>

              <button className="px-5 py-2 rounded-xl bg-[#081120] border border-white/5 text-sm">
                7 Days
              </button>

              <button className="px-5 py-2 rounded-xl bg-[#081120] border border-white/5 text-sm">
                30 Days
              </button>

            </div>

            <button className="px-5 py-2 rounded-xl bg-[#081120] border border-white/5 text-sm">
              Export
            </button>

          </div>

          {/* RAINFALL CHART */}
          <div className="mb-5">
            <RainfallChart />
          </div>

          {/* SUMMARY CARDS */}
          <div className="grid grid-cols-3 gap-4 mb-5">

            <div className="bg-[#081120] border border-white/5 rounded-2xl p-5">

              <p className="text-white/50 text-sm">
                Total Rainfall
              </p>

              <h1 className="text-5xl font-bold mt-2">
                124
                <span className="text-xl ml-1 text-white/70">
                  mm
                </span>
              </h1>

              <p className="text-blue-400 text-sm mt-2">
                ↑ 8% from yesterday
              </p>

            </div>

            <div className="bg-[#081120] border border-white/5 rounded-2xl p-5">

              <p className="text-white/50 text-sm">
                Max Intensity
              </p>

              <h1 className="text-5xl font-bold mt-2">
                45
                <span className="text-xl ml-1 text-white/70">
                  mm/h
                </span>
              </h1>

              <p className="text-yellow-400 text-sm mt-2">
                ↑ 12%
              </p>

            </div>

            <div className="bg-[#081120] border border-white/5 rounded-2xl p-5">

              <p className="text-white/50 text-sm">
                Rainy Days
              </p>

              <h1 className="text-5xl font-bold mt-2">
                8
              </h1>

              <p className="text-white/50 text-sm mt-2">
                This week
              </p>

            </div>

          </div>

          
          <div className="mt-5">
            <LocationBreakdown />
          </div>

        </div>

      </div>

    </div>
  );
};

export default RainfallAnalytics;