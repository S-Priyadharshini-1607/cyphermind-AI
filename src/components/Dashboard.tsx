import React from 'react';
import StatsCards from './dashboard/StatsCards';
import ThreatMap from './dashboard/ThreatMap';
import ThreatTimeline from './dashboard/ThreatTimeline';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <StatsCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ThreatMap />
        <ThreatTimeline />
      </div>
    </div>
  );
};

export default Dashboard;