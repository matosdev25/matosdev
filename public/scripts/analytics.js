(() => {
  const { containerId, preferenceKey, preferenceEvent } = document.currentScript.dataset;
  const denied = {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  };
  let active = false;

  function hasConsent() {
    try {
      return navigator.globalPrivacyControl !== true && localStorage.getItem(preferenceKey) === "granted";
    } catch {
      return false;
    }
  }

  function gtag() {
    window.dataLayer.push(arguments);
  }

  function trackWhatsApp(event) {
    if ((event.type === "auxclick" && event.button !== 1) || !hasConsent()) return;
    const link = event.target instanceof Element && event.target.closest("a[data-whatsapp-service]");
    if (!link) return;

    const language = document.documentElement.lang;
    if (language !== "es" && language !== "en") return;

    window.dataLayer.push({
      event: "whatsapp_click",
      service: link.dataset.whatsappService,
      promotion: link.dataset.whatsappPromotion ?? null,
      language,
    });
  }

  function syncConsent() {
    const granted = hasConsent();
    if (granted === active) return;
    active = granted;

    if (!granted) {
      gtag("consent", "update", denied);
      location.reload();
      return;
    }

    window.dataLayer ??= [];
    gtag("consent", "default", denied);
    gtag("set", {
      ads_data_redaction: true,
      allow_ad_personalization_signals: false,
      allow_google_signals: false,
      user_data: {},
    });
    gtag("consent", "update", { ...denied, analytics_storage: "granted" });
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

    const script = document.createElement("script");
    script.id = "matosdev-gtm";
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(containerId);
    document.head.append(script);

    document.addEventListener("click", trackWhatsApp, true);
    document.addEventListener("auxclick", trackWhatsApp, true);
  }

  window.addEventListener(preferenceEvent, syncConsent);
  window.addEventListener("storage", event => {
    if (event.key === preferenceKey || event.key === null) syncConsent();
  });
  syncConsent();
})();
