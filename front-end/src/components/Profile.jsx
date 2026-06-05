import React, { useState } from "react";
import { ChevronDown, LogOut, User } from "lucide-react";

import profile from "../assets/Profile.png";
import { useNavigate } from "react-router-dom";

const ProfileSection = () => {

  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="relative">

      
      <div
        onClick={() => setOpen(!open)}
        className="
          flex items-center gap-2
          cursor-pointer
          px-2 py-1.5
          rounded-xl
          hover:bg-[#09152b]
          transition-all duration-300
        "
      >

        <img
          src={profile}
          alt=""
          className="w-9 h-9 rounded-full object-cover"
        />

        <div>
          <h1 className="font-semibold text-xs">
            Admin
          </h1>

          <p className="text-white/50 text-[10px]">
            System Admin
          </p>
        </div>

        <ChevronDown
          size={15}
          className={`
            text-white/50
            transition-all duration-300
            ${open ? "rotate-180" : ""}
          `}
        />

      </div>

      
      <div
        className={`
          absolute right-0 top-14
          w-[240px]
          bg-[#081120]
          border border-white/5
          rounded-2xl
          p-3
          shadow-2xl shadow-black/40
          transition-all duration-300 z-50

          ${
            open
              ? "opacity-100 visible translate-y-0"
              : "opacity-0 invisible -translate-y-2"
          }
        `}
      >

        
        <div className="flex items-center gap-3 pb-3 border-b border-white/5">

          <img
            src={profile}
            alt=""
            className="w-12 h-12 rounded-full object-cover"
          />

          <div>
            <h1 className="font-semibold text-sm">
              Admin
            </h1>

            <p className="text-white/50 text-xs">
              admin@gmail.com
            </p>
          </div>

        </div>

        
        <div className="mt-3 space-y-1">

          
          <button
            className="
              w-full h-11
              rounded-xl
              flex items-center gap-3
              px-3
              text-sm
              text-white/80
              hover:bg-[#101b31]
              transition-all duration-300
            "
          >

            <User size={16} />

            My Profile

          </button>

          
          <button
            className="
              w-full h-11
              rounded-xl
              flex items-center gap-3
              px-3
              text-sm
              text-red-400
              hover:bg-red-500/10
              transition-all duration-300
            "

            onClick={() => navigate("/")}
          >

            <LogOut size={16} />

            Logout

          </button>

        </div>

      </div>
    </div>
  );
};

export default ProfileSection;