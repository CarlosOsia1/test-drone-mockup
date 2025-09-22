import React, { useState } from 'react';
import { 
  MapPin, 
  Layers, 
  Crosshair, 
  Home,
  AlertTriangle,
  Plus,
  Minus,
  RotateCw
} from 'lucide-react';

export const DroneMap: React.FC = () => {
  const [selectedDrone, setSelectedDrone] = useState<string | null>('D001');
  const [mapMode, setMapMode] = useState<'satellite' | 'terrain' | 'hybrid'>('satellite');
  const [showRestrictedZones, setShowRestrictedZones] = useState(true);
  const [showFlightPaths, setShowFlightPaths] = useState(true);

  const drones = [
    { id: 'D001', name: 'Falcon-1', lat: 6.2442, lng: -75.5812, status: 'active' },
    { id: 'D002', name: 'Eagle-2', lat: 6.2398, lng: -75.5734, status: 'active' },
    { id: 'D003', name: 'Hawk-3', lat: 6.2523, lng: -75.5892, status: 'idle' },
  ];

  const restrictedZones = [
    { id: 'RZ001', name: 'Zona Militar', type: 'no-fly' },
    { id: 'RZ002', name: 'Aeropuerto Civil', type: 'restricted' },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Map Controls */}
      <div className="bg-slate-800 rounded-xl p-4 mb-6 border border-slate-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h3 className="text-lg font-semibold text-white flex items-center">
              <MapPin className="h-5 w-5 mr-2 text-blue-400" />
              Mapa Táctico
            </h3>
            
            <div className="flex items-center space-x-2">
              <button className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
                <Plus className="h-4 w-4 text-slate-300" />
              </button>
              <button className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
                <Minus className="h-4 w-4 text-slate-300" />
              </button>
              <button className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
                <RotateCw className="h-4 w-4 text-slate-300" />
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Map Mode Selector */}
            <select 
              value={mapMode}
              onChange={(e) => setMapMode(e.target.value as any)}
              className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm"
            >
              <option value="satellite">Satélite</option>
              <option value="terrain">Terreno</option>
              <option value="hybrid">Híbrido</option>
            </select>

            {/* Layer Controls */}
            <div className="flex items-center space-x-2">
              <Layers className="h-4 w-4 text-slate-400" />
              <label className="flex items-center space-x-2 text-sm text-slate-300">
                <input
                  type="checkbox"
                  checked={showRestrictedZones}
                  onChange={(e) => setShowRestrictedZones(e.target.checked)}
                  className="rounded"
                />
                <span>Zonas Restringidas</span>
              </label>
              <label className="flex items-center space-x-2 text-sm text-slate-300">
                <input
                  type="checkbox"
                  checked={showFlightPaths}
                  onChange={(e) => setShowFlightPaths(e.target.checked)}
                  className="rounded"
                />
                <span>Rutas de Vuelo</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex gap-6">
        {/* Main Map Area */}
        <div className="flex-1 bg-slate-800 rounded-xl border border-slate-700 relative overflow-hidden">
          {/* Map Placeholder */}
          <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center relative">
            <div className="text-center">
              <MapPin className="h-16 w-16 mx-auto mb-4 text-slate-500" />
              <p className="text-slate-400">Mapa Interactivo GIS</p>
              <p className="text-sm text-slate-500">Integración con UGCS SDK</p>
            </div>

            {/* Drone Markers */}
            {drones.map((drone, index) => (
              <div
                key={drone.id}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer ${
                  selectedDrone === drone.id ? 'z-20' : 'z-10'
                }`}
                style={{
                  left: `${30 + index * 15}%`,
                  top: `${40 + index * 10}%`
                }}
                onClick={() => setSelectedDrone(drone.id)}
              >
                <div className={`p-2 rounded-full border-2 ${
                  drone.status === 'active' 
                    ? 'bg-green-500 border-green-400' 
                    : 'bg-slate-500 border-slate-400'
                } ${selectedDrone === drone.id ? 'ring-4 ring-blue-400/50' : ''}`}>
                  <div className="transform rotate-45">
                    <div className="w-3 h-3 bg-white rounded-sm"></div>
                  </div>
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                  <span className="text-xs bg-slate-800 text-white px-2 py-1 rounded border border-slate-600">
                    {drone.name}
                  </span>
                </div>
              </div>
            ))}

            {/* Restricted Zones */}
            {showRestrictedZones && restrictedZones.map((zone, index) => (
              <div
                key={zone.id}
                className="absolute border-2 border-red-500/70 bg-red-500/10 rounded-full"
                style={{
                  left: `${60 + index * 20}%`,
                  top: `${20 + index * 25}%`,
                  width: '80px',
                  height: '80px'
                }}
              >
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                  <span className="text-xs bg-red-800 text-red-200 px-2 py-1 rounded">
                    {zone.name}
                  </span>
                </div>
              </div>
            ))}

            {/* Flight Paths */}
            {showFlightPaths && (
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <path
                  d="M 30% 40% Q 50% 20% 70% 35%"
                  stroke="#3b82f6"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  fill="none"
                  className="animate-pulse"
                />
                <path
                  d="M 45% 50% Q 65% 70% 85% 45%"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  fill="none"
                  className="animate-pulse"
                />
              </svg>
            )}
          </div>

          {/* Map Legend */}
          <div className="absolute top-4 right-4 bg-slate-800/90 backdrop-blur-sm border border-slate-600 rounded-lg p-3">
            <h4 className="text-sm font-medium text-white mb-2">Leyenda</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-slate-300">Drone Activo</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-slate-500 rounded-full"></div>
                <span className="text-slate-300">Drone Inactivo</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 border-2 border-red-500 rounded-full"></div>
                <span className="text-slate-300">Zona Restringida</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-0.5 bg-blue-400"></div>
                <span className="text-slate-300">Ruta de Vuelo</span>
              </div>
            </div>
          </div>
        </div>

        {/* Drone Details Panel */}
        {selectedDrone && (
          <div className="w-80 bg-slate-800 rounded-xl border border-slate-700 p-6">
            <h4 className="text-lg font-semibold text-white mb-4">
              Detalles del Drone
            </h4>
            
            {(() => {
              const drone = drones.find(d => d.id === selectedDrone);
              if (!drone) return null;

              return (
                <div className="space-y-4">
                  <div className="text-center">
                    <h5 className="text-xl font-bold text-white">{drone.name}</h5>
                    <p className="text-slate-400">{drone.id}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Estado:</span>
                      <span className={drone.status === 'active' ? 'text-green-400' : 'text-slate-400'}>
                        {drone.status === 'active' ? 'En Vuelo' : 'Inactivo'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Posición:</span>
                      <span className="text-white font-mono text-sm">
                        {drone.lat.toFixed(4)}, {drone.lng.toFixed(4)}
                      </span>
                    </div>
                  </div>

                  {drone.status === 'active' && (
                    <div className="space-y-3 pt-4 border-t border-slate-600">
                      <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                        <Crosshair className="h-4 w-4" />
                        <span>Centrar en Mapa</span>
                      </button>
                      <button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                        <Home className="h-4 w-4" />
                        <span>Retorno a Casa</span>
                      </button>
                      <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                        <AlertTriangle className="h-4 w-4" />
                        <span>Aterrizaje Emergencia</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
};