import React from 'react';
import { 
  Target, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  TrendingUp
} from 'lucide-react';

interface Mission {
  id: string;
  name: string;
  status: 'active' | 'completed' | 'pending' | 'failed';
  progress: number;
  drone: string;
  startTime: string;
  estimatedCompletion: string;
}

export const MissionOverview: React.FC = () => {
  const missions: Mission[] = [
    {
      id: 'M001',
      name: 'Reconocimiento Perimetral',
      status: 'active',
      progress: 65,
      drone: 'Falcon-1',
      startTime: '14:30',
      estimatedCompletion: '16:15'
    },
    {
      id: 'M002',
      name: 'Patrullaje Nocturno',
      status: 'active',
      progress: 40,
      drone: 'Eagle-2',
      startTime: '15:00',
      estimatedCompletion: '17:30'
    },
    {
      id: 'M003',
      name: 'Inspección de Infraestructura',
      status: 'pending',
      progress: 0,
      drone: 'Hawk-3',
      startTime: '16:30',
      estimatedCompletion: '18:00'
    },
    {
      id: 'M004',
      name: 'Mapeo de Área',
      status: 'completed',
      progress: 100,
      drone: 'Condor-4',
      startTime: '12:00',
      estimatedCompletion: '14:00'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-blue-400';
      case 'completed': return 'text-green-400';
      case 'pending': return 'text-yellow-400';
      case 'failed': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return TrendingUp;
      case 'completed': return CheckCircle;
      case 'pending': return Clock;
      case 'failed': return AlertCircle;
      default: return Clock;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'En Curso';
      case 'completed': return 'Completada';
      case 'pending': return 'Pendiente';
      case 'failed': return 'Fallida';
      default: return 'Desconocido';
    }
  };

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
        <Target className="h-6 w-6 mr-3 text-blue-400" />
        Resumen de Misiones
      </h3>

      <div className="space-y-4">
        {missions.map((mission) => {
          const StatusIcon = getStatusIcon(mission.status);
          
          return (
            <div key={mission.id} className="bg-slate-700/50 rounded-lg p-4 border border-slate-600">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-white">{mission.name}</h4>
                  <p className="text-sm text-slate-400">{mission.id} • {mission.drone}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <StatusIcon className={`h-5 w-5 ${getStatusColor(mission.status)}`} />
                  <span className={`text-sm font-medium ${getStatusColor(mission.status)}`}>
                    {getStatusText(mission.status)}
                  </span>
                </div>
              </div>

              {mission.status === 'active' && (
                <div className="mb-3">
                  <div className="flex justify-between text-sm text-slate-400 mb-1">
                    <span>Progreso</span>
                    <span>{mission.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${mission.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              <div className="flex justify-between text-sm">
                <div className="text-slate-400">
                  <span>Inicio: </span>
                  <span className="text-white">{mission.startTime}</span>
                </div>
                <div className="text-slate-400">
                  <span>ETC: </span>
                  <span className="text-white">{mission.estimatedCompletion}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};