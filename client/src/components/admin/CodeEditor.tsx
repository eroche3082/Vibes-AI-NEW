import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface CodeEditorProps {
  filename: string;
  content: string;
  language?: string;
  onSave?: (content: string) => void;
}

export function CodeEditor({ 
  filename, 
  content: initialContent,
  language = "javascript",
  onSave
}: CodeEditorProps) {
  const [content, setContent] = useState(initialContent);
  const [isEditing, setIsEditing] = useState(false);
  const { toast } = useToast();

  // Determine language from filename
  const getLanguageFromFilename = (filename: string) => {
    const extension = filename.split('.').pop()?.toLowerCase();
    
    switch (extension) {
      case 'js':
        return 'javascript';
      case 'ts':
        return 'typescript';
      case 'tsx':
        return 'typescript';
      case 'jsx':
        return 'javascript';
      case 'css':
        return 'css';
      case 'html':
        return 'html';
      case 'json':
        return 'json';
      case 'md':
        return 'markdown';
      default:
        return 'javascript';
    }
  };

  const detectedLanguage = language || getLanguageFromFilename(filename);

  const handleSave = () => {
    if (onSave) {
      onSave(content);
    }
    
    toast({
      title: "File Saved",
      description: `${filename} has been saved successfully.`,
    });
  };

  const handleRun = () => {
    toast({
      title: "Running Code",
      description: "In a full implementation, this would execute the code in a sandbox environment.",
    });
  };

  // In a real implementation, we would use Monaco Editor or CodeMirror
  // For this demo, we're using a simple textarea
  return (
    <div className="border rounded-md h-full flex flex-col bg-card">
      <div className="p-2 border-b bg-secondary/10 flex justify-between items-center">
        <div className="flex items-center">
          <span className="text-sm font-medium">{filename}</span>
          <span className="ml-2 text-xs text-muted-foreground">({detectedLanguage})</span>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" onClick={handleSave}>
            <i className="ri-save-line mr-1"></i> Save
          </Button>
          <Button variant="outline" size="sm" onClick={handleRun}>
            <i className="ri-play-line mr-1"></i> Run
          </Button>
        </div>
      </div>
      
      <div className="flex-1 overflow-auto">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full h-full p-4 bg-card resize-none font-mono text-sm focus:outline-none"
          spellCheck={false}
        />
      </div>
      
      <div className="p-2 border-t bg-secondary/5 text-xs text-muted-foreground">
        <span>{content.split('\n').length} lines</span>
        <span className="mx-2">•</span>
        <span>{content.length} characters</span>
      </div>
    </div>
  );
}