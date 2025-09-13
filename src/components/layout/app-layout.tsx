"use client"

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
} from "@/components/ui/sidebar"

import Header from "@/components/layout/header"
import ControlPanel from "@/components/control-panel/control-panel"
import DirectoryTree from "@/components/file-system/directory-tree"
import { useFileSystem } from "@/contexts/FileSystemContext"

export default function AppLayout() {
  const { fileSystem } = useFileSystem();

  return (
    <SidebarProvider>
      <div className="flex h-screen flex-col">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar>
            <SidebarHeader />
            <SidebarContent>
              <ControlPanel />
            </SidebarContent>
          </Sidebar>
          <SidebarInset className="max-h-[calc(100vh_-_4rem)] overflow-auto">
              <main className="p-4 md:p-6">
                <DirectoryTree root={fileSystem} />
              </main>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  )
}
