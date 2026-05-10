"use client";

import mixpanel from "mixpanel-browser";
import posthog from "posthog-js";
import { getClientEnv } from "@/lib/env";
import type { AnalyticsEventName, AnalyticsProperties } from "./events";

let initialized = false;

export function initAnalytics() {
  if (initialized || typeof window === "undefined") {
    return;
  }

  const env = getClientEnv();

  if (env.NEXT_PUBLIC_POSTHOG_KEY) {
    posthog.init(env.NEXT_PUBLIC_POSTHOG_KEY, {
      api_host: env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://app.posthog.com",
      capture_pageview: false,
    });
  }

  if (env.NEXT_PUBLIC_MIXPANEL_TOKEN) {
    mixpanel.init(env.NEXT_PUBLIC_MIXPANEL_TOKEN, {
      persistence: "localStorage",
      track_pageview: false,
    });
  }

  initialized = true;
}

export function trackEvent(name: AnalyticsEventName, properties: AnalyticsProperties = {}) {
  initAnalytics();

  if (process.env.NEXT_PUBLIC_POSTHOG_KEY) {
    posthog.capture(name, properties);
  }

  if (process.env.NEXT_PUBLIC_MIXPANEL_TOKEN) {
    mixpanel.track(name, properties);
  }
}
