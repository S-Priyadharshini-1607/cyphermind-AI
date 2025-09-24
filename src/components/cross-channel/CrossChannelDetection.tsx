import React, { useState } from 'react';
import { Users, MessageSquare, QrCode, AlertTriangle, ExternalLink, Shield, Upload, FileImage, Trash2, Check } from 'lucide-react';
import { mockCrossChannelThreats } from '../../data/mockData';

const CrossChannelDetection: React.FC = () => {
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [uploadedQRImages, setUploadedQRImages] = useState<File[]>([]);
  const [isAnalyzingQR, setIsAnalyzingQR] = useState(false);
  const [qrAnalysisResults, setQRAnalysisResults] = useState<Array<{
    id: string;
    filename: string;
    url: string;
    risk: 'safe' | 'suspicious' | 'malicious';
    confidence: number;
    timestamp: Date;
    threats: string[];
  }>>([]);

  const platforms = [
    { id: 'all', name: 'All Platforms', icon: Users },
    { id: 'slack', name: 'Slack', icon: MessageSquare },
    { id: 'linkedin', name: 'LinkedIn', icon: Users },
    { id: 'whatsapp', name: 'WhatsApp', icon: MessageSquare },
    { id: 'qr', name: 'QR Codes', icon: QrCode }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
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

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'slack':
        return <MessageSquare className="w-5 h-5 text-purple-400" />;
      case 'linkedin':
        return <Users className="w-5 h-5 text-blue-400" />;
      case 'whatsapp':
        return <MessageSquare className="w-5 h-5 text-green-400" />;
      case 'qr':
        return <QrCode className="w-5 h-5 text-orange-400" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-gray-400" />;
    }
  };

  const filteredThreats = selectedPlatform === 'all' 
    ? mockCrossChannelThreats 
    : mockCrossChannelThreats.filter(threat => threat.platform === selectedPlatform);

  const handleQRUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    if (imageFiles.length > 0) {
      setUploadedQRImages(prev => [...prev, ...imageFiles]);
      analyzeQRCodes(imageFiles);
    }
  };

  const analyzeQRCodes = (files: File[]) => {
    setIsAnalyzingQR(true);
    
    // Simulate QR code analysis for each file
    files.forEach((file, index) => {
      setTimeout(() => {
        const mockResults = [
          {
            url: 'https://bit.ly/suspicious-link-2024',
            risk: 'malicious' as const,
            confidence: 0.94,
            threats: ['URL Shortener', 'Suspicious Domain', 'Phishing Campaign']
          },
          {
            url: 'https://company-bonus.tk/claim-now',
            risk: 'malicious' as const,
            confidence: 0.89,
            threats: ['Fake Domain', 'Credential Harvesting', 'Social Engineering']
          },
          {
            url: 'https://legitimate-site.com/promo',
            risk: 'safe' as const,
            confidence: 0.15,
            threats: []
          },
          {
            url: 'https://survey-rewards.net/win',
            risk: 'suspicious' as const,
            confidence: 0.72,
            threats: ['Survey Scam', 'Data Collection']
          }
        ];
        
        const randomResult = mockResults[Math.floor(Math.random() * mockResults.length)];
        
        const newResult = {
          id: Date.now().toString() + index,
          filename: file.name,
          url: randomResult.url,
          risk: randomResult.risk,
          confidence: randomResult.confidence,
          timestamp: new Date(),
          threats: randomResult.threats
        };
        
        setQRAnalysisResults(prev => [...prev, newResult]);
        
        if (index === files.length - 1) {
          setIsAnalyzingQR(false);
        }
      }, (index + 1) * 1500);
    });
  };

  const handleRemoveQRImage = (index: number) => {
    setUploadedQRImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleBrowseQRFiles = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.multiple = true;
    input.onchange = (e) => handleQRUpload(e as any);
    input.click();
  };

  const getRiskColorForQR = (risk: string) => {
    switch (risk) {
      case 'malicious':
        return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'suspicious':
        return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
      case 'safe':
        return 'text-green-400 bg-green-500/10 border-green-500/20';
      default:
        return 'text-gray-400 bg-gray-500/10 border-gray-500/20';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Users className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl font-semibold text-white">Cross-Channel Threat Detection</h2>
        </div>
        <p className="text-gray-400">
          Multi-modal threat detection across social media, messaging platforms, and QR codes using advanced NLP and computer vision.
        </p>
      </div>

      {/* Platform Filters */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Monitored Platforms</h3>
        
        <div className="flex flex-wrap gap-3">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            const isActive = selectedPlatform === platform.id;
            
            return (
              <button
                key={platform.id}
                onClick={() => setSelectedPlatform(platform.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-all duration-200 ${
                  isActive
                    ? 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400'
                    : 'bg-gray-900/50 border-gray-600 text-gray-300 hover:border-gray-500 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium">{platform.name}</span>
                {isActive && (
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Threat Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Threats', value: '47', change: '+12%', color: 'text-red-400' },
          { label: 'QR Codes Scanned', value: '1,284', change: '+8%', color: 'text-orange-400' },
          { label: 'Social Posts Analyzed', value: '8,924', change: '+15%', color: 'text-blue-400' },
          { label: 'Messages Filtered', value: '24,687', change: '+6%', color: 'text-green-400' }
        ].map((stat, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-xl border border-gray-700 p-6 hover:border-gray-600 transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm font-medium">{stat.label}</span>
              <span className={`text-xs font-medium ${stat.color}`}>{stat.change}</span>
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <div className="mt-2 w-full bg-gray-700 rounded-full h-1">
              <div
                className={`h-1 rounded-full bg-gradient-to-r ${stat.color.replace('text-', 'from-')} to-transparent transition-all duration-1000`}
                style={{ width: `${Math.random() * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Active Threats */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">Cross-Channel Threats</h3>
          <div className="flex items-center space-x-2 text-sm text-gray-400">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span>Real-time monitoring active</span>
          </div>
        </div>

        <div className="space-y-4">
          {filteredThreats.map((threat) => (
            <div
              key={threat.id}
              className="bg-gray-900/50 rounded-lg p-4 border border-gray-700/50 hover:border-gray-600 transition-all duration-200"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  {getPlatformIcon(threat.platform)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <h4 className="text-white font-medium">{threat.threatType}</h4>
                      <span className="text-gray-400 text-sm capitalize">
                        via {threat.platform}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getRiskColor(threat.risk)}`}>
                        {threat.risk.toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-400">
                        {Math.round(threat.confidence * 100)}%
                      </span>
                    </div>
                  </div>

                  <div className="bg-gray-800 rounded p-3 mb-3">
                    <p className="text-gray-300 text-sm italic">
                      "{threat.content}"
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <span>{new Date(threat.timestamp).toLocaleString()}</span>
                      <span>•</span>
                      <span>
                        {threat.platform === 'slack' && `Channel: ${threat.metadata?.channel}`}
                        {threat.platform === 'linkedin' && `Profile: ${threat.metadata?.profile}`}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button className="text-cyan-400 hover:text-cyan-300 text-xs font-medium flex items-center space-x-1">
                        <Shield className="w-3 h-3" />
                        <span>Block</span>
                      </button>
                      <span className="text-gray-600">•</span>
                      <button className="text-gray-400 hover:text-gray-300 text-xs font-medium flex items-center space-x-1">
                        <ExternalLink className="w-3 h-3" />
                        <span>Investigate</span>
                      </button>
                    </div>
                  </div>

                  {/* Confidence indicator */}
                  <div className="mt-3">
                    <div className="w-full bg-gray-700 rounded-full h-1">
                      <div
                        className="bg-gradient-to-r from-yellow-500 to-red-500 h-1 rounded-full transition-all duration-500"
                        style={{ width: `${threat.confidence * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* QR Code Scanner */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <QrCode className="w-6 h-6 text-orange-400" />
          <h3 className="text-lg font-semibold text-white">QR Code Analysis</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-white font-medium mb-3">Upload QR Code</h4>
            <div 
              className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-gray-500 transition-colors cursor-pointer"
              onClick={handleBrowseQRFiles}
              onDragOver={(e) => {
                e.preventDefault();
                e.currentTarget.classList.add('border-cyan-500');
              }}
              onDragLeave={(e) => {
                e.preventDefault();
                e.currentTarget.classList.remove('border-cyan-500');
              }}
              onDrop={(e) => {
                e.preventDefault();
                e.currentTarget.classList.remove('border-cyan-500');
                const files = Array.from(e.dataTransfer.files);
                const imageFiles = files.filter(file => file.type.startsWith('image/'));
                if (imageFiles.length > 0) {
                  setUploadedQRImages(prev => [...prev, ...imageFiles]);
                  analyzeQRCodes(imageFiles);
                }
              }}
            >
              <QrCode className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-400 mb-2">Drop QR code images here or click to upload</p>
              <div className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">
                Browse Files
              </div>
              <p className="text-xs text-gray-500 mt-2">Supports: PNG, JPG, JPEG, GIF, WebP</p>
            </div>
            
            {/* Uploaded QR Images */}
            {uploadedQRImages.length > 0 && (
              <div className="mt-4 space-y-2">
                <h5 className="text-sm font-medium text-gray-300">Uploaded Images</h5>
                {uploadedQRImages.map((file, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-700 p-3 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileImage className="w-5 h-5 text-cyan-400" />
                      <div>
                        <span className="text-sm text-gray-300">{file.name}</span>
                        <p className="text-xs text-gray-400">
                          {(file.size / 1024).toFixed(1)} KB • {file.type}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveQRImage(index);
                      }}
                      className="text-red-400 hover:text-red-300 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            {/* Analysis Status */}
            {isAnalyzingQR && (
              <div className="mt-4 bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                  <span className="text-blue-400 font-medium">Analyzing QR codes with AI...</span>
                </div>
              </div>
            )}
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-3">Analysis Results</h4>
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {qrAnalysisResults.length > 0 ? (
                qrAnalysisResults.map((result) => (
                  <div
                    key={result.id}
                    className={`p-4 rounded-lg border ${getRiskColorForQR(result.risk)}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <FileImage className="w-4 h-4 text-gray-400" />
                          <span className="text-xs text-gray-400 truncate">{result.filename}</span>
                        </div>
                        <span className="text-sm text-gray-300 font-mono break-all">
                          {result.url}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 ml-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium border ${getRiskColorForQR(result.risk)}`}>
                          {result.risk.toUpperCase()}
                        </span>
                        <ExternalLink className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                    
                    {result.threats.length > 0 && (
                      <div className="mb-2">
                        <div className="flex flex-wrap gap-1">
                          {result.threats.map((threat, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-gray-700 text-xs text-gray-300 rounded"
                            >
                              {threat}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400">
                        {result.confidence > 0 ? `${Math.round(result.confidence * 100)}% confidence` : 'Low risk'}
                      </span>
                      <span className="text-xs text-gray-400">
                        {result.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                    
                    {/* Confidence bar */}
                    {result.confidence > 0 && (
                      <div className="mt-2 w-full bg-gray-700 rounded-full h-1">
                        <div
                          className={`h-1 rounded-full transition-all duration-500 ${
                            result.risk === 'malicious' 
                              ? 'bg-gradient-to-r from-red-500 to-orange-500'
                              : result.risk === 'suspicious'
                              ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                              : 'bg-gradient-to-r from-green-500 to-blue-500'
                          }`}
                          style={{ width: `${result.confidence * 100}%` }}
                        />
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center text-gray-400 py-8">
                  <QrCode className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Upload QR code images to analyze</p>
                  <p className="text-xs mt-1">AI will detect malicious URLs and threats</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrossChannelDetection;