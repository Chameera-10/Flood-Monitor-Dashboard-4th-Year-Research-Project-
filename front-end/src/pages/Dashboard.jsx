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
  Search,
  ChevronDown,
} from "lucide-react";

import logo from "../assets/Logo.png";
import mapImage from "../assets/Map.png";
import profile from "../assets/Profile.png";
import WaterLevelChart from "../components/WaterLevel_Card.jsx";
import RainfallChart from "../components/Rainfall_Card.jsx";
import Sidebar from "../components/Sidebar";
import Topcard from "../components/Topcard.jsx";
import Profile from "../components/Profile.jsx";
import NotificationSection from "../components/Notification.jsx";
import Topbar from "../components/Topbar.jsx";

const Dashboard = () => {
  return (
    <div className="w-full h-screen bg-[#020817] text-white overflow-hidden">

      
      <div className="flex h-screen">

        <Sidebar />

        {/* RIGHT SIDE */}
        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">

          <Topbar
  title="Dashboard"
  subtitle="Real-time overview of flood monitoring system"
/>

      
          <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 py-3">

            <div className="space-y-3">

              
             <Topcard />

            
              <div className="grid grid-cols-12 gap-3">

                
<div className="col-span-7 bg-[#081120] border border-white/5 rounded-2xl overflow-hidden">



  <div className="h-[300px] bg-[#07101f] flex items-center justify-center">
    <img
      src={mapImage}
      alt=""
      className="w-full h-full object-cover"
    />
  </div>

</div>

                
                <div className="col-span-3 bg-[#081120] border border-white/5 rounded-2xl p-3">

                  <div className="flex items-center justify-between mb-3">

                    <h1 className="text-sm font-semibold">
                      Alerts
                    </h1>

                    <button className="text-blue-400 text-[10px]">
                      View All
                    </button>

                  </div>

                  <div className="space-y-2">

                    <div className="alert-card">
                      <div>
                        <p className="text-xs font-medium">
                          Kelani River
                        </p>

                        <p className="text-white/40 text-[10px]">
                          Danger exceeded
                        </p>
                      </div>

                      <div className="px-2 py-1 rounded-full bg-red-500/20 text-red-400 text-[10px]">
                        Critical
                      </div>
                    </div>

                    <div className="alert-card">
                      <div>
                        <p className="text-xs font-medium">
                          Gin River
                        </p>

                        <p className="text-white/40 text-[10px]">
                          Rising rapidly
                        </p>
                      </div>

                      <div className="px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-300 text-[10px]">
                        Warning
                      </div>
                    </div>

                    <div className="alert-card">
                      <div>
                        <p className="text-xs font-medium">
                          Kalu River
                        </p>

                        <p className="text-white/40 text-[10px]">
                          Water normal
                        </p>
                      </div>

                      <div className="px-2 py-1 rounded-full bg-green-500/20 text-green-300 text-[10px]">
                        Safe
                      </div>
                    </div>

                  </div>
                </div>

                
                <div className="col-span-2 flex flex-col gap-3">

                 
                  <div className="bg-[#081120] border border-white/5 rounded-2xl p-3 text-center">

                    <h1 className="text-sm font-semibold mb-2">
                      Weather
                    </h1>

                    <div className="text-3xl">
                      🌧
                    </div>

                    <h1 className="text-3xl font-bold mt-1">
                      26°
                    </h1>

                    <p className="text-white/60 text-[10px] mt-1">
                      Heavy Rain
                    </p>

                  </div>

           
                  <div className="bg-[#081120] border border-white/5 rounded-2xl p-3 flex-1">

                    <div className="flex items-center justify-between mb-2">

                      <h1 className="text-xs font-semibold">
                        AI Prediction
                      </h1>

                      <div className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[9px]">
                        High
                      </div>

                    </div>

                    <p className="text-white/60 text-[10px] mb-2">
                      Flood probability
                    </p>

                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">

                      <div className="w-[82%] h-full bg-red-500 rounded-full"></div>

                    </div>

                    <p className="text-red-400 text-[10px] mt-2">
                      82% Risk
                    </p>

                  </div>
                </div>
              </div>

             
              <div className="grid grid-cols-2 gap-3">

                <WaterLevelChart />
                <RainfallChart />

              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;