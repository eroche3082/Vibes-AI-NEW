import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { IntegrationStatus } from "@/types";

const integrations: IntegrationStatus[] = [
  {
    name: "Spotify",
    connected: false,
    icon: "ri-spotify-fill"
  },
  {
    name: "YouTube",
    connected: false,
    icon: "ri-youtube-fill"
  },
  {
    name: "Ticketmaster",
    connected: false,
    icon: "ri-ticket-fill"
  },
  {
    name: "Eventbrite",
    connected: false,
    icon: "ri-calendar-event-fill"
  },
  {
    name: "Printify",
    connected: false,
    icon: "ri-t-shirt-fill"
  },
  {
    name: "Printful",
    connected: false,
    icon: "ri-shirt-fill"
  }
];

const IntegrationSettings = () => {
  const toast = useToast();
  const [integrationStatus, setIntegrationStatus] = useState<IntegrationStatus[]>(integrations);
  
  const handleConnect = (integrationName: string) => {
    setIntegrationStatus(prev => 
      prev.map(integration => 
        integration.name === integrationName 
          ? { ...integration, connected: true, lastSync: new Date() } 
          : integration
      )
    );
    
    toast(`Connected to ${integrationName} successfully`, {
      variant: "success",
    });
  };
  
  const handleDisconnect = (integrationName: string) => {
    setIntegrationStatus(prev => 
      prev.map(integration => 
        integration.name === integrationName 
          ? { ...integration, connected: false, lastSync: undefined } 
          : integration
      )
    );
    
    toast(`Disconnected from ${integrationName}`, {
      variant: "default",
    });
  };
  
  return (
    <div className="space-y-6">
      <Card className="glass-card border-transparent">
        <CardHeader>
          <CardTitle className="text-white">Connect Services</CardTitle>
          <CardDescription className="text-gray-300">
            Link your music and event services to enhance your VIBES AI experience
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {integrationStatus.map((integration) => (
              <div key={integration.name} className="flex items-center justify-between p-3 rounded-lg bg-app-dark-light/50">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-app-dark flex items-center justify-center mr-3">
                    <i className={`${integration.icon} text-xl ${integration.connected ? 'text-neon-green' : 'text-gray-400'}`}></i>
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{integration.name}</h4>
                    <p className="text-xs text-gray-400">
                      {integration.connected 
                        ? `Connected · Last sync: ${integration.lastSync?.toLocaleString() || 'Never'}` 
                        : 'Not connected'}
                    </p>
                  </div>
                </div>
                
                {integration.connected ? (
                  <Button 
                    variant="outline" 
                    className="border-gray-700 text-white"
                    onClick={() => handleDisconnect(integration.name)}
                  >
                    Disconnect
                  </Button>
                ) : (
                  <Button 
                    className="bg-magenta hover:bg-magenta-light text-white"
                    onClick={() => handleConnect(integration.name)}
                  >
                    Connect
                  </Button>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      <Card className="glass-card border-transparent">
        <CardHeader>
          <CardTitle className="text-white">Data Sharing Permissions</CardTitle>
          <CardDescription className="text-gray-300">
            Control how your data is shared between connected services
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">Music Listening History</h4>
                <p className="text-sm text-gray-400">Share your listening history with VIBES AI</p>
              </div>
              <Switch />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">Event Attendance History</h4>
                <p className="text-sm text-gray-400">Share your past events with VIBES AI</p>
              </div>
              <Switch />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">Social Connection</h4>
                <p className="text-sm text-gray-400">Allow VIBES AI to connect with friends</p>
              </div>
              <Switch />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">Design Publishing</h4>
                <p className="text-sm text-gray-400">Allow VIBES AI to share your designs</p>
              </div>
              <Switch />
            </div>
          </div>
          
          <div className="flex justify-end mt-4">
            <Button 
              className="bg-app-dark-light hover:bg-app-dark-lighter border border-magenta/30 text-white"
              onClick={() => {
                toast("Permission settings saved", {
                  variant: "success",
                });
              }}
            >
              Save Settings
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <Card className="glass-card border-transparent bg-app-dark-light/50">
        <CardHeader>
          <CardTitle className="text-white">Synchronization Settings</CardTitle>
          <CardDescription className="text-gray-300">
            Control how often your data is synchronized with connected services
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">Auto-Sync</h4>
                <p className="text-sm text-gray-400">Automatically sync data with connected services</p>
              </div>
              <Switch />
            </div>
            
            <Button 
              className="w-full bg-app-dark hover:bg-app-dark-lighter border border-gray-700 text-white"
              onClick={() => {
                toast("Manual synchronization started", {
                  variant: "default",
                });
              }}
            >
              <i className="ri-refresh-line mr-2"></i>
              Sync Now
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default IntegrationSettings;
