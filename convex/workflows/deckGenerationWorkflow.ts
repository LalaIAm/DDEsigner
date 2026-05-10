import { generationStages } from "../../shared/constants/generation";
import type { DeckGenerationWorkflowInput } from "../../shared/types/workflow";

export const deckGenerationWorkflow = {
  name: "deckGenerationWorkflow",
  stages: generationStages,
};

export function createDeckGenerationRun(input: DeckGenerationWorkflowInput) {
  return {
    ...input,
    workflowName: deckGenerationWorkflow.name,
    firstStage: deckGenerationWorkflow.stages[0],
    createdAt: Date.now(),
  };
}
