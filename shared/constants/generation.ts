export const generationStages = [
  "user_input",
  "style_bible_generation",
  "card_concept_creation",
  "prompt_engineering",
  "image_generation",
  "quality_evaluation",
  "workspace_management",
] as const;

export const qualityThresholds = {
  minimumUsableScore: 0.72,
  recommendedApprovalScore: 0.86,
  automaticRetryScore: 0.55,
} as const;
