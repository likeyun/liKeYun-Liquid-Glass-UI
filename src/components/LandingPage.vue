<script setup>
import { ref, computed } from 'vue';
import {
  DashboardOutlined,
  ClusterOutlined,
  FileSearchOutlined,
  SettingOutlined,
  BgColorsOutlined,
  ThunderboltOutlined,
  AppstoreOutlined,
  SwapOutlined,
  ControlOutlined,
  SafetyCertificateOutlined,
  SlidersOutlined,
  GithubOutlined
} from '@ant-design/icons-vue';
import {
  LgGlass,
  LgSearchBar,
  LgOrbButton,
  LgGelButton,
  LgTabs,
  LgSwitch,
  LgStatistic,
  LgTag,
  LgTable,
  LgPagination,
  LgMenu,
  LgBreadcrumb,
  LgAlert,
  LgPopconfirm,
  useToast
} from './index';
import { navGroups } from '../data/docsData';

defineProps({
  vueVersion: {
    type: String,
    default: '3.5.46'
  },
  frameworkMode: {
    type: String,
    default: 'vue'
  }
});

const emit = defineEmits(['navigate-doc', 'set-mode', 'copy-text']);
const { showToast } = useToast();

/* ============ Hero 搜索与快捷入口 ============ */
const heroQuery = ref('');
function handleHeroSearch(val) {
  const q = val.trim().toLowerCase();
  if (!q) {
    emit('navigate-doc', 'table');
    return;
  }
  const all = navGroups.flatMap((g) => g.items);
  const found = all.find((i) => `${i.label} ${i.sub} ${i.keywords}`.toLowerCase().includes(q));
  if (found) {
    emit('navigate-doc', found.id);
  } else {
    showToast(`未找到「${val}」，已为你打开组件总览`, 'info');
    emit('navigate-doc', 'overview');
  }
}

/* ============ 5 行核心 CSS 原理三层可视化拆解 ============ */
const layerTint = ref(true);
const layerBlur = ref(true);
const layerRim = ref(true);

const anatomyCardStyle = computed(() => ({
  background: layerTint.value ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0)',
  backdropFilter: layerBlur.value ? 'blur(10px)' : 'none',
  WebkitBackdropFilter: layerBlur.value ? 'blur(10px)' : 'none',
  boxShadow: layerRim.value
    ? 'inset 2px 2px 2px rgba(255, 255, 255, 0.5), inset -2px -2px 2px rgba(255, 255, 255, 0.5)'
    : '0 0 0 1px rgba(255, 255, 255, 0.14)'
}));

/* ============ 管理后台沙盒预览 ============ */
const sandboxMenu = ref('cluster');
const sandboxMenus = [
  { value: 'cluster', label: '集群概览', icon: DashboardOutlined },
  { value: 'nodes', label: '节点调度', icon: ClusterOutlined },
  { value: 'audit', label: '审计日志', icon: FileSearchOutlined },
  { value: 'settings', label: '系统配置', icon: SettingOutlined }
];
const sandboxPage = ref(1);
const sandboxRows = ref([
  { id: 1, name: 'edge-gateway-01', region: '华东-上海', qps: '5,420', status: '健康' },
  { id: 2, name: 'auth-oauth-02', region: '华北-北京', qps: '2,890', status: '健康' },
  { id: 3, name: 'metrics-ingestor', region: '华南-深圳', qps: '1,340', status: '扩容中' }
]);
const sandboxCols = [
  { key: 'name', title: '实例名称' },
  { key: 'region', title: '区域' },
  { key: 'qps', title: 'QPS' },
  { key: 'status', title: '状态' },
  { key: 'op', title: '操作' }
];

/* ============ 快速安装代码切换 ============ */
const installTab = ref('vue-setup');
const installTabs = [
  { label: 'Vue 3 (<script setup>)', value: 'vue-setup' },
  { label: '全局插件注册', value: 'vue-plugin' },
  { label: 'HTML + CSS 零构建', value: 'html-css' }
];

