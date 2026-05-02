import { useState } from 'react';
import Header from "@/components/layout/Header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProfileSettings from "@/components/settings/ProfileSettings";
import IntegrationSettings from "@/components/settings/IntegrationSettings";
import LanguageSettings from "@/components/settings/LanguageSettings";
import RewardsSettings from "@/components/settings/RewardsSettings";
import SupportCenter from "@/components/settings/SupportCenter";

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  
  return (
    <div>
      <Header title="Settings" />
      
      <div className="px-4 md:px-6 py-6">
        <div className="mb-6">
          <h2 className="font-space font-bold text-2xl text-white mb-4">Account Settings</h2>
          <p className="text-gray-300">Manage your profile, integrations, and preferences for VIBES AI.</p>
        </div>
        
        <Tabs defaultValue="profile" onValueChange={setActiveTab} className="mb-8">
          <TabsList className="bg-app-dark-light border border-gray-800 p-1">
            <TabsTrigger value="profile" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-user-settings-line mr-2"></i>
              Profile
            </TabsTrigger>
            <TabsTrigger value="integrations" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-links-line mr-2"></i>
              Integrations
            </TabsTrigger>
            <TabsTrigger value="language" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-translate-2 mr-2"></i>
              Language
            </TabsTrigger>
            <TabsTrigger value="rewards" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-coin-line mr-2"></i>
              Rewards
            </TabsTrigger>
            <TabsTrigger value="support" className="data-[state=active]:bg-magenta/20 data-[state=active]:text-white text-gray-400">
              <i className="ri-customer-service-2-line mr-2"></i>
              Support
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="profile" className="mt-6">
            <ProfileSettings />
          </TabsContent>
          
          <TabsContent value="integrations" className="mt-6">
            <IntegrationSettings />
          </TabsContent>
          
          <TabsContent value="language" className="mt-6">
            <LanguageSettings />
          </TabsContent>
          
          <TabsContent value="rewards" className="mt-6">
            <RewardsSettings />
          </TabsContent>
          
          <TabsContent value="support" className="mt-6">
            <SupportCenter />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default SettingsPage;
