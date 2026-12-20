export function trackEvent(eventName, properties = {}) {
  if (typeof window === "undefined") {
    return;
  }

  // Strip any accidental PII keys before dispatching
  const safeProps = {};
  const blockedKeys = new Set(["email", "from_email", "name", "from_name", "message", "phone"]);
  for (const [key, value] of Object.entries(properties)) {
    if (!blockedKeys.has(key)) {
      safeProps[key] = value;
    }
  }

  try {
    window.dispatchEvent(
      new CustomEvent("portfolio:analytics", {
        detail: { event: eventName, properties: safeProps, timestamp: Date.now() },
      })
    );
    if (typeof window.va === "function") {
      window.va("event", { name: eventName, data: safeProps });
    }
    if (window.posthog && typeof window.posthog.capture === "function") {
      window.posthog.capture(eventName, safeProps);
    }
  } catch {
    // Analytics must never break user interactions
  }
}
