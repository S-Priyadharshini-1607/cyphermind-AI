import React, { useState } from 'react';
import { AlertTriangle, Play, Pause, CheckCircle, Clock, X, Settings } from 'lucide-react';
import { mockIncidentPlaybooks, IncidentPlaybook } from '../../data/mockData';

const IncidentResponse: React.FC = () => {
  const [selectedPlaybook, setSelectedPlaybook] = useState<string>(mockIncidentPlaybooks[0]?.id || '');
  const [playbooks, setPlaybooks] = useState<IncidentPlaybook[]>(mockIncidentPlaybooks);
  const [isExecuting, setIsExecuting] = useState<{ [key: string]: boolean }>({});

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-400" />;
      case 'executing':
        return <Play className="w-4 h-4 text-blue-400 animate-pulse" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'failed':
        return <X className="w-4 h-4 text-red-400" />;
      case 'skipped':
        return <X className="w-4 h-4 text-gray-400" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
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

  const selectedPlaybookData = playbooks.find(p => p.id === selectedPlaybook);

  const handleContinueExecution = () => {
    if (!selectedPlaybookData) return;
    
    setIsExecuting(prev => ({ ...prev, [selectedPlaybook]: true }));
    
    // Find next pending step
    const nextPendingIndex = selectedPlaybookData.steps.findIndex(step => step.status === 'pending');
    
    if (nextPendingIndex !== -1) {
      // Update playbook status to executing
      setPlaybooks(prev => prev.map(playbook => 
        playbook.id === selectedPlaybook 
          ? { ...playbook, status: 'executing' as const }
          : playbook
      ));
      
      // Execute steps one by one
      executeNextStep(nextPendingIndex);
    }
  };
  
  const executeNextStep = (stepIndex: number) => {
    if (!selectedPlaybookData || stepIndex >= selectedPlaybookData.steps.length) {
      setIsExecuting(prev => ({ ...prev, [selectedPlaybook]: false }));
      return;
    }
    
    // Set current step to executing
    setPlaybooks(prev => prev.map(playbook => 
      playbook.id === selectedPlaybook 
        ? {
            ...playbook,
            steps: playbook.steps.map((step, index) => 
              index === stepIndex 
                ? { ...step, status: 'executing' as const, timestamp: new Date() }
                : step
            ),
            updatedAt: new Date()
          }
        : playbook
    ));
    
    // Simulate step execution time (2-4 seconds)
    const executionTime = Math.random() * 2000 + 2000;
    
    setTimeout(() => {
      // Complete current step
      setPlaybooks(prev => prev.map(playbook => 
        playbook.id === selectedPlaybook 
          ? {
              ...playbook,
              steps: playbook.steps.map((step, index) => 
                index === stepIndex 
                  ? { ...step, status: 'completed' as const, timestamp: new Date() }
                  : step
              ),
              updatedAt: new Date()
            }
          : playbook
      ));
      
      // Find next pending step
      const updatedPlaybook = playbooks.find(p => p.id === selectedPlaybook);
      const nextPendingIndex = updatedPlaybook?.steps.findIndex(step => step.status === 'pending');
      
      if (nextPendingIndex !== undefined && nextPendingIndex !== -1) {
        // Continue with next step after a short delay
        setTimeout(() => executeNextStep(nextPendingIndex), 1000);
      } else {
        // All steps completed
        setPlaybooks(prev => prev.map(playbook => 
          playbook.id === selectedPlaybook 
            ? { ...playbook, status: 'completed' as const, updatedAt: new Date() }
            : playbook
        ));
        setIsExecuting(prev => ({ ...prev, [selectedPlaybook]: false }));
      }
    }, executionTime);
  };
  
  const handlePauseExecution = () => {
    setIsExecuting(prev => ({ ...prev, [selectedPlaybook]: false }));
    
    // Update playbook status to pending
    setPlaybooks(prev => prev.map(playbook => 
      playbook.id === selectedPlaybook 
        ? { ...playbook, status: 'pending' as const, updatedAt: new Date() }
        : playbook
    ));
  };
  
  const isCurrentlyExecuting = isExecuting[selectedPlaybook] || false;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <AlertTriangle className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl font-semibold text-white">Autonomous Incident Response</h2>
        </div>
        <p className="text-gray-400">
          AI-generated incident response playbooks with automated execution capabilities and full audit trails.
        </p>
      </div>

      {/* Playbook Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Active Playbooks', value: '3', icon: Play, color: 'text-blue-400' },
          { label: 'Completed Today', value: '12', icon: CheckCircle, color: 'text-green-400' },
          { label: 'Automation Rate', value: '87%', icon: Settings, color: 'text-cyan-400' },
          { label: 'Avg. Response Time', value: '4.2m', icon: Clock, color: 'text-yellow-400' }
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
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Playbook List */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Active Playbooks</h3>
          
          <div className="space-y-3">
            {playbooks.map((playbook) => (
              <button
                key={playbook.id}
                onClick={() => setSelectedPlaybook(playbook.id)}
                className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                  selectedPlaybook === playbook.id
                    ? 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400'
                    : 'bg-gray-900/50 border-gray-600 text-gray-300 hover:border-gray-500'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium truncate">{playbook.title}</h4>
                  <span className={`px-2 py-1 rounded text-xs font-medium border ${getPriorityColor(playbook.priority)}`}>
                    {playbook.priority}
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(playbook.status)}
                    <span className="text-gray-400 capitalize">{playbook.status}</span>
                  </div>
                  <span className="text-gray-400">
                    {playbook.steps.filter(s => s.status === 'completed').length}/{playbook.steps.length} steps
                  </span>
                </div>

                <div className="mt-2 w-full bg-gray-700 rounded-full h-1">
                  <div
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 h-1 rounded-full transition-all duration-500"
                    style={{ width: `${(playbook.steps.filter(s => s.status === 'completed').length / playbook.steps.length) * 100}%` }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Playbook Details */}
        <div className="lg:col-span-2 bg-gray-800 rounded-xl border border-gray-700 p-6">
          {selectedPlaybookData ? (
            <>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">{selectedPlaybookData.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <span>Created: {selectedPlaybookData.createdAt.toLocaleString()}</span>
                    <span>•</span>
                    <span>Updated: {selectedPlaybookData.updatedAt.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getPriorityColor(selectedPlaybookData.priority)}`}>
                    {selectedPlaybookData.priority.toUpperCase()}
                  </span>
                  <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">
                    Edit Playbook
                  </button>
                </div>
              </div>

              {/* Execution Steps */}
              <div className="space-y-4">
                <h4 className="text-white font-medium mb-4">Execution Steps</h4>
                
                {selectedPlaybookData.steps.map((step, index) => (
                  <div
                    key={step.id}
                    className={`p-4 rounded-lg border transition-all duration-200 ${
                      step.status === 'executing'
                        ? 'bg-blue-500/10 border-blue-500/20'
                        : step.status === 'completed'
                        ? 'bg-green-500/10 border-green-500/20'
                        : step.status === 'failed'
                        ? 'bg-red-500/10 border-red-500/20'
                        : 'bg-gray-700/50 border-gray-600'
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-gray-700">
                        <span className="text-sm font-medium text-white">{index + 1}</span>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="text-white font-medium">{step.action.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</h5>
                          <div className="flex items-center space-x-2">
                            {step.automated && (
                              <span className="px-2 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs rounded">
                                AUTO
                              </span>
                            )}
                            {getStatusIcon(step.status)}
                          </div>
                        </div>
                        
                        <p className="text-gray-300 text-sm mb-2">{step.description}</p>
                        
                        {step.timestamp && (
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-400">
                              {step.status === 'completed' ? 'Completed' : 'Started'}: {step.timestamp.toLocaleString()}
                            </span>
                            
                            {step.status === 'pending' && !step.automated && (
                              <button className="text-cyan-400 hover:text-cyan-300 text-xs font-medium">
                                Execute Step
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Playbook Controls */}
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={handleContinueExecution}
                    disabled={isCurrentlyExecuting || selectedPlaybookData?.status === 'completed'}
                    className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Play className="w-4 h-4" />
                    <span>{isCurrentlyExecuting ? 'Executing...' : 'Continue Execution'}</span>
                  </button>
                  <button 
                    onClick={handlePauseExecution}
                    disabled={!isCurrentlyExecuting}
                    className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 disabled:bg-gray-800 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Pause className="w-4 h-4" />
                    <span>Pause</span>
                  </button>
                </div>
                
                <div className="text-sm text-gray-400">
                  {isCurrentlyExecuting ? 'Executing steps...' : 
                   selectedPlaybookData?.status === 'completed' ? 'All steps completed' :
                   'Ready for execution'}
                </div>
              </div>
            </>
          ) : (
            <div className="text-center text-gray-400 py-12">
              <AlertTriangle className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Select a playbook to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* Audit Log */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Action Audit Log</h3>
        
        <div className="space-y-3">
          {[
            { time: '14:23:45', action: 'User account isolated', user: 'System', type: 'automated' },
            { time: '14:22:10', action: 'Threat detected in email', user: 'AI Scanner', type: 'automated' },
            { time: '14:21:33', action: 'Playbook execution started', user: 'admin@company.com', type: 'manual' },
            { time: '14:20:15', action: 'IP address blocked', user: 'System', type: 'automated' }
          ].map((entry, index) => (
            <div
              key={index}
              className="flex items-center justify-between py-3 px-4 bg-gray-900/50 rounded-lg"
            >
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-400 font-mono">{entry.time}</span>
                <span className="text-white">{entry.action}</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  entry.type === 'automated' 
                    ? 'bg-purple-500/10 border border-purple-500/20 text-purple-400'
                    : 'bg-blue-500/10 border border-blue-500/20 text-blue-400'
                }`}>
                  {entry.type.toUpperCase()}
                </span>
              </div>
              <span className="text-gray-400 text-sm">{entry.user}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IncidentResponse;