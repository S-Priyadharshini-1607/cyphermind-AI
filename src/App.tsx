import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './components/Dashboard';
import PhishingDetection from './components/phishing/PhishingDetection';
import NetworkMonitoring from './components/network/NetworkMonitoring';
import CrossChannelDetection from './components/cross-channel/CrossChannelDetection';
import ThreatPredictions from './components/predictions/ThreatPredictions';
import IncidentResponse from './components/playbooks/IncidentResponse';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'phishing':
        return <PhishingDetection />;
      case 'network':
        return <NetworkMonitoring />;
      case 'cross-channel':
        return <CrossChannelDetection />;
      case 'predictions':
        return <ThreatPredictions />;
      case 'playbooks':
        return <IncidentResponse />;
      case 'settings':
        return (
          <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">System Settings</h2>
            <p className="text-gray-400">Configuration panel coming soon...</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="flex">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        
        <main className="flex-1 p-6 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;