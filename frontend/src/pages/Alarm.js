import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Search, Plus, AlertTriangle, Volume2, VolumeX, Check, X } from 'lucide-react';
import { toast } from 'sonner';

export default function Alarm() {
  const [searchQuery, setSearchQuery] = useState('');

  const alarms = [
    { id: 1, title: 'Critical Overload', description: 'Generator 1 load exceeded 95%', severity: 'critical', status: 'active', location: 'UP2B JAKBAR', time: '2 min ago', acknowledged: false, sound: true },
    { id: 2, title: 'Voltage Fluctuation', description: 'Unstable voltage detected in sector B', severity: 'high', status: 'active', location: 'UP2B JABAR', time: '8 min ago', acknowledged: false, sound: true },
    { id: 3, title: 'Temperature Warning', description: 'Transformer temperature above normal', severity: 'medium', status: 'active', location: 'UP2B JATENG', time: '15 min ago', acknowledged: true, sound: false },
    { id: 4, title: 'Communication Error', description: 'Lost connection to remote station', severity: 'high', status: 'active', location: 'UP2B JATIM', time: '22 min ago', acknowledged: false, sound: true },
    { id: 5, title: 'Low Fuel Level', description: 'Backup generator fuel below 25%', severity: 'medium', status: 'resolved', location: 'UP2B BALI', time: '1 hour ago', acknowledged: true, sound: false },
  ];

  const getSeverityColor = (severity) => {
    const colors = {
      critical: 'bg-danger/20 text-danger border-danger',
      high: 'bg-warning/20 text-warning border-warning',
      medium: 'bg-chart-3/20 text-chart-3 border-chart-3',
      low: 'bg-primary/20 text-primary border-primary'
    };
    return colors[severity] || colors.low;
  };

  const getStatusBadge = (status) => {
    const variants = {
      active: 'bg-danger/20 text-danger',
      resolved: 'bg-success/20 text-success'
    };
    return <Badge className={`${variants[status]} border-0 uppercase`}>{status}</Badge>;
  };

  const handleAcknowledge = (alarm) => {
    toast.success(`Alarm "${alarm.title}" acknowledged`);
  };

  const handleResolve = (alarm) => {
    toast.success(`Alarm "${alarm.title}" resolved`);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Alarm Management</h2>
          <p className="text-muted-foreground">Monitor and manage system alarms</p>
        </div>
        <Button className="bg-primary hover:bg-primary-glow">
          <Plus className="w-4 h-4 mr-2" />
          Create Alarm Rule
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4">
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
          <SelectTrigger className="w-48">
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
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="bg-card-elevated border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Alarms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-danger">4</div>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Critical</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-danger">1</div>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Acknowledged</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">2</div>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Resolved Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">18</div>
          </CardContent>
        </Card>
      </div>

      {/* Alarm List */}
      <div className="space-y-3">
        {alarms.map((alarm) => (
          <Card key={alarm.id} className={`bg-card border-l-4 ${getSeverityColor(alarm.severity).includes('danger') ? 'border-l-danger' : getSeverityColor(alarm.severity).includes('warning') ? 'border-l-warning' : 'border-l-primary'} hover:shadow-lg transition-shadow`}>
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${getSeverityColor(alarm.severity)}`}>
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-semibold text-foreground">{alarm.title}</h3>
                        {getStatusBadge(alarm.status)}
                        <Badge className={`${getSeverityColor(alarm.severity)} border uppercase text-xs`}>
                          {alarm.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{alarm.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {alarm.sound ? (
                        <Volume2 className="w-4 h-4 text-danger animate-pulse" />
                      ) : (
                        <VolumeX className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="font-medium text-primary">{alarm.location}</span>
                      <span>•</span>
                      <span>{alarm.time}</span>
                      {alarm.acknowledged && (
                        <>
                          <span>•</span>
                          <span className="text-success font-medium">Acknowledged</span>
                        </>
                      )}
                    </div>
                    <div className="flex gap-2">
                      {!alarm.acknowledged && alarm.status === 'active' && (
                        <Button size="sm" variant="outline" onClick={() => handleAcknowledge(alarm)}>
                          <Check className="w-4 h-4 mr-1" />
                          Acknowledge
                        </Button>
                      )}
                      {alarm.status === 'active' && (
                        <Button size="sm" className="bg-success hover:bg-success/90" onClick={() => handleResolve(alarm)}>
                          <Check className="w-4 h-4 mr-1" />
                          Resolve
                        </Button>
                      )}
                    </div>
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
