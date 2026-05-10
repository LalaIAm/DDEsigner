export const analyticsEvents = {
  userSignedIn: "user_signed_in",
  deckCreated: "deck_created",
  styleBibleGenerated: "style_bible_generated",
  styleBibleApproved: "style_bible_approved",
  cardConceptsCreated: "card_concepts_created",
  imageGenerationStarted: "image_generation_started",
  imageGenerationCompleted: "image_generation_completed",
  qualityEvaluationCompleted: "quality_evaluation_completed",
  exportJobCreated: "export_job_created",
  exportJobCompleted: "export_job_completed",
  checkoutStarted: "checkout_started",
  subscriptionUpdated: "subscription_updated",
} as const;

export type AnalyticsEventName = (typeof analyticsEvents)[keyof typeof analyticsEvents];

export type AnalyticsProperties = Record<string, string | number | boolean | null | undefined>;
