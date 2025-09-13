"use client";

import type { FileSystemNode } from '@/lib/types';
import { cn } from '@/lib/utils';

interface PermissionDisplayProps {
  node: FileSystemNode;
  className?: string;
}

const PermissionDisplay: React.FC<PermissionDisplayProps> = ({ node, className }) => {
  const { permissions, suid, sgid, sticky, acls, type } = node;

  const getPermChar = (p: { read: boolean; write: boolean; execute: boolean; }, specialBit: 'suid' | 'sgid' | 'sticky' | null) => {
    let str = '';
    str += p.read ? 'r' : '-';
    str += p.write ? 'w' : '-';
    
    if (specialBit === 'suid') {
      str += p.execute ? 's' : (suid ? 'S' : '-');
    } else if (specialBit === 'sgid') {
      str += p.execute ? 's' : (sgid ? 'S' : '-');
    } else if (specialBit === 'sticky') {
      str += p.execute ? 't' : (sticky ? 'T' : '-');
    } else {
      str += p.execute ? 'x' : '-';
    }

    return str;
  };
  
  const typeChar = type === 'directory' ? 'd' : '-';
  const userPerms = getPermChar(permissions.user, suid ? 'suid' : null);
  const groupPerms = getPermChar(permissions.group, sgid ? 'sgid' : null);
  const otherPerms = getPermChar(permissions.other, sticky ? 'sticky' : null);
  const aclChar = acls.length > 0 ? '+' : '';

  return (
    <div className={cn("font-mono font-medium text-sm bg-muted/50 px-3 py-1.5 rounded-md inline-block", className)}>
      <span>{typeChar}</span>
      <span className="text-primary">{userPerms}</span>
      <span className="text-accent">{groupPerms}</span>
      <span className="text-muted-foreground">{otherPerms}</span>
      <span>{aclChar}</span>
    </div>
  );
};

export default PermissionDisplay;
