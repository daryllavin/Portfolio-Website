// Loaded in the <head>, before the page is drawn, so the wrong theme never
// flashes first. The site matches the device until the button in the header
// is used, and that choice is remembered in this browser.
(function () {
  var KEY = "theme";
  var root = document.documentElement;
  var device = window.matchMedia("(prefers-color-scheme: dark)");

  function deviceTheme() {
    return device.matches ? "dark" : "light";
  }

  function savedTheme() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function apply(theme) {
    root.dataset.theme = theme;
    var button = document.querySelector(".theme-toggle");
    if (!button) return;
    var label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    button.setAttribute("aria-label", label);
    button.title = label;
  }

  function refresh() {
    apply(savedTheme() || deviceTheme());
  }

  // Switching back to what the device uses makes the site follow it again.
  function toggle() {
    var theme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      if (theme === deviceTheme()) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, theme);
    } catch (e) {}
    apply(theme);
  }

  refresh();
  document.addEventListener("DOMContentLoaded", function () {
    refresh();
    document.querySelector(".theme-toggle").addEventListener("click", toggle);
  });
  if (device.addEventListener) device.addEventListener("change", refresh);
  // Keep other open tabs, and pages restored by the back button, in step
  window.addEventListener("storage", refresh);
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) refresh();
  });
})();
