import { useState, useEffect } from "react";
import { useAuthContext } from "@/components/auth/AuthProvider";
import Header from "@/components/layout/Header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { FileExplorer } from "@/components/admin/FileExplorer";
import { CodeEditor } from "@/components/admin/CodeEditor";
import { AIConsole } from "@/components/admin/AIConsole";

// Admin only access check
function useAdminAccess() {
  const { user, isAuthenticated } = useAuthContext();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // For demo purposes, we're making the first user to log in an admin
    // In a real app, you would check against a database of admin users
    if (isAuthenticated && user) {
      // Check if user is in admin list (demo: using email domain)
      // This is just for demonstration - in production use proper authorization
      const adminEmails = ["admin@vibesai.com"];
      const isUserAdmin = adminEmails.includes(user.email || "") || 
                          (user.email?.endsWith("@gmail.com") || false);
      
      setIsAdmin(isUserAdmin);
      if (!isUserAdmin) {
        toast({
          title: "Access Denied",
          description: "You don't have permission to access the admin panel.",
          variant: "destructive"
        });
      }
    } else {
      setIsAdmin(false);
    }
    setIsChecking(false);
  }, [isAuthenticated, user, toast]);

  return { isAdmin, isChecking };
}

// Import the FileNode type to ensure consistency
import type { FileNode } from "@/components/admin/FileExplorer";

// Mock function to get file list
const getFileTree = (): FileNode[] => {
  return [
    { type: "dir", name: "src", children: [
      { type: "dir", name: "components", children: [
        { type: "dir", name: "fashion", children: [
          { type: "file", name: "OutfitDesigner.tsx" }
        ]},
        { type: "dir", name: "auth", children: [
          { type: "file", name: "AuthProvider.tsx" },
          { type: "file", name: "LoginButton.tsx" }
        ]},
        { type: "dir", name: "admin", children: [
          { type: "file", name: "AIConsole.tsx" },
          { type: "file", name: "CodeEditor.tsx" },
          { type: "file", name: "FileExplorer.tsx" }
        ]}
      ]},
      { type: "dir", name: "pages", children: [
        { type: "file", name: "home.tsx" },
        { type: "file", name: "fashion.tsx" },
        { type: "file", name: "admin.tsx" }
      ]},
      { type: "dir", name: "lib", children: [
        { type: "file", name: "firebase.ts" },
        { type: "file", name: "gemini.ts" }
      ]}
    ]},
    { type: "dir", name: "server", children: [
      { type: "file", name: "index.ts" },
      { type: "file", name: "routes.ts" },
      { type: "file", name: "storage.ts" }
    ]},
    { type: "file", name: "package.json" },
    { type: "file", name: "vite.config.ts" }
  ];
};

// Mock file content (in production, would fetch from server)
const getFileContent = (path: string) => {
  // Mock data, in a real app you'd fetch actual content
  return `// File: ${path}\n// This is a placeholder for file content\n// In a real app, this would be fetched from your server`;
};

// Console Output Panel
const ConsoleOutput = () => {
  return (
    <div className="h-40 bg-black text-green-400 p-4 rounded-md overflow-auto font-mono text-sm">
      <div>$ npm start</div>
      <div className="opacity-70">&gt; Starting development server...</div>
      <div className="opacity-70">&gt; Server running at http://localhost:5000</div>
      <div className="opacity-70">&gt; Watching for changes...</div>
    </div>
  );
};

