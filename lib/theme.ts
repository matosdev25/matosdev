export const themeCookie = "matosdev-theme";
export type Theme = "light" | "night";

// Runs in <head> before paint so the localized pages can be prerendered.
// System changes apply only until an explicit user preference is saved.
export const themeScript = `(function(){var media=window.matchMedia('(prefers-color-scheme: dark)');function apply(){var saved=document.cookie.split('; ').find(function(c){return c.indexOf('${themeCookie}=')===0});var value=saved?saved.split('=')[1]:null;document.documentElement.dataset.theme=value==='light'||value==='night'?value:(media.matches?'night':'light')}apply();media.addEventListener('change',apply)})();`;
