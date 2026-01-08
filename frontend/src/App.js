import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Configuration from './pages/Configuration';
import Device from './pages/Device';
import User from './pages/User';
import Event from './pages/Event';
import Alarm from './pages/Alarm';
import Notification from './pages/Notification';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'configuration':
        return <Configuration />;
      case 'device':
        return <Device />;
      case 'user':
        return <User />;
      case 'event':
        return <Event />;
      case 'alarm':
        return <Alarm />;
      case 'notification':
        return <Notification />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto scrollbar-thin">
          {renderView()}
        </main>
      </div>
      <Toaster />
    </div>
  );
}