// Main Admin Panel Component
const AdminPanel = () => {
  const { isAdmin, isChecking } = useAdminAccess();
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [fileContent, setFileContent] = useState<string>("");
  const fileTree = getFileTree();
  const { toast } = useToast();

  useEffect(() => {
    if (selectedFile) {
      const content = getFileContent(selectedFile);
      setFileContent(content);
    }
  }, [selectedFile]);

  const handleFileSelect = (file: FileNode) => {
    setSelectedFile(file.path || null);
  };

  const handleSaveFile = (content: string) => {
    setFileContent(content);
    toast({
      title: "File Saved",
      description: `Changes to ${selectedFile} have been saved.`,
    });
  };

  const handleExecuteCommand = (command: string) => {
    toast({
      title: "Command Executed",
      description: `Command "${command}" has been processed.`,
    });
  };

  const handleDeployProject = () => {
    toast({
      title: "Deployment Started",
      description: "The project is being deployed. This will take a few minutes.",
    });

    // Simulate deployment process
    setTimeout(() => {
      toast({
        title: "Deployment Complete",
        description: "The project has been successfully deployed to production.",
      });
    }, 3000);
  };

  if (isChecking) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin mr-2 h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
        <p>Checking permissions...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="container mx-auto px-4 py-10">
        <Card>
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>
              You need administrator privileges to access this page.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>Please contact your system administrator if you believe you should have access.</p>
            <Button className="mt-4" onClick={() => window.location.href = "/"}>
              Return to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <Header title="Admin Panel" />
      
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">VIBES AI Admin Console</h1>
          
          <div className="space-x-2">
            <Button 
              variant="outline"
              onClick={() => window.location.href = "/"}
            >
              <i className="ri-arrow-left-line mr-2"></i>
              Back to App
            </Button>
            
            <Button 
              onClick={handleDeployProject}
              className="bg-gradient-to-r from-primary to-secondary"
            >
              <i className="ri-rocket-line mr-2"></i>
              Deploy
            </Button>
          </div>
        </div>
        
        <Tabs defaultValue="developer">
          <TabsList className="mb-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="developer">Developer Tools</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview">
            <Card>
              <CardHeader>
                <CardTitle>Platform Overview</CardTitle>
                <CardDescription>Key metrics and system status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 border rounded-lg">
                    <div className="text-3xl font-bold">248</div>
                    <div className="text-sm text-muted-foreground">Total Users</div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="text-3xl font-bold">124</div>
                    <div className="text-sm text-muted-foreground">AI Generations</div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="text-3xl font-bold">42</div>
                    <div className="text-sm text-muted-foreground">Saved Outfits</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>View and manage user accounts</CardDescription>
              </CardHeader>
              <CardContent>
                <p>User management interface would appear here</p>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="content">
            <Card>
              <CardHeader>
                <CardTitle>Content Management</CardTitle>
                <CardDescription>Manage festivals, styles, and content</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Content management interface would appear here</p>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="developer">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <div className="lg:col-span-1">
                <Card className="h-full">
                  <CardHeader className="py-3">
                    <CardTitle className="text-lg">File Explorer</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <FileExplorer 
                      initialFiles={fileTree} 
                      onFileSelect={handleFileSelect} 
                    />
                  </CardContent>
                </Card>
              </div>
              
              <div className="lg:col-span-2">
                <Card className="h-full">
                  <CardHeader className="py-3">
                    <CardTitle className="text-lg">
                      {selectedFile ? `Editing: ${selectedFile}` : 'Code Editor'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <CodeEditor 
                      filename={selectedFile || "Untitled"} 
                      content={fileContent || "// Select a file to edit"} 
                      onSave={handleSaveFile}
                    />
                  </CardContent>
                </Card>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-lg">Console Output</CardTitle>
                </CardHeader>
                <CardContent>
                  <ConsoleOutput />
                </CardContent>
              </Card>
              
              <Card className="md:row-span-2">
                <CardHeader className="py-3">
                  <CardTitle className="text-lg">Vertex AI Copilot</CardTitle>
                </CardHeader>
                <CardContent className="p-0 h-[500px]">
                  <AIConsole onExecuteCommand={handleExecuteCommand} />
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-lg">Deployment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Current Version</p>
                        <p className="text-sm text-muted-foreground">v1.0.3 (stable)</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">Last Deployed</p>
                        <p className="text-sm text-muted-foreground">May 1, 2025 at 7:45 AM</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <Button variant="outline" className="w-full">
                        <i className="ri-git-branch-line mr-2"></i>
                        Staging
                      </Button>
                      <Button className="w-full bg-gradient-to-r from-primary to-secondary">
                        <i className="ri-rocket-line mr-2"></i>
                        Production
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>System Settings</CardTitle>
                <CardDescription>Configure application settings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-medium mb-2">API Keys</h3>
                      <div className="p-4 border rounded-md space-y-3">
                        <div>
                          <p className="text-sm font-medium">Firebase API Key</p>
                          <div className="flex items-center">
                            <p className="text-sm text-muted-foreground mr-2">••••••••••••••••</p>
                            <Button variant="ghost" size="sm">
                              <i className="ri-eye-line"></i>
                            </Button>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Gemini API Key</p>
                          <div className="flex items-center">
                            <p className="text-sm text-muted-foreground mr-2">••••••••••••••••</p>
                            <Button variant="ghost" size="sm">
                              <i className="ri-eye-line"></i>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-medium mb-2">Access Control</h3>
                      <div className="p-4 border rounded-md">
                        <p className="text-sm mb-2">Admin emails allowed to access this panel:</p>
                        <div className="flex items-center mb-2">
                          <p className="text-sm bg-secondary/20 px-2 py-1 rounded mr-2">admin@vibesai.com</p>
                          <Button variant="ghost" size="sm">
                            <i className="ri-delete-bin-line"></i>
                          </Button>
                        </div>
                        <div className="flex gap-2">
                          <input type="text" placeholder="Add email address" className="text-sm rounded border p-1 flex-1" />
                          <Button size="sm">Add</Button>
                        </div>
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
};

export default AdminPanel;