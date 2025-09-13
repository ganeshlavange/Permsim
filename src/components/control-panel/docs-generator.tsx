"use client";

import { useState } from "react";
import { useFileSystem } from "@/contexts/FileSystemContext";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { generatePermissionDocs } from "@/app/actions";
import { FileSystemNode, Directory } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

function flattenStructure(node: FileSystemNode, path: string): string[] {
    const currentPath = path === '/' ? `/${node.name}` : `${path}/${node.name}`;
    let paths = [currentPath];
    if(node.type === 'directory') {
        node.children.forEach(child => {
            paths = paths.concat(flattenStructure(child, currentPath));
        })
    }
    return paths;
}

function findSpecialNodes(node: FileSystemNode, path: string, suidFiles: string[], sgidDirs: string[], stickyDirs: string[], aclInfo: string[]): void {
    const currentPath = path === '/' && node.name === '/' ? '/' : (path === '/' ? `/${node.name}` : `${path}/${node.name}`);

    if (node.suid) suidFiles.push(currentPath);
    if (node.sgid) sgidDirs.push(currentPath);
    if (node.sticky) stickyDirs.push(currentPath);
    if (node.acls.length > 0) {
        const aclStrings = node.acls.map(acl => `${acl.type}:${acl.name}:${acl.permissions.read ? 'r' : ''}${acl.permissions.write ? 'w' : ''}${acl.permissions.execute ? 'x' : ''}`);
        aclInfo.push(`${currentPath}: ${aclStrings.join(',')}`);
    }

    if(node.type === 'directory') {
        node.children.forEach(child => findSpecialNodes(child, currentPath, suidFiles, sgidDirs, stickyDirs, aclInfo));
    }
}


const DocsGenerator = () => {
  const { fileSystem } = useFileSystem();
  const [isOpen, setIsOpen] = useState(false);
  const [documentation, setDocumentation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setIsOpen(true);
    setDocumentation("");

    const suidFiles: string[] = [];
    const sgidDirs: string[] = [];
    const stickyDirs: string[] = [];
    const aclInfo: string[] = [];
    
    findSpecialNodes(fileSystem, '', suidFiles, sgidDirs, stickyDirs, aclInfo);

    const input = {
      directoryStructure: flattenStructure(fileSystem, '').join('\n'),
      suidFiles,
      sgidDirectories: sgidDirs,
      stickyBitDirectories: stickyDirs,
      aclInformation: aclInfo.join('\n'),
    };
    
    try {
        const docs = await generatePermissionDocs(input);
        setDocumentation(docs);
    } catch (error) {
        console.error(error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "Failed to generate documentation.",
        });
        setIsOpen(false);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="mt-4">
      <Card>
        <CardHeader>
          <CardTitle>Generate Documentation</CardTitle>
          <CardDescription>
            Let AI create a summary of your current permission setup.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleGenerate} disabled={isLoading} className="w-full">
            {isLoading ? <Loader2 className="animate-spin mr-2" /> : null}
            Generate with AI
          </Button>
        </CardContent>
      </Card>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Permission Setup Documentation</DialogTitle>
            <DialogDescription>
              An AI-generated overview of your file system permissions.
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="h-[60vh] rounded-md border p-4">
            {isLoading ? (
                <div className="flex items-center justify-center h-full">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : (
                <div
                className="prose prose-sm dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: documentation.replace(/\n/g, '<br />') }}
                />
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
};


import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
export default DocsGenerator;
