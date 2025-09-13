"use client"

import type { Directory } from "@/lib/types"
import TreeNode from "./tree-node"

interface DirectoryTreeProps {
  root: Directory
}

const DirectoryTree: React.FC<DirectoryTreeProps> = ({ root }) => {
  return (
    <div>
      <TreeNode node={root} depth={0} />
    </div>
  )
}

export default DirectoryTree
