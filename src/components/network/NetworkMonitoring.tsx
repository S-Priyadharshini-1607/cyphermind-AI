import React from 'react';
import { Network, Activity, Shield, AlertTriangle } from 'lucide-react';
import { mockNetworkAnomalies, NetworkAnomaly } from '../../data/mockData';

const NetworkMonitoring: React.FC = () => {
  const [anomalies, setAnomalies] = React.useState<NetworkAnomaly[]>(mockNetworkAnomalies);
  const [isMonitoring, setIsMonitoring] = React.useState(true);
  const [stats, setStats] = React.useState({
    activeConnections: 1247,
    blockedIPs: 89,
    anomaliesDetected: 15,
    dataProcessed: '2.4TB'
  });

  // Simulate real-time updates
  React.useEffect(() => {
    if (!isMonitoring) return;
    
    const interval = setInterval(() => {
      // Update stats randomly
      setStats(prev => ({
        activeConnections: prev.activeConnections + Math.floor(Math.random() * 20 - 10),
        blockedIPs: prev.blockedIPs + (Math.random() > 0.8 ? 1 : 0),
        anomaliesDetected: prev.anomaliesDetected + (Math.random() > 0.9 ? 1 : 0),
        dataProcessed: prev.dataProcessed // Keep static for demo
      }));
      
      // Occasionally add new anomaly
      if (Math.random() > 0.95) {
        const newAnomaly: NetworkAnomaly = {
          id: Date.now().toString(),
          timestamp: new Date(),
          sourceIp: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
          targetIp: `10.0.1.${Math.floor(Math.random() * 255)}`,
          attackType: ['Port Scan', 'Brute Force SSH', 'DDoS Attempt', 'SQL Injection'][Math.floor(Math.random() * 4)],
          severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)] as any,
          confidence: Math.random() * 0.4 + 0.6,
          packets: Math.floor(Math.random() * 50000) + 1000,
          bytes: Math.floor(Math.random() * 5000000) + 100000,
          blocked: Math.random() > 0.3,
          location: {
            country: ['Russia', 'China', 'Iran', 'North Korea', 'Brazil'][Math.floor(Math.random() * 5)],
            lat: Math.random() * 180 - 90,
            lng: Math.random() * 360 - 180
          }
        };
        
        setAnomalies(prev => [newAnomaly, ...prev.slice(0, 9)]); // Keep only 10 most recent
      }
    }, 3000);
    
    return () => clearInterval(interval);
  }, [isMonitoring]);
  
  const handleBlockIP = (anomalyId: string) => {
    setAnomalies(prev => prev.map(anomaly => 
      anomaly.id === anomalyId 
        ? { ...anomaly, blocked: true }
        : anomaly
    ));
    setStats(prev => ({ ...prev, blockedIPs: prev.blockedIPs + 1 }));
  };
  
  const toggleMonitoring = () => {
    setIsMonitoring(!isMonitoring);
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

  const formatBytes = (bytes: number) => {
    const sizes = ['B', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 B';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Network className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl font-semibold text-white">Real-Time Network Monitoring</h2>
          <div className="ml-auto flex items-center space-x-3">
            <div className={`flex items-center space-x-2 text-sm ${isMonitoring ? 'text-green-400' : 'text-gray-400'}`}>
              <div className={`w-2 h-2 rounded-full ${isMonitoring ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`}></div>
              <span>{isMonitoring ? 'Live Monitoring' : 'Monitoring Paused'}</span>
            </div>
            <button
              onClick={toggleMonitoring}
              className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                isMonitoring 
                  ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' 
                  : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
              }`}
            >
              {isMonitoring ? 'Pause' : 'Resume'}
            </button>
          </div>
        </div>
        <p className="text-gray-400">
          Advanced anomaly detection using Graph Neural Networks and RNNs to identify sophisticated network attacks.
        </p>
      </div>

      {/* Network Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Active Connections', value: stats.activeConnections.toLocaleString(), icon: Activity, color: 'text-blue-400' },
          { label: 'Blocked IPs', value: stats.blockedIPs.toString(), icon: Shield, color: 'text-green-400' },
          { label: 'Anomalies Detected', value: stats.anomaliesDetected.toString(), icon: AlertTriangle, color: 'text-yellow-400' },
          { label: 'Data Processed', value: stats.dataProcessed, icon: Network, color: 'text-cyan-400' }
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-gray-800 rounded-xl border border-gray-700 p-6 hover:border-gray-600 transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Network Flow Visualization */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Network Traffic Flow</h3>
        
        <div className="relative bg-gray-900 rounded-lg h-64 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10"></div>
          
          {/* Animated network connections */}
          <svg className="w-full h-full">
            {/* Connection lines */}
            <g>
              <line x1="10%" y1="50%" x2="90%" y2="20%" stroke="#0891b2" strokeWidth="2" opacity="0.6">
                <animate attributeName="stroke-dasharray" values="0,100;10,90;0,100" dur="3s" repeatCount="indefinite" />
              </line>
              <line x1="10%" y1="50%" x2="90%" y2="80%" stroke="#0891b2" strokeWidth="2" opacity="0.6">
                <animate attributeName="stroke-dasharray" values="0,100;10,90;0,100" dur="4s" repeatCount="indefinite" />
              </line>
              <line x1="30%" y1="30%" x2="70%" y2="70%" stroke="#10b981" strokeWidth="1" opacity="0.4">
                <animate attributeName="stroke-dasharray" values="0,100;8,92;0,100" dur="5s" repeatCount="indefinite" />
              </line>
            </g>
            
            {/* Network nodes */}
            <circle cx="10%" cy="50%" r="8" fill="#0891b2" opacity="0.8">
              <animate attributeName="r" values="6;12;6" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx="90%" cy="20%" r="6" fill="#ef4444" opacity="0.8" />
            <circle cx="90%" cy="80%" r="6" fill="#10b981" opacity="0.8" />
            <circle cx="30%" cy="30%" r="4" fill="#f59e0b" opacity="0.6" />
            <circle cx="70%" cy="70%" r="4" fill="#8b5cf6" opacity="0.6" />
          </svg>

          <div className="absolute bottom-4 left-4 text-xs text-gray-400">
            Live network topology with threat indicators
          </div>
        </div>
      </div>

      {/* Active Anomalies */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Active Network Anomalies</h3>
        
        <div className="space-y-4">
          {anomalies.map((anomaly) => (
            <div
              key={anomaly.id}
              className="bg-gray-900/50 rounded-lg p-4 border border-gray-700/50 hover:border-gray-600 transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  <div>
                    <h4 className="text-white font-medium">{anomaly.attackType}</h4>
                    <p className="text-gray-400 text-sm">
                      {anomaly.sourceIp} → {anomaly.targetIp}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(anomaly.severity)}`}>
                    {anomaly.severity.toUpperCase()}
                  </span>
                  {anomaly.blocked && (
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-500/10 border border-green-500/20 text-green-400">
                      BLOCKED
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-400">Packets:</span>
                  <p className="text-white font-mono">{anomaly.packets.toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-gray-400">Data Volume:</span>
                  <p className="text-white font-mono">{formatBytes(anomaly.bytes)}</p>
                </div>
                <div>
                  <span className="text-gray-400">Confidence:</span>
                  <p className="text-white">{Math.round(anomaly.confidence * 100)}%</p>
                </div>
                <div>
                  <span className="text-gray-400">Location:</span>
                  <p className="text-white">{anomaly.location.country}</p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-gray-400">
                  Detected {new Date(anomaly.timestamp).toLocaleString()}
                </span>
                
                <div className="flex items-center space-x-2">
                  <button className="text-cyan-400 hover:text-cyan-300 text-xs font-medium">
                    Investigate
                  </button>
                  <span className="text-gray-600">•</span>
                  <button 
                    onClick={() => handleBlockIP(anomaly.id)}
                    disabled={anomaly.blocked}
                    className={`text-xs font-medium ${
                      anomaly.blocked 
                        ? 'text-gray-400 cursor-not-allowed' 
                        : 'text-red-400 hover:text-red-300'
                    }`}
                  >
                    {anomaly.blocked ? 'Blocked' : 'Block IP'}
                  </button>
                </div>
              </div>

              {/* Confidence bar */}
              <div className="mt-3">
                <div className="w-full bg-gray-700 rounded-full h-1">
                  <div
                    className="bg-gradient-to-r from-orange-500 to-red-500 h-1 rounded-full transition-all duration-500"
                    style={{ width: `${anomaly.confidence * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NetworkMonitoring;