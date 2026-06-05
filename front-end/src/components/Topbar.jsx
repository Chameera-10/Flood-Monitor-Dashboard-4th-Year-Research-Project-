import React from "react";
import { Search } from "lucide-react";
import NotificationSection from "./Notification";
import Profile from "./Profile";

const Topbar = ({ title, subtitle }) => {
  return (
    <div className="shrink-0 flex items-center justify-between px-4 py-3 gap-3 border-b border-white/5 bg-[#020817]">

      <div>
        <h1 className="text-[26px] font-bold leading-none">
          {title}
        </h1>

        <p className="text-white/50 text-xs mt-1">
          {subtitle}
        </p>
      </div>

      <div className="flex-1 max-w-[680px] h-9 rounded-xl bg-[#09152b] border border-white/5 flex items-center px-3">
        <Search size={15} className="text-white/40" />

        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none px-2 w-full text-xs text-white placeholder:text-white/30"
        />
      </div>

      <div className="flex items-center gap-3">

        <NotificationSection />

        <div className="px-3 h-9 rounded-xl bg-[#09152b] flex items-center gap-2 border border-white/5">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <p className="text-green-300 text-xs">Live</p>
        </div>

        <Profile />

      </div>

    </div>
  );
};

export default Topbar;