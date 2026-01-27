import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import { ArrowLeft, ChevronDown, ChevronUp, Heart } from 'lucide-react';

export default function SubSistemOverview({ region, onBack }) {
  const [activeTab, setActiveTab] = useState('region');
  const [expandedLocations, setExpandedLocations] = useState({});

  // Region-specific data
  const regionData = {
    JAKBAN: { title: 'UP2B JAKBAN', subtitle: 'Jakarta & Banten', subsystem: 'SS JAKBAN' },
    JABAR: { title: 'UP2B JABAR', subtitle: 'West Java', subsystem: 'SS JABAR' },
    JATENG: { title: 'UP2B JATENG', subtitle: 'Central Java', subsystem: 'SS JATENG' },
    JATIM: { title: 'UP2B JATIM', subtitle: 'East Java', subsystem: 'SS JATIM' },
    BALI: { title: 'UP2B BALI', subtitle: 'Bali', subsystem: 'SS BALI' },
  };

  const data = regionData[region?.code] || regionData.BALI;

  // Location data based on the image
  const locations = [
    {
      id: 1,
      name: 'UP2B BALI',
      online: { current: 1, total: 1 },
      healthy: { current: 1, total: 1 },
      subsystems: []
    },
    {
      id: 2,
      name: 'GI NUSADUA',
      online: { current: 1, total: 1 },
      healthy: { current: 1, total: 1 },
      subsystems: [
        {
          id: 21,
          type: 'RELAY',
          name: 'MTDS_NUSADUA',
          status: 'ON',
          favorite: true,
          scheme: 'ADS BALI SELATAN'
        }
      ]
    },
    {
      id: 3,
      name: 'GI BANDARA',
      online: { current: 1, total: 1 },
      healthy: { current: 1, total: 1 },
      subsystems: [
        {
          id: 31,
          type: 'RELAY',
          name: 'MTDS_BANDARA',
          status: 'ON',
          favorite: true,
          scheme: 'ADS BALI SELATAN'
        }
      ]
    },
    {
      id: 4,
      name: 'GI SANUR',
      online: { current: 1, total: 1 },
      healthy: { current: 1, total: 1 },
      subsystems: [
        {
          id: 41,
          type: 'RELAY',
          name: 'MTDS_SANUR',
          status: 'ON',
          favorite: true,
          scheme: 'ADS BALI SELATAN'
        }
      ]
    },
    {
      id: 5,
      name: 'GI PESANGGARAN',
      online: { current: 1, total: 1 },
      healthy: { current: 1, total: 1 },
      subsystems: [
        {
          id: 51,
          type: 'RELAY',
          name: 'MTDS_PESANGGARAN',
          status: 'ON',
          favorite: true,
          scheme: 'ADS BALI SELATAN'
        }
      ]
    },
    {
      id: 6,
      name: 'GI AMLAPURA',
      online: { current: 1, total: 1 },
      healthy: { current: 1, total: 1 },
      subsystems: [
        {
          id: 61,
          type: 'RELAY',
          name: 'MTDS_AMLAPURA',
          status: 'ON',
          favorite: true,
          scheme: 'ADS BALI SELATAN'
        }
      ]
    },
    {
      id: 7,
      name: 'GI PADANG SAMBIAN',
      online: { current: 1, total: 1 },
      healthy: { current: 1, total: 1 },
      subsystems: [
        {
          id: 71,
          type: 'RELAY',
          name: 'MTDS_PADANG_SAMBIAN',
          status: 'ON',
          favorite: true,
          scheme: 'ADS BALI SELATAN'
        }
      ]
    },
    {
      id: 8,
      name: 'GI GIANYAR',
      online: { current: 1, total: 1 },
      healthy: { current: 1, total: 1 },
      subsystems: [
        {
          id: 81,
          type: 'RELAY',
          name: 'MTDS_GIANYAR',
          status: 'ON',
          favorite: true,
          scheme: 'GLS'
        }
      ]
    },
    {
      id: 9,
      name: 'GI PEMECUTAN KELOD',
      online: { current: 4, total: 4 },
      healthy: { current: 4, total: 4 },
      subsystems: [
        {
          id: 91,
          type: 'GATEWAY',
          name: 'MTGS_PEMECUTAN_KELOD_1',
          status: 'ON',
          favorite: true,
          scheme: 'ADS BALI SELATAN'
        },
        {
          id: 92,
          type: 'GATEWAY',
          name: 'MTGS_PEMECUTAN_KELOD_2',
          status: 'ON',
          favorite: true,
          scheme: 'ADS BALI SELATAN'
        },
        {
          id: 93,
          type: 'RELAY',
          name: 'MTDS_PEMECUTAN_KELOD_1',
          status: 'ON',
          favorite: true,
          scheme: 'ADS BALI SELATAN'
        },
        {
          id: 94,
          type: 'RELAY',
          name: 'MTDS_PEMECUTAN_KELOD_2',
          status: 'ON',
          favorite: true,
          scheme: 'ADS BALI SELATAN'
        }
      ]
    },
    {
      id: 10,
      name: 'GI PAYANGAN',
      online: { current: 1, total: 1 },
      healthy: { current: 1, total: 1 },
      subsystems: [
        {
          id: 101,
          type: 'RELAY',
          name: 'MTDS_PAYANGAN',
          status: 'ON',
          favorite: true,
          scheme: 'GLS'
        }
      ]
    }
  ];

  const toggleLocation = (id) => {
    setExpandedLocations(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const showAll = () => {
    const allExpanded = {};
    locations.forEach(loc => {
      allExpanded[loc.id] = true;
    });
    setExpandedLocations(allExpanded);
  };

  const hideAll = () => {
    setExpandedLocations({});
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-gradient-to-br from-background via-card/30 to-background">
      {/* Header */}
      <div className="px-3 py-2 border-b border-border bg-card/50 backdrop-blur-sm flex-shrink-0">
        <div className="flex items-center gap-2">
          <Button
            onClick={onBack}
            variant="outline"
            size="sm"
            className="hover:bg-primary hover:text-primary-foreground transition-colors h-7 px-2 text-xs"
          >
            <ArrowLeft className="w-3 h-3 mr-1" />
            Back
          </Button>
          <div className="flex-1">
            <h1 className="text-lg font-bold tracking-tight text-primary">{data.title} - Sub Sistem</h1>
            <p className="text-[10px] text-muted-foreground">{data.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-3 overflow-hidden flex flex-col gap-2">
        <Card className="bg-card-elevated/80 border-border flex-1 flex flex-col overflow-hidden">
          <div className="p-3 flex flex-col h-full">
            {/* Tabs and Controls */}
            <div className="flex items-center justify-between mb-3 flex-shrink-0">
              <div className="flex items-center gap-3">
                <h2 className="text-sm font-bold text-foreground">
                  {data.title} - {data.subsystem}
                </h2>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="bg-muted/50 h-7">
                    <TabsTrigger value="region" className="text-xs px-3 py-1">Region</TabsTrigger>
                    <TabsTrigger value="devices" className="text-xs px-3 py-1">Devices</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              
              {/* Hide all / Show all buttons */}
              <div className="flex items-center gap-2">
                <Button
                  onClick={hideAll}
                  variant="outline"
                  size="sm"
                  className="h-7 px-3 text-xs hover:bg-muted"
                >
                  Hide all <ChevronUp className="w-3 h-3 ml-1" />
                </Button>
                <Button
                  onClick={showAll}
                  variant="outline"
                  size="sm"
                  className="h-7 px-3 text-xs hover:bg-primary/10 text-primary border-primary"
                >
                  Show all <ChevronDown className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </div>

            {/* Location List */}
            <div className="flex-1 overflow-auto">
              <div className="space-y-1">
                {locations.map((location) => (
                  <div
                    key={location.id}
                    className="bg-card border border-border rounded-md overflow-hidden hover:bg-card-elevated/50 transition-colors"
                  >
                    <div className="flex items-center gap-3 px-4 py-2.5">
                      <span className="text-xs text-muted-foreground min-w-[60px]">Location:</span>
                      <span className="text-xs font-semibold text-foreground flex-1">{location.name}</span>
                      
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded text-[10px] font-semibold ${
                          location.online.current === location.online.total
                            ? 'bg-success/20 text-success'
                            : 'bg-warning/20 text-warning'
                        }`}>
                          Online {location.online.current}/{location.online.total}
                        </span>
                        
                        <span className={`px-2 py-1 rounded text-[10px] font-semibold ${
                          location.healthy.current === location.healthy.total
                            ? 'bg-success/20 text-success'
                            : 'bg-warning/20 text-warning'
                        }`}>
                          Healthy {location.healthy.current}/{location.healthy.total}
                        </span>
                        
                        <Button
                          onClick={() => toggleLocation(location.id)}
                          variant="ghost"
                          size="sm"
                          className="h-7 px-3 text-xs text-primary hover:bg-primary/10"
                        >
                          Show
                          {expandedLocations[location.id] ? (
                            <ChevronUp className="w-3 h-3 ml-1" />
                          ) : (
                            <ChevronDown className="w-3 h-3 ml-1" />
                          )}
                        </Button>
                      </div>
                    </div>
                    
                    {expandedLocations[location.id] && location.subsystems && location.subsystems.length > 0 && (
                      <div className="px-3 py-3 bg-gradient-to-br from-muted/30 to-muted/10 border-t border-border">
                        <div className="space-y-2">
                          {location.subsystems.map((subsystem, index) => (
                            <div
                              key={subsystem.id}
                              className="group relative bg-card border border-border/50 rounded-lg p-3 hover:bg-card-elevated/80 hover:border-primary/30 hover:shadow-sm transition-all duration-200"
                              style={{
                                animationDelay: `${index * 50}ms`
                              }}
                            >
                              {/* Gradient accent bar on the left */}
                              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-primary/40 rounded-l-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                              
                              <div className="flex items-center gap-3 pl-1">
                                {/* Type Badge - More modern design */}
                                <div className="flex-shrink-0">
                                  <span className={`px-3 py-1.5 rounded-md text-[10px] font-bold tracking-wide border ${
                                    subsystem.type === 'GATEWAY'
                                      ? 'bg-gradient-to-r from-blue-500/10 to-blue-600/10 text-blue-600 border-blue-500/30'
                                      : 'bg-gradient-to-r from-purple-500/10 to-purple-600/10 text-purple-600 border-purple-500/30'
                                  }`}>
                                    {subsystem.type}
                                  </span>
                                </div>
                                
                                {/* Device Name - Better typography */}
                                <div className="flex-1 min-w-0">
                                  <span className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                                    {subsystem.name}
                                  </span>
                                </div>
                                
                                {/* Right side badges and icons */}
                                <div className="flex items-center gap-2">
                                  {/* Status Badge - Modern pill design */}
                                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                                    subsystem.status === 'ON'
                                      ? 'bg-gradient-to-r from-success/20 to-success/30 text-success border border-success/30'
                                      : 'bg-gradient-to-r from-danger/20 to-danger/30 text-danger border border-danger/30'
                                  }`}>
                                    <span className={`w-1.5 h-1.5 rounded-full ${
                                      subsystem.status === 'ON' ? 'bg-success' : 'bg-danger'
                                    } animate-pulse`} />
                                    {subsystem.status}
                                  </span>
                                  
                                  {/* Favorite Heart - With animation */}
                                  {subsystem.favorite && (
                                    <div className="relative">
                                      <Heart className="w-4 h-4 fill-danger text-danger group-hover:scale-110 transition-transform duration-200" />
                                      <span className="absolute -top-1 -right-1 w-2 h-2 bg-danger rounded-full opacity-75 group-hover:animate-ping" />
                                    </div>
                                  )}
                                  
                                  {/* Scheme Badge - Premium design */}
                                  <span className="px-3 py-1 bg-gradient-to-r from-primary/15 to-primary/25 text-primary rounded-md text-[10px] font-bold border border-primary/30 shadow-sm">
                                    {subsystem.scheme}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
