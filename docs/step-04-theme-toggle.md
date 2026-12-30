# 第 4 步复盘：深浅色主题是怎么拆出来的

对应代码（第 7 步搬进 Astro 后的新位置）：[首页模板](../src/pages/index.astro)、[布局与 head 脚本](../src/layouts/BaseLayout.astro)、[主题脚本](../public/script.js)、[全局样式](../src/styles/global.css) 里的 `html[data-theme="dark"]` 那一段。下文提到旧的 `index.html`、`styles.css` 时，对应的就是这些新文件。

先记住一句话：

> **CSS 决定“长什么样”，JS 决定“什么时候换”，`localStorage` 负责“记住”，浏览器负责在合适的时机把它们接起来。**

---

## 1. 先别想语法：把一句需求拆成小问题

需求是：

> 点一下按钮，整页在浅色和深色之间切换；刷新后还记得我的选择；第一次来的话跟随系统。

如果一上来就想“我要写什么函数”，很容易晕。先问：**这个功能里，什么东西会变？是谁让它变？变化之后要发生什么？**

一个有用的拆法，是顺着“状态”走一遍：

| # | 子问题 | 答案 |
| --- | --- | --- |
| 1 | “深色/浅色”到底是什么？ | 其实是两套颜色：一套背景浅、文字深；一套背景深、文字浅 |
| 2 | 怎么让整页同时换颜色？ | CSS 变量：`:root` 里放浅色值，`html[data-theme="dark"]` 里放深色值 |
| 3 | 切换时，JS 到底改什么？ | 只改 `<html>` 上的一个属性：`data-theme="light"` 或 `"dark"` |
| 4 | 用户怎么触发？ | 页面右上角的 `<button>`；`addEventListener("click", ...)` 等点击 |
| 5 | 怎么让刷新后还记得？ | 点按钮时，把选择写进 `localStorage`；页面加载时先读它 |
| 6 | 第一次来、没存过选择呢？ | 用 `matchMedia("(prefers-color-scheme: dark)")` 问系统 |
| 7 | 为什么刷新时不会先闪一下白？ | 在 `<head>` 里放一小段内联脚本，在页面画出之前就把 `data-theme` 设好 |
| 8 | 按钮上的文字怎么跟着变？ | `updateToggle()`：当前是深色，就写“浅色模式”，图标、`aria-label` 一起同步 |
| 9 | 页脚年份呢？ | `new Date().getFullYear()`，一个独立的小功能，和主题无关 |

**最关键的一步是第 3 条：找到一个“最上游的开关”。**

我们没有写“把 body 改成黑色、把 h1 改成白色、把卡片改成深绿……”这种几十处修改；只改 `<html>` 的一个属性。CSS 看到这个属性，就自动整页换一套颜色变量。**开关少，后面就不容易乱。**

---

## 2. 数据是怎么流的

### 打开页面时

```
<head> 里的内联脚本先执行
   ├─ 读 localStorage.getItem("theme")
   │     有值（"dark" / "light"）→ 就用它
   │     没值（null）→ 看系统的 prefers-color-scheme
   ├─ 得到 theme
   └─ document.documentElement.dataset.theme = theme
         ↓
       <html data-theme="dark">
         ↓
CSS 匹配到 html[data-theme="dark"] 这一段
   → 用深色值覆盖 :root 的同名变量
   → 所有 var(--bg)、var(--ink)、var(--accent) 跟着变
```

### 页面加载完，轮到 script.js

```
script.js 开始执行
   ├─ updateToggle()：让按钮文字/图标/aria-label 与当前主题一致
   ├─ 给主题按钮绑定 click 事件（只是登记，不是马上执行）
   └─ 把页脚 #year 的文字设为今年
```

### 用户点击按钮时

```
click 发生
   → 浏览器调用绑定的那个函数
   → isDark() 看 <html> 现在是不是 dark
   → nextTheme = 现在不是 dark 就 "dark"，否则 "light"
   → applyTheme(nextTheme)
        只做：root.dataset.theme = nextTheme; updateToggle();
        → CSS 立刻匹配新主题，页面换色
   → rememberTheme(nextTheme)
        只做：localStorage.setItem("theme", nextTheme);
```

