// =============================================================
// 第 4 步：深浅色主题切换 + 页脚年份
//
// 先记住总原则：
//   CSS 管“页面长什么样”；JS 管“什么时候换一套样子”。
//   颜色本身全都在 src/styles/global.css 里，JS 不在代码里写任何颜色。
//   JS 只是在 <html> 上切换一个属性：
//     <html data-theme="light">  → CSS 用默认的浅色变量
//     <html data-theme="dark">   → CSS 用深色变量
//
// 这个文件负责三件事：
//   1. 页面加载时：把按钮上的字和图标，改成和当前主题匹配；
//   2. 用户点按钮：在 light ↔ dark 之间切换，并尝试存进 localStorage；
//   3. 把页脚年份换成今年的年份。
//
// 最外层 (() => { ... })() 是一个“定义完立刻执行的匿名函数”。
// 目的：里面的变量只在函数内部可见，不会变成全局变量。
// 它大致等价于：
//   function init() { ... }
//   init();
// 只不过函数没有名字，而且写完马上调用。
// =============================================================

(() => {
  // <html> 元素。root.dataset.theme 读写的就是 <html data-theme="...">。
  const root = document.documentElement;

  // 右上角的主题按钮，以及按钮里的文字、图标和页脚年份。
  // getElementById 用 id 找元素；找不到时返回 null。
  const toggle = document.getElementById("theme-toggle");
  const label = document.getElementById("theme-toggle-label");
  const year = document.getElementById("year");

  // 读“现在是不是深色主题”。
  // root.dataset.theme === "dark" 会得到 true 或 false。
  // 这里用的是箭头函数：() => 表达式。
  // 括号里是参数列表（这里不需要参数，所以是空括号），箭头右边是返回值。
  // 它约等于：
  //   function isDark() { return root.dataset.theme === "dark"; }
  const isDark = () => root.dataset.theme === "dark";

  // 让按钮上显示的文字、图标和读屏标签，跟当前主题保持一致。
  // 按钮上写的是“点了以后会切换到哪个主题”：浅色时写“深色模式”。
  function updateToggle() {
    // 找不到按钮就提前结束，避免后面报错。这叫“防御式判断”。
    if (!toggle) return;

    const dark = isDark();

    // 在按钮这个元素内部，用 CSS 选择器找小图标元素。
    const icon = toggle.querySelector(".theme-toggle-icon");

    // 条件 ? A : B 是三元表达式：条件成立取 A，否则取 B。
    // textContent 是元素里的文字内容。
    if (label) label.textContent = dark ? "浅色模式" : "深色模式";
    if (icon) icon.textContent = dark ? "☀" : "☾";

    // 给读屏软件用的说明：点下去会切到哪里。
    // setAttribute(属性名, 属性值) 是设置 HTML 属性。
    toggle.setAttribute("aria-label", dark ? "切换到浅色模式" : "切换到深色模式");
  }

  // 只负责“把新主题写到 <html> 上”。
  // theme 是参数，调用时传 "light" 或 "dark"。
  // 改完 data-theme 后，CSS 会自动匹配另一组颜色变量；
  // 我们不用（也不应该）在这里一个个改颜色。
  function applyTheme(theme) {
    root.dataset.theme = theme;
    updateToggle();
  }

  // 只负责“把选择记到 localStorage 里”。
  // theme 是参数，就是要存的 "light" 或 "dark"。
  function rememberTheme(theme) {
    // try / catch：先试着执行 try 里的代码；
    // 如果它中途报错（这里常见的是：浏览器禁用了本地存储），
    // 程序会跳到 catch 里继续，而不是整个崩掉。
    // catch 后面没写 (error)，因为这里不需要查看错误内容。
    try {
      // localStorage 存的是字符串键值对：键是 "theme"，值是 "dark" 或 "light"。
      localStorage.setItem("theme", theme);
    } catch {
      // 存不了就算了：这次切换照常生效，只是刷新后不会记住。
    }
  }

  // 如果按钮存在：先同步一次按钮文字，再告诉浏览器“点它时要执行哪个函数”。
  if (toggle) {
    updateToggle();

    // addEventListener(事件名, 事件发生时要执行的函数)
    // 这个函数现在不会执行，而是先交给浏览器保存，等点击发生了才来调用。
    // 函数的括号里是空的：我们不需要“点击事件对象”，所以不接收参数。
    toggle.addEventListener("click", () => {
      // 如果现在是深色，下一站就是 light；否则下一站是 dark。
      const nextTheme = isDark() ? "light" : "dark";

      // 拆成两步，每一步只做一件事，方便阅读和调试：
      applyTheme(nextTheme); // 1）立刻让页面换主题
      rememberTheme(nextTheme); // 2）再记住这个选择
    });
  }

  // 页脚年份：new Date() 得到当前时间对象，
  // getFullYear() 取出四位年份，再用 String() 转成文字。
  // textContent 会把结果写进页脚 <span id="year"> 里。
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
