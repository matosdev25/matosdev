export const siteUrl = "https://matosdev.xyz";
export const siteName = "MatosDev";
export const siteEmail = "martin@matosdev.xyz";

export const navigation = [
  { key: "work", hash: "selected-work" },
  { key: "services", hash: "what-we-do" },
  { key: "studio", hash: "how-we-work" },
  { key: "lab", hash: "what-we-build" },
] as const;
export const contact = {
  project: `mailto:${siteEmail}?subject=Start%20a%20project`,
  call: `mailto:${siteEmail}?subject=Book%20a%20call`,
};
