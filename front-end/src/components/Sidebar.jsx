import React from "react";
import {
  Home,
  Activity,
  Bell,
  Radio,
  CloudRain,
  Map,
  FileText,
  Users,
  Settings,
  Phone,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import logo from "../assets/Logo.png";

const Sidebar = () => {
  const menuClass = ({ isActive }) =>
    `w-full h-10 rounded-xl flex items-center gap-3 px-3 text-[13px] transition-all duration-300
     ${
       isActive
         ? "bg-[#1f5eff] text-white shadow-lg shadow-blue-700/20"
         : "text-white/75 hover:bg-[#0d1c35] hover:text-white"
     }`;

  return (
    <div className="w-[200px] h-screen bg-[#071428] border-r border-white/5 flex flex-col justify-between px-3 py-3 shrink-0">

      
      <div>

       
        <div className="flex items-center gap-2 mb-5">
          <img
            src={logo}
            alt="logo"
            className="w-14 h-14 object-contain"
          />

          <h1 className="text-[15px] font-semibold leading-tight text-white">
            Flood Monitor
          </h1>
        </div>

        
        <div className="space-y-1.5">

          <NavLink to="/dashboard" className={menuClass}>
            <Home size={16} />
            Dashboard
          </NavLink>

          <NavLink to="/live-monitoring" className={menuClass}>
            <Activity size={16} />
            Live Monitoring
          </NavLink>

          <NavLink to="/flood-alerts" className={menuClass}>
            <Bell size={16} />
            Flood Alerts
          </NavLink>

          <NavLink to="/sensor-stations" className={menuClass}>
            <Radio size={16} />
            Sensor Stations
          </NavLink>

          <NavLink to="/rainfall-analytics" className={menuClass}>
            <CloudRain size={16} />
            Rainfall Analytics
          </NavLink>

          <NavLink to="/map-view" className={menuClass}>
            <Map size={16} />
            Map View
          </NavLink>

          <NavLink to="/reports" className={menuClass}>
            <FileText size={16} />
            Reports
          </NavLink>

          <NavLink to="/users" className={menuClass}>
            <Users size={16} />
            Users
          </NavLink>

          <NavLink to="/settings" className={menuClass}>
            <Settings size={16} />
            Settings
          </NavLink>

        </div>
      </div>

      
      <div className="bg-[#10192d] border border-red-500/20 rounded-2xl p-3">

        <div className="flex items-center gap-2">

          <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
            <Phone className="text-red-400" size={16} />
          </div>

          <div>
            <p className="text-white/70 text-[10px]">
              Emergency Hotline
            </p>

            <h1 className="text-2xl font-bold text-red-400 leading-none">
              117
            </h1>

            <p className="text-white/50 text-[10px]">
              24/7 Available
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Sidebar;