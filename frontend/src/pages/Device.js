import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Search, Plus, Settings, Trash2, Power } from 'lucide-react';
import { toast } from 'sonner';

export default function Device() {
  const [searchQuery, setSearchQuery] = useState('');

  const devices = [
    { id: 1, name: 'Relay OLS Unit 1', location: 'UP2B JAKBAR', status: 'online', power: '850 MW', lastUpdate: '2 min ago' },
    { id: 2, name: 'Transformer A-12', location: 'UP2B JABAR', status: 'online', power: '650 MW', lastUpdate: '1 min ago' },
    { id: 3, name: 'Master Trip 3', location: 'UP2B JATENG', status: 'warning', power: '420 MW', lastUpdate: '5 min ago' },
    { id: 4, name: 'Data Concentrator X-45', location: 'UP2B JATIM', status: 'online', power: '980 MW', lastUpdate: '3 min ago' },
    { id: 5, name: 'Relay Control 7', location: 'UP2B BALI', status: 'offline', power: '0 MW', lastUpdate: '15 min ago' },
  ];

  const getStatusBadge = (status) => {
    const variants = {
      online: 'success',
      warning: 'warning',
      offline: 'danger'
    };
    return <Badge className={`status-badge ${variants[status]}`}>{status}</Badge>;
  };

  const handleDelete = (device) => {
    toast.error(`Device "${device.name}" deleted`);
  };

  return (
    <div className="h-full overflow-hidden flex flex-col p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3 flex-shrink-0">
        <div>
          <h2 className="text-xl font-bold text-foreground">Device Management</h2>
          <p className="text-sm text-muted-foreground">Monitor and control all connected devices</p>
        </div>
        <Button className="bg-primary hover:bg-primary-glow" size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Add Device
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-3 flex-shrink-0">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="Search devices..." 
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4 mb-3 flex-shrink-0">
        <Card className="bg-card-elevated border-border">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-muted-foreground mb-2">Total Devices</p>
            <p className="text-3xl font-bold text-primary">177</p>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-muted-foreground mb-2">Online</p>
            <p className="text-3xl font-bold text-success">164</p>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-muted-foreground mb-2">Warning</p>
            <p className="text-3xl font-bold text-warning">8</p>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-muted-foreground mb-2">Offline</p>
            <p className="text-3xl font-bold text-danger">5</p>
          </CardContent>
        </Card>
      </div>

      {/* Device Table - Fills remaining space */}
      <Card className="bg-card border-border flex-1 min-h-0 overflow-hidden flex flex-col">
        <div className="overflow-auto flex-1">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Device Name</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Power Output</TableHead>
                <TableHead>Last Update</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {devices.map((device) => (
                <TableRow key={device.id}>
                  <TableCell className="font-medium">{device.name}</TableCell>
                  <TableCell>{device.location}</TableCell>
                  <TableCell>{getStatusBadge(device.status)}</TableCell>
                  <TableCell className="font-semibold text-primary">{device.power}</TableCell>
                  <TableCell className="text-muted-foreground">{device.lastUpdate}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button size="sm" variant="ghost">
                        <Settings className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Power className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => handleDelete(device)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
