import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export interface FileNode {
  name: string;
  type: "file" | "dir";
  children?: FileNode[];
  path?: string;
}

interface FileExplorerProps {
  initialFiles: FileNode[];
  onFileSelect: (file: FileNode) => void;
}

export function FileExplorer({ initialFiles, onFileSelect }: FileExplorerProps) {
  const [files, setFiles] = useState<FileNode[]>(initialFiles);
  const [expandedDirs, setExpandedDirs] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const toggleDir = (path: string) => {
    const newExpandedDirs = new Set(expandedDirs);
    if (expandedDirs.has(path)) {
      newExpandedDirs.delete(path);
    } else {
      newExpandedDirs.add(path);
    }
    setExpandedDirs(newExpandedDirs);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    // In a real implementation, you'd filter files based on the search term
  };

  const handleFileClick = (file: FileNode) => {
    if (file.type === "file") {
      onFileSelect(file);
    } else {
      // If directory, toggle expansion
      if (file.path) {
        toggleDir(file.path);
      }
    }
  };

  const handleNewFile = () => {
    toast({
      title: "Create New File",
      description: "In the full implementation, this would open a dialog to create a new file.",
    });
  };

  const renderFileTree = (nodes: FileNode[], basePath: string = "") => {
    return nodes.map((node) => {
      const path = `${basePath}/${node.name}`;
      const isExpanded = expandedDirs.has(path);
      
      // Apply search filter if search term exists
      if (searchTerm && !node.name.toLowerCase().includes(searchTerm.toLowerCase())) {
        // If it's a directory, check if any children match
        if (node.type === "dir" && node.children) {
          const matchingChildren = node.children.filter(child => 
            child.name.toLowerCase().includes(searchTerm.toLowerCase())
          );
          if (matchingChildren.length === 0) return null;
        } else {
          return null;
        }
      }

      return (
        <div key={path} className="ml-4">
          <div 
            className="flex items-center py-1 px-2 rounded hover:bg-secondary/10 cursor-pointer"
            onClick={() => handleFileClick({...node, path})}
          >
            {node.type === "dir" ? (
              <i className={`ri-folder-${isExpanded ? 'open-' : ''}line mr-2 text-yellow-400`}></i>
            ) : (
              <i className="ri-file-line mr-2 text-blue-400"></i>
            )}
            <span>{node.name}</span>
          </div>
          
          {node.type === "dir" && isExpanded && node.children && (
            <div>
              {renderFileTree(node.children, path)}
            </div>
          )}
        </div>
      );
    }).filter(Boolean);
  };

  return (
    <div className="border rounded-md h-full flex flex-col">
      <div className="p-2 border-b bg-secondary/10 flex justify-between items-center">
        <h3 className="text-sm font-medium">File Explorer</h3>
        <Button variant="ghost" size="sm" onClick={handleNewFile}>
          <i className="ri-add-line"></i>
        </Button>
      </div>
      
      <div className="p-2 border-b">
        <Input 
          placeholder="Search files..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          className="text-sm"
        />
      </div>
      
      <div className="flex-1 overflow-auto p-2">
        {renderFileTree(files)}
      </div>
    </div>
  );
}