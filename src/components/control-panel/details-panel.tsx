"use client";

import { useFileSystem } from "@/contexts/FileSystemContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PermissionDisplay from "../file-system/permission-display";
import { User, Group, Key, StickyNote, Lock } from "lucide-react";

const DetailsPanel = () => {
  const { selectedNodeId, getNodeById, findUserById, findGroupById } = useFileSystem();

  if (!selectedNodeId) {
    return (
      <Card className="mt-4">
        <CardContent className="pt-6">
          <p className="text-muted-foreground text-center">Select a file or directory to see details.</p>
        </CardContent>
      </Card>
    );
  }

  const node = getNodeById(selectedNodeId);

  if (!node) {
    return (
      <Card className="mt-4">
        <CardContent className="pt-6">
          <p className="text-destructive text-center">Error: Node not found.</p>
        </CardContent>
      </Card>
    );
  }

  const owner = findUserById(node.ownerId);
  const group = findGroupById(node.groupId);

  return (
    <Card className="mt-4">
      <CardHeader>
        <CardTitle className="truncate">{node.name}</CardTitle>
        <CardDescription>Type: {node.type}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <h4 className="font-semibold">Permissions</h4>
          <PermissionDisplay node={node} />
        </div>
        <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">Owner:</span>
            <span>{owner?.name || 'N/A'}</span>
        </div>
        <div className="flex items-center gap-2">
            <Group className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">Group:</span>
            <span>{group?.name || 'N/A'}</span>
        </div>
        
        <div className="space-y-2">
            <h4 className="font-semibold">Special Permissions</h4>
            <div className="flex flex-wrap gap-2">
            {node.suid && <Badge variant="secondary" className="flex items-center gap-1"><Key className="h-3 w-3" />SUID</Badge>}
            {node.sgid && <Badge variant="secondary" className="flex items-center gap-1"><Users className="h-3 w-3" />SGID</Badge>}
            {node.sticky && <Badge variant="secondary" className="flex items-center gap-1"><StickyNote className="h-3 w-3" />Sticky Bit</Badge>}
            {(!node.suid && !node.sgid && !node.sticky) && <p className="text-sm text-muted-foreground">None</p>}
            </div>
        </div>

        <div className="space-y-2">
            <h4 className="font-semibold">Access Control Lists (ACLs)</h4>
            {node.acls.length > 0 ? (
                <div className="space-y-1">
                {node.acls.map((acl, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                        <Lock className="h-3 w-3 text-muted-foreground"/>
                        <span>{acl.type}:</span>
                        <span className="font-medium">{acl.name}:</span>
                        <span className="font-mono text-xs">
                            {acl.permissions.read ? 'r' : '-'}
                            {acl.permissions.write ? 'w' : '-'}
                            {acl.permissions.execute ? 'x' : '-'}
                        </span>
                    </div>
                ))}
                </div>
            ) : (
                <p className="text-sm text-muted-foreground">None</p>
            )}
        </div>
      </CardContent>
    </Card>
  );
};

export default DetailsPanel;
