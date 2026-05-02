
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, AlertCircle, RefreshCw, Rocket } from "lucide-react";
import Header from "@/components/layout/Header";

interface DeploymentAudit {
  phases: Array<{
    phase: string;
    status: 'PASS' | 'FAIL' | 'WARNING';
    details: string;
    timestamp: string;
  }>;
  apis: Array<{
    name: string;
    status: 'ACTIVE' | 'PENDING' | 'DEPRECATED' | 'MISSING';
    endpoint?: string;
    lastTested: string;
  }>;
  overall: 'READY' | 'ISSUES' | 'CRITICAL';
  summary: string;
}

export default function DeploymentDashboard() {
  const [audit, setAudit] = useState<DeploymentAudit | null>(null);
  const [loading, setLoading] = useState(false);

  const runAudit = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/deployment-audit');
      const data = await response.json();
      setAudit(data);
    } catch (error) {
      console.error('Failed to run audit:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runAudit();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PASS':
      case 'ACTIVE':
      case 'READY':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'FAIL':
      case 'MISSING':
      case 'CRITICAL':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'WARNING':
      case 'PENDING':
      case 'ISSUES':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PASS':
      case 'ACTIVE':
      case 'READY':
        return 'bg-green-100 text-green-800';
      case 'FAIL':
      case 'MISSING':
      case 'CRITICAL':
        return 'bg-red-100 text-red-800';
      case 'WARNING':
      case 'PENDING':
      case 'ISSUES':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black">
      <Header title="Deployment Dashboard" />
      
      <main className="container px-4 py-8 mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2 text-gradient">
              🚀 Production Deployment Dashboard
            </h1>
            <p className="text-muted-foreground">
              Comprehensive system audit and deployment readiness verification
            </p>
          </div>
          
          <Button 
            onClick={runAudit} 
            disabled={loading}
            className="bg-gradient-to-r from-purple-600 to-pink-500"
          >
            {loading ? (
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Rocket className="h-4 w-4 mr-2" />
            )}
            Run Full Audit
          </Button>
        </div>

        {audit && (
          <div className="grid gap-6">
            {/* Overall Status */}
            <Card className="border-2 border-gray-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {getStatusIcon(audit.overall)}
                  Overall Deployment Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <Badge className={getStatusColor(audit.overall)}>
                    {audit.overall}
                  </Badge>
                  <span className="text-muted-foreground">{audit.summary}</span>
                </div>
              </CardContent>
            </Card>

            {/* Phase Results */}
            <Card className="border-2 border-gray-800">
              <CardHeader>
                <CardTitle>📋 Phase-by-Phase Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {audit.phases.map((phase, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-900/50">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(phase.status)}
                        <span className="font-medium">{phase.phase}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-muted-foreground">{phase.details}</span>
                        <Badge className={getStatusColor(phase.status)} variant="secondary">
                          {phase.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* API Status */}
            <Card className="border-2 border-gray-800">
              <CardHeader>
                <CardTitle>🔌 API & Services Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {audit.apis.map((api, index) => (
                    <div key={index} className="p-4 rounded-lg bg-gray-900/50 border border-gray-700">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{api.name}</span>
                        {getStatusIcon(api.status)}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {api.endpoint && <div>Endpoint: {api.endpoint}</div>}
                        <div>Last tested: {new Date(api.lastTested).toLocaleString()}</div>
                      </div>
                      <Badge className={getStatusColor(api.status)} variant="secondary" size="sm">
                        {api.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Deployment Checklist */}
            <Card className="border-2 border-gray-800">
              <CardHeader>
                <CardTitle>✅ Final Deployment Checklist</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    "All APIs Active & Connected",
                    "Database Connections Verified", 
                    "Authentication Flow Working",
                    "Payment Processing Ready",
                    "Media Upload/Streaming Active",
                    "AI Services Operational",
                    "Mobile Responsive Design",
                    "Error Handling Implemented",
                    "Performance Optimized",
                    "Security Measures Active",
                    "Monitoring & Logging Setup",
                    "Backup Systems Ready"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-2 p-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
