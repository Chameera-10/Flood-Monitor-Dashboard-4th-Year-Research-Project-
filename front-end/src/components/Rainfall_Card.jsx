import React from "react";

const RainfallChart = () => {
  return (
    <div className="bg-[#081120] border border-white/5 rounded-2xl p-4">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-3">

        <h1 className="text-sm font-semibold text-white">
          Rainfall (mm)
        </h1>

        <button className="px-2 py-1 rounded-lg bg-[#101b31] text-[10px] text-white/70">
          Last 7 Days
        </button>

      </div>

      {/* CHART */}
      <div className="relative h-[190px] bg-[#07101f] rounded-xl overflow-hidden">

        {/* LEFT VALUES */}
        <div className="absolute left-2 top-3 bottom-8 flex flex-col justify-between text-[10px] text-white/40 z-20">
          <span>200</span>
          <span>150</span>
          <span>100</span>
          <span>50</span>
          <span>0</span>
        </div>

        {/* GRID */}
        <div className="absolute left-10 right-3 top-3 bottom-8 flex flex-col justify-between opacity-10">
          <div className="border-b border-white"></div>
          <div className="border-b border-white"></div>
          <div className="border-b border-white"></div>
          <div className="border-b border-white"></div>
          <div className="border-b border-white"></div>
        </div>

        {/* BARS */}
        <div className="absolute left-12 right-4 bottom-7 top-4 flex items-end justify-between gap-3 z-10">

          {/* MON */}
          <div className="flex flex-col items-center justify-end h-full w-full">
            <div className="w-full max-w-[38px] h-[50%] rounded-t-xl bg-gradient-to-t from-[#1d4ed8] to-[#3b82f6] shadow-[0_0_20px_rgba(59,130,246,0.45)]"></div>
          </div>

          {/* TUE */}
          <div className="flex flex-col items-center justify-end h-full w-full">
            <div className="w-full max-w-[38px] h-[72%] rounded-t-xl bg-gradient-to-t from-[#1d4ed8] to-[#3b82f6] shadow-[0_0_20px_rgba(59,130,246,0.45)]"></div>
          </div>

          {/* WED */}
          <div className="flex flex-col items-center justify-end h-full w-full">
            <div className="w-full max-w-[38px] h-[52%] rounded-t-xl bg-gradient-to-t from-[#1d4ed8] to-[#3b82f6] shadow-[0_0_20px_rgba(59,130,246,0.45)]"></div>
          </div>

          {/* THU */}
          <div className="flex flex-col items-center justify-end h-full w-full">
            <div className="w-full max-w-[38px] h-[70%] rounded-t-xl bg-gradient-to-t from-[#1d4ed8] to-[#3b82f6] shadow-[0_0_20px_rgba(59,130,246,0.45)]"></div>
          </div>

          {/* FRI */}
          <div className="flex flex-col items-center justify-end h-full w-full">
            <div className="w-full max-w-[38px] h-[45%] rounded-t-xl bg-gradient-to-t from-[#1d4ed8] to-[#3b82f6] shadow-[0_0_20px_rgba(59,130,246,0.45)]"></div>
          </div>

          {/* SUN */}
          <div className="flex flex-col items-center justify-end h-full w-full">
            <div className="w-full max-w-[38px] h-[75%] rounded-t-xl bg-gradient-to-t from-[#1d4ed8] to-[#3b82f6] shadow-[0_0_20px_rgba(59,130,246,0.45)]"></div>
          </div>

        </div>

        {/* BOTTOM LABELS */}
        <div className="absolute left-12 right-4 bottom-2 flex justify-between text-[10px] text-white/50 z-20">

          <span className="w-full text-center">Mon</span>
          <span className="w-full text-center">Tue</span>
          <span className="w-full text-center">Wed</span>
          <span className="w-full text-center">Thu</span>
          <span className="w-full text-center">Fri</span>
          <span className="w-full text-center">Sun</span>

        </div>

      </div>

    </div>
  );
};

export default RainfallChart;