// Maps each setting key to the CSS class that activates the hiding rules
const CLASS_MAP = {
  hideFeed: "ft-hide-feed",
  hideSidebar: "ft-hide-sidebar",
  hideComments: "ft-hide-comments",
  hideShorts: "ft-hide-shorts",
  hideEndCards: "ft-hide-endcards",
  hideNotifications: "ft-hide-notifications",
  disableAutoplay: "ft-disable-autoplay",
};

// Read settings from storage and apply CSS classes to <html>
function applySettings() {
  chrome.storage.sync.get(null, (settings) => {
    const root = document.documentElement;
    const enabled = settings.enabled !== false; // default to on

    Object.entries(CLASS_MAP).forEach(([key, cls]) => {
      // Add the class only if master toggle is on AND this feature is on
      root.classList.toggle(cls, enabled && settings[key] !== false);
    });

    // Actively turn off autoplay if the setting is enabled
    if (enabled && settings.disableAutoplay !== false) {
      turnOffAutoplay();
    }
  });
}

// Click the autoplay toggle if it's currently on
function turnOffAutoplay() {
  const btn = document.querySelector(".ytp-autonav-toggle-button");
  if (btn && btn.getAttribute("aria-checked") === "true") {
    btn.click();
  }
}

// Run on page load
applySettings();

// Re-apply when popup sends a message (instant update without page reload)
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "settingsChanged") applySettings();
});

// YouTube is a SPA — it doesn't do full page reloads when you navigate.
// We watch for URL changes and re-apply settings when that happens.
let lastUrl = location.href;
new MutationObserver(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    applySettings();
  }
}).observe(document.body || document.documentElement, {
  childList: true,
  subtree: true,
});
