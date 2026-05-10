export type DeckGenerationStage =
  | "user_input"
  | "style_bible_generation"
  | "card_concept_creation"
  | "prompt_engineering"
  | "image_generation"
  | "quality_evaluation"
  | "workspace_management";

export type WorkflowStatus = "queued" | "running" | "succeeded" | "failed" | "cancelled";

export type DeckGenerationWorkflowInput = {
  deckId: string;
  userId: string;
  requestedCardCount: number;
  regenerateStyleBible?: boolean;
};
