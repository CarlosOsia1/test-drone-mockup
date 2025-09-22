import React from 'react';
import { 
  Gauge, 
  Navigation, 
  Wind, 
  Thermometer,
  Zap,
  Compass
} from 'lucide-react';

export const TelemetryPanel: React.FC = () => {
  const telemetryData = {
    altitude: 125,
    speed: 42,
    heading: 185,
    temperature: 18,
    voltage: 24.6,
    windSpeed: 12,
    coordinates: {
      lat: 6.2442,
      lng: -75.5812
    }
  };

  const MetricCard: React.FC<{
    icon: React.ElementType;
    label: string;
    value: string | number;
    unit: string;
    status?: 'normal' | 'warning' | 'critical';
  }> = ({ icon: Icon, label, value, unit, status = 'normal' }) => {
    const getStatusColor = () => {
      switch (status) {
        case 'warning': return 'text-yellow-400';
        case 'critical': return 'text-red-400';
        default: return 'text-green-400';
      }
    };

    return (
      <div className="bg-slate-700/50 rounded-lg p-4 border border-slate-600">
        <div className="flex items-center justify-between mb-2">
          <Icon className="h-5 w-5 text-slate-400" />
          <span className={`text-sm font-medium ${getStatusColor()}`}>●</span>
        </div>
        <p className="text-2xl font-bold text-white">{value}</p>
        <p className="text-sm text-slate-400">{label}</p>
        <p className="text-xs text-slate-500">{unit}</p>
      </div>
    );
  };

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
        <Gauge className="h-6 w-6 mr-3 text-blue-400" />
        Telemetría en Tiempo Real
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <MetricCard
          icon={Gauge}
          label="Altitud"
          value={telemetryData.altitude}
          unit="metros"
          status="normal"
        />
        <MetricCard
          icon={Navigation}
          label="Velocidad"
          value={telemetryData.speed}
          unit="km/h"
          status="normal"
        />
        <MetricCard
          icon={Compass}
          label="Rumbo"
          value={telemetryData.heading}
          unit="grados"
          status="normal"
        />
        <MetricCard
          icon={Thermometer}
          label="Temperatura"
          value={telemetryData.temperature}
          unit="°C"
          status="normal"
        />
        <MetricCard
          icon={Zap}
          label="Voltaje"
          value={telemetryData.voltage}
          unit="V"
          status="warning"
        />
        <MetricCard
          icon={Wind}
          label="Viento"
          value={telemetryData.windSpeed}
          unit="km/h"
          status="normal"
        />
      </div>

      <div className="bg-slate-700/30 rounded-lg p-4 border border-slate-600">
        <h4 className="text-sm font-medium text-slate-300 mb-2">Coordenadas GPS</h4>
        <div className="font-mono text-white">
          <p>Lat: {telemetryData.coordinates.lat.toFixed(6)}°</p>
          <p>Lng: {telemetryData.coordinates.lng.toFixed(6)}°</p>
        </div>
      </div>
    </div>
  );
};