const installCodes = {
  'vue-setup': `# 1. 克隆开源仓库并启动本地预览
git clone https://github.com/likeyun/liKeYun-Liquid-Glass-UI.git
cd liKeYun-Liquid-Glass-UI
npm install && npm run dev

# 2. 在任意 Vue 3.5+ <script setup> 页面按需引入
<script setup>
import { ref } from 'vue';
import './liquid-glass.css';
import { LgSearchBar, LgTable, LgModal, LgGelButton } from '@/components';

const keyword = ref('');
const open = ref(false);
<\/script>

<template>
  <LgSearchBar v-model="keyword" placeholder="搜索组件或节点..." />
  <LgGelButton @click="open = true">新建项目</LgGelButton>
  <LgModal v-model:open="open" title="新建工作空间">液态玻璃内容</LgModal>
</template>`,
  'vue-plugin': `// main.js —— 一次性全局注册全部 35 个液态玻璃组件
import { createApp } from 'vue';
import './liquid-glass.css';
import LiquidGlassUI from './src/components';
import App from './App.vue';

const app = createApp(App);
app.use(LiquidGlassUI);
app.mount('#app');

// 之后在任意组件模板中直接使用 <LgModal> / <LgTable> / <LgSelect> 等`,
  'html-css': `<!-- 只需引入单个 24KB 纯 CSS 文件，支持 React / Svelte / 静态页等任意技术栈 -->
<link rel="stylesheet" href="./liquid-glass.css" />

<!-- 1. 任意元素挂载通用液态玻璃类 -->
<div class="lg-glass lg-glass--card" style="padding: 24px;">
  通用液态玻璃卡片
</div>

<!-- 2. 胶囊搜索栏 + 凝胶按钮 -->
<div class="lg-search-bar">
  <span class="lg-search-bar__icon">...</span>
  <input class="lg-search-bar__input" type="text" placeholder="请输入关键字..." />
  <button class="lg-gel-btn" type="button">搜索</button>
</div>`
};

const features = [
  {
    icon: BgColorsOutlined,
    title: '纯 CSS 物理折射质感',
    desc: '零 SVG 滤镜黑洞、零 WebGL/Canvas 开销，仅凭 5% 通透底色 + backdrop-filter + 对角双 inset 高光实现 60fps 丝滑弧面反光。'
  },
  {
    icon: ThunderboltOutlined,
    title: '最新 Vue 3.5 <script setup>',
    desc: '全面采用 defineModel()、Teleport 浮层防裁剪与 useToast() 组合式函数，语法极简、无历史包袱。'
  },
  {
    icon: AppstoreOutlined,
    title: '35+ 管理后台高频组件',
    desc: '覆盖 Table、Pagination、Drawer、Select、DatePicker、Popconfirm、Steps、Menu、Statistic 等后台核心场景。'
  },
  {
    icon: SwapOutlined,
    title: 'Vue / HTML+CSS 双栈同源',
    desc: '文档站一键切换代码模式：既可复制 Vue 3 组件写法，也可直接拿走纯 CSS 类名贴入任何老项目或静态页。'
  },
  {
    icon: ControlOutlined,
    title: 'CSS 变量全站实时换肤',
    desc: '通过 --lg-blur、--lg-bg、--lg-rim-size 等变量统一调参，同时内置深邃背景与浅色模式高对比度适配。'
  },
  {
    icon: SafetyCertificateOutlined,
    title: 'MIT 开源 · 零外部依赖',
    desc: '不绑定庞大运行时，图标全面采用 Ant Design Icons，代码结构直观干净，可直接 Fork 二次封装并用于商业项目。'
  }
];
</script>

