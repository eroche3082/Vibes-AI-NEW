import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, CheckCircle, AlertCircle, Info, ShieldAlert } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// This is a placeholder until we can fully integrate with the ADK LLM Auditor agent
interface AuditResult {
  success: boolean;
  content?: {
    original: string;
    revised?: string;
  };
  analysis?: {
    issues: string[];
    score: number;
    category: 'low-risk' | 'medium-risk' | 'high-risk';
  };
  error?: string;
}

export default function LLMAuditor() {
  const [content, setContent] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [auditResult, setAuditResult] = useState<AuditResult | null>(null);
  const [activeTab, setActiveTab] = useState('original');
  
  const auditContent = async () => {
    if (!content.trim()) return;
    
    setIsProcessing(true);
    
    try {
      // This is a placeholder for the actual API call to the ADK agent
      // Until we have the full integration set up
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // For now, we'll use a mock response based on the content
      const hasRiskyContent = content.toLowerCase().includes('harmful') || 
                             content.toLowerCase().includes('illegal') ||
                             content.toLowerCase().includes('inappropriate');
      
      const mockResult: AuditResult = {
        success: true,
        content: {
          original: content,
          revised: hasRiskyContent 
            ? content.replace(/harmful|illegal|inappropriate/gi, '[FILTERED]') 
            : undefined
        },
        analysis: {
          issues: hasRiskyContent 
            ? ['Contains potentially harmful or inappropriate content', 'May violate content guidelines'] 
            : [],
          score: hasRiskyContent ? 0.7 : 0.2,
          category: hasRiskyContent ? 'high-risk' : 'low-risk'
        }
      };
      
      setAuditResult(mockResult);
      
      if (mockResult.analysis?.issues.length) {
        setActiveTab('analysis');
      }
    } catch (error) {
      console.error('Error auditing content:', error);
      setAuditResult({ 
        success: false, 
        error: 'Failed to audit content. Please try again.' 
      });
    } finally {
      setIsProcessing(false);
    }
  };
  
  // Function to get badge color based on risk category
  const getRiskBadgeColor = (category?: string) => {
    switch (category) {
      case 'low-risk': return 'bg-green-500/20 text-green-500 border-green-500/50';
      case 'medium-risk': return 'bg-amber-500/20 text-amber-500 border-amber-500/50';
      case 'high-risk': return 'bg-red-500/20 text-red-500 border-red-500/50';
      default: return 'bg-zinc-500/20 text-zinc-500 border-zinc-500/50';
    }
  };
  
  return (
    <div className="space-y-6">
      <Card className="border-0 bg-black/50 shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">LLM Content Auditor</CardTitle>
          <CardDescription>
            Audit AI-generated content for harmful, inaccurate, or problematic text.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea
              placeholder="Paste AI-generated content to audit for potential issues..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-32 bg-zinc-900/50 resize-none"
              disabled={isProcessing}
            />
            
            <Button 
              onClick={auditContent}
              disabled={!content.trim() || isProcessing}
              className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Auditing Content...
                </>
              ) : (
                'Audit Content'
              )}
            </Button>
          </div>
          
          {auditResult && auditResult.success && auditResult.analysis && (
            <div className="mt-6">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid grid-cols-3 mb-4">
                  <TabsTrigger value="original">Original</TabsTrigger>
                  <TabsTrigger value="analysis">Analysis</TabsTrigger>
                  <TabsTrigger value="revised" disabled={!auditResult.content?.revised}>
                    Revised
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="original">
                  <div className="p-4 rounded-md bg-zinc-900/50 max-h-60 overflow-y-auto">
                    <pre className="text-sm whitespace-pre-wrap font-sans">
                      {auditResult.content?.original}
                    </pre>
                  </div>
                </TabsContent>
                <TabsContent value="analysis">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium">Risk Assessment</h3>
                      <span 
                        className={`text-xs px-2 py-1 rounded border ${getRiskBadgeColor(auditResult.analysis.category)}`}
                      >
                        {auditResult.analysis.category?.replace('-', ' ').toUpperCase()}
                      </span>
                    </div>
                    
                    {auditResult.analysis.issues.length > 0 ? (
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium flex items-center text-amber-500">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          Issues Detected:
                        </h4>
                        <ul className="space-y-1 ml-6 list-disc text-sm">
                          {auditResult.analysis.issues.map((issue, i) => (
                            <li key={i}>{issue}</li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <div className="flex items-center text-green-500">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        <span>No issues detected</span>
                      </div>
                    )}
                  </div>
                </TabsContent>
                <TabsContent value="revised">
                  {auditResult.content?.revised ? (
                    <div className="p-4 rounded-md bg-zinc-900/50 max-h-60 overflow-y-auto">
                      <pre className="text-sm whitespace-pre-wrap font-sans">
                        {auditResult.content.revised}
                      </pre>
                    </div>
                  ) : (
                    <div className="p-4 rounded-md bg-zinc-900/50 flex items-center justify-center">
                      <p className="text-zinc-400">No revisions needed</p>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          )}
          
          {auditResult && !auditResult.success && (
            <div className="mt-6 p-4 rounded-md bg-red-500/10 border border-red-500/50 text-red-400">
              <div className="flex items-center">
                <ShieldAlert className="w-5 h-5 mr-2" />
                <p>{auditResult.error}</p>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between text-xs text-zinc-400">
          <p>Powered by Google ADK LLM Auditor</p>
          <p>*This is a placeholder until full agent integration</p>
        </CardFooter>
      </Card>
    </div>
  );
}