import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  workflowRuns: defineTable({
    deckId: v.string(),
    userId: v.string(),
    stage: v.union(
      v.literal("user_input"),
      v.literal("style_bible_generation"),
      v.literal("card_concept_creation"),
      v.literal("prompt_engineering"),
      v.literal("image_generation"),
      v.literal("quality_evaluation"),
      v.literal("workspace_management"),
    ),
    status: v.union(
      v.literal("queued"),
      v.literal("running"),
      v.literal("succeeded"),
      v.literal("failed"),
      v.literal("cancelled"),
    ),
    supabaseGenerationId: v.optional(v.string()),
    error: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_deck", ["deckId"])
    .index("by_user", ["userId"]),
});
