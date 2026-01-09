import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Search, Plus, AlertTriangle, Volume2, VolumeX, Check } from 'lucide-react';
import { toast } from 'sonner';

export default function Alarm() {
  const [searchQuery, setSearchQuery] = useState('');

  const alarms = [
    { id: 1, title: 'Critical Overload', description: 'Generator 1 load exceeded 95%', severity: 'critical', status: 'active', location: 'UP2B JAKBAR', time: '2 min ago', acknowledged: false, sound: true },
    { id: 2, title: 'Voltage Fluctuation', description: 'Unstable voltage detected in sector B', severity: 'high', status: 'active', location: 'UP2B JABAR', time: '8 min ago', acknowledged: false, sound: true },
    { id: 3, title: 'Temperature Warning', description: 'Transformer temperature above normal', severity: 'medium', status: 'active', location: 'UP2B JATENG', time: '15 min ago', acknowledged: true, sound: false },
    { id: 4, title: 'Communication Error', description: 'Lost connection to remote station', severity: 'high', status: 'active', location: 'UP2B JATIM', time: '22 min ago', acknowledged: false, sound: true },
    { id: 5, title: 'Low Fuel Level', description: 'Backup generator fuel below 25%', severity: 'medium', status: 'resolved', location: 'UP2B BALI', time: '1 hour ago', acknowledged: true, sound: false },
    { id: 6, title: 'Frequency Deviation', description: 'System frequency below threshold', severity: 'high', status: 'active', location: 'UP2B JAKBAR', time: '5 min ago', acknowledged: false, sound: true },
    { id: 7, title: 'Circuit Breaker Trip', description: 'Main breaker tripped unexpectedly', severity: 'critical', status: 'active', location: 'UP2B JABAR', time: '12 min ago', acknowledged: true, sound: false },
    { id: 8, title: 'Power Quality Issue', description: 'Harmonic distortion detected', severity: 'medium', status: 'active', location: 'UP2B JATENG', time: '18 min ago', acknowledged: false, sound: false },
    { id: 9, title: 'Equipment Malfunction', description: 'Cooling system not responding', severity: 'high', status: 'active', location: 'UP2B JATIM', time: '25 min ago', acknowledged: true, sound: true },
    { id: 10, title: 'Load Imbalance', description: 'Phase load imbalance detected', severity: 'medium', status: 'active', location: 'UP2B BALI', time: '30 min ago', acknowledged: false, sound: false },
    { id: 11, title: 'Backup System Failure', description: 'UPS battery capacity low', severity: 'high', status: 'active', location: 'UP2B JAKBAR', time: '35 min ago', acknowledged: false, sound: true },
    { id: 12, title: 'Network Latency', description: 'High latency on monitoring network', severity: 'low', status: 'active', location: 'UP2B JABAR', time: '40 min ago', acknowledged: true, sound: false },
  ];

  const getSeverityColor = (severity) => {
    const colors = {
      critical: 'bg-danger/20 text-danger',
      high: 'bg-warning/20 text-warning',
      medium: 'bg-chart-3/20 text-chart-3',
      low: 'bg-primary/20 text-primary'
    };
    return colors[severity] || colors.low;
  };

  const getBorderColor = (severity) => {
    const colors = {
      critical: 'border-l-danger',
      high: 'border-l-warning',
      medium: 'border-l-chart-3',
      low: 'border-l-primary'
    };
    return colors[severity] || colors.low;
  };

  const getStatusBadge = (status) => {
    const variants = {
      active: 'bg-danger/20 text-danger',
      resolved: 'bg-success/20 text-success'
    };
    return <Badge className={`${variants[status]} border-0 uppercase text-xs`}>{status}</Badge>;
  };

  const handleAcknowledge = (alarm) => {
    toast.success(`Alarm "${alarm.title}" acknowledged`);
  };

  const handleResolve = (alarm) => {
    toast.success(`Alarm "${alarm.title}" resolved`);
  };

  return (
    <div className="h-full overflow-auto scrollbar-hidden p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-foreground">Alarm Management</h2>
          <p className="text-sm text-muted-foreground">Monitor and manage system alarms</p>
        </div>
        <Button className="bg-primary hover:bg-primary-glow" size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Create Alarm Rule
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search alarms..." 
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Severities</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        <Card className="bg-card-elevated border-border">
          <CardContent className="p-3">
            <p className="text-xs font-medium text-muted-foreground mb-1">Active Alarms</p>
            <p className="text-2xl font-bold text-danger">11</p>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardContent className="p-3">
            <p className="text-xs font-medium text-muted-foreground mb-1">Critical</p>
            <p className="text-2xl font-bold text-danger">2</p>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardContent className="p-3">
            <p className="text-xs font-medium text-muted-foreground mb-1">Acknowledged</p>
            <p className="text-2xl font-bold text-primary">5</p>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardContent className="p-3">
            <p className="text-xs font-medium text-muted-foreground mb-1">Resolved Today</p>
            <p className="text-2xl font-bold text-success">18</p>
          </CardContent>
        </Card>
      </div>

      {/* Alarm List */}
      <div className="space-y-2">
        {alarms.map((alarm) => (
          <Card key={alarm.id} className={`bg-card border-l-4 ${getBorderColor(alarm.severity)} hover:shadow-md transition-shadow`}>
            <CardContent className="p-3">
              <div className="flex items-center gap-3">
                <div className={`p-1.5 rounded-lg ${getSeverityColor(alarm.severity)}`}>
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="text-sm font-semibold text-foreground truncate">{alarm.title}</h3>
                    {getStatusBadge(alarm.status)}
                    <Badge className={`${getSeverityColor(alarm.severity)} border-0 uppercase text-xs`}>
                      {alarm.severity}
                    </Badge>
                    {alarm.sound ? (
                      <Volume2 className="w-3.5 h-3.5 text-danger animate-pulse flex-shrink-0" />
                    ) : (
                      <VolumeX className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{alarm.description}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="text-right text-xs text-muted-foreground">
                    <div className="font-medium text-primary">{alarm.location}</div>
                    <div>{alarm.time}</div>
                  </div>
                  <div className="flex gap-1.5">
                    {!alarm.acknowledged && alarm.status === 'active' && (
                      <Button size="sm" variant="outline" onClick={() => handleAcknowledge(alarm)} className="h-7 px-2 text-xs">
                        <Check className="w-3 h-3 mr-1" />
                        Ack
                      </Button>
                    )}
                    {alarm.status === 'active' && (
                      <Button size="sm" className="bg-success hover:bg-success/90 h-7 px-2 text-xs" onClick={() => handleResolve(alarm)}>
                        <Check className="w-3 h-3 mr-1" />
                        Resolve
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
