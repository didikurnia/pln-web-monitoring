import React from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  HardDrive, 
  Users, 
  Activity, 
  Bell, 
  AlertTriangle,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function Sidebar({ activeView, setActiveView, collapsed, setCollapsed, onLogout }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, section: null },
    { id: 'configuration', label: 'Configuration', icon: Settings, section: 'MANAGEMENT' },
    { id: 'device', label: 'Device', icon: HardDrive, section: null },
    { id: 'user', label: 'User', icon: Users, section: null },
    { id: 'event', label: 'Event', icon: Activity, section: 'REPORT' },
    { id: 'alarm', label: 'Alarm', icon: AlertTriangle, section: null },
    { id: 'notification', label: 'Notification', icon: Bell, section: null },
  ];

  let currentSection = null;

  return (
    <aside className="flex flex-col bg-sidebar border-r border-border relative" style={{ width: collapsed ? '80px' : '240px', transition: 'width 0.3s ease' }}>
      {/* Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 z-50 w-6 h-6 bg-card-elevated border border-border rounded-full flex items-center justify-center hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all shadow-lg"
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </button>

      {/* Logo */}
      <div className="flex items-center gap-3 p-6 border-b border-border">
        <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
          <img 
            src="https://customer-assets.emergentagent.com/job_b5a5c34d-2c0e-40f7-ac95-2483b31b4bae/artifacts/y0tmy44u_Logo_Only_PLN.png"
            alt="PLN Logo"
            className="w-full h-full object-contain"
          />
        </div>
        {!collapsed && (
          <span className="text-xl font-bold text-primary whitespace-nowrap">PLN</span>
        )}
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">
        {menuItems.map((item) => {
          const showSection = item.section && item.section !== currentSection;
          if (showSection) {
            currentSection = item.section;
          }

          return (
            <React.Fragment key={item.id}>
              {showSection && !collapsed && (
                <div className="px-4 pt-4 pb-2">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {item.section}
                  </span>
                </div>
              )}
              {showSection && collapsed && (
                <div className="w-full h-px bg-border my-2"></div>
              )}
              <button
                onClick={() => setActiveView(item.id)}
                className={`sidebar-item w-full ${activeView === item.id ? 'active' : ''} ${collapsed ? 'justify-center' : ''}`}
                title={collapsed ? item.label : ''}
              >
                <item.icon className={`w-5 h-5 flex-shrink-0 ${activeView === item.id ? 'text-primary' : 'text-muted-foreground'}`} />
                {!collapsed && (
                  <span className={`text-sm font-medium whitespace-nowrap ${activeView === item.id ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {item.label}
                  </span>
                )}
              </button>
            </React.Fragment>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-border">
        <button 
          onClick={onLogout}
          className={`sidebar-item w-full hover:bg-danger/10 hover:text-danger transition-colors ${collapsed ? 'justify-center' : ''}`}
          title={collapsed ? 'Logout' : ''}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && (
            <span className="text-sm font-medium whitespace-nowrap">Logout</span>
          )}
        </button>
      </div>

      {/* Copyright */}
      {!collapsed && (
        <div className="px-4 py-3 text-xs text-muted-foreground text-center border-t border-border">
          Copyright 2026 by PLN
        </div>
      )}
    </aside>
  );
}
