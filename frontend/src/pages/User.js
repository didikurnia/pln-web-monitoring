import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Search, UserPlus, Mail, Phone, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export default function User() {
  const [searchQuery, setSearchQuery] = useState('');

  const users = [
    { id: 1, name: 'Julio Martinez', email: 'julio@pln.co.id', role: 'Engineer', phone: '+62 812-3456-7890', status: 'active', region: 'JAKBAR' },
    { id: 2, name: 'Sarah Anderson', email: 'sarah@pln.co.id', role: 'Manager', phone: '+62 813-4567-8901', status: 'active', region: 'JABAR' },
    { id: 3, name: 'Ahmad Hidayat', email: 'ahmad@pln.co.id', role: 'Technician', phone: '+62 814-5678-9012', status: 'active', region: 'JATENG' },
    { id: 4, name: 'Lisa Chen', email: 'lisa@pln.co.id', role: 'Operator', phone: '+62 815-6789-0123', status: 'inactive', region: 'JATIM' },
    { id: 5, name: 'Budi Santoso', email: 'budi@pln.co.id', role: 'Engineer', phone: '+62 816-7890-1234', status: 'active', region: 'BALI' },
  ];

  const getRoleColor = (role) => {
    const colors = {
      Engineer: 'bg-primary/20 text-primary',
      Manager: 'bg-success/20 text-success',
      Technician: 'bg-warning/20 text-warning',
      Operator: 'bg-chart-4/20 text-chart-4'
    };
    return colors[role] || 'bg-muted text-muted-foreground';
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const handleDelete = (user) => {
    toast.error(`User "${user.name}" removed`);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">User Management</h2>
          <p className="text-muted-foreground">Manage system users and permissions</p>
        </div>
        <Button className="bg-primary hover:bg-primary-glow">
          <UserPlus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="Search users..." 
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="bg-card-elevated border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">48</div>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">43</div>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Engineers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">18</div>
          </CardContent>
        </Card>
        <Card className="bg-card-elevated border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Managers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">8</div>
          </CardContent>
        </Card>
      </div>

      {/* User Table */}
      <Card className="bg-card border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Region</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="w-9 h-9">
                      <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{user.name}</div>
                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {user.email}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={`${getRoleColor(user.role)} border-0`}>
                    {user.role}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    {user.phone}
                  </div>
                </TableCell>
                <TableCell className="font-medium text-primary">{user.region}</TableCell>
                <TableCell>
                  <Badge className={`status-badge ${user.status === 'active' ? 'success' : 'bg-muted text-muted-foreground'}`}>
                    {user.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex gap-2 justify-end">
                    <Button size="sm" variant="ghost">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => handleDelete(user)}>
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
