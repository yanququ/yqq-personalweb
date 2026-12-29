// 第 4 步：给名片加一点交互。
// 1）深浅色主题切换，并用 localStorage 记住选择；
// 2）页脚年份自动更新。

(() => {
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const label = document.getElementById("theme-toggle-label");
  const year = document.getElementById("year");

  const isDark = () => root.dataset.theme === "dark";

  function updateToggle() {
    if (!toggle) return;

    const dark = isDark();
    const icon = toggle.querySelector(".theme-toggle-icon");

    // 按钮上写的是“点了之后会切到哪个主题”
    if (label) label.textContent = dark ? "浅色模式" : "深色模式";
    if (icon) icon.textContent = dark ? "☀" : "☾";
    toggle.setAttribute("aria-label", dark ? "切换到浅色模式" : "切换到深色模式");
  }

  function setTheme(theme, save) {
    root.dataset.theme = theme;

    if (save) {
      try {
        localStorage.setItem("theme", theme);
      } catch {
        // 如果浏览器禁用了本地存储，仍然可以切换，只是下次不会记住。
      }
    }

    updateToggle();
  }

  if (toggle) {
    updateToggle();

    toggle.addEventListener("click", () => {
      setTheme(isDark() ? "light" : "dark", true);
    });
  }

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
