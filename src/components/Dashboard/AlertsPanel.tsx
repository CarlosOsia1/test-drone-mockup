import React from 'react';
import { 
  AlertTriangle, 
  AlertCircle, 
  Info, 
  CheckCircle,
  X
} from 'lucide-react';

interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info' | 'success';
  message: string;
  timestamp: string;
  drone?: string;
  acknowledged?: boolean;
}

export const AlertsPanel: React.FC = () => {
  const [alerts, setAlerts] = React.useState<Alert[]>([
    {
      id: 'A001',
      type: 'critical',
      message: 'Batería baja crítica en Falcon-1',
      timestamp: '15:42:33',
      drone: 'Falcon-1',
      acknowledged: false
    },
    {
      id: 'A002',
      type: 'warning',
      message: 'Condiciones meteorológicas adversas detectadas',
      timestamp: '15:38:15',
      acknowledged: false
    },
    {
      id: 'A003',
      type: 'info',
      message: 'Misión completada exitosamente por Condor-4',
      timestamp: '15:35:22',
      drone: 'Condor-4',
      acknowledged: true
    },
    {
      id: 'A004',
      type: 'warning',
      message: 'Pérdida temporal de señal GPS en Eagle-2',
      timestamp: '15:28:45',
      drone: 'Eagle-2',
      acknowledged: true
    }
  ]);

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical': return AlertTriangle;
      case 'warning': return AlertCircle;
      case 'info': return Info;
      case 'success': return CheckCircle;
      default: return Info;
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'critical': return 'text-red-400 bg-red-900/20 border-red-800/50';
      case 'warning': return 'text-yellow-400 bg-yellow-900/20 border-yellow-800/50';
      case 'info': return 'text-blue-400 bg-blue-900/20 border-blue-800/50';
      case 'success': return 'text-green-400 bg-green-900/20 border-green-800/50';
      default: return 'text-slate-400 bg-slate-900/20 border-slate-800/50';
    }
  };

  const acknowledgeAlert = (alertId: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, acknowledged: true } : alert
    ));
  };

  const dismissAlert = (alertId: string) => {
    setAlerts(alerts.filter(alert => alert.id !== alertId));
  };

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
        <AlertTriangle className="h-6 w-6 mr-3 text-orange-400" />
        Alertas del Sistema
      </h3>

      <div className="space-y-3 max-h-80 overflow-y-auto">
        {alerts.map((alert) => {
          const Icon = getAlertIcon(alert.type);
          
          return (
            <div 
              key={alert.id} 
              className={`p-4 rounded-lg border ${getAlertColor(alert.type)} ${
                alert.acknowledged ? 'opacity-60' : ''
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <Icon className="h-5 w-5 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium">{alert.message}</p>
                    <div className="flex items-center space-x-2 mt-1 text-xs">
                      <span className="text-slate-400">{alert.timestamp}</span>
                      {alert.drone && (
                        <>
                          <span className="text-slate-500">•</span>
                          <span className="text-slate-400">{alert.drone}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 ml-3">
                  {!alert.acknowledged && (
                    <button
                      onClick={() => acknowledgeAlert(alert.id)}
                      className="p-1 bg-slate-600 hover:bg-slate-500 rounded text-xs text-white transition-colors"
                    >
                      Confirmar
                    </button>
                  )}
                  <button
                    onClick={() => dismissAlert(alert.id)}
                    className="p-1 bg-slate-600 hover:bg-slate-500 rounded transition-colors"
                  >
                    <X className="h-3 w-3 text-slate-300" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {alerts.length === 0 && (
        <div className="text-center py-8 text-slate-400">
          <CheckCircle className="h-12 w-12 mx-auto mb-3 text-green-400" />
          <p>No hay alertas activas</p>
        </div>
      )}
    </div>
  );
};