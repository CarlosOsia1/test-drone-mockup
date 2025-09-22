import React, { useState } from 'react';
import { Layout } from './components/Layout/Layout';
import { Dashboard } from './components/Dashboard/Dashboard';
import { DroneMap } from './components/Map/DroneMap';
import { MissionPanel } from './components/Mission/MissionPanel';
import { DroneManagement } from './components/Drones/DroneManagement';
import { Analytics } from './components/Analytics/Analytics';
import { Settings } from './components/Settings/Settings';

export type ViewType = 'dashboard' | 'map' | 'missions' | 'drones' | 'analytics' | 'settings';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'map':
        return <DroneMap />;
      case 'missions':
        return <MissionPanel />;
      case 'drones':
        return <DroneManagement />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentView={currentView} onViewChange={setCurrentView}>
      {renderView()}
    </Layout>
  );
}

export default App;