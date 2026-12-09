(() => {
  const id = document.querySelector('meta[name="ga-id"]')?.content;
  if (!/^G-[A-Z0-9]+$/.test(id) || navigator.globalPrivacyControl || navigator.doNotTrack === "1") return;

  window.dataLayer = window.dataLayer || [];
  function track() { window.dataLayer.push(arguments); }
  track("js", new Date());
  track("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.append(script);

  document.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link) return;
    if (link.hasAttribute("download")) track("event", "resume_download");
    else if (["mailto:", "tel:"].includes(link.protocol) || link.hostname === "www.linkedin.com") {
      track("event", "contact_click", { method: link.hostname || link.protocol.slice(0, -1) });
    } else if (link.pathname.startsWith("/case-studies/")) {
      track("event", "case_study_click", { path: link.pathname });
    }
  });
})();
