import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Radio,
  Database,
  Map,
  Plane,
  Save
} from 'lucide-react';

export const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'General', icon: SettingsIcon },
    { id: 'users', label: 'Usuarios', icon: User },
    { id: 'notifications', label: 'Notificaciones', icon: Bell },
    { id: 'security', label: 'Seguridad', icon: Shield },
    { id: 'ugcs', label: 'UGCS SDK', icon: Radio },
    { id: 'database', label: 'Base de Datos', icon: Database },
    { id: 'map', label: 'Configuración GIS', icon: Map },
    { id: 'drones', label: 'Drones', icon: Plane },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Configuración General</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Nombre del Sistema
                  </label>
                  <input
                    type="text"
                    defaultValue="DroneOps - Sistema C&C"
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Zona Horaria
                  </label>
                  <select className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white">
                    <option>America/Bogota (UTC-5)</option>
                    <option>America/New_York (UTC-5)</option>
                    <option>Europe/Madrid (UTC+1)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Idioma
                  </label>
                  <select className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white">
                    <option>Español</option>
                    <option>English</option>
                    <option>Français</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        );

      case 'ugcs':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Configuración UGCS SDK</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    URL del Servidor UGCS
                  </label>
                  <input
                    type="text"
                    defaultValue="tcp://192.168.1.100:3334"
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Puerto de Comunicación
                  </label>
                  <input
                    type="number"
                    defaultValue="3334"
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Timeout de Conexión (ms)
                  </label>
                  <input
                    type="number"
                    defaultValue="5000"
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-sm text-slate-300">Conectado a UGCS</span>
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors">
                    Probar Conexión
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Configuración de Notificaciones</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">Alertas de Batería Baja</p>
                    <p className="text-sm text-slate-400">Notificar cuando la batería esté por debajo del umbral</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">Alertas de Pérdida de Señal</p>
                    <p className="text-sm text-slate-400">Notificar pérdida de comunicación con drones</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">Notificaciones de Misión</p>
                    <p className="text-sm text-slate-400">Alertas de inicio, pausa y finalización de misiones</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">Alertas Meteorológicas</p>
                    <p className="text-sm text-slate-400">Notificar condiciones meteorológicas adversas</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-12">
            <SettingsIcon className="h-16 w-16 mx-auto mb-4 text-slate-500" />
            <p className="text-slate-400">Configuración en desarrollo</p>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <h3 className="text-2xl font-bold text-white flex items-center">
          <SettingsIcon className="h-7 w-7 mr-3 text-blue-400" />
          Configuración del Sistema
        </h3>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-64 bg-slate-800 rounded-xl border border-slate-700 p-4">
          <nav className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 bg-slate-800 rounded-xl border border-slate-700 p-6">
          {renderTabContent()}
          
          {/* Save Button */}
          <div className="mt-8 pt-6 border-t border-slate-700">
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2">
              <Save className="h-4 w-4" />
              <span>Guardar Cambios</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};