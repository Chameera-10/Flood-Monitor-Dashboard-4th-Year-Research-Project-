import React from "react";

const LocationBreakdown = () => {
  const locations = [
    { name: "Nugegoda", value: 124, width: "90%" },
    { name: "Gampaha", value: 98, width: "75%" },
    { name: "Kalutara", value: 76, width: "62%" },
    { name: "Badulla", value: 64, width: "55%" },
  ];

  return (
    <div className="bg-[#081120] border border-white/5 rounded-3xl p-5">

      <h2 className="font-semibold text-lg mb-6">
        Location Breakdown
      </h2>

      <div className="space-y-5">

        {locations.map((item, index) => (
          <div key={index}>

            <div className="flex items-center gap-4">

              <div className="w-24 text-sm text-white/80">
                {item.name}
              </div>

              <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">

                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-400"
                  style={{ width: item.width }}
                />

              </div>

              <div className="w-16 text-right text-sm text-white/80">
                {item.value} mm
              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default LocationBreakdown;