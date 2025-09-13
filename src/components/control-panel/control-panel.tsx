"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ScenarioBuilder from "./scenario-builder";
import DetailsPanel from "./details-panel";
import DocsGenerator from "./docs-generator";

const ControlPanel = () => {
  return (
    <div className="p-2">
      <Tabs defaultValue="details">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="scenario">AI Scenario</TabsTrigger>
          <TabsTrigger value="docs">AI Docs</TabsTrigger>
        </TabsList>
        <TabsContent value="details">
          <DetailsPanel />
        </TabsContent>
        <TabsContent value="scenario">
          <ScenarioBuilder />
        </TabsContent>
        <TabsContent value="docs">
          <DocsGenerator />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ControlPanel;
