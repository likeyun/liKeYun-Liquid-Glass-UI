<div align="center">

# liKeYun Liquid Glass UI

**纯 CSS 物理折射质感 · Vue 3 (`<script setup>`) & 管理后台液态玻璃组件库**

**简体中文** | [English](./README.en.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Vue 3](https://img.shields.io/badge/Vue-3.5%2B-42b883.svg)](https://vuejs.org/)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0279ff.svg)](https://likeyun.github.io/liKeYun-Liquid-Glass-UI/)

[在线预览 Demo](https://likeyun.github.io/liKeYun-Liquid-Glass-UI/) · [GitHub 仓库](https://github.com/likeyun/liKeYun-Liquid-Glass-UI) · [提交 Issue](https://github.com/likeyun/liKeYun-Liquid-Glass-UI/issues)

</div>

---

## 简介

**liKeYun Liquid Glass UI** 是一套以纯 CSS 实现“液态玻璃（Liquid Glass）”视觉质感的开源 UI 组件库与设计规范，支持 **Vue 3.5+ (`<script setup>` + `defineModel`)** 与 **纯 HTML + CSS** 双栈使用。

不依赖任何 SVG 位移滤镜、WebGL 或 Canvas 黑盒，仅通过极低白底透明度（`5%`）、`backdrop-filter` 高斯模糊以及对角双向内阴影高光，即可在深色、渐变及浅色背景上呈现丝滑的弧面玻璃折射质感，内置 35+ 管理后台常用组件。

---

## 界面预览

### 官网首页

![官网首页预览](./docs/images/home-hero.jpg)

### 组件文档（深邃网格模式）

![组件文档深色模式预览](./docs/images/docs-dark.jpg)

### 组件文档（浅色模式）

![组件文档浅色模式预览](./docs/images/docs-light.jpg)

---

## 核心特性

- **纯 CSS 光学引擎**：60fps 硬件加速渲染，零 SVG 滤镜性能开销。
- **Vue 3.5+ 原生 `<script setup>`**：全面使用 `defineModel()`、`Teleport` 防裁剪浮层与 `useToast()` 组合式 API。
- **Vue / HTML + CSS 双栈同源**：文档站支持一键切换代码模式，既可引入 Vue 组件，也可只引单个 `liquid-glass.css` 用于任何技术栈。
- **35+ 管理后台高频组件**：涵盖 Table、Pagination、Drawer、Select、DatePicker、Popconfirm、Steps、Menu、Statistic 等。
- **CSS 变量全站换肤**：通过 `--lg-blur`、`--lg-bg`、`--lg-rim-size` 等变量实时调参，自动适配深浅主题。
- **官方 Ant Design Icons**：内置集成 `@ant-design/icons-vue`，矢量图标清晰统一。

---

## 核心 5 行 CSS 原理

```css
.liquid-glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow:
    inset 2px 2px 2px rgba(255, 255, 255, 0.5),
    inset -2px -2px 2px rgba(255, 255, 255, 0.5);
  transition: all 0.3s ease;
}
```

1. **极低白底透明度（`0.05`）**：相比传统毛玻璃（`0.15~0.30`）更加通透，不会发灰发白。
2. **背景高斯模糊（`blur(10px)`）**：柔化背景噪点并保留光影色块轮廓。
3. **对角双向内阴影高光**：用左上 + 右下两条 `inset box-shadow` 替代死板的实线边框，形成弧面玻璃受光折射边缘。

---

## 本地运行与预览

```bash
git clone https://github.com/likeyun/liKeYun-Liquid-Glass-UI.git
cd liKeYun-Liquid-Glass-UI
npm install
npm run dev
```

打开浏览器访问 `http://127.0.0.1:5173/` 即可预览官网首页、35+ 组件文档与在线调参器。

构建生产版本：

```bash
npm run build
```

---

## 快速接入

### 方式一：Vue 3 (`<script setup>`) 按需引入

```vue
<script setup>
import { ref } from 'vue';
import './liquid-glass.css';
import { LgSearchBar, LgModal, LgGelButton, LgTable } from './src/components';

const keyword = ref('');
const open = ref(false);
</script>

<template>
  <LgSearchBar v-model="keyword" placeholder="请输入关键字搜索" />
  <LgGelButton @click="open = true">打开弹窗</LgGelButton>
  <LgModal v-model:open="open" title="新建项目">
    液态玻璃对话框内容
  </LgModal>
</template>
```

### 方式二：Vue 3 全局注册

```js
import { createApp } from 'vue';
import './liquid-glass.css';
import LiquidGlassUI from './src/components';
import App from './App.vue';

const app = createApp(App);
app.use(LiquidGlassUI);
app.mount('#app');
```

### 方式三：纯 HTML + CSS 零构建

只需引入单个 [liquid-glass.css](./liquid-glass.css) 文件，适用于 React、Svelte、原生 HTML 或任意后端模板项目：

```html
<link rel="stylesheet" href="./liquid-glass.css" />

<div class="lg-glass lg-glass--card" style="padding: 24px;">
  通用液态玻璃卡片
</div>

<button class="lg-gel-btn" type="button">高光凝胶按钮</button>
```

---

## 组件一览

| 分类 | 组件 |
| --- | --- |
| **通用与特征** | `LgGlass`、`LgGelButton`、`LgSearchBar`、`LgOrbButton` |
| **布局与导航** | `LgMenu`、`LgBreadcrumb`、`LgPagination`、`LgSteps`、`LgTabs`、`LgDock` |
| **数据录入** | `LgInput`、`LgTextarea`、`LgInputNumber`、`LgSwitch`、`LgSelect`、`LgCheckboxGroup`、`LgRadioGroup`、`LgDatePicker` |
| **数据展示** | `LgTable`、`LgStatistic`、`LgDescriptions`、`LgTag`、`LgAvatar`、`LgTimeline`、`LgProgress`、`LgBadge`、`LgEmpty` |
| **反馈与浮层** | `LgModal`、`LgDrawer`、`LgDropdown`、`LgPopconfirm`、`LgAlert`、`LgToastContainer` (`useToast`)、`LgTooltip`、`LgSpin` |

---

## CSS 变量自定义

```css
:root {
  --lg-blur: 10px;                          /* 背景模糊半径 */
  --lg-bg: rgba(255, 255, 255, 0.05);       /* 默认填充底色 */
  --lg-bg-hover: rgba(255, 255, 255, 0.3);  /* 悬停高亮底色 */
  --lg-rim-size: 2px;                       /* 边缘高光偏移厚度 */
  --lg-rim-blur: 2px;                       /* 边缘高光羽化半径 */
  --lg-rim-color: rgba(255, 255, 255, 0.5); /* 边缘高光颜色 */
  --lg-overlay-bg: rgba(14, 24, 42, 0.84);  /* Modal / Drawer / Dropdown 浮层底色 */
  --lg-accent: #0279ff;                     /* 主强调色 */
}
```

---

## 开源协议

基于 [MIT License](./LICENSE) 开源协议发布。欢迎 Star、Fork 与提交 Pull Request！
