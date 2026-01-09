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
import RegionOverview from './pages/RegionOverview';
import Login from './pages/Login';
import { Toaster } from './components/ui/sonner';
import { ThemeProvider } from './components/ThemeProvider';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Check if user is already logged in (from localStorage)
  React.useEffect(() => {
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
    setSelectedRegion(null);
  };

  const handleRegionClick = (region) => {
    setSelectedRegion(region);
    setActiveView('region-overview');
  };

  const handleBackToDashboard = () => {
    setSelectedRegion(null);
    setActiveView('dashboard');
  };

  const renderView = () => {
    if (activeView === 'region-overview' && selectedRegion) {
      return <RegionOverview region={selectedRegion} onBack={handleBackToDashboard} />;
    }

    switch (activeView) {
      case 'dashboard':
        return <Dashboard onRegionClick={handleRegionClick} />;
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
        return <Dashboard onRegionClick={handleRegionClick} />;
    }
  };

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return (
      <ThemeProvider defaultTheme="dark">
        <Login onLogin={handleLogin} />
        <Toaster />
      </ThemeProvider>
    );
  }

  // Show dashboard if authenticated
  return (
    <ThemeProvider defaultTheme="dark">
      <div className="flex h-screen overflow-hidden bg-background">
        <Sidebar 
          activeView={activeView === 'region-overview' ? 'dashboard' : activeView}
          setActiveView={setActiveView}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
          onLogout={handleLogout}
        />
        <div className="flex flex-col flex-1 overflow-hidden">
          <Header currentUser={currentUser} />
          <main className="flex-1 overflow-hidden">
            {renderView()}
          </main>
        </div>
        <Toaster />
      </div>
    </ThemeProvider>
  );
}
