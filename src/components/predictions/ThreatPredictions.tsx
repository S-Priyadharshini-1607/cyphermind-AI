import React from 'react';
import { Brain, TrendingUp, Target, Clock, AlertTriangle, Users, Server } from 'lucide-react';
import { mockThreatPredictions } from '../../data/mockData';

const ThreatPredictions: React.FC = () => {
  const getRiskColor = (riskScore: number) => {
    if (riskScore >= 0.8) return 'text-red-400 bg-red-500/10 border-red-500/20';
    if (riskScore >= 0.6) return 'text-orange-400 bg-orange-500/10 border-orange-500/20';
    if (riskScore >= 0.4) return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
    return 'text-green-400 bg-green-500/10 border-green-500/20';
  };

  const getTargetIcon = (targetType: string) => {
    switch (targetType) {
      case 'user':
        return <Users className="w-5 h-5 text-blue-400" />;
      case 'system':
        return <Server className="w-5 h-5 text-green-400" />;
      case 'network':
        return <Target className="w-5 h-5 text-purple-400" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Brain className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl font-semibold text-white">AI-Powered Threat Predictions</h2>
        </div>
        <p className="text-gray-400">
          Advanced predictive modeling using time-series forecasting and Graph Neural Networks to anticipate future attack vectors.
        </p>
      </div>

      {/* Prediction Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'High-Risk Targets', value: '12', icon: Target, color: 'text-red-400' },
          { label: 'Predictions Generated', value: '156', icon: Brain, color: 'text-cyan-400' },
          { label: 'Accuracy Rate', value: '94.2%', icon: TrendingUp, color: 'text-green-400' },
          { label: 'Avg. Prediction Window', value: '18h', icon: Clock, color: 'text-yellow-400' }
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-gray-800 rounded-xl border border-gray-700 p-6 hover:border-gray-600 transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-sm font-medium">{stat.label}</span>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <div className="mt-2 w-full bg-gray-700 rounded-full h-1">
                <div
                  className={`h-1 rounded-full bg-gradient-to-r ${stat.color.replace('text-', 'from-')} to-transparent transition-all duration-1000`}
                  style={{ width: `${Math.random() * 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Predictive Analysis Chart */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Threat Likelihood Timeline</h3>
        
        <div className="relative bg-gray-900 rounded-lg h-64 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5"></div>
          
          {/* Chart simulation */}
          <svg className="w-full h-full">
            <defs>
              <linearGradient id="threatGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0891b2" stopOpacity="0.8"/>
                <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.6"/>
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0.8"/>
              </linearGradient>
            </defs>
            
            {/* Grid lines */}
            <g stroke="#374151" strokeWidth="0.5" opacity="0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <line key={i} x1="0%" y1={`${20 + i * 20}%`} x2="100%" y2={`${20 + i * 20}%`} />
              ))}
              {Array.from({ length: 7 }, (_, i) => (
                <line key={i} x1={`${10 + i * 15}%`} y1="0%" x2={`${10 + i * 15}%`} y2="100%" />
              ))}
            </g>
            
            {/* Threat prediction curve */}
            <path
              d="M 50 200 Q 150 150 250 100 T 450 80 T 650 120"
              stroke="url(#threatGradient)"
              strokeWidth="3"
              fill="none"
              opacity="0.8"
            >
              <animate attributeName="stroke-dasharray" values="0,1000;1000,0" dur="4s" repeatCount="indefinite" />
            </path>
            
            {/* Data points */}
            {Array.from({ length: 6 }, (_, i) => (
              <circle
                key={i}
                cx={`${15 + i * 15}%`}
                cy={`${30 + Math.sin(i) * 20}%`}
                r="4"
                fill="#0891b2"
                opacity="0.8"
              >
                <animate attributeName="r" values="3;8;3" dur="2s" repeatCount="indefinite" begin={`${i * 0.5}s`} />
              </circle>
            ))}
          </svg>

          <div className="absolute bottom-4 left-4 text-xs text-gray-400">
            24-hour prediction window with 94.2% accuracy
          </div>
        </div>
      </div>

      {/* High-Risk Predictions */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">High-Priority Predictions</h3>
          <div className="flex items-center space-x-2 text-sm text-gray-400">
            <Brain className="w-4 h-4" />
            <span>AI Model: ThreatForecaster-v2.1</span>
          </div>
        </div>

        <div className="space-y-4">
          {mockThreatPredictions.map((prediction) => (
            <div
              key={prediction.id}
              className="bg-gray-900/50 rounded-lg p-4 border border-gray-700/50 hover:border-gray-600 transition-all duration-200"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  {getTargetIcon(prediction.targetType)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="text-white font-medium">{prediction.targetName}</h4>
                      <p className="text-gray-400 text-sm capitalize">
                        {prediction.targetType} • {prediction.category}
                      </p>
                    </div>
                    
                    <div className="text-right">
                      <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getRiskColor(prediction.riskScore)}`}>
                        {Math.round(prediction.riskScore * 100)}% Risk
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        within {prediction.timeframe}
                      </p>
                    </div>
                  </div>

                  {/* Risk Factors */}
                  <div className="mb-4">
                    <h5 className="text-white text-sm font-medium mb-2">Risk Factors:</h5>
                    <div className="space-y-1">
                      {prediction.reasons.map((reason, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm">
                          <AlertTriangle className="w-3 h-3 text-yellow-400" />
                          <span className="text-gray-300">{reason}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Suggested Actions */}
                  <div className="mb-4">
                    <h5 className="text-white text-sm font-medium mb-2">Recommended Actions:</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {prediction.suggestedActions.map((action, index) => (
                        <div
                          key={index}
                          className="bg-cyan-500/10 border border-cyan-500/20 rounded p-2 text-sm"
                        >
                          <span className="text-cyan-400">{action}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-400">
                      Confidence: {Math.round(prediction.confidence * 100)}%
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button className="text-cyan-400 hover:text-cyan-300 text-xs font-medium">
                        Apply Mitigations
                      </button>
                      <span className="text-gray-600">•</span>
                      <button className="text-gray-400 hover:text-gray-300 text-xs font-medium">
                        View Details
                      </button>
                    </div>
                  </div>

                  {/* Risk score visualization */}
                  <div className="mt-3">
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-yellow-500 to-red-500 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${prediction.riskScore * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Model Performance */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Prediction Model Performance</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">94.2%</div>
            <div className="text-gray-400">Accuracy Rate</div>
            <div className="mt-2 w-full bg-gray-700 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '94.2%' }} />
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">87.6%</div>
            <div className="text-gray-400">Precision</div>
            <div className="mt-2 w-full bg-gray-700 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '87.6%' }} />
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">91.3%</div>
            <div className="text-gray-400">Recall</div>
            <div className="mt-2 w-full bg-gray-700 rounded-full h-2">
              <div className="bg-purple-500 h-2 rounded-full" style={{ width: '91.3%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreatPredictions;