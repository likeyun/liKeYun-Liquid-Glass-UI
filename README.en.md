<div align="center">

# liKeYun Liquid Glass UI

**Pure CSS Optical Refraction · Vue 3 (`<script setup>`) & Admin Dashboard Liquid Glass UI Library**

[简体中文](./README.md) | **English**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Vue 3](https://img.shields.io/badge/Vue-3.5%2B-42b883.svg)](https://vuejs.org/)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0279ff.svg)](https://likeyun.github.io/liKeYun-Liquid-Glass-UI/)

[Live Demo](https://likeyun.github.io/liKeYun-Liquid-Glass-UI/) · [GitHub Repository](https://github.com/likeyun/liKeYun-Liquid-Glass-UI) · [Report Issue](https://github.com/likeyun/liKeYun-Liquid-Glass-UI/issues)

</div>

---

## Introduction

**liKeYun Liquid Glass UI** is an open-source Liquid Glass UI component library and CSS design system crafted with pure CSS, supporting both **Vue 3.5+ (`<script setup>` + `defineModel`)** and **Plain HTML + CSS**.

Without heavy SVG displacement filters, WebGL, or Canvas overlays, it achieves smooth, hardware-accelerated curved glass refraction using a 5% translucent base, `backdrop-filter` blur, and dual diagonal inset rim highlights—shipping with 35+ admin dashboard components.

---

## Screenshots

### Official Homepage

![Official Homepage](./docs/images/home-hero.jpg)

### Component Docs (Dark Grid Theme)

![Component Docs Dark Mode](./docs/images/docs-dark.jpg)

### Component Docs (Light Theme)

![Component Docs Light Mode](./docs/images/docs-light.jpg)

---

## Features

- **Pure CSS Optical Engine**: 60fps GPU-friendly rendering with zero SVG filter overhead.
- **Vue 3.5+ `<script setup>`**: Built with `defineModel()`, `Teleport` anti-clipping overlays, and `useToast()`.
- **Dual-Stack Docs**: Toggle seamlessly between **Vue 3 (setup)** and **HTML + CSS** snippets for every component.
- **35+ Admin Dashboard Components**: Includes Table, Pagination, Drawer, Select, DatePicker, Popconfirm, Steps, Menu, Statistic, and more.
- **CSS Variable Theming**: Customize `--lg-blur`, `--lg-bg`, and `--lg-rim-size` in real time across dark and light themes.
- **Ant Design Icons**: Integrated with `@ant-design/icons-vue` for crisp vector iconography.

---

## Core 5-Line CSS Formula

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

---

## Local Development

```bash
git clone https://github.com/likeyun/liKeYun-Liquid-Glass-UI.git
cd liKeYun-Liquid-Glass-UI
npm install
npm run dev
```

Visit `http://127.0.0.1:5173/` to explore the homepage, 35+ component docs, and live CSS variable playground.

Build for production:

```bash
npm run build
```

---

## Quick Start

### Option 1: Vue 3 (`<script setup>`)

```vue
<script setup>
import { ref } from 'vue';
import './liquid-glass.css';
import { LgSearchBar, LgModal, LgGelButton } from './src/components';

const keyword = ref('');
const open = ref(false);
</script>

<template>
  <LgSearchBar v-model="keyword" placeholder="Search..." />
  <LgGelButton @click="open = true">Open Modal</LgGelButton>
  <LgModal v-model:open="open" title="Create Workspace">
    Liquid glass modal content
  </LgModal>
</template>
```

### Option 2: Global Vue Plugin

```js
import { createApp } from 'vue';
import './liquid-glass.css';
import LiquidGlassUI from './src/components';
import App from './App.vue';

const app = createApp(App);
app.use(LiquidGlassUI);
app.mount('#app');
```

### Option 3: Plain HTML + CSS (Zero Build)

Include [liquid-glass.css](./liquid-glass.css) directly in React, Svelte, or any static HTML project:

```html
<link rel="stylesheet" href="./liquid-glass.css" />

<div class="lg-glass lg-glass--card" style="padding: 24px;">
  Liquid Glass Card
</div>

<button class="lg-gel-btn" type="button">Gel Button</button>
```

---

## Components Overview

| Category | Components |
| --- | --- |
| **Core & Utility** | `LgGlass`, `LgGelButton`, `LgSearchBar`, `LgOrbButton` |
| **Layout & Navigation** | `LgMenu`, `LgBreadcrumb`, `LgPagination`, `LgSteps`, `LgTabs`, `LgDock` |
| **Data Entry** | `LgInput`, `LgTextarea`, `LgInputNumber`, `LgSwitch`, `LgSelect`, `LgCheckboxGroup`, `LgRadioGroup`, `LgDatePicker` |
| **Data Display** | `LgTable`, `LgStatistic`, `LgDescriptions`, `LgTag`, `LgAvatar`, `LgTimeline`, `LgProgress`, `LgBadge`, `LgEmpty` |
| **Feedback & Overlay** | `LgModal`, `LgDrawer`, `LgDropdown`, `LgPopconfirm`, `LgAlert`, `LgToastContainer` (`useToast`), `LgTooltip`, `LgSpin` |

---

## CSS Variables

```css
:root {
  --lg-blur: 10px;
  --lg-bg: rgba(255, 255, 255, 0.05);
  --lg-bg-hover: rgba(255, 255, 255, 0.3);
  --lg-rim-size: 2px;
  --lg-rim-blur: 2px;
  --lg-rim-color: rgba(255, 255, 255, 0.5);
  --lg-overlay-bg: rgba(14, 24, 42, 0.84);
  --lg-accent: #0279ff;
}
```

---

## License

Released under the [MIT License](./LICENSE).
