import React, { useState } from 'react';
import { 
  Plane, 
  Plus, 
  Settings, 
  Battery, 
  Radio, 
  Wrench,
  PlayCircle,
  PauseCircle,
  MoreVertical
} from 'lucide-react';

interface Drone {
  id: string;
  name: string;
  model: string;
  serialNumber: string;
  status: 'active' | 'idle' | 'maintenance' | 'offline';
  battery: number;
  flightTime: number;
  totalFlights: number;
  lastMaintenance: string;
  nextMaintenance: string;
}

export const DroneManagement: React.FC = () => {
  const [drones] = useState<Drone[]>([
    {
      id: 'D001',
      name: 'Falcon-1',
      model: 'DJI Matrice 300 RTK',
      serialNumber: 'SN001234567',
      status: 'active',
      battery: 85,
      flightTime: 145.5,
      totalFlights: 89,
      lastMaintenance: '2024-01-10',
      nextMaintenance: '2024-01-25'
    },
    {
      id: 'D002',
      name: 'Eagle-2',
      model: 'DJI Matrice 300 RTK',
      serialNumber: 'SN001234568',
      status: 'active',
      battery: 67,
      flightTime: 98.2,
      totalFlights: 67,
      lastMaintenance: '2024-01-08',
      nextMaintenance: '2024-01-23'
    },
    {
      id: 'D003',
      name: 'Hawk-3',
      model: 'DJI Matrice 300 RTK',
      serialNumber: 'SN001234569',
      status: 'idle',
      battery: 100,
      flightTime: 203.8,
      totalFlights: 134,
      lastMaintenance: '2024-01-12',
      nextMaintenance: '2024-01-27'
    },
    {
      id: 'D004',
      name: 'Condor-4',
      model: 'DJI Matrice 300 RTK',
      serialNumber: 'SN001234570',
      status: 'maintenance',
      battery: 45,
      flightTime: 67.3,
      totalFlights: 45,
      lastMaintenance: '2024-01-15',
      nextMaintenance: '2024-01-30'
    }
  ]);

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
      case 'idle': return 'Disponible';
      case 'maintenance': return 'Mantenimiento';
      case 'offline': return 'Desconectado';
      default: return 'Desconocido';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-white flex items-center">
            <Plane className="h-7 w-7 mr-3 text-blue-400" />
            Gestión de Drones
          </h3>
          <div className="flex items-center space-x-3">
            <div className="text-sm text-slate-400">
              {drones.filter(d => d.status === 'active').length} activos • 
              {drones.filter(d => d.status === 'idle').length} disponibles • 
              {drones.filter(d => d.status === 'maintenance').length} en mantenimiento
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Registrar Drone</span>
            </button>
          </div>
        </div>
      </div>

      {/* Drones Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {drones.map((drone) => (
          <div key={drone.id} className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-slate-700 rounded-lg">
                  <Plane className="h-6 w-6 text-slate-300" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white">{drone.name}</h4>
                  <p className="text-sm text-slate-400">{drone.model}</p>
                  <p className="text-xs text-slate-500">{drone.serialNumber}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(drone.status)}`}>
                  {getStatusText(drone.status)}
                </span>
                <button className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
                  <MoreVertical className="h-4 w-4 text-slate-300" />
                </button>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-slate-700/50 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <Battery className="h-4 w-4 text-slate-400" />
                  <span className="text-sm text-slate-400">Batería</span>
                </div>
                <p className={`text-lg font-bold ${
                  drone.battery > 70 ? 'text-green-400' : 
                  drone.battery > 30 ? 'text-yellow-400' : 'text-red-400'
                }`}>
                  {drone.battery}%
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <Radio className="h-4 w-4 text-slate-400" />
                  <span className="text-sm text-slate-400">Vuelos</span>
                </div>
                <p className="text-lg font-bold text-white">{drone.totalFlights}</p>
              </div>
            </div>

            {/* Flight Time */}
            <div className="mb-4">
              <div className="flex justify-between text-sm text-slate-400 mb-1">
                <span>Tiempo de vuelo total</span>
                <span>{drone.flightTime}h</span>
              </div>
            </div>

            {/* Maintenance Info */}
            <div className="bg-slate-700/30 rounded-lg p-3 mb-4">
              <div className="flex items-center space-x-2 mb-2">
                <Wrench className="h-4 w-4 text-slate-400" />
                <span className="text-sm font-medium text-slate-300">Mantenimiento</span>
              </div>
              <div className="text-xs text-slate-400 space-y-1">
                <p>Último: {drone.lastMaintenance}</p>
                <p>Próximo: {drone.nextMaintenance}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              {drone.status === 'idle' && (
                <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-3 rounded-lg transition-colors flex items-center justify-center space-x-1">
                  <PlayCircle className="h-4 w-4" />
                  <span className="text-sm">Activar</span>
                </button>
              )}
              
              {drone.status === 'active' && (
                <button className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white py-2 px-3 rounded-lg transition-colors flex items-center justify-center space-x-1">
                  <PauseCircle className="h-4 w-4" />
                  <span className="text-sm">Pausar</span>
                </button>
              )}
              
              <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg transition-colors flex items-center space-x-1">
                <Settings className="h-4 w-4" />
                <span className="text-sm">Configurar</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};