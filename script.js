const themeButton = document.querySelector("#theme-toggle");
const themeStorageKey = "priyanshi-portfolio-theme";
const colorSchemePreference = window.matchMedia("(prefers-color-scheme: dark)");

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

let savedTheme = getSavedTheme();
let visitorChoseTheme = savedTheme !== null;

applyTheme(
  savedTheme || (colorSchemePreference.matches ? "dark" : "light")
);

themeButton.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme;
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  visitorChoseTheme = true;
  applyTheme(nextTheme);

  try {
    localStorage.setItem(themeStorageKey, nextTheme);
  } catch {
    // The theme still changes for this visit if storage is unavailable.
  }
});

colorSchemePreference.addEventListener("change", (event) => {
  if (!visitorChoseTheme) {
    applyTheme(event.matches ? "dark" : "light");
  }
});
