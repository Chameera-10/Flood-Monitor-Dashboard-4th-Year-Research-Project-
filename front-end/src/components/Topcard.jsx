import React from "react";
import {
  Waves,
  CloudRain,
  AlertTriangle,
  Wifi,
} from "lucide-react";

const Topcard = () => {
  return (
    <div className="grid grid-cols-4 gap-4">

     
      <div className="relative h-[115px] overflow-hidden rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#0057c9] via-[#003b90] to-[#081b3d] p-4">

        <div className="flex justify-between relative z-10">

          <div>
            <p className="text-[12px] text-white/80">
              Water Level
            </p>

            <h1 className="text-[32px] font-bold leading-none mt-2">
              8.4
              <span className="ml-1 text-sm text-white/70">
                m
              </span>
            </h1>

            <p className="text-green-400 text-xs mt-2">
              ↑ 12% today
            </p>
          </div>

          <div className="w-11 h-11 rounded-full bg-blue-400/20 backdrop-blur-md flex items-center justify-center">
            <Waves size={20} />
          </div>

        </div>

        
        <div className="absolute bottom-2 right-2 z-10">
          <svg width="130" height="42">
            <path
              d="M0 30 C15 34,25 32,40 28 S60 15,80 18 S100 28,115 14 S125 10,130 4"
              stroke="#3b82f6"
              strokeWidth="2.5"
              fill="none"
            />
          </svg>
        </div>

        
        <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-blue-500/20 to-transparent" />
      </div>

      
      <div className="relative h-[115px] overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-br from-[#2817b6] via-[#22108b] to-[#081b3d] p-4">

        <div className="flex justify-between relative z-10">

          <div>
            <p className="text-[12px] text-white/80">
              Rainfall (24h)
            </p>

            <h1 className="text-[32px] font-bold leading-none mt-2">
              124
              <span className="ml-1 text-sm text-white/70">
                mm
              </span>
            </h1>

            <p className="text-cyan-400 text-xs mt-2">
              ↑ 8% from yesterday
            </p>
          </div>

          <div className="w-11 h-11 rounded-full bg-purple-400/20 backdrop-blur-md flex items-center justify-center">
            <CloudRain size={20} />
          </div>

        </div>

        
        <div className="absolute bottom-3 right-3 flex items-end gap-[3px] z-10">

          {[10, 20, 40, 25, 15, 35, 55, 28, 22, 48].map((v, i) => (
            <div
              key={i}
              className="w-[5px] rounded-sm bg-blue-500"
              style={{
                height: `${v * 0.55}px`,
              }}
            />
          ))}

        </div>

        
        <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-purple-500/15 to-transparent" />
      </div>

      
      <div className="relative h-[115px] overflow-hidden rounded-2xl border border-red-500/20 bg-gradient-to-br from-[#52142a] via-[#351226] to-[#1d142f] p-4">

        <div className="flex justify-between relative z-10">

          <div>
            <p className="text-[12px] text-white/80">
              Critical Zones
            </p>

            <h1 className="text-[32px] font-bold leading-none mt-2">
              5
            </h1>

            <p className="text-white/60 text-xs mt-1">
              Active
            </p>

            <p className="text-red-400 text-xs">
              ↑ 2 new
            </p>
          </div>

          <div className="w-11 h-11 rounded-full bg-red-500/20 backdrop-blur-md flex items-center justify-center">
            <AlertTriangle size={20} />
          </div>

        </div>

        
        <div className="absolute bottom-2 right-2 z-10">
          <svg width="130" height="40">
            <path
              d="M0 24 C15 22,25 30,40 24 S60 8,80 12 S95 0,110 18 S120 30,130 4"
              stroke="#ff4d67"
              strokeWidth="2.5"
              fill="none"
            />
          </svg>
        </div>

        
        <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-red-500/15 to-transparent" />
      </div>

      
      <div className="relative h-[115px] overflow-hidden rounded-2xl border border-green-500/20 bg-gradient-to-br from-[#003f4b] via-[#083a38] to-[#081b3d] p-4">

        <div className="flex justify-between relative z-10">

          <div>
            <p className="text-[12px] text-white/80">
              Sensors Online
            </p>

            <h1 className="text-[32px] font-bold leading-none mt-2">
              42
              <span className="text-lg text-white/70">
                /45
              </span>
            </h1>

            <p className="text-green-400 text-xs mt-2">
              93% Online
            </p>
          </div>

          <div className="w-11 h-11 rounded-full bg-green-500/20 backdrop-blur-md flex items-center justify-center">
            <Wifi size={20} />
          </div>

        </div>

        
        <div className="absolute bottom-2 right-2 z-10">
          <svg width="130" height="40">
            <path
              d="M0 28 C18 35,30 2,50 12 S75 20,90 10 S110 30,130 3"
              stroke="#39ff88"
              strokeWidth="2.5"
              fill="none"
            />
          </svg>
        </div>

        
        <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-green-500/15 to-transparent" />
      </div>

    </div>
  );
};

export default Topcard;