export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          display_name: string | null;
          plan: "free" | "pro" | "studio" | "enterprise";
          stripe_customer_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          display_name?: string | null;
          plan?: "free" | "pro" | "studio" | "enterprise";
          stripe_customer_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["users"]["Insert"]>;
      };
      decks: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          brief: Json;
          status: "draft" | "generating" | "review" | "exporting" | "complete" | "archived";
          active_style_bible_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          brief?: Json;
          status?: "draft" | "generating" | "review" | "exporting" | "complete" | "archived";
          active_style_bible_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["decks"]["Insert"]>;
      };
      cards: {
        Row: {
          id: string;
          deck_id: string;
          position: number;
          title: string;
          concept: Json;
          prompt: Json | null;
          selected_generation_id: string | null;
          status: "concept" | "prompted" | "generating" | "needs_review" | "approved";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          deck_id: string;
          position: number;
          title: string;
          concept?: Json;
          prompt?: Json | null;
          selected_generation_id?: string | null;
          status?: "concept" | "prompted" | "generating" | "needs_review" | "approved";
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["cards"]["Insert"]>;
      };
      style_bibles: {
        Row: {
          id: string;
          deck_id: string;
          version: number;
          content: Json;
          source_generation_id: string | null;
          approved_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          deck_id: string;
          version: number;
          content?: Json;
          source_generation_id?: string | null;
          approved_at?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["style_bibles"]["Insert"]>;
      };
      generations: {
        Row: {
          id: string;
          deck_id: string;
          card_id: string | null;
          workflow_id: string | null;
          type: "style_bible" | "concepts" | "prompt" | "image" | "quality_eval";
          provider: string;
          input: Json;
          output: Json | null;
          asset_url: string | null;
          quality_score: number | null;
          status: "queued" | "running" | "succeeded" | "failed" | "cancelled";
          error: Json | null;
          created_at: string;
          completed_at: string | null;
        };
        Insert: {
          id?: string;
          deck_id: string;
          card_id?: string | null;
          workflow_id?: string | null;
          type: "style_bible" | "concepts" | "prompt" | "image" | "quality_eval";
          provider: string;
          input?: Json;
          output?: Json | null;
          asset_url?: string | null;
          quality_score?: number | null;
          status?: "queued" | "running" | "succeeded" | "failed" | "cancelled";
          error?: Json | null;
          created_at?: string;
          completed_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["generations"]["Insert"]>;
      };
      export_jobs: {
        Row: {
          id: string;
          deck_id: string;
          user_id: string;
          format: "pdf" | "png_zip" | "print_pdf" | "json";
          status: "queued" | "running" | "succeeded" | "failed";
          storage_path: string | null;
          settings: Json;
          created_at: string;
          completed_at: string | null;
        };
        Insert: {
          id?: string;
          deck_id: string;
          user_id: string;
          format: "pdf" | "png_zip" | "print_pdf" | "json";
          status?: "queued" | "running" | "succeeded" | "failed";
          storage_path?: string | null;
          settings?: Json;
          created_at?: string;
          completed_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["export_jobs"]["Insert"]>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
};
