export interface User {
  id: string;
  name: string;
}

export interface Group {
  id: string;
  name: string;
  users: string[]; // user ids
}

export type PermissionMode = {
  read: boolean;
  write: boolean;
  execute: boolean;
};

export interface AclEntry {
  type: 'user' | 'group';
  id: string; // user or group id
  name: string;
  permissions: PermissionMode;
}

export interface BaseNode {
  id: string;
  name:string;
  ownerId: string;
  groupId: string;
  permissions: {
    user: PermissionMode;
    group: PermissionMode;
    other: PermissionMode;
  };
  suid: boolean;
  sgid: boolean;
  sticky: boolean;
  acls: AclEntry[];
}

export interface File extends BaseNode {
  type: 'file';
  content?: string;
}

export interface Directory extends BaseNode {
  type: 'directory';
  children: FileSystemNode[];
}

export type FileSystemNode = File | Directory;
