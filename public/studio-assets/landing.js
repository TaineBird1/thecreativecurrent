(() => {
  const config = window.CC_CONFIG;
  document.querySelectorAll("[data-booking]").forEach(link => {
    link.href = link.dataset.booking === "website" ? config.calUrl : config.aiCalUrl;
  });
  document.querySelectorAll("[data-brief]").forEach(link => { link.href = config.tallyUrl; });
})();
