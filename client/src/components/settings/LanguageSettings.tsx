import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { SUPPORTED_LANGUAGES } from "@/lib/constants";

const LanguageSettings = () => {
  const toast = useToast();
  const [language, setLanguage] = useState("en");
  
  const handleSaveLanguage = () => {
    const selectedLanguage = SUPPORTED_LANGUAGES.find(lang => lang.code === language);
    
    toast(`Language changed to ${selectedLanguage?.name}`, {
      variant: "success",
    });
  };
  
  return (
    <div className="space-y-6">
      <Card className="glass-card border-transparent">
        <CardHeader>
          <CardTitle className="text-white">Language Settings</CardTitle>
          <CardDescription className="text-gray-300">
            Select your preferred language for the VIBES AI platform
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup 
            value={language}
            onValueChange={setLanguage}
            className="space-y-3"
          >
            {SUPPORTED_LANGUAGES.map((lang) => (
              <div key={lang.code} className="flex items-center space-x-2 p-3 rounded-lg bg-app-dark-light/50">
                <RadioGroupItem value={lang.code} id={lang.code} className="text-magenta" />
                <Label htmlFor={lang.code} className="text-white font-medium cursor-pointer flex-1">
                  {lang.name}
                </Label>
              </div>
            ))}
          </RadioGroup>
          
          <div className="flex justify-end mt-4">
            <Button 
              className="bg-magenta hover:bg-magenta-light text-white"
              onClick={handleSaveLanguage}
            >
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <Card className="glass-card border-transparent">
        <CardHeader>
          <CardTitle className="text-white">Translation Settings</CardTitle>
          <CardDescription className="text-gray-300">
            Configure how event descriptions and content are translated
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-app-dark-light/50">
              <div>
                <h4 className="text-white font-medium">Auto-Translate Content</h4>
                <p className="text-sm text-gray-400">Automatically translate event descriptions to your preferred language</p>
              </div>
              <div className="flex items-center space-x-2">
                <Label htmlFor="auto-translate" className="text-gray-400">Off</Label>
                <input type="checkbox" id="auto-translate" className="toggle toggle-magenta" />
                <Label htmlFor="auto-translate" className="text-gray-400">On</Label>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 rounded-lg bg-app-dark-light/50">
              <div>
                <h4 className="text-white font-medium">Show Original Text</h4>
                <p className="text-sm text-gray-400">Display original text alongside translations</p>
              </div>
              <div className="flex items-center space-x-2">
                <Label htmlFor="show-original" className="text-gray-400">Off</Label>
                <input type="checkbox" id="show-original" className="toggle toggle-magenta" />
                <Label htmlFor="show-original" className="text-gray-400">On</Label>
              </div>
            </div>
          </div>
          
          <div className="p-4 mt-4 rounded-lg bg-violet-deep/20 border border-violet-deep/30">
            <h4 className="text-white font-medium flex items-center">
              <i className="ri-information-line mr-2"></i>
              Translation Quality
            </h4>
            <p className="text-sm text-gray-300 mt-1">
              VIBES AI uses neural machine translation to provide high-quality translations of event descriptions, artist bios, and other content.
            </p>
          </div>
          
          <div className="flex justify-end mt-4">
            <Button 
              className="bg-app-dark-light hover:bg-app-dark-lighter border border-magenta/30 text-white"
              onClick={() => {
                toast("Translation settings saved", {
                  variant: "success",
                });
              }}
            >
              Save Settings
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LanguageSettings;
