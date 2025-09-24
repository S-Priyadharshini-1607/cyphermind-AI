import React from 'react';
import { Clock, AlertCircle, Shield, CheckCircle, XCircle } from 'lucide-react';
import { mockThreatDetections } from '../../data/mockData';

const ThreatTimeline: React.FC = () => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      case 'investigating':
        return <Clock className="w-4 h-4 text-yellow-400" />;
      case 'resolved':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'false_positive':
        return <XCircle className="w-4 h-4 text-gray-400" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-400" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'high':
        return 'text-orange-400 bg-orange-500/10 border-orange-500/20';
      case 'medium':
        return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
      case 'low':
        return 'text-green-400 bg-green-500/10 border-green-500/20';
      default:
        return 'text-gray-400 bg-gray-500/10 border-gray-500/20';
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Recent Threats</h3>
        <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {mockThreatDetections.map((threat, index) => (
          <div
            key={threat.id}
            className="bg-gray-900/50 rounded-lg p-4 border border-gray-700/50 hover:border-gray-600 transition-all duration-200"
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 mt-1">
                {getStatusIcon(threat.status)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-white font-medium truncate">
                    {threat.description}
                  </h4>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(threat.severity)}`}>
                      {threat.severity.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-400">
                      {Math.round(threat.confidence * 100)}% confidence
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <span>Source: {threat.source}</span>
                    <span>•</span>
                    <span>{threat.location?.country}</span>
                    <span>•</span>
                    <span>{new Date(threat.timestamp).toLocaleTimeString()}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="text-cyan-400 hover:text-cyan-300 text-xs font-medium">
                      Investigate
                    </button>
                    <span className="text-gray-600">•</span>
                    <button className="text-gray-400 hover:text-gray-300 text-xs font-medium">
                      Dismiss
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress bar for confidence */}
            <div className="mt-3 ml-8">
              <div className="w-full bg-gray-700 rounded-full h-1">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 h-1 rounded-full transition-all duration-500"
                  style={{ width: `${threat.confidence * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium flex items-center space-x-2 mx-auto transition-colors">
          <span>Load More Threats</span>
          <Clock className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ThreatTimeline;