import React, { useState } from "react";
import MetricCard from "../components/MetricCard";
import IndonesiaMap from "../components/IndonesiaMap";
import { toast } from "sonner";

export default function Dashboard({ onRegionClick }) {
  const [selectedRegion, setSelectedRegion] = useState(null);

  const handleRegionClick = (region) => {
    setSelectedRegion(region);
    toast.success(`Loading ${region.name}...`, {
      description: `Opening detailed overview`,
    });

    // Call parent handler to navigate to region overview
    if (onRegionClick) {
      setTimeout(() => {
        onRegionClick(region);
      }, 500);
    }
  };

  return (
    <div className="flex flex-col h-full p-6 space-y-6">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard
          label="TOTAL GEN"
          value="3.550"
          unit="MW"
          status="success"
        />
        <MetricCard
          label="TOTAL TRANSFER"
          value="3.250"
          unit="MW"
          status="success"
        />
        <MetricCard label="LOAD" value="3.000" unit="MW" status="success" />
        <MetricCard label="CURRENT" value="1000" unit="A" status="success" />
        <MetricCard label="FREQUENCY" value="50" unit="Hz" status="success" />
      </div>

      {/* Map Section */}
      <div className="flex-1 min-h-0 relative">
        <IndonesiaMap
          selectedRegion={selectedRegion}
          onRegionClick={handleRegionClick}
        />

        {/* Floating Grid Boundaries Legend - Positioned Top Right */}
        <div className="absolute top-4 right-4 bg-card-elevated/95 backdrop-blur-sm border border-border rounded-lg p-3 shadow-xl z-[1000] max-w-[200px]">
          <div className="flex items-center gap-1.5 mb-2 pb-2 border-b border-border">
            <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Regions
            </h3>
          </div>

          <div className="space-y-1">
            <button
              onClick={() =>
                handleRegionClick({
                  code: "JAKBAN",
                  name: "UP2B JAKBAN",
                  devices: 24,
                  load: "850 MW",
                })
              }
              className="w-full flex items-center gap-2 p-1.5 rounded hover:bg-sidebar-hover transition-all cursor-pointer group"
            >
              <div className="w-3 h-3 rounded bg-warning group-hover:scale-110 transition-transform"></div>
              <span className="text-xs font-medium text-foreground group-hover:text-primary transition-colors">
                JAKBAN
              </span>
            </button>

            <button
              onClick={() =>
                handleRegionClick({
                  code: "JABAR",
                  name: "UP2B JABAR",
                  devices: 45,
                  load: "1250 MW",
                })
              }
              className="w-full flex items-center gap-2 p-1.5 rounded hover:bg-sidebar-hover transition-all cursor-pointer group"
            >
              <div
                className="w-3 h-3 rounded group-hover:scale-110 transition-transform"
                style={{ backgroundColor: "#d946ef" }}
              ></div>
              <span className="text-xs font-medium text-foreground group-hover:text-primary transition-colors">
                JABAR
              </span>
            </button>

            <button
              onClick={() =>
                handleRegionClick({
                  code: "JATENG",
                  name: "UP2B JATENG",
                  devices: 38,
                  load: "980 MW",
                })
              }
              className="w-full flex items-center gap-2 p-1.5 rounded hover:bg-sidebar-hover transition-all cursor-pointer group"
            >
              <div className="w-3 h-3 rounded bg-primary group-hover:scale-110 transition-transform"></div>
              <span className="text-xs font-medium text-foreground group-hover:text-primary transition-colors">
                JATENG
              </span>
            </button>

            <button
              onClick={() =>
                handleRegionClick({
                  code: "JATIM",
                  name: "UP2B JATIM",
                  devices: 52,
                  load: "1450 MW",
                })
              }
              className="w-full flex items-center gap-2 p-1.5 rounded hover:bg-sidebar-hover transition-all cursor-pointer group"
            >
              <div className="w-3 h-3 rounded bg-primary group-hover:scale-110 transition-transform"></div>
              <span className="text-xs font-medium text-foreground group-hover:text-primary transition-colors">
                JATIM
              </span>
            </button>

            <button
              onClick={() =>
                handleRegionClick({
                  code: "BALI",
                  name: "UP2B BALI",
                  devices: 18,
                  load: "470 MW",
                })
              }
              className="w-full flex items-center gap-2 p-1.5 rounded hover:bg-sidebar-hover transition-all cursor-pointer group"
            >
              <div className="w-3 h-3 rounded bg-success group-hover:scale-110 transition-transform"></div>
              <span className="text-xs font-medium text-foreground group-hover:text-primary transition-colors">
                BALI
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
