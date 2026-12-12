const themeButton = document.querySelector("#theme-toggle");
const themeStorageKey = "priyanshi-portfolio-theme";

function getSavedTheme() {
  try {
    const savedTheme = localStorage.getItem(themeStorageKey);
    return savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : null;
  } catch {
    return null;
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute("aria-pressed", String(theme === "dark"));
  themeButton.textContent =
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
}

applyTheme(getSavedTheme() || "light");

themeButton.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme;
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  applyTheme(nextTheme);

  try {
    localStorage.setItem(themeStorageKey, nextTheme);
  } catch {
    // The theme still changes for this visit if storage is unavailable.
  }
});
