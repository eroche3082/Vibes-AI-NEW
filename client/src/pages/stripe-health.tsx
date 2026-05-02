
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, AlertCircle, RefreshCw, CreditCard, DollarSign } from "lucide-react";
import Header from "@/components/layout/Header";

interface HealthCheckResult {
  check: string;
  result: '✅' | '❌' | '⚠️';
  evidence: string;
}

interface StripePlan {
  name: string;
  displayName: string;
  amount: number;
  interval: string;
  features: string[];
  popular?: boolean;
}

interface StripeHealthData {
  status: string;
  timestamp: string;
  markdown: string;
  json: {
    app: string;
    account_id: string;
    products: Array<{name: string; id: string}>;
    prices: Array<{id: string; interval: string; amount: number}>;
    payment_links: Array<{plan: string; url: string}>;
    env: {secret_key: string; publishable_key: string};
    webhook: {planned_url: string; events: string[]};
  };
  checks: HealthCheckResult[];
}

export default function StripeHealth() {
  const [healthData, setHealthData] = useState<StripeHealthData | null>(null);
  const [plans, setPlans] = useState<StripePlan[]>([]);
  const [loading, setLoading] = useState(false);
  const [setupLoading, setSetupLoading] = useState(false);

  const runHealthCheck = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/stripe/health');
      const data = await response.json();
      setHealthData(data);
    } catch (error) {
      console.error('Failed to run Stripe health check:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPlans = async () => {
    try {
      const response = await fetch('/api/stripe/plans');
      const data = await response.json();
      if (data.status === 'success') {
        setPlans(data.plans);
      }
    } catch (error) {
      console.error('Failed to fetch plans:', error);
    }
  };

  const setupPlans = async () => {
    setSetupLoading(true);
    try {
      const response = await fetch('/api/stripe/setup-plans', { method: 'POST' });
      const data = await response.json();
      
      if (data.status === 'success' || data.status === 'partial') {
        // Refresh health check after setup
        await runHealthCheck();
      }
    } catch (error) {
      console.error('Failed to setup plans:', error);
    } finally {
      setSetupLoading(false);
    }
  };

  useEffect(() => {
    runHealthCheck();
    fetchPlans();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case '✅':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case '❌':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case '⚠️':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case '✅':
        return 'bg-green-100 text-green-800';
      case '❌':
        return 'bg-red-100 text-red-800';
      case '⚠️':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatPrice = (cents: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(cents / 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-black">
      <Header title="Stripe LIVE Health" />
      
      <main className="container px-4 py-8 mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2 text-gradient">
              💳 Stripe LIVE Health Dashboard
            </h1>
            <p className="text-muted-foreground">
              Production payment system verification and management
            </p>
          </div>
          
          <div className="flex gap-2">
            <Button 
              onClick={runHealthCheck} 
              disabled={loading}
              variant="outline"
            >
              {loading ? (
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4 mr-2" />
              )}
              Check Health
            </Button>
            
            <Button 
              onClick={setupPlans} 
              disabled={setupLoading}
              className="bg-gradient-to-r from-purple-600 to-pink-500"
            >
              {setupLoading ? (
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <CreditCard className="h-4 w-4 mr-2" />
              )}
              Setup Plans
            </Button>
          </div>
        </div>

        <div className="grid gap-6">
          {/* Overall Status */}
          {healthData && (
            <Card className="border-2 border-gray-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Overall Stripe Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">
                      {healthData.json.account_id !== 'UNKNOWN' ? '✅ LIVE' : '❌ ERROR'}
                    </div>
                    <div className="text-sm text-muted-foreground">Environment</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">
                      {healthData.json.products.length}
                    </div>
                    <div className="text-sm text-muted-foreground">Products</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">
                      {healthData.json.payment_links.length}
                    </div>
                    <div className="text-sm text-muted-foreground">Payment Links</div>
                  </div>
                </div>
                
                {healthData.json.account_id !== 'UNKNOWN' && (
                  <div className="mt-4 p-3 bg-gray-900/50 rounded-lg">
                    <div className="text-sm">
                      <strong>Account ID:</strong> {healthData.json.account_id}
                    </div>
                    <div className="text-sm">
                      <strong>Webhook URL:</strong> {healthData.json.webhook.planned_url}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Health Checks */}
          {healthData && (
            <Card className="border-2 border-gray-800">
              <CardHeader>
                <CardTitle>📋 Health Check Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {healthData.checks.map((check, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-900/50">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(check.result)}
                        <span className="font-medium">{check.check}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-muted-foreground">{check.evidence}</span>
                        <Badge className={getStatusColor(check.result)} variant="secondary">
                          {check.result}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Subscription Plans */}
          <Card className="border-2 border-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Subscription Plans
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {plans.map((plan) => (
                  <div key={plan.name} className="p-4 rounded-lg bg-gray-900/50 border border-gray-700 relative">
                    {plan.popular && (
                      <Badge className="absolute -top-2 left-4 bg-gradient-to-r from-purple-600 to-pink-500">
                        Popular
                      </Badge>
                    )}
                    
                    <div className="text-center mb-4">
                      <h3 className="text-lg font-bold">{plan.displayName}</h3>
                      <div className="text-2xl font-bold text-green-400">
                        {plan.amount === 0 ? 'Free' : formatPrice(plan.amount)}
                      </div>
                      {plan.amount > 0 && (
                        <div className="text-sm text-muted-foreground">per {plan.interval}</div>
                      )}
                    </div>
                    
                    <ul className="space-y-2 text-sm">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <CheckCircle className="h-3 w-3 text-green-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {healthData?.json.payment_links.find(link => link.plan === plan.name) && (
                      <div className="mt-4">
                        <Badge className="w-full justify-center bg-green-100 text-green-800">
                          Payment Link Ready
                        </Badge>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Payment Links */}
          {healthData?.json.payment_links.length > 0 && (
            <Card className="border-2 border-gray-800">
              <CardHeader>
                <CardTitle>🔗 Active Payment Links</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {healthData.json.payment_links.map((link, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-900/50">
                      <div>
                        <span className="font-medium capitalize">{link.plan} Plan</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <a 
                          href={link.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:underline text-sm"
                        >
                          {link.url}
                        </a>
                        <Badge className="bg-green-100 text-green-800">
                          Live
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Webhook Configuration */}
          {healthData && (
            <Card className="border-2 border-gray-800">
              <CardHeader>
                <CardTitle>🔔 Webhook Configuration</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <strong>Endpoint URL:</strong>
                    <code className="ml-2 p-1 bg-gray-800 rounded text-sm">
                      {healthData.json.webhook.planned_url}
                    </code>
                  </div>
                  
                  <div>
                    <strong>Events:</strong>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {healthData.json.webhook.events.map((event) => (
                        <Badge key={event} variant="outline" className="text-xs">
                          {event}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
