import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Search, Filter, Download, Activity, AlertCircle, CheckCircle, Info } from 'lucide-react';
import { toast } from 'sonner';

export default function Event() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  const events = [
    { id: 1, type: 'info', title: 'System Started', description: 'Main control system initialized successfully', location: 'UP2B JAKBAR', timestamp: '2026-01-08 09:15:23' },
    { id: 2, type: 'warning', title: 'High Load Detected', description: 'Load exceeded 85% threshold in sector A', location: 'UP2B JABAR', timestamp: '2026-01-08 09:18:45' },
    { id: 3, type: 'success', title: 'Backup Generator Online', description: 'Secondary generator activated and synchronized', location: 'UP2B JATENG', timestamp: '2026-01-08 09:22:11' },
    { id: 4, type: 'error', title: 'Connection Lost', description: 'Lost connection to monitoring station 7', location: 'UP2B JATIM', timestamp: '2026-01-08 09:25:33' },
    { id: 5, type: 'info', title: 'Scheduled Maintenance', description: 'Routine maintenance completed on transformer B-12', location: 'UP2B BALI', timestamp: '2026-01-08 09:30:02' },
    { id: 6, type: 'success', title: 'Voltage Normalized', description: 'Voltage levels returned to normal range', location: 'UP2B JAKBAR', timestamp: '2026-01-08 09:32:18' },
    { id: 7, type: 'info', title: 'Load Balanced', description: 'Grid load successfully balanced across all sectors', location: 'UP2B JABAR', timestamp: '2026-01-08 09:35:44' },
    { id: 8, type: 'warning', title: 'Temperature Alert', description: 'Equipment temperature reached warning level', location: 'UP2B JATENG', timestamp: '2026-01-08 09:38:12' },
    { id: 9, type: 'success', title: 'System Update Complete', description: 'Firmware update successfully installed', location: 'UP2B JATIM', timestamp: '2026-01-08 09:41:55' },
    { id: 10, type: 'info', title: 'Operator Login', description: 'User JKT-OPS-001 logged into system', location: 'UP2B JAKBAR', timestamp: '2026-01-08 09:45:30' },
    { id: 11, type: 'warning', title: 'Frequency Deviation', description: 'Frequency deviation detected 49.85 Hz', location: 'UP2B BALI', timestamp: '2026-01-08 09:48:20' },
    { id: 12, type: 'success', title: 'Device Connected', description: 'Monitoring device MD-445 connected', location: 'UP2B JABAR', timestamp: '2026-01-08 09:52:11' },
  ];

  const getEventIcon = (type) => {
    const icons = {
      info: <Info className="w-4 h-4" />,
      warning: <AlertCircle className="w-4 h-4" />,
      success: <CheckCircle className="w-4 h-4" />,
      error: <Activity className="w-4 h-4" />
    };
    return icons[type] || icons.info;
  };

  const getEventColor = (type) => {
    const colors = {
      info: 'border-l-primary bg-primary/5',
      warning: 'border-l-warning bg-warning/5',
      success: 'border-l-success bg-success/5',
      error: 'border-l-danger bg-danger/5'
    };
    return colors[type] || colors.info;
  };

  const getEventBadge = (type) => {
    const variants = {
      info: 'bg-primary/20 text-primary',
      warning: 'bg-warning/20 text-warning',
      success: 'bg-success/20 text-success',
      error: 'bg-danger/20 text-danger'
    };
    return <Badge className={`${variants[type]} border-0 uppercase`}>{type}</Badge>;
  };

  const handleExport = () => {
    toast.success('Event log exported successfully');
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Event Log</h2>
          <p className="text-muted-foreground">Monitor system events and activities</p>
        </div>
        <Button onClick={handleExport} variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export Log
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search events..." 
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-48">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Events</SelectItem>
            <SelectItem value="info">Info</SelectItem>
            <SelectItem value="warning">Warning</SelectItem>
            <SelectItem value="success">Success</SelectItem>
            <SelectItem value="error">Error</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="bg-card-elevated border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">1,247</div>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">156</div>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Warnings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">23</div>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Errors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-danger">4</div>
          </CardContent>
        </Card>
      </div>

      {/* Event List */}
      <div className="space-y-2">
        {events.map((event) => (
          <Card key={event.id} className={`bg-card border-l-4 ${getEventColor(event.type)} hover:shadow-lg transition-shadow`}>
            <CardContent className="p-3">
              <div className="flex items-center gap-3">
                <div className={`p-1.5 rounded-lg ${event.type === 'info' ? 'bg-primary/20 text-primary' : event.type === 'warning' ? 'bg-warning/20 text-warning' : event.type === 'success' ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'}`}>
                  {getEventIcon(event.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-foreground">{event.title}</h3>
                        {getEventBadge(event.type)}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{event.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="font-medium text-primary">{event.location}</span>
                    <span>•</span>
                    <span>{event.timestamp}</span>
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
