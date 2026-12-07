export const analyticsContainer = "GTM-PJV9B667";
export const analyticsPreferenceKey = "matosdev-analytics-consent";
export const analyticsPreferenceEvent = "matosdev:analytics-consent";

export type AnalyticsPreference = "granted" | "denied";

export function hasGlobalPrivacyControl() {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}
