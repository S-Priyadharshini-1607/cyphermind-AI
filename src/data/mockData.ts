import type { ThreatDetection, NetworkAnomaly, PhishingAnalysis, IncidentPlaybook, ThreatPrediction, CrossChannelThreat } from '../types';

export const mockThreatDetections: ThreatDetection[] = [
  {
    id: '1',
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    type: 'phishing',
    severity: 'critical',
    confidence: 0.94,
    source: 'email-scanner',
    description: 'Sophisticated phishing attempt targeting finance team',
    details: { sender: 'noreply@bank0famerica.com' },
    status: 'active',
    location: { country: 'Russia', lat: 55.7558, lng: 37.6176 }
  },
  {
    id: '2',
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    type: 'network',
    severity: 'high',
    confidence: 0.87,
    source: 'network-monitor',
    description: 'Port scan detected from suspicious IP',
    details: { sourceIp: '192.168.1.100' },
    status: 'investigating',
    location: { country: 'China', lat: 39.9042, lng: 116.4074 }
  },
  {
    id: '3',
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    type: 'social',
    severity: 'medium',
    confidence: 0.76,
    source: 'social-monitor',
    description: 'Malicious QR code shared in company Slack',
    details: { platform: 'slack' },
    status: 'resolved',
    location: { country: 'North Korea', lat: 39.0392, lng: 125.7625 }
  }
];

export const mockNetworkAnomalies: NetworkAnomaly[] = [
  {
    id: '1',
    timestamp: new Date(Date.now() - 1000 * 60 * 2),
    sourceIp: '203.45.78.12',
    targetIp: '10.0.1.45',
    attackType: 'Brute Force SSH',
    severity: 'high',
    confidence: 0.92,
    packets: 15420,
    bytes: 2847592,
    blocked: true,
    location: { country: 'Russia', lat: 55.7558, lng: 37.6176 }
  },
  {
    id: '2',
    timestamp: new Date(Date.now() - 1000 * 60 * 8),
    sourceIp: '95.142.67.89',
    targetIp: '10.0.1.12',
    attackType: 'Port Scan',
    severity: 'medium',
    confidence: 0.78,
    packets: 2847,
    bytes: 185729,
    blocked: false,
    location: { country: 'Iran', lat: 32.4279, lng: 53.6880 }
  }
];

export const mockPhishingAnalyses: PhishingAnalysis[] = [
  {
    id: '1',
    timestamp: new Date(Date.now() - 1000 * 60 * 3),
    sender: 'security@bank0famerica.com',
    subject: 'URGENT: Verify Your Account Immediately',
    confidence: 0.94,
    threats: ['Urgency Language', 'Domain Spoofing', 'Credential Harvesting'],
    highlights: [
      { text: 'URGENT', reason: 'Creates false sense of urgency' },
      { text: 'bank0famerica.com', reason: 'Suspicious domain mimicking Bank of America' },
      { text: 'verify immediately', reason: 'Pressure tactic commonly used in phishing' }
    ],
    urls: [
      { url: 'https://bank0famerica-secure.tk/login', risk: 'malicious', confidence: 0.96 },
      { url: 'https://unsubscribe-links.com', risk: 'suspicious', confidence: 0.72 }
    ]
  }
];

export const mockIncidentPlaybooks: IncidentPlaybook[] = [
  {
    id: '1',
    threatId: '1',
    title: 'Critical Phishing Response - Finance Team',
    status: 'executing',
    priority: 'critical',
    steps: [
      {
        id: '1',
        action: 'isolate_user',
        description: 'Isolate affected user accounts from network',
        status: 'completed',
        timestamp: new Date(Date.now() - 1000 * 60 * 2),
        automated: true
      },
      {
        id: '2',
        action: 'block_sender',
        description: 'Add sender to global blocklist',
        status: 'completed',
        timestamp: new Date(Date.now() - 1000 * 60 * 1),
        automated: true
      },
      {
        id: '3',
        action: 'notify_team',
        description: 'Alert security team and management',
        status: 'executing',
        automated: false
      },
      {
        id: '4',
        action: 'forensic_analysis',
        description: 'Collect and analyze email headers and attachments',
        status: 'pending',
        automated: false
      }
    ],
    createdAt: new Date(Date.now() - 1000 * 60 * 5),
    updatedAt: new Date(Date.now() - 1000 * 60 * 1)
  }
];

export const mockThreatPredictions: ThreatPrediction[] = [
  {
    id: '1',
    targetType: 'user',
    targetId: 'user_finance_001',
    targetName: 'Sarah Chen (Finance)',
    riskScore: 0.87,
    timeframe: '24 hours',
    reasons: [
      'Recent credential stuffing attempts detected',
      'High-value target in finance department',
      'Similar attack patterns observed in peer organizations'
    ],
    suggestedActions: [
      'Enable additional MFA requirements',
      'Monitor all account activities',
      'Restrict access to sensitive financial systems'
    ],
    confidence: 0.82,
    category: 'Credential Compromise'
  },
  {
    id: '2',
    targetType: 'system',
    targetId: 'srv_web_003',
    targetName: 'Customer Portal Server',
    riskScore: 0.74,
    timeframe: '48 hours',
    reasons: [
      'Unusual scanning activity detected',
      'Known vulnerabilities in web framework',
      'Similar servers targeted in recent campaigns'
    ],
    suggestedActions: [
      'Apply security patches immediately',
      'Increase monitoring frequency',
      'Review access controls'
    ],
    confidence: 0.78,
    category: 'Web Application Attack'
  }
];

export const mockCrossChannelThreats: CrossChannelThreat[] = [
  {
    id: '1',
    platform: 'slack',
    content: 'Hey team, check out this cool bonus calculator: [QR Code]',
    threatType: 'Malicious QR Code',
    confidence: 0.89,
    risk: 'high',
    timestamp: new Date(Date.now() - 1000 * 60 * 12),
    metadata: { channel: '#general', user: 'john.doe@company.com' }
  },
  {
    id: '2',
    platform: 'linkedin',
    content: 'Urgent security update required for all employees...',
    threatType: 'Social Engineering',
    confidence: 0.76,
    risk: 'medium',
    timestamp: new Date(Date.now() - 1000 * 60 * 45),
    metadata: { profile: 'fake_it_admin', connections: 142 }
  }
];

export const threatLocations = [
  { country: 'Russia', lat: 55.7558, lng: 37.6176, count: 15 },
  { country: 'China', lat: 39.9042, lng: 116.4074, count: 23 },
  { country: 'North Korea', lat: 39.0392, lng: 125.7625, count: 8 },
  { country: 'Iran', lat: 32.4279, lng: 53.6880, count: 12 },
  { country: 'Brazil', lat: -14.2350, lng: -51.9253, count: 6 }
];