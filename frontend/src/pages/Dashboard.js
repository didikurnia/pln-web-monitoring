import React, { useState } from 'react';
import MetricCard from '../components/MetricCard';
import IndonesiaMap from '../components/IndonesiaMap';
import { toast } from 'sonner';

export default function Dashboard({ onRegionClick }) {
  const [selectedRegion, setSelectedRegion] = useState(null);

  const handleRegionClick = (region) => {
    setSelectedRegion(region);
    toast.success(`Loading ${region.name}...`, {
      description: `Opening detailed overview`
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
      <div className="flex-1 min-h-0 relative">
        <IndonesiaMap 
          selectedRegion={selectedRegion}
          onRegionClick={handleRegionClick}
        />
        
        {/* Floating Grid Boundaries Legend */}
        <div className="absolute bottom-8 left-8 bg-card-elevated/95 backdrop-blur-sm border border-border rounded-xl p-5 shadow-2xl z-[1000]">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Grid Boundaries</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-8">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded bg-warning"></div>
                <span className="text-sm font-semibold text-foreground">UP2B JAKBAR</span>
              </div>
              <span className="text-xs text-muted-foreground">Active Zone</span>
            </div>
            
            <div className="flex items-center justify-between gap-8">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: '#d946ef' }}></div>
                <span className="text-sm font-semibold text-foreground">UP2B JABAR</span>
              </div>
              <span className="text-xs text-muted-foreground">Active Zone</span>
            </div>
            
            <div className="flex items-center justify-between gap-8">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded bg-primary"></div>
                <span className="text-sm font-semibold text-foreground">UP2B JATENG</span>
              </div>
              <span className="text-xs text-muted-foreground">Active Zone</span>
            </div>
            
            <div className="flex items-center justify-between gap-8">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded bg-primary"></div>
                <span className="text-sm font-semibold text-foreground">UP2B JATIM</span>
              </div>
              <span className="text-xs text-muted-foreground">Active Zone</span>
            </div>
            
            <div className="flex items-center justify-between gap-8">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded bg-success"></div>
                <span className="text-sm font-semibold text-foreground">UP2B BALI</span>
              </div>
              <span className="text-xs text-muted-foreground">Active Zone</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
