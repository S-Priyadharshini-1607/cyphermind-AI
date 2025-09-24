import React from 'react';
import { AlertCircle, Shield } from 'lucide-react';
import { threatLocations } from '../../data/mockData';

const ThreatMap: React.FC = () => {
  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Global Threat Map</h3>
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span>Live</span>
        </div>
      </div>

      {/* World Map Simulation */}
      <div className="relative bg-gray-900 rounded-lg h-80 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10"></div>
        
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0891b2" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Threat indicators */}
        {threatLocations.map((location, index) => (
          <div
            key={index}
            className="absolute animate-pulse"
            style={{
              left: `${(location.lng + 180) * (100 / 360)}%`,
              top: `${(90 - location.lat) * (100 / 180)}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <div className="relative">
              <AlertCircle className="w-6 h-6 text-red-500 animate-ping" />
              <AlertCircle className="absolute top-0 left-0 w-6 h-6 text-red-400" />
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 px-2 py-1 rounded text-xs text-white whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                {location.country}: {location.count} threats
              </div>
            </div>
          </div>
        ))}

        {/* Pulse animations */}
        <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-cyan-400 rounded-full opacity-60 animate-ping"></div>
        <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-yellow-400 rounded-full opacity-60 animate-ping" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/3 left-1/2 w-5 h-5 bg-red-400 rounded-full opacity-60 animate-ping" style={{ animationDelay: '2s' }}></div>

        <div className="absolute bottom-4 left-4 text-xs text-gray-400">
          Real-time threat intelligence from global sensors
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-gray-400">Critical</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-gray-400">High</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>
            <span className="text-gray-400">Medium</span>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-gray-400">
          <Shield className="w-4 h-4" />
          <span>64 threats blocked today</span>
        </div>
      </div>
    </div>
  );
};

export default ThreatMap;