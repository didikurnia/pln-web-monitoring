import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Search, Plus, Settings, Trash2, Power } from 'lucide-react';
import { toast } from 'sonner';

export default function Device() {
  const [searchQuery, setSearchQuery] = useState('');

  const devices = [
    { id: 1, name: 'Generator Unit 1', location: 'UP2B JAKBAR', status: 'online', power: '850 MW', lastUpdate: '2 min ago' },
    { id: 2, name: 'Transformer A-12', location: 'UP2B JABAR', status: 'online', power: '650 MW', lastUpdate: '1 min ago' },
    { id: 3, name: 'Distribution Panel 3', location: 'UP2B JATENG', status: 'warning', power: '420 MW', lastUpdate: '5 min ago' },
    { id: 4, name: 'Substation X-45', location: 'UP2B JATIM', status: 'online', power: '980 MW', lastUpdate: '3 min ago' },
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
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Device Management</h2>
          <p className="text-muted-foreground">Monitor and control all connected devices</p>
        </div>
        <Button className="bg-primary hover:bg-primary-glow">
          <Plus className="w-4 h-4 mr-2" />
          Add Device
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="Search devices..." 
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="bg-card-elevated border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Devices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">177</div>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Online</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">164</div>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Warning</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">8</div>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Offline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-danger">5</div>
          </CardContent>
        </Card>
      </div>

      {/* Device Table */}
      <Card className="bg-card border-border">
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
      </Card>
    </div>
  );
}
