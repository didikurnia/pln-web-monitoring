import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowLeft, Zap, Activity, Power } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

export default function RegionOverview({ region, onBack }) {
  const [currentData, setCurrentData] = useState([]);

  // Generate mock current data
  useEffect(() => {
    const data = [
      { time: 1, current: 800 },
      { time: 2, current: 950 },
      { time: 3, current: 750 },
      { time: 4, current: 1100 },
      { time: 5, current: 980 },
      { time: 6, current: 1050 },
      { time: 7, current: 1250 },
    ];
    setCurrentData(data);
  }, []);

  // Region-specific data
  const regionData = {
    JAKBAR: {
      title: 'Jakarta & Banten Overview',
      frequency: '50',
      load: '2,500',
      powerGen: '3,250',
      currentValue: '1,250',
    },
    JABAR: {
      title: 'West Java Overview',
      frequency: '50',
      load: '3,100',
      powerGen: '3,450',
      currentValue: '1,450',
    },
    JATENG: {
      title: 'Central Java Overview',
      frequency: '50',
      load: '2,200',
      powerGen: '2,580',
      currentValue: '980',
    },
    JATIM: {
      title: 'East Java Overview',
      frequency: '50',
      load: '3,800',
      powerGen: '4,100',
      currentValue: '1,680',
    },
    BALI: {
      title: 'Bali Overview',
      frequency: '50',
      load: '980',
      powerGen: '1,120',
      currentValue: '470',
    },
  };

  const data = regionData[region?.code] || regionData.JAKBAR;

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card-elevated border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm text-muted-foreground">Time: {payload[0].payload.time}</p>
          <p className="text-sm font-bold text-primary">Current: {payload[0].value} A</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-background via-card/30 to-background">
      {/* Header */}
      <div className="px-6 py-5 border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <Button
            onClick={onBack}
            variant="outline"
            size="sm"
            className="hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Map
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary via-success to-primary bg-clip-text text-transparent">
              {data.title}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">Real-time monitoring and analytics</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto scrollbar-thin p-6 space-y-6">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Frequency Card */}
          <Card className="bg-card-elevated/80 backdrop-blur-sm border-border p-6 hover:shadow-2xl transition-all hover:scale-105">
            <div className="flex items-start justify-between mb-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Activity className="w-8 h-8 text-primary" />
              </div>
              <div className="px-3 py-1 rounded-full bg-success/20 text-success text-xs font-semibold">
                NORMAL
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Frequency
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold text-success">{data.frequency}</span>
                <span className="text-2xl font-semibold text-success">Hz</span>
              </div>
            </div>
          </Card>

          {/* Load Card */}
          <Card className="bg-card-elevated/80 backdrop-blur-sm border-border p-6 hover:shadow-2xl transition-all hover:scale-105">
            <div className="flex items-start justify-between mb-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <div className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold">
                ACTIVE
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Load
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold text-primary">{data.load}</span>
                <span className="text-2xl font-semibold text-primary">MW</span>
              </div>
            </div>
          </Card>

          {/* Power Generation Card */}
          <Card className="bg-card-elevated/80 backdrop-blur-sm border-border p-6 hover:shadow-2xl transition-all hover:scale-105">
            <div className="flex items-start justify-between mb-4">
              <div className="w-16 h-16 rounded-2xl bg-success/10 flex items-center justify-center">
                <Power className="w-8 h-8 text-success" />
              </div>
              <div className="px-3 py-1 rounded-full bg-success/20 text-success text-xs font-semibold">
                OPTIMAL
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Power Generation
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold text-success">{data.powerGen}</span>
                <span className="text-2xl font-semibold text-success">MW</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Current Chart */}
        <Card className="bg-card-elevated/80 backdrop-blur-sm border-border p-6">
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-warning uppercase tracking-wider">Current</h2>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-danger">{data.currentValue}</span>
                <span className="text-xl font-semibold text-danger">A</span>
              </div>
            </div>
          </div>

          <div className="relative">
            {/* Color Scale Indicator */}
            <div className="absolute left-0 top-0 bottom-0 w-8 flex flex-col justify-between py-8">
              <div className="flex gap-1">
                <div className="w-3 h-8 bg-danger rounded"></div>
                <div className="w-3 h-8 bg-danger rounded"></div>
              </div>
              <div className="flex gap-1">
                <div className="w-3 h-8 bg-warning rounded"></div>
                <div className="w-3 h-8 bg-warning rounded"></div>
                <div className="w-3 h-8 bg-warning rounded"></div>
              </div>
              <div className="flex gap-1">
                <div className="w-3 h-8 bg-success rounded"></div>
                <div className="w-3 h-8 bg-success rounded"></div>
                <div className="w-3 h-8 bg-success rounded"></div>
                <div className="w-3 h-8 bg-success rounded"></div>
              </div>
            </div>

            {/* Chart */}
            <div className="pl-12">
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={currentData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <defs>
                    <linearGradient id="currentGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.2} />
                  
                  {/* Danger Zone */}
                  <ReferenceLine y={1200} stroke="hsl(var(--danger))" strokeDasharray="3 3" opacity={0.5} />
                  
                  {/* Warning Zone */}
                  <ReferenceLine y={1000} stroke="hsl(var(--warning))" strokeDasharray="3 3" opacity={0.5} />
                  
                  {/* Safe Zone */}
                  <ReferenceLine y={800} stroke="hsl(var(--success))" strokeDasharray="3 3" opacity={0.5} />
                  
                  <XAxis 
                    dataKey="time" 
                    stroke="hsl(var(--muted-foreground))"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                    axisLine={{ stroke: 'hsl(var(--warning))' }}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                    domain={[0, 1500]}
                    ticks={[0, 300, 600, 900, 1200, 1500]}
                    hide
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line 
                    type="monotone" 
                    dataKey="current" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    dot={{ fill: 'hsl(var(--primary))', r: 4 }}
                    activeDot={{ r: 6, fill: 'hsl(var(--primary))' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Legend */}
          <div className="mt-6 flex items-center justify-center gap-8 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-danger"></div>
              <span className="text-muted-foreground">Critical (&gt;1200A)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-warning"></div>
              <span className="text-muted-foreground">Warning (1000-1200A)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-success"></div>
              <span className="text-muted-foreground">Normal (&lt;1000A)</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
