# PLN Real-Time Monitoring Dashboard - PRD

## Original Problem Statement
Build a web dashboard for PLN (Indonesian electricity company) featuring an interactive map of Java-Bali area with real-time monitoring capabilities. The dashboard should include:
- Interactive Leaflet map with region overlays
- Collapsible sidebar navigation
- Authentication flow
- Region-specific detail pages with charts
- Light/Dark theme support
- Compact data tables for events, alarms, notifications

## Tech Stack
- **Frontend**: React 
- **Routing**: React Router
- **Styling**: Tailwind CSS
- **Mapping**: Leaflet + react-leaflet
- **Charts**: Recharts
- **State**: React Hooks (useState, useEffect, useContext)

## Core Features

### Implemented ✅
1. **Login Page** - PLN branded login with mocked auth
2. **Dashboard** - Main view with interactive map and metrics cards
3. **Interactive Map** - Leaflet map with 5 UP2B regions:
   - UP2B JAKBAN (Jakarta & Banten)
   - UP2B JABAR (West Java)
   - UP2B JATENG (Central Java)
   - UP2B JATIM (East Java)
   - UP2B BALI
4. **Region Overview Page** - Detailed view with 4 charts:
   - Frequency Chart
   - Load Chart
   - Power Generation Chart
   - Current Chart
5. **Collapsible Sidebar** - Navigation with expand/collapse
6. **Theme Switcher** - Light/Dark/System modes
7. **Event Log Page** - Compact row display
8. **Alarm Management Page** - Compact row display
9. **Notification Page** - Compact row display
10. **Real-time Clock** - With timezone display

### Latest Updates (Jan 9, 2026)
- Region Overview page updated to use UP2B naming convention
- Made Region Overview design more compact:
  - Smaller header with compact Back button
  - Reduced metric card sizes (icons, text, padding)
  - Chart heights reduced from 280px to 160px
  - Tighter spacing throughout
  - All 4 charts visible without excessive scrolling

## File Structure
```
/app/frontend/src/
├── App.js
├── index.css
├── assets/Logo_Only_PLN.png
├── components/
│   ├── Header.js
│   ├── IndonesiaMap.js
│   ├── MetricCard.js
│   ├── Sidebar.js
│   └── ThemeProvider.js
└── pages/
    ├── Dashboard.js
    ├── Login.js
    ├── RegionOverview.js
    ├── Alarm.js
    ├── Event.js
    └── Notification.js
```

## Data Status
⚠️ **ALL DATA IS MOCKED** - No backend connected

## Future Considerations
- Nuxt 4 conversion (user mentioned for later)
- Backend integration with real data
- Real-time data streaming
- Additional dashboard features
