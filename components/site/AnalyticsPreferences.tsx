"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Messages } from "@/messages";
import { analyticsPreferenceEvent, analyticsPreferenceKey, hasGlobalPrivacyControl, type AnalyticsPreference } from "@/lib/analytics";

export function AnalyticsPreferences({ labels }: { labels: Messages["analytics"] }) {
  const [state, setState] = useState<AnalyticsPreference | "blocked" | "unavailable">("denied");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const refresh = () => {
      try {
        setState(hasGlobalPrivacyControl() ? "blocked" : localStorage.getItem(analyticsPreferenceKey) === "granted" ? "granted" : "denied");
      } catch {
        setState("unavailable");
      }
      setReady(true);
    };
    refresh();
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);

  function save(preference: AnalyticsPreference) {
    if (preference === "granted" && hasGlobalPrivacyControl()) {
      setState("blocked");
      return;
    }
    try {
      localStorage.setItem(analyticsPreferenceKey, preference);
    } catch {
      setState("unavailable");
      return;
    }
    setState(hasGlobalPrivacyControl() ? "blocked" : preference);
    window.dispatchEvent(new Event(analyticsPreferenceEvent));
  }

  return (
    <>
      <p className="mt-4" role="status">
        {state === "granted" ? labels.enabled : state === "blocked" ? labels.blocked : state === "unavailable" ? labels.unavailable : labels.disabled}
      </p>
      <div className="mt-4 flex flex-wrap gap-4">
        <Button variant="secondary" onClick={() => save("granted")} disabled={!ready || state === "blocked" || state === "unavailable"}>
          {labels.enable}
        </Button>
        <Button variant="secondary" onClick={() => save("denied")} disabled={!ready || state === "unavailable"}>
          {labels.disable}
        </Button>
      </div>
    </>
  );
}
