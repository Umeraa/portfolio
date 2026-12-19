// Manual light/dark toggle. The button stays hidden unless this script runs,
// so pages without JavaScript simply follow the operating-system setting.
(() => {
  const root = document.documentElement;
  const button = document.querySelector(".theme-toggle");
  if (!button) return;

  const KEY = "theme";
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  const readSaved = () => {
    try {
      return localStorage.getItem(KEY);
    } catch (error) {
      return null;
    }
  };

  const save = (theme) => {
    try {
      localStorage.setItem(KEY, theme);
    } catch (error) {
      // Storage can be blocked; the choice then lasts only for this page view.
    }
  };

  const apply = (theme) => {
    root.dataset.theme = theme;
    const next = theme === "dark" ? "light" : "dark";
    button.setAttribute("aria-label", `Switch to ${next} theme`);
  };

  const saved = readSaved();
  apply(saved === "light" || saved === "dark" ? saved : systemDark.matches ? "dark" : "light");
  button.hidden = false;

  button.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    apply(next);
    save(next);
  });
})();
