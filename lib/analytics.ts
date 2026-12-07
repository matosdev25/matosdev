export const analyticsContainer = "GTM-MRX6M4BX";
export const analyticsPreferenceKey = "matosdev-analytics-consent";
export const analyticsPreferenceEvent = "matosdev:analytics-consent";

export type AnalyticsPreference = "granted" | "denied";

export function hasGlobalPrivacyControl() {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}
