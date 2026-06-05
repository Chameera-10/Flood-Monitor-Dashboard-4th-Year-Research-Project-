import React from "react";

const WaterLevelChart = () => {
  return (
    <div className="bg-[#081120] border border-white/5 rounded-2xl p-4">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-3">

        <h1 className="text-sm font-semibold text-white">
          Water Level Trend
        </h1>

        <button className="px-2 py-1 rounded-lg bg-[#101b31] text-[10px] text-white/70">
          Last 24 Hours
        </button>

      </div>

      {/* CHART */}
      <div className="relative h-[190px] w-full overflow-hidden rounded-xl bg-[#07101f]">

        {/* LEFT VALUES */}
        <div className="absolute left-2 top-3 bottom-8 flex flex-col justify-between text-[10px] text-white/40 z-20">
          <span>10m</span>
          <span>8m</span>
          <span>6m</span>
          <span>4m</span>
          <span>2m</span>
        </div>

        {/* GRID */}
        <div className="absolute left-10 right-3 top-3 bottom-8 flex flex-col justify-between opacity-10">
          <div className="border-b border-white"></div>
          <div className="border-b border-white"></div>
          <div className="border-b border-white"></div>
          <div className="border-b border-white"></div>
          <div className="border-b border-white"></div>
        </div>

        {/* SVG LINES */}
        <svg
          viewBox="0 0 600 150"
          className="absolute left-10 right-2 top-2 bottom-8 w-[calc(100%-52px)] h-[calc(100%-40px)] z-10"
          preserveAspectRatio="none"
        >

          {/* BLUE */}
          <path
            d="M0 60 
               C40 30, 70 90, 110 60
               S180 20, 220 70
               S300 110, 360 60
               S430 30, 500 70
               S560 40, 600 20"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* PURPLE */}
          <path
            d="M0 80
               C40 40, 90 20, 140 70
               S220 120, 280 60
               S360 30, 420 80
               S500 100, 600 50"
            fill="none"
            stroke="#A855F7"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* GREEN */}
          <path
            d="M0 100
               C60 60, 120 110, 180 80
               S260 70, 320 100
               S420 120, 500 80
               S560 90, 600 70"
            fill="none"
            stroke="#22C55E"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* YELLOW */}
          <path
            d="M0 120
               C50 90, 110 130, 170 100
               S260 120, 320 90
               S420 130, 500 110
               S560 140, 600 120"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="3"
            strokeLinecap="round"
          />

        </svg>

        {/* BOTTOM TIME */}
        <div className="absolute left-12 right-3 bottom-2 flex justify-between text-[9px] text-white/40 z-20">
          <span>12 AM</span>
          <span>4 AM</span>
          <span>8 AM</span>
          <span>12 PM</span>
          <span>4 PM</span>
          <span>8 PM</span>
          <span>12 AM</span>
        </div>

      </div>

      {/* LEGEND */}
      <div className="flex items-center gap-5 mt-3 text-[10px] text-white/70 flex-wrap">

        <div className="flex items-center gap-2">
          <div className="w-4 h-[3px] bg-blue-500 rounded-full"></div>
          Kelani River
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-[3px] bg-purple-500 rounded-full"></div>
          Gin River
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-[3px] bg-green-500 rounded-full"></div>
          Nilwala River
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-[3px] bg-yellow-500 rounded-full"></div>
          Kalu River
        </div>

      </div>

    </div>
  );
};

export default WaterLevelChart;