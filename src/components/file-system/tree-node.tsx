"use client";

import React, { useState } from 'react';
import { File, Folder, FolderOpen } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import type { FileSystemNode } from '@/lib/types';
import { useFileSystem } from '@/contexts/FileSystemContext';
import { cn } from '@/lib/utils';
import PermissionDisplay from './permission-display';

interface TreeNodeProps {
  node: FileSystemNode;
  depth: number;
}

const TreeNode: React.FC<TreeNodeProps> = ({ node, depth }) => {
  const { selectedNodeId, selectNode } = useFileSystem();
  const [isOpen, setIsOpen] = useState(depth < 2);
  const isSelected = selectedNodeId === node.id;

  const handleSelect = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectNode(node.id);
  };

  const isDirectory = node.type === 'directory';

  const icon = isDirectory ? (
    isOpen ? <FolderOpen className="h-4 w-4" /> : <Folder className="h-4 w-4" />
  ) : (
    <File className="h-4 w-4" />
  );

  const triggerContent = (
    <div
      onClick={handleSelect}
      className={cn(
        "flex items-center gap-2 p-1 rounded-md cursor-pointer hover:bg-muted",
        isSelected && "bg-primary/10"
      )}
    >
      <div className="flex items-center gap-2 flex-1">
        {icon}
        <span>{node.name}</span>
      </div>
      <PermissionDisplay node={node} className="text-xs px-2 py-0.5" />
    </div>
  );

  if (isDirectory) {
    return (
      <Collapsible open={isOpen} onOpenChange={setIsOpen} style={{ paddingLeft: depth > 0 ? '1.25rem' : '0' }}>
        <CollapsibleTrigger asChild>
            <div className='flex items-center w-full'>
                {triggerContent}
            </div>
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-1">
          {node.children.map((child) => (
            <TreeNode key={child.id} node={child} depth={depth + 1} />
          ))}
          {node.children.length === 0 && (
            <div className="pl-6 text-muted-foreground text-sm italic py-1">
              (empty)
            </div>
          )}
        </CollapsibleContent>
      </Collapsible>
    );
  }

  return (
    <div style={{ paddingLeft: depth > 0 ? '1.25rem' : '0' }}>
      {triggerContent}
    </div>
  );
};

export default TreeNode;