<template>
  <div class="landing-wrap">
    <!-- ==================== 1. HERO 首屏视觉区 ==================== -->
    <section class="landing-hero">
      <div class="landing-container hero-inner">
        <div class="hero-badges">
          <LgTag color="blue">MIT Open Source</LgTag>
          <LgTag color="green">Vue {{ vueVersion }} &lt;script setup&gt;</LgTag>
          <LgTag color="amber">35+ Admin Components</LgTag>
          <LgTag>Zero Dependencies · Pure CSS</LgTag>
        </div>

        <h1 class="hero-title">
          极简纯 CSS 液态玻璃质感<br />
          <span class="hero-title__gradient">新一代 Vue 3 &amp; 后台组件库</span>
        </h1>

        <p class="hero-subtitle">
          以 5% 通透底色、高斯模糊与对角双向内阴影高光打造宛如物理弧面玻璃的视觉体验。内置 35+ 管理后台常用组件，支持 <strong>Vue 3 (&lt;script setup&gt;)</strong> 与 <strong>纯 HTML + CSS</strong> 双栈自由切换。
        </p>

        <div class="hero-actions">
          <LgGelButton @click="emit('navigate-doc', 'overview')">
            开始使用 · 浏览 35+ 组件 →
          </LgGelButton>
          <LgGlass
            tag="button"
            variant="pill"
            interactive
            style="height: 54px; padding: 0 26px; font-size: 16px; border: none; display: inline-flex; align-items: center; gap: 8px;"
            @click="emit('navigate-doc', 'table')"
          >
            体验后台 Table &amp; Drawer
          </LgGlass>
          <LgGlass
            tag="button"
            variant="pill"
            interactive
            style="height: 54px; padding: 0 24px; font-size: 16px; border: none; display: inline-flex; align-items: center; gap: 8px;"
            @click="emit('navigate-doc', 'playground')"
          >
            <SlidersOutlined /> 在线调参器
          </LgGlass>
          <a
            href="https://github.com/likeyun/liKeYun-Liquid-Glass-UI"
            target="_blank"
            rel="noopener noreferrer"
            class="lg-glass lg-glass--pill lg-glass--interactive"
            style="height: 54px; padding: 0 24px; font-size: 16px; border: none; display: inline-flex; align-items: center; gap: 8px; text-decoration: none;"
          >
            <GithubOutlined /> GitHub 仓库
          </a>
        </div>

        <!-- 首屏交互展示条 -->
        <LgGlass variant="card" class="hero-showcase-bar">
          <LgSearchBar
            v-model="heroQuery"
            placeholder="搜索组件，如 Table、Modal..."
            button-text="直达"
            style="flex: 1 1 420px; max-width: 520px; min-height: 82px;"
            @search="handleHeroSearch"
          />
          <div style="display: flex; gap: 20px; flex-wrap: wrap;">
            <LgOrbButton label="组件文档" @click="emit('navigate-doc', 'overview')">
              <template #icon>
                <svg viewBox="0 0 64 64" fill="none">
                  <path d="M16 20L34 12L50 18V44L32 52L16 46V20Z" fill="#329cff" />
                  <path d="M16 20L34 12L50 18L32 26L16 20Z" fill="#8ee3ff" />
                  <path d="M32 26L50 18V44L32 52V26Z" fill="#0d66e8" fill-opacity="0.5" />
                </svg>
              </template>
            </LgOrbButton>
            <LgOrbButton label="数据表格" @click="emit('navigate-doc', 'table')">
              <template #icon>
                <svg viewBox="0 0 64 64" fill="none">
                  <rect x="14" y="16" width="36" height="32" rx="8" fill="#2c9eff" />
                  <rect x="20" y="23" width="24" height="4" rx="2" fill="#dff8ff" />
                  <rect x="20" y="31" width="16" height="4" rx="2" fill="#fff" />
                  <rect x="20" y="39" width="20" height="4" rx="2" fill="#dff8ff" />
                </svg>
              </template>
            </LgOrbButton>
            <LgOrbButton label="在线调参" @click="emit('navigate-doc', 'playground')">
              <template #icon>
                <svg viewBox="0 0 64 64" fill="none">
                  <ellipse cx="32" cy="33" rx="19" ry="21" transform="rotate(-10 32 33)" fill="#2db4ff" />
                  <ellipse cx="30" cy="33" rx="14" ry="16" transform="rotate(-10 30 33)" fill="#e8fbff" />
                  <path d="M30 22V33L37 37" stroke="#0b6eff" stroke-width="3.2" stroke-linecap="round" />
                </svg>
              </template>
            </LgOrbButton>
            <LgOrbButton label="纯 CSS 版" @click="emit('set-mode', 'html'); emit('navigate-doc', 'glass-card')">
              <template #icon>
                <svg viewBox="0 0 64 64" fill="none">
                  <rect x="14" y="14" width="36" height="36" rx="10" fill="#2298ff" />
                  <path d="M24 26L18 32L24 38M40 26L46 32L40 38M35 23L29 41" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </template>
            </LgOrbButton>
          </div>
        </LgGlass>
      </div>
    </section>

    <!-- ==================== 2. 核心设计优势 ==================== -->
    <section class="landing-section">
      <div class="landing-container">
        <div class="section-head">
          <span class="section-head__eyebrow">Why Liquid Glass UI</span>
          <h2 class="section-head__title">为现代前端与管理后台而生的 6 大特性</h2>
          <p class="section-head__desc">兼顾前沿视觉质感与工程实用性，开箱即可投入生产项目或作为团队基础组件库二次定制。</p>
        </div>

        <div class="feature-grid">
          <div v-for="f in features" :key="f.title" class="feature-card">
            <div class="feature-card__icon">
              <component :is="f.icon" style="color: var(--doc-accent);" />
            </div>
            <h3>{{ f.title }}</h3>
            <p>{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 3. 5 行 CSS 原理可视化拆解 ==================== -->
    <section class="landing-section landing-section--alt">
      <div class="landing-container">
        <div class="section-head">
          <span class="section-head__eyebrow">Glass Anatomy</span>
          <h2 class="section-head__title">三层纯 CSS 拆解：为什么它像真实的“液态玻璃”？</h2>
          <p class="section-head__desc">无需昂贵的 SVG 位移滤镜。勾选或取消右侧开关，实时观察每一行 CSS 如何叠加出曲面折射质感。</p>
        </div>

        <div class="anatomy-grid">
          <div class="demo-stage anatomy-stage" style="border-radius: 20px;">
            <div class="anatomy-demo-card" :style="anatomyCardStyle">
              <div style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">Liquid Glass 光学层</div>
              <div style="font-size: 13.5px; opacity: 0.88; line-height: 1.65; margin-bottom: 16px;">
                左上 + 右下对角高光在圆角表面自然形成受光边缘，配合 5% 极低底色保持背板色彩通透。
              </div>
              <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                <LgTag :color="layerTint ? 'green' : 'default'">5% 通透底</LgTag>
                <LgTag :color="layerBlur ? 'blue' : 'default'">10px 模糊</LgTag>
                <LgTag :color="layerRim ? 'amber' : 'default'">对角双高光</LgTag>
              </div>
            </div>
          </div>

          <div class="anatomy-layer-list">
            <div class="anatomy-layer-item">
              <div>
                <div style="font-weight: 600; margin-bottom: 4px;">1. 极低白底透明度</div>
                <div style="font-size: 12.5px; color: var(--doc-text-secondary);">
                  <code class="inline-code">background: rgba(255, 255, 255, 0.05)</code> — 避免传统毛玻璃 20%+ 白底导致的灰蒙感。
                </div>
              </div>
              <LgSwitch v-model="layerTint" />
            </div>

            <div class="anatomy-layer-item">
              <div>
                <div style="font-weight: 600; margin-bottom: 4px;">2. 背景高斯模糊</div>
                <div style="font-size: 12.5px; color: var(--doc-text-secondary);">
                  <code class="inline-code">backdrop-filter: blur(10px)</code> — 柔化背景噪点，保留色块光影轮廓。
                </div>
              </div>
              <LgSwitch v-model="layerBlur" />
            </div>

            <div class="anatomy-layer-item">
              <div>
                <div style="font-weight: 600; margin-bottom: 4px;">3. 对角双向内阴影高光（精髓）</div>
                <div style="font-size: 12.5px; color: var(--doc-text-secondary);">
                  <code class="inline-code">inset 2px 2px 2px</code> + <code class="inline-code">inset -2px -2px 2px</code> — 替代生硬的 1px solid 边框，形成弧面折射高光。
                </div>
              </div>
              <LgSwitch v-model="layerRim" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 4. 管理后台实景沙盒 ==================== -->
    <section class="landing-section">
      <div class="landing-container">
        <div class="section-head">
          <span class="section-head__eyebrow">Admin Dashboard Ready</span>
          <h2 class="section-head__title">直接用它构建高颜值管理后台</h2>
          <p class="section-head__desc">下方是一个可实时点击交互的后台工作台缩影，全部由本库自带组件拼装而成。</p>
        </div>

        <div class="admin-sandbox">
          <div class="demo-stage admin-sandbox__stage" style="border-radius: 0;">
            <LgMenu v-model="sandboxMenu" :items="sandboxMenus" style="flex-shrink: 0;" />

            <div class="admin-sandbox__main">
              <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
                <LgBreadcrumb :items="[{ label: '控制台' }, { label: '基础设施' }, { label: sandboxMenus.find(m => m.value === sandboxMenu)?.label || '节点调度' }]" />
                <LgGelButton size="sm" @click="emit('navigate-doc', 'table')">查看完整 Table 文档</LgGelButton>
              </div>

              <LgAlert type="info" title="实时集群健康检查正常" description="当前共 3 个核心区域节点在线，平均 P99 延迟 24ms。" closable />

              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px;">
                <LgStatistic title="在线节点" value="18" suffix="台" trend="up" trend-text="可用率 99.98%" />
                <LgStatistic title="实时吞吐" value="9,650" suffix="QPS" trend="up" trend-text="较昨日 +14.2%" />
                <LgStatistic title="平均响应" value="24" suffix="ms" trend="down" trend-text="延迟下降 5ms" />
              </div>

              <LgTable :columns="sandboxCols" :data="sandboxRows">
                <template #cell-status="{ value }">
                  <LgTag :color="value === '健康' ? 'green' : 'amber'">{{ value }}</LgTag>
                </template>
                <template #cell-op="{ row }">
                  <LgPopconfirm :title="`确认重启实例 ${row.name} 吗？`" @confirm="showToast(`已重启 ${row.name}`, 'success')">
                    <button type="button" class="lg-popconfirm__btn lg-popconfirm__btn--primary">重启</button>
                  </LgPopconfirm>
                </template>
              </LgTable>

              <div style="display: flex; justify-content: flex-end;">
                <LgPagination v-model:current="sandboxPage" :total="18" :page-size="3" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 5. 快速安装与接入 ==================== -->
    <section class="landing-section landing-section--alt">
      <div class="landing-container">
        <div class="section-head">
          <span class="section-head__eyebrow">Quick Start</span>
          <h2 class="section-head__title">3 分钟快速接入你的项目</h2>
          <p class="section-head__desc">无论你使用 Vue 3（<code>&lt;script setup&gt;</code>）还是传统 HTML + CSS，都可以零门槛直接引入。</p>
        </div>

        <div class="install-box">
          <div class="install-box__top">
            <LgTabs v-model="installTab" :items="installTabs" />
            <button
              type="button"
              class="code-btn"
              @click="emit('copy-text', installCodes[installTab], '安装示例代码已复制')"
            >
              复制代码
            </button>
          </div>
          <div class="demo-code" style="border-top: none; border-radius: 0;">
            <pre>{{ installCodes[installTab] }}</pre>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 6. 全站 35+ 组件矩阵 ==================== -->
    <section class="landing-section">
      <div class="landing-container">
        <div class="section-head">
          <span class="section-head__eyebrow">Components Matrix</span>
          <h2 class="section-head__title">全站组件矩阵 · 点击直达文档</h2>
          <p class="section-head__desc">覆盖基础特征、布局导航、数据录入、数据展示与浮层反馈完整生命周期。</p>
        </div>

        <div class="matrix-grid">
          <div v-for="group in navGroups" :key="group.title" class="matrix-group">
            <div class="matrix-group__title">{{ group.title }}（{{ group.items.length }}）</div>
            <div class="matrix-links">
              <button
                v-for="item in group.items"
                :key="item.id"
                type="button"
                class="matrix-chip"
                @click="emit('navigate-doc', item.id)"
              >
                {{ item.label }} · {{ item.sub }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 7. 开源 Roadmap & Footer ==================== -->
    <section class="landing-section landing-section--alt">
      <div class="landing-container">
        <div class="section-head">
          <span class="section-head__eyebrow">Open Source Roadmap</span>
          <h2 class="section-head__title">开源演进路线</h2>
          <p class="section-head__desc">欢迎提交 Issue、PR 或基于 MIT 协议进行二次开发与定制。</p>
        </div>

        <div class="roadmap-grid">
          <div class="roadmap-card">
            <LgTag color="green">已完成 · v1.0</LgTag>
            <h4>核心光学引擎 &amp; Vue 3.5 组件库</h4>
            <ul>
              <li>✓ 提炼零依赖纯 CSS 液态玻璃规范</li>
              <li>✓ 完成 35 个后台常用 Vue 3 Setup 组件</li>
              <li>✓ 上线在线调参器与 Vue / CSS 双栈文档</li>
            </ul>
          </div>
          <div class="roadmap-card">
            <LgTag color="blue">进行中 · v1.1</LgTag>
            <h4>npm 包发布 &amp; TypeScript 声明</h4>
            <ul>
              <li>• 补充完整 <code>.d.ts</code> 类型定义与 Volar 支持</li>
              <li>• 提供 VitePress 插件与 unplugin 自动导入</li>
              <li>• 增加 Form 表单校验与 Tree 树形控件</li>
            </ul>
          </div>
          <div class="roadmap-card">
            <LgTag color="amber">规划中 · v1.2</LgTag>
            <h4>多主题预设 &amp; 移动端手势优化</h4>
            <ul>
              <li>• 内置 Aurora / Obsidian / Frost 多套预设</li>
              <li>• 抽屉与弹窗增强移动端触控过渡</li>
              <li>• 提供 Figma Design Tokens 同步文件</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <footer class="landing-footer">
      <div class="landing-footer__links">
        <button type="button" class="landing-footer__link" @click="emit('navigate-doc', 'overview')">组件文档</button>
        <button type="button" class="landing-footer__link" @click="emit('navigate-doc', 'playground')">在线调参</button>
        <button type="button" class="landing-footer__link" @click="emit('navigate-doc', 'table')">后台表格</button>
        <button type="button" class="landing-footer__link" @click="emit('set-mode', 'html'); emit('navigate-doc', 'glass-card')">纯 CSS 版本</button>
        <a
          href="https://github.com/likeyun/liKeYun-Liquid-Glass-UI"
          target="_blank"
          rel="noopener noreferrer"
          class="landing-footer__link"
          style="text-decoration: none;"
        >
          GitHub 开源仓库
        </a>
        <a
          href="https://likeyun.github.io/liKeYun-Liquid-Glass-UI/"
          target="_blank"
          rel="noopener noreferrer"
          class="landing-footer__link"
          style="text-decoration: none;"
        >
          GitHub Pages 在线预览
        </a>
      </div>
      <div>Released under the MIT License · Copyright © 2026 likeyun · Built with Vue {{ vueVersion }} (&lt;script setup&gt;) &amp; Pure CSS</div>
    </footer>
  </div>
</template>
