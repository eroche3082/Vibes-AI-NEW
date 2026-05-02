import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  QrCode, 
  Camera,
  Upload,
  Download,
  Eye,
  FileText,
  Image,
  CreditCard,
  Ticket,
  Link,
  Shield,
  AlertCircle,
  CheckCircle,
  Scan,
  History,
  Settings
} from "lucide-react";

export default function ToolsQRScannerPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);

  const recentScans = [
    {
      id: 1,
      type: "ticket",
      content: "Ultra Miami 2025 VIP Pass - Section A1",
      timestamp: "2024-01-20 14:30",
      verified: true,
      action: "Festival Entry"
    },
    {
      id: 2,
      type: "url",
      content: "https://tomorrowland.com/lineup",
      timestamp: "2024-01-19 16:45",
      verified: true,
      action: "Website Link"
    },
    {
      id: 3,
      type: "contact",
      content: "Festival Buddy Contact - Sarah Miller",
      timestamp: "2024-01-18 12:20",
      verified: true,
      action: "Add Contact"
    },
    {
      id: 4,
      type: "payment",
      content: "Stripe Payment Link - $299.99",
      timestamp: "2024-01-17 09:15",
      verified: true,
      action: "Payment Process"
    }
  ];

  const scanFeatures = [
    {
      icon: Ticket,
      title: "Festival Tickets",
      description: "Scan QR codes on festival tickets and wristbands",
      color: "text-blue-500"
    },
    {
      icon: CreditCard,
      title: "Payment Links",
      description: "Securely process QR payment codes",
      color: "text-green-500"
    },
    {
      icon: Link,
      title: "Website URLs",
      description: "Open websites and social media links",
      color: "text-purple-500"
    },
    {
      icon: FileText,
      title: "Text Content",
      description: "Extract and read text information",
      color: "text-orange-500"
    }
  ];

  const handleStartScan = () => {
    setIsScanning(true);
    // Simulate scanning process
    setTimeout(() => {
      setIsScanning(false);
      setScanResult({
        type: "ticket",
        content: "Ultra Miami 2025 VIP Weekend Pass",
        verified: true,
        details: {
          event: "Ultra Miami 2025",
          date: "March 28-30, 2025",
          section: "VIP Area A1",
          holder: "John Doe"
        }
      });
    }, 3000);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">QR & Document Scanner</h1>
          <p className="text-lg text-muted-foreground">AI-powered scanner for tickets, documents, and QR codes</p>
        </div>

        {/* Scanner Interface */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="w-6 h-6" />
              Smart Scanner
            </CardTitle>
            <CardDescription>Scan QR codes, tickets, and documents with AI analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Scanner Area */}
              <div className="relative">
                <div className={`aspect-square max-w-md mx-auto border-2 border-dashed rounded-lg flex items-center justify-center ${
                  isScanning ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-gray-50'
                }`}>
                  {isScanning ? (
                    <div className="text-center animate-pulse">
                      <Scan className="w-16 h-16 mx-auto mb-4 text-blue-500" />
                      <p className="text-blue-600 font-medium">Scanning...</p>
                      <p className="text-sm text-muted-foreground">Hold steady</p>
                    </div>
                  ) : scanResult ? (
                    <div className="text-center p-6">
                      <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-500" />
                      <p className="font-medium mb-2">Scan Complete!</p>
                      <p className="text-sm text-muted-foreground">{scanResult.content}</p>
                    </div>
                  ) : (
                    <div className="text-center">
                      <QrCode className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-muted-foreground mb-2">Ready to Scan</p>
                      <p className="text-sm text-muted-foreground">Click to start camera or upload image</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 justify-center">
                <Button 
                  onClick={handleStartScan} 
                  disabled={isScanning}
                  className="flex-1 max-w-48"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  {isScanning ? 'Scanning...' : 'Start Camera'}
                </Button>
                <Button variant="outline" className="flex-1 max-w-48">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Image
                </Button>
              </div>

              {/* Scan Result */}
              {scanResult && (
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Scan Result:</span>
                        <Badge variant="outline" className="text-green-600 border-green-200">
                          <Shield className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      </div>
                      <p className="text-sm">{scanResult.content}</p>
                      {scanResult.details && (
                        <div className="mt-3 p-3 bg-muted rounded-lg text-sm">
                          <h4 className="font-medium mb-2">Details:</h4>
                          <div className="space-y-1">
                            {Object.entries(scanResult.details).map(([key, value]) => (
                              <div key={key} className="flex justify-between">
                                <span className="capitalize text-muted-foreground">{key}:</span>
                                <span>{value as string}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      <div className="flex gap-2 mt-3">
                        <Button size="sm">Process</Button>
                        <Button size="sm" variant="outline">Save</Button>
                        <Button size="sm" variant="outline">Share</Button>
                      </div>
                    </div>
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Features & Capabilities */}
        <Card>
          <CardHeader>
            <CardTitle>Scanner Capabilities</CardTitle>
            <CardDescription>What our AI-powered scanner can recognize</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {scanFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-3 p-4 border rounded-lg">
                  <feature.icon className={`w-6 h-6 ${feature.color} mt-1`} />
                  <div>
                    <h3 className="font-medium mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Scanner Tabs */}
        <Tabs defaultValue="recent" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="recent">
              <History className="w-4 h-4 mr-2" />
              Recent Scans
            </TabsTrigger>
            <TabsTrigger value="analyze">
              <Eye className="w-4 h-4 mr-2" />
              AI Analysis
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recent" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Scans</CardTitle>
                <CardDescription>Your scanning history and results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentScans.map((scan) => (
                    <div key={scan.id} className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className="flex-shrink-0 w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                        {scan.type === 'ticket' && <Ticket className="w-5 h-5" />}
                        {scan.type === 'url' && <Link className="w-5 h-5" />}
                        {scan.type === 'contact' && <FileText className="w-5 h-5" />}
                        {scan.type === 'payment' && <CreditCard className="w-5 h-5" />}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{scan.content}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm text-muted-foreground">{scan.timestamp}</span>
                          {scan.verified && (
                            <Badge variant="outline" className="text-green-600 border-green-200">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Verified
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">View</Button>
                        <Button size="sm" variant="outline">
                          <Download className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analyze" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>AI-Powered Analysis</CardTitle>
                <CardDescription>Advanced document and image recognition</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border rounded-lg">
                      <Image className="w-8 h-8 text-blue-500 mb-3" />
                      <h3 className="font-medium mb-2">Image Recognition</h3>
                      <p className="text-sm text-muted-foreground">
                        Identify festivals, venues, tickets, and merchandise from photos
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <FileText className="w-8 h-8 text-green-500 mb-3" />
                      <h3 className="font-medium mb-2">Text Extraction</h3>
                      <p className="text-sm text-muted-foreground">
                        Extract text from documents, tickets, and signs
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <Shield className="w-8 h-8 text-purple-500 mb-3" />
                      <h3 className="font-medium mb-2">Security Verification</h3>
                      <p className="text-sm text-muted-foreground">
                        Verify authenticity of tickets and payment codes
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <QrCode className="w-8 h-8 text-orange-500 mb-3" />
                      <h3 className="font-medium mb-2">Multi-Format Support</h3>
                      <p className="text-sm text-muted-foreground">
                        QR codes, barcodes, NFC, and custom formats
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Scanner Settings</CardTitle>
                <CardDescription>Customize your scanning experience</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-3">Scan Preferences</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Auto-process scans</p>
                          <p className="text-sm text-muted-foreground">Automatically process valid QR codes</p>
                        </div>
                        <Button variant="outline" size="sm">Enable</Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Save scan history</p>
                          <p className="text-sm text-muted-foreground">Keep record of all scans</p>
                        </div>
                        <Button variant="outline" size="sm">Enabled</Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Security verification</p>
                          <p className="text-sm text-muted-foreground">Verify QR code authenticity</p>
                        </div>
                        <Button variant="outline" size="sm">Enabled</Button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Privacy</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Delete history automatically</p>
                          <p className="text-sm text-muted-foreground">Clear scans after 30 days</p>
                        </div>
                        <Button variant="outline" size="sm">Configure</Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Share analytics</p>
                          <p className="text-sm text-muted-foreground">Help improve scanner accuracy</p>
                        </div>
                        <Button variant="outline" size="sm">Disable</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}