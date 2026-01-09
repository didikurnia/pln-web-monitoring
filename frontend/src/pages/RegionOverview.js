import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowLeft, Zap, Activity, Power, TrendingUp } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

export default function RegionOverview({ region, onBack }) {
  const [currentData, setCurrentData] = useState([]);
  const [frequencyData, setFrequencyData] = useState([]);
  const [loadData, setLoadData] = useState([]);
  const [powerGenData, setPowerGenData] = useState([]);

  // Generate mock data
  useEffect(() => {
    const current = [
      { time: '00:00', current: 800 },
      { time: '04:00', current: 950 },
      { time: '08:00', current: 750 },
      { time: '12:00', current: 1100 },
      { time: '16:00', current: 980 },
      { time: '20:00', current: 1050 },
      { time: '23:59', current: 1250 },
    ];
    setCurrentData(current);

    const frequency = [
      { time: '00:00', frequency: 49.95 },
      { time: '04:00', frequency: 50.02 },
      { time: '08:00', frequency: 49.98 },
      { time: '12:00', frequency: 50.05 },
      { time: '16:00', frequency: 49.97 },
      { time: '20:00', frequency: 50.01 },
      { time: '23:59', frequency: 50.00 },
    ];
    setFrequencyData(frequency);

    const baseLoad = region?.code === 'BALI' ? 800 : region?.code === 'JATENG' ? 2000 : region?.code === 'JAKBAN' ? 2300 : 2800;
    const load = [
      { time: '00:00', load: baseLoad * 0.7, target: baseLoad },
      { time: '04:00', load: baseLoad * 0.6, target: baseLoad },
      { time: '08:00', load: baseLoad * 0.9, target: baseLoad },
      { time: '12:00', load: baseLoad * 1.1, target: baseLoad },
      { time: '16:00', load: baseLoad * 1.05, target: baseLoad },
      { time: '20:00', load: baseLoad * 1.15, target: baseLoad },
      { time: '23:59', load: baseLoad * 0.95, target: baseLoad },
    ];
    setLoadData(load);

    const basePower = region?.code === 'BALI' ? 1000 : region?.code === 'JATENG' ? 2400 : region?.code === 'JAKBAN' ? 3000 : 3200;
    const power = [
      { time: '00:00', generation: basePower * 0.75, capacity: basePower * 1.2 },
      { time: '04:00', generation: basePower * 0.65, capacity: basePower * 1.2 },
      { time: '08:00', generation: basePower * 0.95, capacity: basePower * 1.2 },
      { time: '12:00', generation: basePower * 1.15, capacity: basePower * 1.2 },
      { time: '16:00', generation: basePower * 1.08, capacity: basePower * 1.2 },
      { time: '20:00', generation: basePower * 1.18, capacity: basePower * 1.2 },
      { time: '23:59', generation: basePower * 1.0, capacity: basePower * 1.2 },
    ];
    setPowerGenData(power);
  }, [region]);

  // Region-specific data with UP2B naming
  const regionData = {
    JAKBAN: {
      title: 'UP2B JAKBAN',
      subtitle: 'Jakarta & Banten Region',
      frequency: '50',
      load: '2,500',
      powerGen: '3,250',
      currentValue: '1,250',
    },
    JABAR: {
      title: 'UP2B JABAR',
      subtitle: 'West Java Region',
      frequency: '50',
      load: '3,100',
      powerGen: '3,450',
      currentValue: '1,450',
    },
    JATENG: {
      title: 'UP2B JATENG',
      subtitle: 'Central Java Region',
      frequency: '50',
      load: '2,200',
      powerGen: '2,580',
      currentValue: '980',
    },
    JATIM: {
      title: 'UP2B JATIM',
      subtitle: 'East Java Region',
      frequency: '50',
      load: '3,800',
      powerGen: '4,100',
      currentValue: '1,680',
    },
    BALI: {
      title: 'UP2B BALI',
      subtitle: 'Bali Region',
      frequency: '50',
      load: '980',
      powerGen: '1,120',
      currentValue: '470',
    },
  };

  const data = regionData[region?.code] || regionData.JAKBAN;

  const CustomTooltip = ({ active, payload, label, valueKey, unit }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card-elevated border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm text-muted-foreground">Time: {label}</p>
          <p className="text-sm font-bold text-primary">
            {payload[0].name}: {payload[0].value.toFixed(2)} {unit}
          </p>
          {payload[1] && (
            <p className="text-sm font-bold text-muted-foreground">
              {payload[1].name}: {payload[1].value.toFixed(2)} {unit}
            </p>
          )}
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

        {/* Charts Grid - 2x2 Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Frequency Chart */}
          <Card className="bg-card-elevated/80 backdrop-blur-sm border-border p-6">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <Activity className="w-6 h-6 text-success" />
                <h2 className="text-2xl font-bold text-success uppercase tracking-wider">Frequency</h2>
              </div>
              <p className="text-sm text-muted-foreground">24-hour frequency monitoring (Target: 50 Hz)</p>
            </div>

            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={frequencyData} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
                <defs>
                  <linearGradient id="frequencyGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--success))" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(var(--success))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.2} />
                <XAxis 
                  dataKey="time" 
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  domain={[49.8, 50.2]}
                />
                <Tooltip content={(props) => <CustomTooltip {...props} unit="Hz" />} />
                <ReferenceLine y={50} stroke="hsl(var(--success))" strokeDasharray="3 3" strokeWidth={2} />
                <Area 
                  type="monotone" 
                  dataKey="frequency" 
                  stroke="hsl(var(--success))" 
                  strokeWidth={3}
                  fill="url(#frequencyGradient)"
                  dot={{ fill: 'hsl(var(--success))', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Load Chart */}
          <Card className="bg-card-elevated/80 backdrop-blur-sm border-border p-6">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <Zap className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold text-primary uppercase tracking-wider">Load</h2>
              </div>
              <p className="text-sm text-muted-foreground">24-hour load vs target comparison</p>
            </div>

            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={loadData} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
                <defs>
                  <linearGradient id="loadGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.2} />
                <XAxis 
                  dataKey="time" 
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <Tooltip content={(props) => <CustomTooltip {...props} unit="MW" />} />
                <Area 
                  type="monotone" 
                  dataKey="load" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  fill="url(#loadGradient)"
                  name="Actual Load"
                />
                <Line 
                  type="monotone" 
                  dataKey="target" 
                  stroke="hsl(var(--warning))" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name="Target"
                />
              </AreaChart>
            </ResponsiveContainer>

            <div className="mt-4 flex items-center justify-center gap-6 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-primary"></div>
                <span className="text-muted-foreground">Actual Load</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-0.5 bg-warning"></div>
                <span className="text-muted-foreground">Target</span>
              </div>
            </div>
          </Card>

          {/* Power Generation Chart */}
          <Card className="bg-card-elevated/80 backdrop-blur-sm border-border p-6">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <Power className="w-6 h-6 text-success" />
                <h2 className="text-2xl font-bold text-success uppercase tracking-wider">Power Generation</h2>
              </div>
              <p className="text-sm text-muted-foreground">24-hour generation vs capacity</p>
            </div>

            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={powerGenData} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--success))" stopOpacity={1} />
                    <stop offset="100%" stopColor="hsl(var(--success))" stopOpacity={0.6} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.2} />
                <XAxis 
                  dataKey="time" 
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <Tooltip content={(props) => <CustomTooltip {...props} unit="MW" />} />
                <Bar dataKey="generation" fill="url(#barGradient)" radius={[8, 8, 0, 0]} name="Generation" />
                <Line 
                  type="monotone" 
                  dataKey="capacity" 
                  stroke="hsl(var(--danger))" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name="Capacity"
                />
              </BarChart>
            </ResponsiveContainer>

            <div className="mt-4 flex items-center justify-center gap-6 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-success"></div>
                <span className="text-muted-foreground">Generation</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-0.5 bg-danger"></div>
                <span className="text-muted-foreground">Max Capacity</span>
              </div>
            </div>
          </Card>

          {/* Current Chart */}
          <Card className="bg-card-elevated/80 backdrop-blur-sm border-border p-6">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-6 h-6 text-warning" />
                <h2 className="text-2xl font-bold text-warning uppercase tracking-wider">Current</h2>
              </div>
              <p className="text-sm text-muted-foreground">24-hour current monitoring with zone indicators</p>
            </div>

            <div className="relative">
              {/* Color Scale Indicator */}
              <div className="absolute left-0 top-0 bottom-0 w-8 flex flex-col justify-between py-8">
                <div className="flex gap-1">
                  <div className="w-3 h-6 bg-danger rounded"></div>
                  <div className="w-3 h-6 bg-danger rounded"></div>
                </div>
                <div className="flex gap-1">
                  <div className="w-3 h-6 bg-warning rounded"></div>
                  <div className="w-3 h-6 bg-warning rounded"></div>
                </div>
                <div className="flex gap-1">
                  <div className="w-3 h-6 bg-success rounded"></div>
                  <div className="w-3 h-6 bg-success rounded"></div>
                </div>
              </div>

              {/* Chart */}
              <div className="pl-12">
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={currentData} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
                    <defs>
                      <linearGradient id="currentGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--warning))" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="hsl(var(--warning))" stopOpacity={0} />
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
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    />
                    <YAxis 
                      stroke="hsl(var(--muted-foreground))"
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      domain={[0, 1500]}
                      ticks={[0, 300, 600, 900, 1200, 1500]}
                      hide
                    />
                    <Tooltip content={(props) => <CustomTooltip {...props} unit="A" />} />
                    <Line 
                      type="monotone" 
                      dataKey="current" 
                      stroke="hsl(var(--warning))" 
                      strokeWidth={3}
                      dot={{ fill: 'hsl(var(--warning))', r: 4 }}
                      activeDot={{ r: 6, fill: 'hsl(var(--warning))' }}
                      name="Current"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Legend */}
            <div className="mt-4 flex items-center justify-center gap-8 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-danger"></div>
                <span className="text-muted-foreground">Critical (&gt;1200A)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-warning"></div>
                <span className="text-muted-foreground">Warning (1000-1200A)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-success"></div>
                <span className="text-muted-foreground">Normal (&lt;1000A)</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
