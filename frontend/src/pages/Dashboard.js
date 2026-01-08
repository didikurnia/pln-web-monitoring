import React, { useState } from 'react';
import MetricCard from '../components/MetricCard';
import IndonesiaMap from '../components/IndonesiaMap';
import { toast } from 'sonner';

export default function Dashboard() {
  const [selectedRegion, setSelectedRegion] = useState(null);

  const handleRegionClick = (region) => {
    setSelectedRegion(region);
    toast.success(`Selected: ${region.name}`, {
      description: `${region.devices} devices | ${region.load} load`
    });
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
        <MetricCard 
          label="LOAD" 
          value="3.000" 
          unit="MW" 
          status="success"
        />
        <MetricCard 
          label="CURRENT" 
          value="1000" 
          unit="A" 
          status="success"
        />
        <MetricCard 
          label="FREQUENCY" 
          value="50" 
          unit="Hz" 
          status="danger"
        />
      </div>

      {/* Map Section */}
      <div className="flex-1 min-h-0">
        <IndonesiaMap 
          selectedRegion={selectedRegion}
          onRegionClick={handleRegionClick}
        />
      </div>
    </div>
  );
}
