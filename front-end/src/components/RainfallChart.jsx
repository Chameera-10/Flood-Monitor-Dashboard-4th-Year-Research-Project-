import React from "react";

const RainfallChart = () => {
  const chartData = [
    95, 110, 65, 85, 92, 48,
    78, 104, 86, 108, 52, 90,
    84, 118, 128, 74, 45, 80,
    88, 66, 82, 116, 98, 106, 64,
  ];

  return (
    <div className="bg-[#081120] border border-white/5 rounded-3xl p-5">

      <h2 className="font-semibold text-lg mb-6">
        Rainfall Overview
      </h2>

      <div className="flex">

        {/* Y Axis */}
        <div className="flex flex-col justify-between h-[200px] text-xs text-white/40 pr-4">
          <span>150</span>
          <span>120</span>
          <span>90</span>
          <span>60</span>
          <span>30</span>
          <span>0</span>
        </div>

        {/* Chart */}
        <div className="flex-1">

          <div className="h-[200px] flex items-end gap-2 border-l border-b border-white/10 pl-3 pb-2">

            {chartData.map((height, index) => (
              <div
                key={index}
                className="flex-1 bg-gradient-to-t from-blue-700 to-blue-400 rounded-t-md hover:from-blue-600 hover:to-blue-300 transition-all"
                style={{ height: `${height}%` }}
              />
            ))}

          </div>

          {/* X Axis */}
          <div className="flex justify-between text-xs text-white/40 mt-3 px-2">
            <span>12 AM</span>
            <span>3 AM</span>
            <span>6 AM</span>
            <span>9 AM</span>
            <span>12 PM</span>
            <span>3 PM</span>
            <span>6 PM</span>
            <span>9 PM</span>
          </div>

        </div>

      </div>

    </div>
  );
};

export default RainfallChart;