注意：**“切主题”和“记住主题”是两件独立的事**。即使浏览器禁用了 `localStorage`、存不进去，`applyTheme` 已经先把页面变色了，所以本次切换仍然有效，只是刷新后不记得。

---

## 3. 哪段代码管哪件事

| 位置 | 负责什么 | 一句话 |
| --- | --- | --- |
| `index.html` `<head>` 内联脚本 | 开场前拿定主意 | 有保存的选择就用它，没有就看系统 |
| `index.html` 里的 `<button id="theme-toggle">` | 交互入口 | 一个可以点的普通按钮 |
| `styles.css` 的 `:root { ... }` | 浅色主题 | 默认的一套颜色变量 |
| `styles.css` 的 `html[data-theme="dark"] { ... }` | 深色主题 | 同名变量换一套值，选择器更具体，所以覆盖浅色值 |
| `script.js` 的 `isDark()` | 读状态 | `<html>` 现在是 dark 吗？ |
| `script.js` 的 `updateToggle()` | 状态 → 按钮显示 | 按钮文字、图标、读屏标签跟着主题走 |
| `script.js` 的 `applyTheme(theme)` | 改状态 | 把 `data-theme` 改掉，CSS 自动跟上 |
| `script.js` 的 `rememberTheme(theme)` | 保存状态 | 试着写进 `localStorage` |
| `script.js` 的 click 函数 | 把一次点击串起来 | 算下一套主题 → 应用 → 记住 |
| `script.js` 的 `if (year) ...` | 另一个独立小功能 | 把年份改成今年 |

**建议的读代码顺序**：先看 `index.html` 里按钮和 head 脚本 → 再看 `styles.css` 顶部两套变量 → 最后看 `script.js`。

---

## 4. 那些没见过的写法

### `() => { ... }` 和 `() => 表达式`

这叫**箭头函数**，是写函数的一种简写。

```js
// 普通写法
function isDark() {
  return root.dataset.theme === "dark";
}

// 箭头函数，函数体只有一句 return 时可以省掉 {} 和 return
const isDark = () => root.dataset.theme === "dark";

// 有参数的箭头函数
const add = (a, b) => a + b;

// 多行函数体还是要写大括号，多行时 return 不能省
const sayHi = () => {
  const text = "你好";
  console.log(text);
};
```

在 `script.js` 里，`isDark` 就是“没有参数、返回一个布尔值”的箭头函数。按钮的那个 `() => { ... }` 是“没有参数、点击时执行括号里这几行”的函数。

### 为什么最外面还有 `(() => { ... })()`

它叫 **立即执行函数（IIFE）**。拆开看：

```js
const init = () => {
  // 里面的代码
};
init(); // 定义完，马上调用
```

写成 `(() => { ... })()` 是把上面两步合成一步：括号把箭头函数包起来，最后那一对 `()` 表示“现在就调用它”。

目的：**让里面声明的变量只活在这个函数内部**。如果不包起来，`root`、`toggle`、`isDark` 都会变成整个页面的全局变量，以后别的脚本也可能起同样的名字，容易打架。现在它们只是“这一个小程序自己的变量”。

### `try { ... } catch { ... }`

```js
try {
  localStorage.setItem("theme", theme); // 先试
} catch {
  // 出错就跳到这里，不让整个程序停掉
}
```

平时顺序执行，一旦 `try` 里的某一句抛出错误，就跳到 `catch`。这里常见的情况是：用户禁用了浏览器存储，访问 `localStorage` 会报错。没有 `try/catch` 的话，错误会中断后面的代码；有了它，页面还能正常用，只是记不住选择。

`catch` 后面的括号可以省略；省略了只是说“我知道出错了，但不关心错误对象是什么”。

### 参数到底是什么

参数就是函数调用时给它的输入。只盯住“这个位置要填什么”：

| 代码 | 参数 | 含义 |
| --- | --- | --- |
| `document.getElementById("theme-toggle")` | `"theme-toggle"` | 要找的元素的 `id` |
| `toggle.querySelector(".theme-toggle-icon")` | `".theme-toggle-icon"` | 用 CSS 选择器找按钮里面的图标 |
| `toggle.addEventListener("click", () => { ... })` | `"click"` 和后面的函数 | 事件名 + 事件发生时运行的函数（回调函数） |
| `toggle.setAttribute("aria-label", "切换到深色模式")` | 属性名 + 属性值 | 设置 HTML 属性 |
| `localStorage.setItem("theme", theme)` | 键 + 值 | 存一个字符串键值对 |
| `localStorage.getItem("theme")` | 键 | 取出值；没有就是 `null` |
| `document.documentElement.dataset.theme = theme` | — | 不是函数调用，是把 `data-theme` 属性改成 `theme` |
| `new Date().getFullYear()` | 无 | 得到今年的四位数字 |
| `String(new Date().getFullYear())` | 一个值 | 转成字符串，因为要放进页面文字里 |

