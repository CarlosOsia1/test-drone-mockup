import React from 'react';
import { DroneStatus } from './DroneStatus';
import { TelemetryPanel } from './TelemetryPanel';
import { MissionOverview } from './MissionOverview';
import { QuickActions } from './QuickActions';
import { AlertsPanel } from './AlertsPanel';
import { WeatherWidget } from './WeatherWidget';

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DroneStatus />
        </div>
        <div>
          <QuickActions />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <TelemetryPanel />
        <MissionOverview />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AlertsPanel />
        <WeatherWidget />
      </div>
    </div>
  );
};