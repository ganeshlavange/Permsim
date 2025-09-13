"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { scenarioBuilderAssistance } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const ScenarioBuilder = () => {
  const [scenario, setScenario] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scenario) return;

    setIsLoading(true);
    setSuggestion("");
    try {
      const result = await scenarioBuilderAssistance({ scenarioDescription: scenario });
      setSuggestion(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get AI assistance.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="mt-4">
      <CardHeader>
        <CardTitle>AI Scenario Builder</CardTitle>
        <CardDescription>
          Describe a permission scenario, and AI will suggest how to set it up.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            placeholder="e.g., 'A directory where users in the 'dev' group can create and edit files, but only the file owner can delete their own files.'"
            value={scenario}
            onChange={(e) => setScenario(e.target.value)}
            rows={5}
          />
          <Button type="submit" disabled={isLoading || !scenario} className="w-full">
            {isLoading ? <Loader2 className="animate-spin mr-2" /> : null}
            Get AI Suggestion
          </Button>
        </form>
        {suggestion && (
          <div className="mt-4">
            <h4 className="font-semibold mb-2">Suggestion:</h4>
            <ScrollArea className="h-48 rounded-md border p-4 bg-muted/50">
               <div
                className="prose prose-sm dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: suggestion.replace(/\n/g, '<br />') }}
                />
            </ScrollArea>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ScenarioBuilder;
