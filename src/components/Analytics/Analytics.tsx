import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Target,
  Calendar,
  Download,
  Plane,
  Wrench
} from 'lucide-react';

export const Analytics: React.FC = () => {
  const stats = {
    totalFlights: 487,
    flightHours: 1248.5,
    missionSuccess: 96.2,
    avgFlightTime: 2.56,
    activeDrones: 3,
    completedMissions: 145
  };

  const recentFlights = [
    { date: '2024-01-15', flights: 12, hours: 28.5 },
    { date: '2024-01-14', flights: 8, hours: 19.2 },
    { date: '2024-01-13', flights: 15, hours: 32.1 },
    { date: '2024-01-12', flights: 10, hours: 24.8 },
    { date: '2024-01-11', flights: 6, hours: 14.3 },
  ];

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

  const StatCard: React.FC<{
    icon: React.ElementType;
    title: string;
    value: string | number;
    unit?: string;
    trend?: number;
  }> = ({ icon: Icon, title, value, unit, trend }) => (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-slate-700 rounded-lg">
          <Icon className="h-6 w-6 text-blue-400" />
        </div>
        {trend && (
          <div className={`flex items-center space-x-1 text-sm ${
            trend > 0 ? 'text-green-400' : 'text-red-400'
          }`}>
            <TrendingUp className="h-4 w-4" />
            <span>{trend > 0 ? '+' : ''}{trend}%</span>
          </div>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-white">{value}{unit}</p>
        <p className="text-sm text-slate-400">{title}</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-white flex items-center">
            <BarChart3 className="h-7 w-7 mr-3 text-blue-400" />
            Análisis y Reportes
          </h3>
          <div className="flex items-center space-x-3">
            <select className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm">
              <option>Últimos 7 días</option>
              <option>Últimos 30 días</option>
              <option>Último trimestre</option>
            </select>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Exportar</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          icon={Target}
          title="Total de Vuelos"
          value={stats.totalFlights}
          trend={5.2}
        />
        <StatCard
          icon={Clock}
          title="Horas de Vuelo"
          value={stats.flightHours}
          unit="h"
          trend={8.1}
        />
        <StatCard
          icon={TrendingUp}
          title="Éxito de Misiones"
          value={stats.missionSuccess}
          unit="%"
          trend={2.3}
        />
        <StatCard
          icon={Calendar}
          title="Tiempo Promedio"
          value={stats.avgFlightTime}
          unit="h"
        />
        <StatCard
          icon={Plane}
          title="Drones Activos"
          value={stats.activeDrones}
        />
        <StatCard
          icon={Target}
          title="Misiones Completadas"
          value={stats.completedMissions}
          trend={12.8}
        />
      </div>

      {/* Flight Activity Chart */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <h4 className="text-lg font-semibold text-white mb-6">Actividad de Vuelos Recientes</h4>
        
        <div className="space-y-4">
          {recentFlights.map((day, index) => (
            <div key={day.date} className="flex items-center space-x-4">
              <div className="w-20 text-sm text-slate-400">
                {new Date(day.date).toLocaleDateString('es-CO', { 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </div>
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-300">{day.flights} vuelos</span>
                  <span className="text-slate-400">{day.hours}h</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${(day.flights / 15) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h4 className="text-lg font-semibold text-white mb-6">Rendimiento por Drone</h4>
          
          <div className="space-y-4">
            {drones.map((drone) => (
              <div key={drone.id} className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    drone.status === 'active' ? 'bg-green-400' :
                    drone.status === 'idle' ? 'bg-blue-400' :
                    drone.status === 'maintenance' ? 'bg-yellow-400' : 'bg-red-400'
                  }`}></div>
                  <span className="text-white font-medium">{drone.name}</span>
                </div>
                <div className="text-right">
                  <p className="text-white font-medium">{drone.totalFlights} vuelos</p>
                  <p className="text-sm text-slate-400">{drone.flightTime}h total</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h4 className="text-lg font-semibold text-white mb-6">Próximos Mantenimientos</h4>
          
          <div className="space-y-4">
            {drones
              .sort((a, b) => new Date(a.nextMaintenance).getTime() - new Date(b.nextMaintenance).getTime())
              .map((drone) => {
                const daysUntil = Math.ceil(
                  (new Date(drone.nextMaintenance).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                );
                
                return (
                  <div key={drone.id} className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Wrench className="h-4 w-4 text-slate-400" />
                      <span className="text-white font-medium">{drone.name}</span>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${
                        daysUntil <= 3 ? 'text-red-400' :
                        daysUntil <= 7 ? 'text-yellow-400' : 'text-green-400'
                      }`}>
                        {daysUntil} días
                      </p>
                      <p className="text-xs text-slate-400">{drone.nextMaintenance}</p>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
};