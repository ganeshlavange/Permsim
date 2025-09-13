"use client";

import React, { createContext, useContext, useReducer, useState } from 'react';
import type { User, Group, FileSystemNode, Directory } from '@/lib/types';
import { initialUsers, initialGroups, initialFileSystem } from '@/lib/initial-data';
import { useToast } from "@/hooks/use-toast";

type FileSystemState = {
  users: User[];
  groups: Group[];
  fileSystem: Directory;
  selectedNodeId: string | null;
};

type FileSystemContextType = FileSystemState & {
  dispatch: React.Dispatch<any>;
  selectNode: (nodeId: string | null) => void;
  getNodeById: (nodeId: string) => FileSystemNode | null;
  findUserById: (userId: string) => User | undefined;
  findGroupById: (groupId: string) => Group | undefined;
};

const FileSystemContext = createContext<FileSystemContextType | undefined>(undefined);

function findNode(node: FileSystemNode, nodeId: string): FileSystemNode | null {
  if (node.id === nodeId) {
    return node;
  }
  if (node.type === 'directory') {
    for (const child of node.children) {
      const found = findNode(child, nodeId);
      if (found) {
        return found;
      }
    }
  }
  return null;
}


function fileSystemReducer(state: Directory, action: any): Directory {
  // Reducer logic to handle file system modifications will be implemented here
  // For now, we'll just return the state
  switch (action.type) {
    case 'RESET':
      return initialFileSystem;
    // more actions here in the future
    default:
      return state;
  }
}

export const FileSystemProvider = ({ children }: { children: React.ReactNode }) => {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [groups, setGroups] = useState<Group[]>(initialGroups);
  const [fileSystem, dispatch] = useReducer(fileSystemReducer, initialFileSystem);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const { toast } = useToast();

  const selectNode = (nodeId: string | null) => {
    setSelectedNodeId(nodeId);
  };

  const getNodeById = (nodeId: string): FileSystemNode | null => {
    return findNode(fileSystem, nodeId);
  };
  
  const findUserById = (userId: string) => users.find(u => u.id === userId);
  const findGroupById = (groupId: string) => groups.find(g => g.id === groupId);

  return (
    <FileSystemContext.Provider value={{ 
      users, 
      groups, 
      fileSystem, 
      selectedNodeId, 
      dispatch, 
      selectNode,
      getNodeById,
      findUserById,
      findGroupById
    }}>
      {children}
    </FileSystemContext.Provider>
  );
};

export const useFileSystem = () => {
  const context = useContext(FileSystemContext);
  if (context === undefined) {
    throw new Error('useFileSystem must be used within a FileSystemProvider');
  }
  return context;
};
