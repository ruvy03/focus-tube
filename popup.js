// Default settings — everything on, all distractions hidden
const DEFAULTS = {
  enabled: true,
  hideFeed: true,
  hideSidebar: true,
  hideComments: true,
  hideShorts: true,
  hideEndCards: true,
  hideNotifications: true,
  disableAutoplay: true,
};

const masterToggle = document.getElementById("masterToggle");
const optionsDiv = document.getElementById("options");
const checkboxes = optionsDiv.querySelectorAll('input[type="checkbox"]');

// Load saved settings into the popup UI
chrome.storage.sync.get(DEFAULTS, (settings) => {
  masterToggle.checked = settings.enabled;
  optionsDiv.classList.toggle("disabled", !settings.enabled);

  checkboxes.forEach((cb) => {
    cb.checked = settings[cb.dataset.key];
  });
});

// Save a setting and notify the active YouTube tab to update
function save(key, value) {
  chrome.storage.sync.set({ [key]: value });

  // Tell any open YouTube tabs to re-apply settings immediately
  chrome.tabs.query({ url: "*://*.youtube.com/*" }, (tabs) => {
    tabs.forEach((tab) => {
      chrome.tabs.sendMessage(tab.id, { type: "settingsChanged" });
    });
  });
}

// Master toggle handler
masterToggle.addEventListener("change", () => {
  optionsDiv.classList.toggle("disabled", !masterToggle.checked);
  save("enabled", masterToggle.checked);
});

// Individual checkbox handlers
checkboxes.forEach((cb) => {
  cb.addEventListener("change", () => {
    save(cb.dataset.key, cb.checked);
  });
});
