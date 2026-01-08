import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Switch } from '../components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Save, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export default function Configuration() {
  const [settings, setSettings] = useState({
    refreshInterval: '5',
    alertThreshold: '80',
    autoSync: true,
    dataRetention: '30',
    mapProvider: 'osm'
  });

  const handleSave = () => {
    toast.success('Configuration saved successfully');
  };

  const handleReset = () => {
    setSettings({
      refreshInterval: '5',
      alertThreshold: '80',
      autoSync: true,
      dataRetention: '30',
      mapProvider: 'osm'
    });
    toast.info('Configuration reset to defaults');
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Configuration</h2>
        <p className="text-muted-foreground">Manage system settings and preferences</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* General Settings */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>General Settings</CardTitle>
            <CardDescription>Configure basic system parameters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="refresh">Refresh Interval (seconds)</Label>
              <Input 
                id="refresh"
                type="number"
                value={settings.refreshInterval}
                onChange={(e) => setSettings({...settings, refreshInterval: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="threshold">Alert Threshold (%)</Label>
              <Input 
                id="threshold"
                type="number"
                value={settings.alertThreshold}
                onChange={(e) => setSettings({...settings, alertThreshold: e.target.value})}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="autosync">Auto Sync</Label>
              <Switch 
                id="autosync"
                checked={settings.autoSync}
                onCheckedChange={(checked) => setSettings({...settings, autoSync: checked})}
              />
            </div>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Data Management</CardTitle>
            <CardDescription>Configure data retention and storage</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="retention">Data Retention (days)</Label>
              <Input 
                id="retention"
                type="number"
                value={settings.dataRetention}
                onChange={(e) => setSettings({...settings, dataRetention: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="map">Map Provider</Label>
              <Select 
                value={settings.mapProvider}
                onValueChange={(value) => setSettings({...settings, mapProvider: value})}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="osm">OpenStreetMap</SelectItem>
                  <SelectItem value="mapbox">Mapbox</SelectItem>
                  <SelectItem value="google">Google Maps</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button onClick={handleSave} className="bg-primary hover:bg-primary-glow">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
        <Button onClick={handleReset} variant="outline">
          <RefreshCw className="w-4 h-4 mr-2" />
          Reset to Defaults
        </Button>
      </div>
    </div>
  );
}
