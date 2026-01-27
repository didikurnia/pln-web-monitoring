import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Switch } from '../components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Save, RefreshCw, Shield, Bell, Database, MapPin, Gauge, Zap } from 'lucide-react';
import { toast } from 'sonner';

export default function Configuration() {
  const [settings, setSettings] = useState({
    // General
    refreshInterval: '5',
    alertThreshold: '80',
    autoSync: true,
    dataRetention: '30',
    mapProvider: 'osm',
    // Monitoring
    voltageWarning: '380',
    voltageCritical: '400',
    frequencyMin: '49.5',
    frequencyMax: '50.5',
    loadWarning: '85',
    loadCritical: '95',
    temperatureWarning: '65',
    temperatureCritical: '80',
    // Alerts
    emailAlerts: true,
    smsAlerts: false,
    pushAlerts: true,
    alertSound: true,
    alertDelay: '0',
    escalationTime: '15',
    criticalOnly: false,
    // Security
    sessionTimeout: '30',
    twoFactorAuth: false,
    ipWhitelist: true,
    auditLog: true,
    passwordExpiry: '90',
    maxLoginAttempts: '5',
    // Display
    theme: 'dark',
    language: 'id',
    timezone: 'WIB',
    dateFormat: 'DD/MM/YYYY',
    compactMode: false,
    animationsEnabled: true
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
      mapProvider: 'osm',
      voltageWarning: '380',
      voltageCritical: '400',
      frequencyMin: '49.5',
      frequencyMax: '50.5',
      loadWarning: '85',
      loadCritical: '95',
      temperatureWarning: '65',
      temperatureCritical: '80',
      emailAlerts: true,
      smsAlerts: false,
      pushAlerts: true,
      alertSound: true,
      alertDelay: '0',
      escalationTime: '15',
      criticalOnly: false,
      sessionTimeout: '30',
      twoFactorAuth: false,
      ipWhitelist: true,
      auditLog: true,
      passwordExpiry: '90',
      maxLoginAttempts: '5',
      theme: 'dark',
      language: 'id',
      timezone: 'WIB',
      dateFormat: 'DD/MM/YYYY',
      compactMode: false,
      animationsEnabled: true
    });
    toast.info('Configuration reset to defaults');
  };

  return (
    <div className="h-full overflow-auto scrollbar-hidden p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Configuration</h2>
          <p className="text-muted-foreground">Manage system settings and preferences</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={handleReset} variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button onClick={handleSave} className="bg-primary hover:bg-primary-glow">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full max-w-2xl grid-cols-5">
          <TabsTrigger value="general" className="flex items-center gap-2">
            <Gauge className="w-4 h-4" />
            General
          </TabsTrigger>
          <TabsTrigger value="monitoring" className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Monitoring
          </TabsTrigger>
          <TabsTrigger value="alerts" className="flex items-center gap-2">
            <Bell className="w-4 h-4" />
            Alerts
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Security
          </TabsTrigger>
          <TabsTrigger value="display" className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Display
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">System Settings</CardTitle>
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
                  <div>
                    <Label htmlFor="autosync">Auto Sync</Label>
                    <p className="text-xs text-muted-foreground">Automatically sync data with server</p>
                  </div>
                  <Switch 
                    id="autosync"
                    checked={settings.autoSync}
                    onCheckedChange={(checked) => setSettings({...settings, autoSync: checked})}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="w-5 h-5 text-primary" />
                  Data Management
                </CardTitle>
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
        </TabsContent>

        {/* Monitoring Settings */}
        <TabsContent value="monitoring">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Voltage Thresholds</CardTitle>
                <CardDescription>Set voltage warning and critical levels (kV)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="voltageWarning">Warning Level (kV)</Label>
                  <Input 
                    id="voltageWarning"
                    type="number"
                    value={settings.voltageWarning}
                    onChange={(e) => setSettings({...settings, voltageWarning: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="voltageCritical">Critical Level (kV)</Label>
                  <Input 
                    id="voltageCritical"
                    type="number"
                    value={settings.voltageCritical}
                    onChange={(e) => setSettings({...settings, voltageCritical: e.target.value})}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Frequency Thresholds</CardTitle>
                <CardDescription>Set frequency operating range (Hz)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="frequencyMin">Minimum Frequency (Hz)</Label>
                  <Input 
                    id="frequencyMin"
                    type="number"
                    step="0.1"
                    value={settings.frequencyMin}
                    onChange={(e) => setSettings({...settings, frequencyMin: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="frequencyMax">Maximum Frequency (Hz)</Label>
                  <Input 
                    id="frequencyMax"
                    type="number"
                    step="0.1"
                    value={settings.frequencyMax}
                    onChange={(e) => setSettings({...settings, frequencyMax: e.target.value})}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Load Thresholds</CardTitle>
                <CardDescription>Set load warning and critical levels (%)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="loadWarning">Warning Level (%)</Label>
                  <Input 
                    id="loadWarning"
                    type="number"
                    value={settings.loadWarning}
                    onChange={(e) => setSettings({...settings, loadWarning: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="loadCritical">Critical Level (%)</Label>
                  <Input 
                    id="loadCritical"
                    type="number"
                    value={settings.loadCritical}
                    onChange={(e) => setSettings({...settings, loadCritical: e.target.value})}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Temperature Thresholds</CardTitle>
                <CardDescription>Set equipment temperature limits (°C)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="temperatureWarning">Warning Level (°C)</Label>
                  <Input 
                    id="temperatureWarning"
                    type="number"
                    value={settings.temperatureWarning}
                    onChange={(e) => setSettings({...settings, temperatureWarning: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="temperatureCritical">Critical Level (°C)</Label>
                  <Input 
                    id="temperatureCritical"
                    type="number"
                    value={settings.temperatureCritical}
                    onChange={(e) => setSettings({...settings, temperatureCritical: e.target.value})}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Alert Settings */}
        <TabsContent value="alerts">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Notification Channels</CardTitle>
                <CardDescription>Configure how you receive alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="emailAlerts">Email Alerts</Label>
                    <p className="text-xs text-muted-foreground">Receive alerts via email</p>
                  </div>
                  <Switch 
                    id="emailAlerts"
                    checked={settings.emailAlerts}
                    onCheckedChange={(checked) => setSettings({...settings, emailAlerts: checked})}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="smsAlerts">SMS Alerts</Label>
                    <p className="text-xs text-muted-foreground">Receive alerts via SMS</p>
                  </div>
                  <Switch 
                    id="smsAlerts"
                    checked={settings.smsAlerts}
                    onCheckedChange={(checked) => setSettings({...settings, smsAlerts: checked})}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="pushAlerts">Push Notifications</Label>
                    <p className="text-xs text-muted-foreground">Receive browser push notifications</p>
                  </div>
                  <Switch 
                    id="pushAlerts"
                    checked={settings.pushAlerts}
                    onCheckedChange={(checked) => setSettings({...settings, pushAlerts: checked})}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="alertSound">Alert Sound</Label>
                    <p className="text-xs text-muted-foreground">Play sound for alerts</p>
                  </div>
                  <Switch 
                    id="alertSound"
                    checked={settings.alertSound}
                    onCheckedChange={(checked) => setSettings({...settings, alertSound: checked})}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Alert Behavior</CardTitle>
                <CardDescription>Configure alert timing and escalation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="alertDelay">Alert Delay (seconds)</Label>
                  <Input 
                    id="alertDelay"
                    type="number"
                    value={settings.alertDelay}
                    onChange={(e) => setSettings({...settings, alertDelay: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="escalationTime">Escalation Time (minutes)</Label>
                  <Input 
                    id="escalationTime"
                    type="number"
                    value={settings.escalationTime}
                    onChange={(e) => setSettings({...settings, escalationTime: e.target.value})}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="criticalOnly">Critical Alerts Only</Label>
                    <p className="text-xs text-muted-foreground">Only receive critical level alerts</p>
                  </div>
                  <Switch 
                    id="criticalOnly"
                    checked={settings.criticalOnly}
                    onCheckedChange={(checked) => setSettings({...settings, criticalOnly: checked})}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Authentication</CardTitle>
                <CardDescription>Configure login and session settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                  <Input 
                    id="sessionTimeout"
                    type="number"
                    value={settings.sessionTimeout}
                    onChange={(e) => setSettings({...settings, sessionTimeout: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxLoginAttempts">Max Login Attempts</Label>
                  <Input 
                    id="maxLoginAttempts"
                    type="number"
                    value={settings.maxLoginAttempts}
                    onChange={(e) => setSettings({...settings, maxLoginAttempts: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="passwordExpiry">Password Expiry (days)</Label>
                  <Input 
                    id="passwordExpiry"
                    type="number"
                    value={settings.passwordExpiry}
                    onChange={(e) => setSettings({...settings, passwordExpiry: e.target.value})}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Security Features</CardTitle>
                <CardDescription>Enable additional security measures</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="twoFactorAuth">Two-Factor Authentication</Label>
                    <p className="text-xs text-muted-foreground">Require 2FA for all users</p>
                  </div>
                  <Switch 
                    id="twoFactorAuth"
                    checked={settings.twoFactorAuth}
                    onCheckedChange={(checked) => setSettings({...settings, twoFactorAuth: checked})}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="ipWhitelist">IP Whitelist</Label>
                    <p className="text-xs text-muted-foreground">Restrict access to allowed IPs</p>
                  </div>
                  <Switch 
                    id="ipWhitelist"
                    checked={settings.ipWhitelist}
                    onCheckedChange={(checked) => setSettings({...settings, ipWhitelist: checked})}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auditLog">Audit Logging</Label>
                    <p className="text-xs text-muted-foreground">Log all user actions</p>
                  </div>
                  <Switch 
                    id="auditLog"
                    checked={settings.auditLog}
                    onCheckedChange={(checked) => setSettings({...settings, auditLog: checked})}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Display Settings */}
        <TabsContent value="display">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Localization</CardTitle>
                <CardDescription>Configure language and regional settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="language">Language</Label>
                  <Select 
                    value={settings.language}
                    onValueChange={(value) => setSettings({...settings, language: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="id">Bahasa Indonesia</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select 
                    value={settings.timezone}
                    onValueChange={(value) => setSettings({...settings, timezone: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="WIB">WIB (UTC+7)</SelectItem>
                      <SelectItem value="WITA">WITA (UTC+8)</SelectItem>
                      <SelectItem value="WIT">WIT (UTC+9)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateFormat">Date Format</Label>
                  <Select 
                    value={settings.dateFormat}
                    onValueChange={(value) => setSettings({...settings, dateFormat: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Interface</CardTitle>
                <CardDescription>Configure UI preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="theme">Theme</Label>
                  <Select 
                    value={settings.theme}
                    onValueChange={(value) => setSettings({...settings, theme: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="compactMode">Compact Mode</Label>
                    <p className="text-xs text-muted-foreground">Use smaller UI elements</p>
                  </div>
                  <Switch 
                    id="compactMode"
                    checked={settings.compactMode}
                    onCheckedChange={(checked) => setSettings({...settings, compactMode: checked})}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="animationsEnabled">Animations</Label>
                    <p className="text-xs text-muted-foreground">Enable UI animations</p>
                  </div>
                  <Switch 
                    id="animationsEnabled"
                    checked={settings.animationsEnabled}
                    onCheckedChange={(checked) => setSettings({...settings, animationsEnabled: checked})}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
