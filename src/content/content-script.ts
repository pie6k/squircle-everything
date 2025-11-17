// Content script that injects CSS into web pages

const CSS_RULE = `
* {
  corner-shape: superellipse(1.333);
}
`;

let styleElement: HTMLStyleElement | null = null;

// Function to inject or remove CSS
function updateCSS(enabled: boolean) {
  if (enabled) {
    if (!styleElement) {
      styleElement = document.createElement("style");
      styleElement.id = "squircle-everything-style";
      styleElement.textContent = CSS_RULE;
    }

    if (!styleElement.isConnected) {
      const target = document.head || document.documentElement;
      target.appendChild(styleElement);
    }
  } else {
    if (styleElement && styleElement.parentNode) {
      styleElement.parentNode.removeChild(styleElement);
      styleElement = null;
    }
  }
}

// Initialize on page load
chrome.storage.sync.get(["enabled"], (result) => {
  const enabled = result.enabled !== false; // Default to true
  updateCSS(enabled);
});

// Listen for storage changes to stay in sync across tabs
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (
    areaName === "sync" &&
    Object.prototype.hasOwnProperty.call(changes, "enabled")
  ) {
    const nextValue = changes.enabled.newValue;
    updateCSS(nextValue !== false);
  }
});
