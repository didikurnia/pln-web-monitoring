import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import { ArrowLeft, Search, Plus, Edit, Trash2 } from 'lucide-react';

export default function SchemesOverview({ region, onBack }) {
  const [activeTab, setActiveTab] = useState('scheme');
  const [searchQuery, setSearchQuery] = useState('');

  // Region-specific data
  const regionData = {
    JAKBAN: { title: 'UP2B JAKBAN', subtitle: 'Jakarta & Banten' },
    JABAR: { title: 'UP2B JABAR', subtitle: 'West Java' },
    JATENG: { title: 'UP2B JATENG', subtitle: 'Central Java' },
    JATIM: { title: 'UP2B JATIM', subtitle: 'East Java' },
    BALI: { title: 'UP2B BALI', subtitle: 'Bali' },
  };

  const data = regionData[region?.code] || regionData.JAKBAN;

  // Scheme data
  const schemes = [
    {
      id: 1,
      schemeName: 'GLS',
      subsystem: 'SS BALANJAJA',
      region: 'UP2B JAKARTA DAN BANTEN'
    },
    {
      id: 2,
      schemeName: 'GRAT',
      subsystem: 'KRIAN',
      region: 'JATIM'
    },
    {
      id: 3,
      schemeName: 'GLS',
      subsystem: 'SS BALI',
      region: 'UP2B BALI'
    },
    {
      id: 4,
      schemeName: 'NO SCHEME',
      subsystem: 'SS BALI',
      region: 'UP2B BALI'
    },
    {
      id: 5,
      schemeName: 'ADS BALI ISLAND',
      subsystem: 'SS BALI',
      region: 'UP2B BALI'
    },
    {
      id: 6,
      schemeName: 'ADS BALI SELATAN',
      subsystem: 'SS BALI',
      region: 'UP2B BALI'
    },
  ];

  const filteredSchemes = schemes.filter(scheme =>
    scheme.schemeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    scheme.subsystem.toLowerCase().includes(searchQuery.toLowerCase()) ||
    scheme.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            <h1 className="text-lg font-bold tracking-tight text-primary">{data.title} - Schemes</h1>
            <p className="text-[10px] text-muted-foreground">{data.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-3 overflow-hidden flex flex-col gap-2">
        <Card className="bg-card-elevated/80 border-border flex-1 flex flex-col overflow-hidden">
          <div className="p-3 flex flex-col h-full">
            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col h-full">
              <div className="flex items-center justify-between mb-3 flex-shrink-0">
                <TabsList className="bg-muted/50">
                  <TabsTrigger value="devices" className="text-xs px-3">Devices</TabsTrigger>
                  <TabsTrigger value="location" className="text-xs px-3">Location</TabsTrigger>
                  <TabsTrigger value="scheme" className="text-xs px-3">Scheme</TabsTrigger>
                  <TabsTrigger value="subsystem" className="text-xs px-3">Subsystem</TabsTrigger>
                  <TabsTrigger value="region" className="text-xs px-3">Region</TabsTrigger>
                </TabsList>
                
                {/* Search and Add */}
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 w-3 h-3 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search schemes..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-7 pr-3 py-1.5 text-xs border border-border rounded-md bg-background focus:outline-none focus:ring-1 focus:ring-primary w-48"
                    />
                  </div>
                  <Button
                    variant="default"
                    size="sm"
                    className="h-7 px-3 text-xs bg-primary hover:bg-primary/90"
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    Add
                  </Button>
                </div>
              </div>

              {/* Scheme Tab Content */}
              <TabsContent value="scheme" className="flex-1 overflow-auto mt-0">
                <div className="border border-border rounded-lg overflow-hidden">
                  {/* Table Header */}
                  <div className="grid grid-cols-[2fr_2fr_3fr_auto] gap-4 px-4 py-2 bg-muted/30 border-b border-border">
                    <div className="text-xs font-semibold text-foreground">Schemes</div>
                    <div className="text-xs font-semibold text-foreground">Subsystem</div>
                    <div className="text-xs font-semibold text-foreground">Region</div>
                    <div className="text-xs font-semibold text-foreground">Action</div>
                  </div>
                  
                  {/* Table Body */}
                  <div>
                    {filteredSchemes.map((scheme) => (
                      <div
                        key={scheme.id}
                        className="grid grid-cols-[2fr_2fr_3fr_auto] gap-4 px-4 py-3 border-b border-border/50 hover:bg-muted/10 transition-colors"
                      >
                        <div className="text-xs text-foreground font-medium">{scheme.schemeName}</div>
                        <div className="text-xs text-muted-foreground">{scheme.subsystem}</div>
                        <div className="text-xs text-muted-foreground">{scheme.region}</div>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0 hover:bg-warning/10"
                          >
                            <Edit className="w-3 h-3 text-warning" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0 hover:bg-danger/10"
                          >
                            <Trash2 className="w-3 h-3 text-danger" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Other Tabs - Placeholder */}
              <TabsContent value="devices" className="flex-1 overflow-auto mt-0">
                <div className="text-center py-8 text-muted-foreground text-sm">
                  Devices content coming soon...
                </div>
              </TabsContent>
              
              <TabsContent value="location" className="flex-1 overflow-auto mt-0">
                <div className="text-center py-8 text-muted-foreground text-sm">
                  Location content coming soon...
                </div>
              </TabsContent>
              
              <TabsContent value="subsystem" className="flex-1 overflow-auto mt-0">
                <div className="text-center py-8 text-muted-foreground text-sm">
                  Subsystem content coming soon...
                </div>
              </TabsContent>
              
              <TabsContent value="region" className="flex-1 overflow-auto mt-0">
                <div className="text-center py-8 text-muted-foreground text-sm">
                  Region content coming soon...
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </Card>
      </div>
    </div>
  );
}
