"use client";

import { ConvexReactClient } from "convex/react";
import { getClientEnv } from "@/lib/env";

let convexClient: ConvexReactClient | null = null;

export function getConvexClient() {
  if (!convexClient) {
    const env = getClientEnv();

    if (!env.NEXT_PUBLIC_CONVEX_URL) {
      throw new Error("NEXT_PUBLIC_CONVEX_URL is required to connect to Convex.");
    }

    convexClient = new ConvexReactClient(env.NEXT_PUBLIC_CONVEX_URL);
  }

  return convexClient;
}
