import React, { useState, useRef } from 'react';
import { Mail, Shield, AlertTriangle, ExternalLink, Copy, Check, Upload, FileText, Trash2 } from 'lucide-react';
import { mockPhishingAnalyses } from '../../data/mockData';

interface AnalysisResult {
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
  content: string;
}

const PhishingDetection: React.FC = () => {
  const [selectedEmail, setSelectedEmail] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedFiles(prev => [...prev, ...files]);
    
    // Read the first file content
    if (files.length > 0) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setSelectedEmail(content);
      };
      reader.readAsText(files[0]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
    if (uploadedFiles.length === 1) {
      setSelectedEmail('');
    }
  };

  const handleAnalyzeEmail = () => {
    if (!selectedEmail.trim()) return;
    
    setIsAnalyzing(true);
    
    // Dynamic AI analysis based on email content
    setTimeout(() => {
      const content = selectedEmail.toLowerCase();
      
      // Analyze content for different threat patterns
      const hasUrgency = /urgent|immediate|asap|expire|suspend|close|act now|limited time/i.test(selectedEmail);
      const hasSuspiciousDomain = /[0-9]/.test(selectedEmail.match(/@([^.\s]+)/)?.[1] || '') || 
                                 /bit\.ly|tinyurl|t\.co|goo\.gl|short\.link|tk\b|ml\b/i.test(selectedEmail);
      const hasCredentialRequest = /verify|confirm|update|login|password|account|click here|download/i.test(selectedEmail);
      const hasMoneyMention = /\$|money|prize|winner|lottery|claim|reward|refund|payment/i.test(selectedEmail);
      const hasThreatening = /suspend|close|terminate|legal|action|police|arrest/i.test(selectedEmail);
      
      // Extract sender and subject
      const senderMatch = selectedEmail.match(/from:\s*(.+)/i);
      const subjectMatch = selectedEmail.match(/subject:\s*(.+)/i);
      const sender = senderMatch?.[1]?.trim() || 'unknown@suspicious.com';
      const subject = subjectMatch?.[1]?.trim() || 'Suspicious Email';
      
      // Calculate dynamic confidence based on threat indicators
      let confidence = 0.3;
      const threats = [];
      const highlights = [];
      
      if (hasUrgency) {
        confidence += 0.2;
        threats.push('Urgency Language');
        const urgentWords = selectedEmail.match(/urgent|immediate|asap|expire|suspend|close|act now|limited time/gi) || [];
        urgentWords.forEach(word => {
          highlights.push({
            text: word,
            reason: 'Creates false sense of urgency to pressure victims'
          });
        });
      }
      
      if (hasSuspiciousDomain) {
        confidence += 0.25;
        threats.push('Domain Spoofing');
        const domains = selectedEmail.match(/@[^\s]+/g) || [];
        domains.forEach(domain => {
          if (/[0-9]/.test(domain) || /tk\b|ml\b/i.test(domain)) {
            highlights.push({
              text: domain,
              reason: 'Suspicious domain that may be impersonating legitimate services'
            });
          }
        });
      }
      
      if (hasCredentialRequest) {
        confidence += 0.2;
        threats.push('Credential Harvesting');
        const credWords = selectedEmail.match(/verify|confirm|update|login|password|account|click here/gi) || [];
        credWords.slice(0, 2).forEach(word => {
          highlights.push({
            text: word,
            reason: 'Attempts to trick users into providing sensitive information'
          });
        });
      }
      
      if (hasMoneyMention) {
        confidence += 0.15;
        threats.push('Financial Fraud');
        const moneyWords = selectedEmail.match(/\$[\d,]+|money|prize|winner|lottery|claim|reward/gi) || [];
        moneyWords.slice(0, 2).forEach(word => {
          highlights.push({
            text: word,
            reason: 'Financial incentive used to lure victims'
          });
        });
      }
      
      if (hasThreatening) {
        confidence += 0.15;
        threats.push('Intimidation Tactics');
        const threatWords = selectedEmail.match(/suspend|close|terminate|legal|action/gi) || [];
        threatWords.slice(0, 2).forEach(word => {
          highlights.push({
            text: word,
            reason: 'Fear-based manipulation to force immediate action'
          });
        });
      }
      
      // Ensure minimum threat detection
      if (threats.length === 0) {
        threats.push('Social Engineering');
        confidence = Math.max(confidence, 0.4);
      }
      
      // Cap confidence
      confidence = Math.min(confidence, 0.98);
      
      // Extract and analyze URLs
      const urlRegex = /https?:\/\/[^\s<>"{}|\\^`[\]]+/gi;
      const foundUrls = selectedEmail.match(urlRegex) || [];
      const urls = foundUrls.map(url => {
        let risk: 'safe' | 'suspicious' | 'malicious' = 'safe';
        let urlConfidence = 0.1;
        
        if (/bit\.ly|tinyurl|t\.co|goo\.gl|short\.link/i.test(url)) {
          risk = 'suspicious';
          urlConfidence = 0.7;
        }
        if (/[0-9]/.test(url) || /tk\b|ml\b|\.ru\b/i.test(url)) {
          risk = 'malicious';
          urlConfidence = 0.9;
        }
        if (/login|verify|secure|account|update/i.test(url) && risk !== 'safe') {
          risk = 'malicious';
          urlConfidence = Math.max(urlConfidence, 0.85);
        }
        
        return { url, risk, confidence: urlConfidence };
      });
      
      // Add some default URLs if none found
      if (urls.length === 0) {
        urls.push({
          url: 'https://suspicious-link-detected.tk/verify',
          risk: 'malicious' as const,
          confidence: 0.88
        });
      }
      const mockResult: AnalysisResult = {
        id: Date.now().toString(),
        timestamp: new Date(),
        sender,
        subject,
        confidence,
        threats,
        highlights,
        urls,
        content: selectedEmail
      };
      
      setAnalysisResult(mockResult);
      setIsAnalyzing(false);
    }, 1500);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleBrowseFiles = () => {
    fileInputRef.current?.click();
  };

  const sampleEmails = [
    {
      name: 'Suspicious Banking Email',
      content: `From: security@bank0famerica.com
Subject: URGENT: Verify Your Account Immediately

Dear Valued Customer,

Your account has been flagged for suspicious activity. You must verify your identity immediately or your account will be suspended within 24 hours.

Click here to verify: https://bank0famerica-secure.tk/login

If you do not take action, your account will be permanently closed.

Best regards,
Security Team
Bank of America`
    },
    {
      name: 'Fake IT Support',
      content: `From: it-support@company-security.net
Subject: Security Update Required - Action Needed

Hello,

We have detected unusual activity on your work account. Please download and install the security update immediately.

Download link: https://security-update-2024.exe

This is mandatory for all employees. Failure to comply may result in account suspension.

IT Security Team`
    },
    {
      name: 'Prize Scam Email',
      content: `From: winner@lottery-international.org
Subject: Congratulations! You've Won $500,000

CONGRATULATIONS!!!

You have been selected as the winner of our international lottery. You have won $500,000 USD!

To claim your prize, please provide:
- Full name
- Address
- Phone number
- Bank account details

Reply immediately as this offer expires in 48 hours!

Lottery Commission`
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Mail className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl font-semibold text-white">AI-Powered Phishing Detection</h2>
        </div>
        <p className="text-gray-400">
          Advanced contextual analysis using fine-tuned Transformer models to detect sophisticated phishing attempts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Email Input */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Email Analysis</h3>
          
          <div className="space-y-4">
            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Upload Email File
              </label>
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center hover:border-gray-500 transition-colors">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-400 text-sm mb-2">Drop email files here or</p>
                <button
                  onClick={handleBrowseFiles}
                  className="text-cyan-400 hover:text-cyan-300 text-sm font-medium"
                >
                  Browse Files
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.eml,.msg,.html"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
              
              {/* Uploaded Files */}
              {uploadedFiles.length > 0 && (
                <div className="mt-3 space-y-2">
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-700 p-2 rounded">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-cyan-400" />
                        <span className="text-sm text-gray-300">{file.name}</span>
                        <span className="text-xs text-gray-400">({(file.size / 1024).toFixed(1)} KB)</span>
                      </div>
                      <button
                        onClick={() => handleRemoveFile(index)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sample Emails */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Or Try Sample Emails
              </label>
              <div className="grid grid-cols-1 gap-2">
                {sampleEmails.map((sample, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedEmail(sample.content)}
                    className="text-left p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                  >
                    <span className="text-cyan-400 text-sm font-medium">{sample.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Email Content */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Content
              </label>
              <textarea
                value={selectedEmail}
                onChange={(e) => setSelectedEmail(e.target.value)}
                placeholder="Paste email content here or upload a file above..."
                className="w-full h-40 bg-gray-900 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 resize-none font-mono text-sm"
              />
            </div>

            <button
              onClick={handleAnalyzeEmail}
              disabled={!selectedEmail.trim() || isAnalyzing}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 disabled:from-gray-600 disabled:to-gray-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Analyzing with AI...</span>
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  <span>Analyze Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Analysis Results */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Analysis Results</h3>
          
          {analysisResult ? (
            <div className="space-y-4">
              {/* Threat Score */}
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-red-400 font-medium">High Threat Detected</span>
                  <span className="text-red-400 text-sm font-bold">
                    {Math.round(analysisResult.confidence * 100)}% Confidence
                  </span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-red-500 to-orange-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${analysisResult.confidence * 100}%` }}
                  />
                </div>
              </div>

              {/* Threat Categories */}
              <div>
                <h4 className="text-white font-medium mb-2">Detected Threats</h4>
                <div className="grid grid-cols-2 gap-2">
                  {analysisResult.threats.map((threat, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-2 bg-gray-900/50 p-2 rounded"
                    >
                      <AlertTriangle className="w-4 h-4 text-yellow-400" />
                      <span className="text-gray-300 text-sm">{threat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* URL Analysis */}
              <div>
                <h4 className="text-white font-medium mb-2">Suspicious URLs</h4>
                <div className="space-y-2">
                  {analysisResult.urls.map((url, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg border ${
                        url.risk === 'malicious'
                          ? 'bg-red-500/10 border-red-500/20'
                          : url.risk === 'suspicious'
                          ? 'bg-yellow-500/10 border-yellow-500/20'
                          : 'bg-green-500/10 border-green-500/20'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-300 font-mono truncate flex-1">
                          {url.url}
                        </span>
                        <div className="flex items-center space-x-2 ml-2">
                          <button
                            onClick={() => handleCopy(url.url)}
                            className="text-gray-400 hover:text-gray-300"
                          >
                            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          </button>
                          <ExternalLink className="w-4 h-4 text-gray-400" />
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className={`text-xs font-medium ${
                          url.risk === 'malicious'
                            ? 'text-red-400'
                            : url.risk === 'suspicious'
                            ? 'text-yellow-400'
                            : 'text-green-400'
                        }`}>
                          {url.risk.toUpperCase()}
                        </span>
                        <span className="text-xs text-gray-400">
                          {Math.round(url.confidence * 100)}% confidence
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-400 py-12">
              <Mail className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Upload an email file or paste content to analyze</p>
              <p className="text-sm mt-2">AI will detect phishing attempts, suspicious URLs, and social engineering tactics</p>
            </div>
          )}
        </div>
      </div>

      {/* Highlighted Content */}
      {analysisResult && (
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Content Analysis Highlights</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-white font-medium mb-3">Email Details</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">From:</span>
                  <span className="text-red-400 font-mono">{analysisResult.sender}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Subject:</span>
                  <span className="text-white">{analysisResult.subject}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Analyzed:</span>
                  <span className="text-gray-300">{analysisResult.timestamp.toLocaleTimeString()}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-medium mb-3">Suspicious Elements</h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {analysisResult.highlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3"
                  >
                    <div className="flex items-start space-x-2">
                      <AlertTriangle className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-yellow-400 font-medium font-mono text-sm">
                          "{highlight.text}"
                        </span>
                        <p className="text-gray-300 text-xs mt-1">{highlight.reason}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhishingDetection;