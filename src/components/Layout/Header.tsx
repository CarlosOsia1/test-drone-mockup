import React from 'react';
import { 
  Bell, 
  User, 
  Wifi, 
  Battery, 
  Clock,
  AlertTriangle 
} from 'lucide-react';

export const Header: React.FC = () => {
  const [currentTime, setCurrentTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeString = currentTime.toLocaleTimeString('es-CO', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <header className="bg-slate-800 border-b border-slate-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <h2 className="text-xl font-semibold text-white">Centro de Comando y Control</h2>
          <div className="flex items-center space-x-2 text-sm text-slate-400">
            <Clock className="h-4 w-4" />
            <span className="font-mono">{timeString}</span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Status Indicators */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1">
              <Wifi className="h-4 w-4 text-green-400" />
              <span className="text-xs text-slate-400">UGCS</span>
            </div>
            <div className="flex items-center space-x-1">
              <Battery className="h-4 w-4 text-yellow-400" />
              <span className="text-xs text-slate-400">Sistema</span>
            </div>
          </div>

          {/* Notifications */}
          <button className="relative p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
            <Bell className="h-5 w-5 text-slate-300" />
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
          </button>

          {/* Alert Status */}
          <div className="flex items-center space-x-2 px-3 py-1 bg-yellow-600/20 border border-yellow-600/30 rounded-lg">
            <AlertTriangle className="h-4 w-4 text-yellow-400" />
            <span className="text-sm text-yellow-400">3 Alertas</span>
          </div>

          {/* User Profile */}
          <div className="flex items-center space-x-2">
            <div className="text-right">
              <p className="text-sm font-medium text-white">Cmdte. Rodriguez</p>
              <p className="text-xs text-slate-400">Operador Principal</p>
            </div>
            <button className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
              <User className="h-5 w-5 text-slate-300" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};