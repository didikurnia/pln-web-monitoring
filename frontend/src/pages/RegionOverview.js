import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowLeft, Zap, Activity, Power, TrendingUp, Settings, Layers } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import SchemesOverview from './SchemesOverview';
import SubSistemOverview from './SubSistemOverview';

export default function RegionOverview({ region, onBack }) {
  const [currentData, setCurrentData] = useState([]);
  const [frequencyData, setFrequencyData] = useState([]);
  const [loadData, setLoadData] = useState([]);
  const [powerGenData, setPowerGenData] = useState([]);
  const [currentView, setCurrentView] = useState('overview'); // 'overview', 'schemes', 'subsistem'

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

  // Region-specific data
  const regionData = {
    JAKBAN: { title: 'UP2B JAKBAN', subtitle: 'Jakarta & Banten', frequency: '50', load: '2,500', powerGen: '3,250' },
    JABAR: { title: 'UP2B JABAR', subtitle: 'West Java', frequency: '50', load: '3,100', powerGen: '3,450' },
    JATENG: { title: 'UP2B JATENG', subtitle: 'Central Java', frequency: '50', load: '2,200', powerGen: '2,580' },
    JATIM: { title: 'UP2B JATIM', subtitle: 'East Java', frequency: '50', load: '3,800', powerGen: '4,100' },
    BALI: { title: 'UP2B BALI', subtitle: 'Bali', frequency: '50', load: '980', powerGen: '1,120' },
  };

  const data = regionData[region?.code] || regionData.JAKBAN;

  const CustomTooltip = ({ active, payload, label, unit }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card-elevated border border-border rounded-md p-1.5 shadow-lg text-[10px]">
          <p className="text-muted-foreground">{label}</p>
          <p className="font-semibold text-primary">
            {payload[0].name}: {payload[0].value.toFixed(2)} {unit}
          </p>
        </div>
      );
    }
    return null;
  };

  // Handle navigation
  if (currentView === 'schemes') {
    return <SchemesOverview region={region} onBack={() => setCurrentView('overview')} />;
  }

  if (currentView === 'subsistem') {
    return <SubSistemOverview region={region} onBack={() => setCurrentView('overview')} />;
  }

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
            <h1 className="text-lg font-bold tracking-tight text-primary">{data.title}</h1>
            <p className="text-[10px] text-muted-foreground">{data.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Main Content - Fits in one page */}
      <div className="flex-1 p-3 flex flex-col gap-2 min-h-0">
        {/* Metric Cards Row */}
        <div className="grid grid-cols-3 gap-4 flex-shrink-0">
          <Card className="bg-card-elevated/80 border-border p-4">
            <p className="text-sm font-medium text-muted-foreground mb-2">Frequency</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-success">{data.frequency}</span>
              <span className="text-lg font-semibold text-success">Hz</span>
            </div>
          </Card>
          <Card className="bg-card-elevated/80 border-border p-4">
            <p className="text-sm font-medium text-muted-foreground mb-2">Load</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-primary">{data.load}</span>
              <span className="text-lg font-semibold text-primary">MW</span>
            </div>
          </Card>
          <Card className="bg-card-elevated/80 border-border p-4">
            <p className="text-sm font-medium text-muted-foreground mb-2">Power Gen</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-success">{data.powerGen}</span>
              <span className="text-lg font-semibold text-success">MW</span>
            </div>
          </Card>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-2 flex-shrink-0">
          <Button
            onClick={() => setCurrentView('schemes')}
            variant="outline"
            className="flex-1 h-12 bg-card-elevated/80 border-border hover:bg-primary/10 hover:border-primary transition-all group"
          >
            <Settings className="w-4 h-4 mr-2 text-primary group-hover:scale-110 transition-transform" />
            <div className="flex flex-col items-start">
              <span className="text-xs font-bold text-foreground">Schemes Overview</span>
              <span className="text-[10px] text-muted-foreground">View power generation schemes</span>
            </div>
          </Button>
          <Button
            onClick={() => setCurrentView('subsistem')}
            variant="outline"
            className="flex-1 h-12 bg-card-elevated/80 border-border hover:bg-success/10 hover:border-success transition-all group"
          >
            <Layers className="w-4 h-4 mr-2 text-success group-hover:scale-110 transition-transform" />
            <div className="flex flex-col items-start">
              <span className="text-xs font-bold text-foreground">Sub Sistem Overview</span>
              <span className="text-[10px] text-muted-foreground">Monitor subsystem health</span>
            </div>
          </Button>
        </div>

        {/* Charts Grid - 2x2 fills remaining space */}
        <div className="flex-1 grid grid-cols-2 gap-2 min-h-0">
          {/* Frequency Chart */}
          <Card className="bg-card-elevated/80 border-border p-2 flex flex-col min-h-0">
            <div className="flex items-center gap-1.5 mb-1 flex-shrink-0">
              <Activity className="w-3 h-3 text-success" />
              <h2 className="text-xs font-bold text-success uppercase">Frequency</h2>
            </div>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={frequencyData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <defs>
                    <linearGradient id="frequencyGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--success))" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="hsl(var(--success))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.2} />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 8 }} />
                  <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 8 }} domain={[49.8, 50.2]} />
                  <Tooltip content={(props) => <CustomTooltip {...props} unit="Hz" />} />
                  <ReferenceLine y={50} stroke="hsl(var(--success))" strokeDasharray="3 3" strokeWidth={1} />
                  <Area type="monotone" dataKey="frequency" stroke="hsl(var(--success))" strokeWidth={2} fill="url(#frequencyGradient)" dot={{ fill: 'hsl(var(--success))', r: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Load Chart */}
          <Card className="bg-card-elevated/80 border-border p-2 flex flex-col min-h-0">
            <div className="flex items-center gap-1.5 mb-1 flex-shrink-0">
              <Zap className="w-3 h-3 text-primary" />
              <h2 className="text-xs font-bold text-primary uppercase">Load</h2>
            </div>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={loadData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <defs>
                    <linearGradient id="loadGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.2} />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 8 }} />
                  <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 8 }} />
                  <Tooltip content={(props) => <CustomTooltip {...props} unit="MW" />} />
                  <Area type="monotone" dataKey="load" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#loadGradient)" name="Load" />
                  <Line type="monotone" dataKey="target" stroke="hsl(var(--warning))" strokeWidth={1} strokeDasharray="5 5" dot={false} name="Target" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Power Generation Chart */}
          <Card className="bg-card-elevated/80 border-border p-2 flex flex-col min-h-0">
            <div className="flex items-center gap-1.5 mb-1 flex-shrink-0">
              <Power className="w-3 h-3 text-success" />
              <h2 className="text-xs font-bold text-success uppercase">Power Generation</h2>
            </div>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={powerGenData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--success))" stopOpacity={1} />
                      <stop offset="100%" stopColor="hsl(var(--success))" stopOpacity={0.6} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.2} />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 8 }} />
                  <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 8 }} />
                  <Tooltip content={(props) => <CustomTooltip {...props} unit="MW" />} />
                  <Bar dataKey="generation" fill="url(#barGradient)" radius={[3, 3, 0, 0]} name="Generation" />
                  <Line type="monotone" dataKey="capacity" stroke="hsl(var(--danger))" strokeWidth={1} strokeDasharray="5 5" dot={false} name="Capacity" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Current Chart */}
          <Card className="bg-card-elevated/80 border-border p-2 flex flex-col min-h-0">
            <div className="flex items-center gap-1.5 mb-1 flex-shrink-0">
              <TrendingUp className="w-3 h-3 text-warning" />
              <h2 className="text-xs font-bold text-warning uppercase">Current</h2>
            </div>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={currentData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <defs>
                    <linearGradient id="currentGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--warning))" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="hsl(var(--warning))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.2} />
                  <ReferenceLine y={1200} stroke="hsl(var(--danger))" strokeDasharray="3 3" opacity={0.5} />
                  <ReferenceLine y={1000} stroke="hsl(var(--warning))" strokeDasharray="3 3" opacity={0.5} />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 8 }} />
                  <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 8 }} domain={[0, 1500]} />
                  <Tooltip content={(props) => <CustomTooltip {...props} unit="A" />} />
                  <Line type="monotone" dataKey="current" stroke="hsl(var(--warning))" strokeWidth={2} dot={{ fill: 'hsl(var(--warning))', r: 2 }} name="Current" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
