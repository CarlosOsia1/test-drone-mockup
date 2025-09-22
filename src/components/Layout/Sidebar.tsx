import React from 'react';
import { 
  Layout, 
  Map, 
  Target, 
  Plane, 
  BarChart3, 
  Settings,
  Shield,
  Radio
} from 'lucide-react';
import { ViewType } from '../../App';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard' as ViewType, label: 'Dashboard', icon: Layout },
    { id: 'map' as ViewType, label: 'Mapa Táctico', icon: Map },
    { id: 'missions' as ViewType, label: 'Misiones', icon: Target },
    { id: 'drones' as ViewType, label: 'Drones', icon: Plane },
    { id: 'analytics' as ViewType, label: 'Análisis', icon: BarChart3 },
    { id: 'settings' as ViewType, label: 'Configuración', icon: Settings },
  ];

  return (
    <div className="w-64 bg-slate-800 border-r border-slate-700 h-screen">
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">DroneOps</h1>
            <p className="text-sm text-slate-400">Sistema C&C</p>
          </div>
        </div>
      </div>

      <nav className="mt-6">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center space-x-3 px-6 py-3 text-left transition-colors duration-200 ${
                isActive
                  ? 'bg-blue-600 text-white border-r-2 border-blue-400'
                  : 'text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="absolute bottom-6 left-6 right-6">
        <div className="flex items-center space-x-2 text-sm text-slate-400">
          <Radio className="h-4 w-4 text-green-400" />
          <span>Sistema Activo</span>
        </div>
      </div>
    </div>
  );
};