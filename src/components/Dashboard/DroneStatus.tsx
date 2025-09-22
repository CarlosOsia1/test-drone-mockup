import React from 'react';
import { 
  Plane, 
  Battery, 
  Radio, 
  MapPin, 
  Gauge,
  Activity
} from 'lucide-react';

interface Drone {
  id: string;
  name: string;
  status: 'active' | 'idle' | 'maintenance' | 'offline';
  battery: number;
  signal: number;
  altitude: number;
  speed: number;
  location: string;
  mission?: string;
}

export const DroneStatus: React.FC = () => {
  const drones: Drone[] = [
    {
      id: 'D001',
      name: 'Falcon-1',
      status: 'active',
      battery: 85,
      signal: 95,
      altitude: 120,
      speed: 45,
      location: 'Sector Alpha',
      mission: 'Reconocimiento Perimetral'
    },
    {
      id: 'D002',
      name: 'Eagle-2',
      status: 'active',
      battery: 67,
      signal: 88,
      altitude: 150,
      speed: 32,
      location: 'Sector Bravo',
      mission: 'Patrullaje Nocturno'
    },
    {
      id: 'D003',
      name: 'Hawk-3',
      status: 'idle',
      battery: 100,
      signal: 0,
      altitude: 0,
      speed: 0,
      location: 'Base Principal'
    },
    {
      id: 'D004',
      name: 'Condor-4',
      status: 'maintenance',
      battery: 45,
      signal: 0,
      altitude: 0,
      speed: 0,
      location: 'Hangar'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-400/20 border-green-400/30';
      case 'idle': return 'text-blue-400 bg-blue-400/20 border-blue-400/30';
      case 'maintenance': return 'text-yellow-400 bg-yellow-400/20 border-yellow-400/30';
      case 'offline': return 'text-red-400 bg-red-400/20 border-red-400/30';
      default: return 'text-slate-400 bg-slate-400/20 border-slate-400/30';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'En Vuelo';
      case 'idle': return 'En Espera';
      case 'maintenance': return 'Mantenimiento';
      case 'offline': return 'Desconectado';
      default: return 'Desconocido';
    }
  };

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white flex items-center">
          <Activity className="h-6 w-6 mr-3 text-blue-400" />
          Estado de Drones
        </h3>
        <div className="text-sm text-slate-400">
          {drones.filter(d => d.status === 'active').length} de {drones.length} activos
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {drones.map((drone) => (
          <div key={drone.id} className="bg-slate-700/50 rounded-lg p-4 border border-slate-600">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-slate-600 rounded-lg">
                  <Plane className="h-5 w-5 text-slate-300" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">{drone.name}</h4>
                  <p className="text-sm text-slate-400">{drone.id}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(drone.status)}`}>
                {getStatusText(drone.status)}
              </span>
            </div>

            {drone.mission && (
              <div className="mb-3 p-2 bg-blue-600/20 border border-blue-600/30 rounded-lg">
                <p className="text-sm text-blue-300 font-medium">{drone.mission}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center space-x-2">
                <Battery className="h-4 w-4 text-slate-400" />
                <span className="text-slate-300">Batería</span>
                <span className={`font-medium ${drone.battery > 70 ? 'text-green-400' : drone.battery > 30 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {drone.battery}%
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Radio className="h-4 w-4 text-slate-400" />
                <span className="text-slate-300">Señal</span>
                <span className={`font-medium ${drone.signal > 80 ? 'text-green-400' : drone.signal > 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {drone.signal}%
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Gauge className="h-4 w-4 text-slate-400" />
                <span className="text-slate-300">Altitud</span>
                <span className="text-white font-medium">{drone.altitude}m</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-slate-400" />
                <span className="text-slate-300">Ubicación</span>
                <span className="text-white font-medium truncate">{drone.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};