import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Configuration from './pages/Configuration';
import Device from './pages/Device';
import User from './pages/User';
import Event from './pages/Event';
import Alarm from './pages/Alarm';
import Notification from './pages/Notification';
import Login from './pages/Login';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [activeView, setActiveView] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Check if user is already logged in (from localStorage)
  useEffect(() => {
    const savedUser = localStorage.getItem('pln_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (userData) => {
    setCurrentUser(userData);
    setIsAuthenticated(true);
    
    if (userData.rememberMe) {
      localStorage.setItem('pln_user', JSON.stringify(userData));
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('pln_user');
    setActiveView('dashboard');
  };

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

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return (
      <>
        <Login onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  // Show dashboard if authenticated
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        onLogout={handleLogout}
      />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header currentUser={currentUser} />
        <main className="flex-1 overflow-auto scrollbar-thin">
          {renderView()}
        </main>
      </div>
      <Toaster />
    </div>
  );
}
