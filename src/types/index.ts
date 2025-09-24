export interface ThreatDetection {
  id: string;
  timestamp: Date;
  type: 'phishing' | 'network' | 'social' | 'qr' | 'prediction';
  severity: 'low' | 'medium' | 'high' | 'critical';
  confidence: number;
  source: string;
  description: string;
  details: any;
  status: 'active' | 'investigating' | 'resolved' | 'false_positive';
  assignee?: string;
  location?: {
    country: string;
    lat: number;
    lng: number;
  };
}

export interface NetworkAnomaly {
  id: string;
  timestamp: Date;
  sourceIp: string;
  targetIp: string;
  attackType: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  confidence: number;
  packets: number;
  bytes: number;
  blocked: boolean;
  location: {
    country: string;
    lat: number;
    lng: number;
  };
}

export interface PhishingAnalysis {
  id: string;
  timestamp: Date;
  sender: string;
  subject: string;
  confidence: number;
  threats: string[];
  highlights: Array<{
    text: string;
    reason: string;
  }>;
  urls: Array<{
    url: string;
    risk: 'safe' | 'suspicious' | 'malicious';
    confidence: number;
  }>;
}

export interface IncidentPlaybook {
  id: string;
  threatId: string;
  title: string;
  status: 'pending' | 'executing' | 'completed' | 'failed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  steps: Array<{
    id: string;
    action: string;
    description: string;
    status: 'pending' | 'executing' | 'completed' | 'failed' | 'skipped';
    timestamp?: Date;
    automated: boolean;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

export interface ThreatPrediction {
  id: string;
  targetType: 'user' | 'system' | 'network';
  targetId: string;
  targetName: string;
  riskScore: number;
  timeframe: string;
  reasons: string[];
  suggestedActions: string[];
  confidence: number;
  category: string;
}

export interface CrossChannelThreat {
  id: string;
  platform: 'twitter' | 'linkedin' | 'whatsapp' | 'slack' | 'qr';
  content: string;
  threatType: string;
  confidence: number;
  risk: 'low' | 'medium' | 'high' | 'critical';
  timestamp: Date;
  metadata: any;
}