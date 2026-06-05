import React, { useState } from "react";
import { Bell, CheckCircle, AlertTriangle } from "lucide-react";

const NotificationSection = () => {

  const [open, setOpen] = useState(false);

  return (
    <div className="relative">

      
      <div
        onClick={() => setOpen(!open)}
        className="
          relative w-9 h-9
          rounded-xl
          bg-[#09152b]
          flex items-center justify-center
          border border-white/5
          cursor-pointer
          hover:bg-[#0d1c35]
          transition-all duration-300
        "
      >

        <Bell className="text-white/80" size={15} />

        <div className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-red-500 text-[8px] flex items-center justify-center">
          3
        </div>

      </div>

      
      <div
        className={`
          absolute right-0 top-12
          w-[300px]
          bg-[#081120]
          border border-white/5
          rounded-2xl
          p-3
          shadow-2xl shadow-black/40
          z-50
          transition-all duration-300

          ${
            open
              ? "opacity-100 visible translate-y-0"
              : "opacity-0 invisible -translate-y-2"
          }
        `}
      >

      
        <div className="flex items-center justify-between mb-3">

          <h1 className="text-sm font-semibold">
            Notifications
          </h1>

          <p className="text-[10px] text-blue-400 cursor-pointer">
            Mark all read
          </p>

        </div>

        
        <div className="space-y-2">

          
          <div className="flex items-start gap-3 p-3 rounded-xl bg-[#0b1528] border border-white/5">

            <div className="w-9 h-9 rounded-xl bg-red-500/10 flex items-center justify-center shrink-0">
              <AlertTriangle size={16} className="text-red-400" />
            </div>

            <div>
              <h1 className="text-xs font-medium">
                Flood Alert
              </h1>

              <p className="text-[11px] text-white/50 mt-1">
                Kelani River exceeded danger level.
              </p>

              <p className="text-[10px] text-white/30 mt-2">
                2 min ago
              </p>
            </div>

          </div>

          
          <div className="flex items-start gap-3 p-3 rounded-xl bg-[#0b1528] border border-white/5">

            <div className="w-9 h-9 rounded-xl bg-green-500/10 flex items-center justify-center shrink-0">
              <CheckCircle size={16} className="text-green-400" />
            </div>

            <div>
              <h1 className="text-xs font-medium">
                Sensor Active
              </h1>

              <p className="text-[11px] text-white/50 mt-1">
                Station #24 is back online.
              </p>

              <p className="text-[10px] text-white/30 mt-2">
                10 min ago
              </p>
            </div>

          </div>

          
          <div className="flex items-start gap-3 p-3 rounded-xl bg-[#0b1528] border border-white/5">

            <div className="w-9 h-9 rounded-xl bg-yellow-500/10 flex items-center justify-center shrink-0">
              <Bell size={16} className="text-yellow-300" />
            </div>

            <div>
              <h1 className="text-xs font-medium">
                Heavy Rain Warning
              </h1>

              <p className="text-[11px] text-white/50 mt-1">
                Heavy rainfall expected tonight.
              </p>

              <p className="text-[10px] text-white/30 mt-2">
                30 min ago
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default NotificationSection;