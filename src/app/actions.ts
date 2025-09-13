"use server";

import {
  generatePermissionDocs as genDocs,
  type GeneratePermissionDocsInput,
} from "@/ai/flows/generate-permission-docs";
import {
  scenarioBuilderAssistance as getAssistance,
  type ScenarioBuilderAssistanceInput,
} from "@/ai/flows/scenario-builder-assistance";
import { z } from "zod";

const GeneratePermissionDocsSchema = z.object({
    directoryStructure: z.string(),
    suidFiles: z.array(z.string()),
    sgidDirectories: z.array(z.string()),
    stickyBitDirectories: z.array(z.string()),
    aclInformation: z.string(),
});

export async function generatePermissionDocs(rawInput: GeneratePermissionDocsInput) {
    const input = GeneratePermissionDocsSchema.parse(rawInput);
    const result = await genDocs(input);
    return result.documentation;
}

const ScenarioBuilderAssistanceSchema = z.object({
    scenarioDescription: z.string(),
    existingSetup: z.string().optional(),
});

export async function scenarioBuilderAssistance(rawInput: ScenarioBuilderAssistanceInput) {
    const input = ScenarioBuilderAssistanceSchema.parse(rawInput);
    const result = await getAssistance(input);
    return result.suggestions;
}
