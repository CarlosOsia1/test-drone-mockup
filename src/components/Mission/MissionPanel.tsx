import React, { useState } from 'react';
import { 
  Target, 
  Plus, 
  Play, 
  Pause, 
  Square, 
  Edit,
  Trash2,
  Upload,
  Download,
  FileText
} from 'lucide-react';

interface Mission {
  id: string;
  name: string;
  description: string;
  status: 'draft' | 'active' | 'paused' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignedDrone: string;
  estimatedDuration: number;
  progress: number;
  waypoints: number;
  createdAt: string;
}

export const MissionPanel: React.FC = () => {
  const [missions, setMissions] = useState<Mission[]>([
    {
      id: 'M001',
      name: 'Reconocimiento Perimetral Alpha',
      description: 'Patrullaje de seguridad en el perímetro norte de la base',
      status: 'active',
      priority: 'high',
      assignedDrone: 'Falcon-1',
      estimatedDuration: 90,
      progress: 65,
      waypoints: 12,
      createdAt: '2024-01-15T14:30:00'
    },
    {
      id: 'M002',
      name: 'Inspección de Infraestructura',
      description: 'Revisión visual de torres de comunicación',
      status: 'draft',
      priority: 'medium',
      assignedDrone: 'Eagle-2',
      estimatedDuration: 60,
      progress: 0,
      waypoints: 8,
      createdAt: '2024-01-15T15:00:00'
    },
    {
      id: 'M003',
      name: 'Mapeo Topográfico Bravo',
      description: 'Levantamiento topográfico del sector Bravo',
      status: 'completed',
      priority: 'low',
      assignedDrone: 'Hawk-3',
      estimatedDuration: 120,
      progress: 100,
      waypoints: 24,
      createdAt: '2024-01-15T10:00:00'
    }
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-red-400 bg-red-900/20';
      case 'high': return 'text-orange-400 bg-orange-900/20';
      case 'medium': return 'text-yellow-400 bg-yellow-900/20';
      case 'low': return 'text-blue-400 bg-blue-900/20';
      default: return 'text-slate-400 bg-slate-900/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-900/20';
      case 'paused': return 'text-yellow-400 bg-yellow-900/20';
      case 'completed': return 'text-blue-400 bg-blue-900/20';
      case 'cancelled': return 'text-red-400 bg-red-900/20';
      default: return 'text-slate-400 bg-slate-900/20';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'draft': return 'Borrador';
      case 'active': return 'Activa';
      case 'paused': return 'Pausada';
      case 'completed': return 'Completada';
      case 'cancelled': return 'Cancelada';
      default: return 'Desconocido';
    }
  };

  const handleMissionAction = (missionId: string, action: 'start' | 'pause' | 'stop' | 'edit' | 'delete') => {
    console.log(`Acción ${action} en misión ${missionId}`);
    // Aquí se integraría con el backend
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-white flex items-center">
            <Target className="h-7 w-7 mr-3 text-blue-400" />
            Gestión de Misiones
          </h3>
          <div className="flex items-center space-x-3">
            <button className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
              <Upload className="h-4 w-4" />
              <span>Importar KML</span>
            </button>
            <button 
              onClick={() => setShowCreateModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Nueva Misión</span>
            </button>
          </div>
        </div>
      </div>

      {/* Missions List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {missions.map((mission) => (
          <div key={mission.id} className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h4 className="font-semibold text-white">{mission.name}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(mission.priority)}`}>
                    {mission.priority.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm text-slate-400 mb-3">{mission.description}</p>
                <div className="flex items-center space-x-4 text-xs text-slate-500">
                  <span>{mission.waypoints} waypoints</span>
                  <span>{mission.estimatedDuration} min</span>
                  <span>{mission.assignedDrone}</span>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(mission.status)}`}>
                {getStatusText(mission.status)}
              </span>
            </div>

            {mission.status === 'active' && (
              <div className="mb-4">
                <div className="flex justify-between text-sm text-slate-400 mb-1">
                  <span>Progreso</span>
                  <span>{mission.progress}%</span>
                </div>
                <div className="w-full bg-slate-600 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${mission.progress}%` }}
                  ></div>
                </div>
              </div>
            )}

            <div className="flex items-center space-x-2">
              {mission.status === 'draft' && (
                <button 
                  onClick={() => handleMissionAction(mission.id, 'start')}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-3 rounded-lg transition-colors flex items-center justify-center space-x-1"
                >
                  <Play className="h-4 w-4" />
                  <span className="text-sm">Iniciar</span>
                </button>
              )}
              
              {mission.status === 'active' && (
                <>
                  <button 
                    onClick={() => handleMissionAction(mission.id, 'pause')}
                    className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white py-2 px-3 rounded-lg transition-colors flex items-center justify-center space-x-1"
                  >
                    <Pause className="h-4 w-4" />
                    <span className="text-sm">Pausar</span>
                  </button>
                  <button 
                    onClick={() => handleMissionAction(mission.id, 'stop')}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-3 rounded-lg transition-colors flex items-center justify-center space-x-1"
                  >
                    <Square className="h-4 w-4" />
                    <span className="text-sm">Detener</span>
                  </button>
                </>
              )}

              <button 
                onClick={() => handleMissionAction(mission.id, 'edit')}
                className="p-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg transition-colors"
              >
                <Edit className="h-4 w-4" />
              </button>
              
              <button 
                onClick={() => handleMissionAction(mission.id, 'delete')}
                className="p-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Mission Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 w-96 max-w-[90vw]">
            <h4 className="text-lg font-semibold text-white mb-4">Nueva Misión</h4>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Nombre</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
                  placeholder="Nombre de la misión"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Descripción</label>
                <textarea 
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white h-20"
                  placeholder="Descripción detallada"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Drone Asignado</label>
                <select className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white">
                  <option>Seleccionar drone...</option>
                  <option>Falcon-1</option>
                  <option>Eagle-2</option>
                  <option>Hawk-3</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Prioridad</label>
                <select className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white">
                  <option value="low">Baja</option>
                  <option value="medium">Media</option>
                  <option value="high">Alta</option>
                  <option value="critical">Crítica</option>
                </select>
              </div>
            </div>

            <div className="flex items-center space-x-3 mt-6">
              <button 
                onClick={() => setShowCreateModal(false)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 px-4 rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors">
                Crear Misión
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};