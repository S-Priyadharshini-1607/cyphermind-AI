import React from 'react';
import { TrendingUp, Shield, AlertTriangle, Activity } from 'lucide-react';

const StatsCards: React.FC = () => {
  const stats = [
    {
      title: 'Active Threats',
      value: '23',
      change: '+12%',
      trend: 'up',
      icon: AlertTriangle,
      color: 'text-red-400',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/20'
    },
    {
      title: 'Threats Blocked',
      value: '1,847',
      change: '+8.2%',
      trend: 'up',
      icon: Shield,
      color: 'text-green-400',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20'
    },
    {
      title: 'Predictions Made',
      value: '156',
      change: '+15%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
      borderColor: 'border-cyan-500/20'
    },
    {
      title: 'System Health',
      value: '99.2%',
      change: 'Stable',
      trend: 'stable',
      icon: Activity,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        
        return (
          <div
            key={index}
            className={`${stat.bgColor} ${stat.borderColor} bg-gray-800 border rounded-xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/10`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.bgColor} p-3 rounded-lg`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
            
            <div className="mt-4 flex items-center text-sm">
              <span className={`${stat.color} font-medium`}>{stat.change}</span>
              <span className="text-gray-400 ml-1">from last hour</span>
            </div>
            
            {/* Mini chart simulation */}
            <div className="mt-3 flex items-end space-x-1 h-8">
              {Array.from({ length: 12 }, (_, i) => (
                <div
                  key={i}
                  className={`${stat.color.replace('text-', 'bg-')} opacity-60 rounded-sm flex-1`}
                  style={{ height: `${Math.random() * 100}%` }}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;