import React from 'react';
import { 
  Cloud, 
  Wind, 
  Droplets, 
  Eye, 
  Thermometer,
  Compass,
  CheckCircle
} from 'lucide-react';

export const WeatherWidget: React.FC = () => {
  const weatherData = {
    temperature: 22,
    humidity: 68,
    windSpeed: 12,
    windDirection: 'NE',
    visibility: 8.5,
    conditions: 'Parcialmente nublado',
    pressure: 1013.2
  };

  const WeatherMetric: React.FC<{
    icon: React.ElementType;
    label: string;
    value: string | number;
    unit: string;
  }> = ({ icon: Icon, label, value, unit }) => (
    <div className="flex items-center space-x-3">
      <div className="p-2 bg-slate-700 rounded-lg">
        <Icon className="h-4 w-4 text-slate-300" />
      </div>
      <div>
        <p className="text-sm text-slate-400">{label}</p>
        <p className="text-white font-medium">{value} {unit}</p>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
        <Cloud className="h-6 w-6 mr-3 text-blue-400" />
        Condiciones Meteorológicas
      </h3>

      <div className="mb-6">
        <div className="text-center mb-4">
          <p className="text-3xl font-bold text-white">{weatherData.temperature}°C</p>
          <p className="text-slate-400">{weatherData.conditions}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <WeatherMetric
          icon={Wind}
          label="Viento"
          value={weatherData.windSpeed}
          unit="km/h"
        />
        <WeatherMetric
          icon={Compass}
          label="Dirección"
          value={weatherData.windDirection}
          unit=""
        />
        <WeatherMetric
          icon={Droplets}
          label="Humedad"
          value={weatherData.humidity}
          unit="%"
        />
        <WeatherMetric
          icon={Eye}
          label="Visibilidad"
          value={weatherData.visibility}
          unit="km"
        />
      </div>

      <div className="mt-6 p-4 bg-green-900/20 border border-green-800/50 rounded-lg">
        <div className="flex items-center space-x-2 text-green-400">
          <CheckCircle className="h-5 w-5" />
          <span className="font-medium text-sm">Condiciones Óptimas</span>
        </div>
        <p className="text-xs text-green-300 mt-1">
          Aptas para operaciones de vuelo
        </p>
      </div>
    </div>
  );
};