注意：`addEventListener("click", fn)` 里的 `fn` 现在**没有执行**，它只是交给浏览器：“等有人点了按钮，再帮我调用它”。这也是为什么事件函数可以写 `() => {}` 而不接收参数：我们不需要知道事件对象的细节。

### 三元表达式

```js
dark ? "浅色模式" : "深色模式";
```

等价于：

```js
let text;
if (dark) {
  text = "浅色模式";
} else {
  text = "深色模式";
}
```

“如果现在是深色，那么按钮应该写‘切到浅色’；否则写‘切到深色’。”

### 几个 DOM 名词

- `document.documentElement` 就是 `<html>` 元素。
- `element.dataset.theme` 对应 HTML 上的 `data-theme="..."` 属性。点号后面是什么名字，就对应 `data-` 后面是什么名字。
- `textContent` 是元素里的文字内容；`setAttribute` 改属性。
- `const` 声明一个不会整体重新赋值的变量；对象或数组内部的值还是可以改的。

---

## 5. 可以复用的“拆解问题”套路

下次遇到一个新功能，可以照着这几问：

1. **找出最上游的“状态”**：这里就是“当前用哪套主题”，而它在页面里具体落在 `<html data-theme>` 上。先找开关，再想怎么拨它。
2. **把“改变”和“记住”分开**：`applyTheme` 管眼前，`rememberTheme` 管以后。两件事独立，一个坏了另一个还能工作。
3. **把“读状态”和“写界面”分开**：`isDark()` 只回答是/否；`updateToggle()` 只负责把状态写到按钮上。不要一个函数里什么都干。
4. **让它自己去触发**：按钮和逻辑之间通过 `addEventListener` 连接，不是 page load 时就执行点击逻辑。
5. **想清楚“第一次来”的默认值**：没存过选择时用系统偏好；再没有就用 CSS 的默认浅色。
6. **给用户一个验证办法**：点一下、刷新一下、关掉 `localStorage` 再试一下。功能是否真的对，用这几个动作就能检查。
7. **不要被语法拦住**：先认出结构（`try/catch` = 容错；`() => {}` = 一个函数；`a ? b : c` = 二选一），再回头看细节。你不需要一次记住 JS 的所有写法。

---

## 6. 自测一下

试着不看笔记回答：

1. 如果把 `<html>` 改成 `<html data-theme="dark">`，但不写任何 JS，页面会怎样？为什么？
2. 点击按钮后到页面变色，中间每一步是什么？
3. 为什么把设置主题的脚本放在 `<head>` 里，而不是等页面加载完？
4. `localStorage.setItem("theme", theme)` 里的两个参数各是什么？`theme` 可能是哪两个值？
5. 如果浏览器禁止了本地存储，主题切换还能用吗？刷新之后呢？

参考答案方向：1）CSS 直接选择深色变量，页面就是深色；2）click → 判断 → 改 `data-theme` → CSS 重新匹配变量 → 顺便写入本地存储；3）避免先画出浅色再变深色的闪烁；4）键 `"theme"`，值 `"light"` 或 `"dark"`；5）能用，但刷新后回到默认/系统主题。

## 7. 小练习（可选）

- 把 `styles.css` 里深色主题的 `--accent` 改成 `#f6b26b`，切到深色看看哪些东西变色。想想为什么只改一行、好多处一起变。
- 在浏览器控制台执行 `document.documentElement.dataset.theme = "light"`，观察页面变化；再刷新，它会变成什么？为什么？
- 在控制台执行 `localStorage.getItem("theme")` 看看现在存的是什么；用 `localStorage.removeItem("theme")` 清除后再刷新，页面会跟随什么？
- 试着给主题按钮再加一个 `title="切换深浅色"`，想一想：`title` 和 `aria-label` 分别给谁看？
