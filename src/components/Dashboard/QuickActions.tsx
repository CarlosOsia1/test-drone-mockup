import React from 'react';
import { 
  Home, 
  Square, 
  Pause, 
  RotateCcw,
  AlertTriangle,
  Shield
} from 'lucide-react';

export const QuickActions: React.FC = () => {
  const handleEmergencyAction = (action: string) => {
    console.log(`Ejecutando acción de emergencia: ${action}`);
    // Aquí se integraría con el SDK de UGCS
  };

  const ActionButton: React.FC<{
    icon: React.ElementType;
    label: string;
    action: string;
    variant: 'emergency' | 'warning' | 'primary';
    disabled?: boolean;
  }> = ({ icon: Icon, label, action, variant, disabled = false }) => {
    const getVariantStyles = () => {
      switch (variant) {
        case 'emergency':
          return 'bg-red-600 hover:bg-red-700 border-red-500 text-white';
        case 'warning':
          return 'bg-yellow-600 hover:bg-yellow-700 border-yellow-500 text-white';
        case 'primary':
          return 'bg-blue-600 hover:bg-blue-700 border-blue-500 text-white';
        default:
          return 'bg-slate-600 hover:bg-slate-700 border-slate-500 text-white';
      }
    };

    return (
      <button
        onClick={() => handleEmergencyAction(action)}
        disabled={disabled}
        className={`w-full p-4 rounded-lg border-2 transition-all duration-200 flex flex-col items-center space-y-2 ${
          disabled ? 'opacity-50 cursor-not-allowed' : getVariantStyles()
        }`}
      >
        <Icon className="h-8 w-8" />
        <span className="font-medium text-sm text-center">{label}</span>
      </button>
    );
  };

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
        <Shield className="h-6 w-6 mr-3 text-red-400" />
        Comandos Críticos
      </h3>

      <div className="space-y-4">
        <ActionButton
          icon={Home}
          label="Retorno a Casa"
          action="return_to_home"
          variant="emergency"
        />
        
        <ActionButton
          icon={Square}
          label="Aterrizaje Inmediato"
          action="emergency_landing"
          variant="emergency"
        />
        
        <ActionButton
          icon={Pause}
          label="Suspender Misión"
          action="pause_mission"
          variant="warning"
        />
        
        <ActionButton
          icon={RotateCcw}
          label="Reiniciar Ruta"
          action="restart_route"
          variant="primary"
        />
      </div>

      <div className="mt-6 p-4 bg-red-900/20 border border-red-800/50 rounded-lg">
        <div className="flex items-center space-x-2 text-red-400">
          <AlertTriangle className="h-5 w-5" />
          <span className="font-medium text-sm">Zona de Emergencia</span>
        </div>
        <p className="text-xs text-red-300 mt-1">
          Use estos comandos solo en situaciones críticas
        </p>
      </div>
    </div>
  );
};