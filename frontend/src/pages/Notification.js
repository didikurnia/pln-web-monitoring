import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Search, Bell, Mail, MessageSquare, Settings, Trash2, Check } from 'lucide-react';
import { toast } from 'sonner';

export default function Notification() {
  const [searchQuery, setSearchQuery] = useState('');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);

  const notifications = [
    { id: 1, type: 'system', title: 'System Update Available', message: 'A new version of the monitoring system is ready to install', time: '5 min ago', read: false },
    { id: 2, type: 'alarm', title: 'Critical Alarm Triggered', message: 'Generator 1 load exceeded safety threshold', time: '12 min ago', read: false },
    { id: 3, type: 'user', title: 'New User Added', message: 'Ahmad Hidayat has been added to the system', time: '1 hour ago', read: true },
    { id: 4, type: 'device', title: 'Device Connected', message: 'Transformer A-12 is now online', time: '2 hours ago', read: true },
    { id: 5, type: 'report', title: 'Daily Report Generated', message: 'Daily performance report is ready for review', time: '3 hours ago', read: true },
    { id: 6, type: 'system', title: 'Maintenance Scheduled', message: 'System maintenance scheduled for tonight 2AM', time: '4 hours ago', read: false },
    { id: 7, type: 'alarm', title: 'Temperature Warning', message: 'Equipment temperature reached warning level', time: '5 hours ago', read: true },
    { id: 8, type: 'user', title: 'Password Changed', message: 'User JKT-OPS-001 changed their password', time: '6 hours ago', read: true },
    { id: 9, type: 'device', title: 'Device Offline', message: 'Monitoring station 5 went offline', time: '7 hours ago', read: false },
    { id: 10, type: 'report', title: 'Weekly Report Ready', message: 'Weekly system analysis report generated', time: '8 hours ago', read: true },
    { id: 11, type: 'system', title: 'Backup Completed', message: 'Database backup completed successfully', time: '9 hours ago', read: true },
    { id: 12, type: 'alarm', title: 'Voltage Fluctuation', message: 'Unstable voltage detected in sector B', time: '10 hours ago', read: false },
  ];

  const getNotificationIcon = (type) => {
    const icons = {
      system: <Settings className="w-4 h-4" />,
      alarm: <Bell className="w-4 h-4" />,
      user: <MessageSquare className="w-4 h-4" />,
      device: <Bell className="w-4 h-4" />,
      report: <Mail className="w-4 h-4" />
    };
    return icons[type] || icons.system;
  };

  const getNotificationColor = (type) => {
    const colors = {
      system: 'bg-primary/20 text-primary',
      alarm: 'bg-danger/20 text-danger',
      user: 'bg-success/20 text-success',
      device: 'bg-warning/20 text-warning',
      report: 'bg-chart-4/20 text-chart-4'
    };
    return colors[type] || colors.system;
  };

  const handleMarkAsRead = (notification) => {
    toast.success(`Notification marked as read`);
  };

  const handleDelete = (notification) => {
    toast.error(`Notification deleted`);
  };

  const handleSaveSettings = () => {
    toast.success('Notification settings saved');
  };

  return (
    <div className="h-full overflow-auto scrollbar-hidden p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-foreground">Notifications</h2>
          <p className="text-sm text-muted-foreground">Manage your notifications and preferences</p>
        </div>
        <Button variant="outline" size="sm">
          <Check className="w-4 h-4 mr-2" />
          Mark All Read
        </Button>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList className="grid w-full max-w-sm grid-cols-3">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unread">Unread</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search notifications..." 
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3">
            <Card className="bg-card-elevated border-border">
              <CardContent className="p-3">
                <p className="text-xs font-medium text-muted-foreground mb-1">Total</p>
                <p className="text-2xl font-bold text-foreground">248</p>
              </CardContent>
            </Card>
            <Card className="bg-card-elevated border-border">
              <CardContent className="p-3">
                <p className="text-xs font-medium text-muted-foreground mb-1">Unread</p>
                <p className="text-2xl font-bold text-danger">12</p>
              </CardContent>
            </Card>
            <Card className="bg-card-elevated border-border">
              <CardContent className="p-3">
                <p className="text-xs font-medium text-muted-foreground mb-1">Today</p>
                <p className="text-2xl font-bold text-primary">34</p>
              </CardContent>
            </Card>
          </div>

          {/* Notification List */}
          <div className="space-y-2">
            {notifications.map((notification) => (
              <Card key={notification.id} className={`bg-card hover:shadow-md transition-shadow ${!notification.read ? 'border-l-4 border-l-primary' : ''}`}>
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-lg ${getNotificationColor(notification.type)}`}>
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className="text-sm font-semibold text-foreground truncate">{notification.title}</h3>
                        {!notification.read && (
                          <Badge className="bg-primary/20 text-primary border-0 text-xs">New</Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{notification.message}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs text-muted-foreground whitespace-nowrap">{notification.time}</span>
                      {!notification.read && (
                        <Button size="sm" variant="ghost" onClick={() => handleMarkAsRead(notification)} className="h-6 w-6 p-0">
                          <Check className="w-3 h-3" />
                        </Button>
                      )}
                      <Button size="sm" variant="ghost" onClick={() => handleDelete(notification)} className="h-6 w-6 p-0">
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="unread" className="space-y-2">
          {notifications.filter(n => !n.read).map((notification) => (
            <Card key={notification.id} className="bg-card border-l-4 border-l-primary hover:shadow-md transition-shadow">
              <CardContent className="p-3">
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-lg ${getNotificationColor(notification.type)}`}>
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="text-sm font-semibold text-foreground truncate">{notification.title}</h3>
                      <Badge className="bg-primary/20 text-primary border-0 text-xs">New</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{notification.message}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{notification.time}</span>
                    <Button size="sm" variant="ghost" onClick={() => handleMarkAsRead(notification)} className="h-6 w-6 p-0">
                      <Check className="w-3 h-3" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => handleDelete(notification)} className="h-6 w-6 p-0">
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="settings">
          <Card className="bg-card border-border">
            <CardHeader className="py-4 px-5">
              <CardTitle className="text-base">Notification Preferences</CardTitle>
              <CardDescription className="text-sm">Choose how you want to receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="px-5 pb-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="email" className="text-sm">Email Notifications</Label>
                  <p className="text-xs text-muted-foreground">Receive notifications via email</p>
                </div>
                <Switch 
                  id="email"
                  checked={emailNotifications}
                  onCheckedChange={setEmailNotifications}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="sms" className="text-sm">SMS Notifications</Label>
                  <p className="text-xs text-muted-foreground">Receive notifications via SMS</p>
                </div>
                <Switch 
                  id="sms"
                  checked={smsNotifications}
                  onCheckedChange={setSmsNotifications}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="push" className="text-sm">Push Notifications</Label>
                  <p className="text-xs text-muted-foreground">Receive push notifications in browser</p>
                </div>
                <Switch 
                  id="push"
                  checked={pushNotifications}
                  onCheckedChange={setPushNotifications}
                />
              </div>
              <Button onClick={handleSaveSettings} className="bg-primary hover:bg-primary-glow">
                Save Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
