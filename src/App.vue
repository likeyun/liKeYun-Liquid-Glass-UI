<script setup>
import { ref, computed, watch, onMounted, version as vueVersion } from 'vue';
import {
  MenuOutlined,
  SlidersOutlined,
  PlusCircleOutlined,
  ExportOutlined,
  LinkOutlined,
  DeleteOutlined,
  RocketOutlined,
  ExperimentOutlined,
  ToolOutlined,
  LaptopOutlined,
  HomeOutlined,
  SearchOutlined,
  AppstoreOutlined,
  BellOutlined,
  DashboardOutlined,
  TeamOutlined,
  ClusterOutlined,
  FileSearchOutlined,
  SettingOutlined,
  BgColorsOutlined,
  GithubOutlined
} from '@ant-design/icons-vue';
import {
  LgGlass,
  LgSearchBar,
  LgOrbButton,
  LgGelButton,
  LgModal,
  LgDropdown,
  LgTabs,
  LgInput,
  LgSwitch,
  LgTooltip,
  LgProgress,
  LgBadge,
  LgDock,
  LgToastContainer,
  LgTable,
  LgPagination,
  LgDrawer,
  LgAlert,
  LgPopconfirm,
  LgSelect,
  LgCheckboxGroup,
  LgRadioGroup,
  LgInputNumber,
  LgTextarea,
  LgDatePicker,
  LgBreadcrumb,
  LgSteps,
  LgMenu,
  LgStatistic,
  LgTag,
  LgAvatar,
  LgDescriptions,
  LgTimeline,
  LgEmpty,
  LgSpin,
  useToast
} from './components';
import DemoBlock from './components/DemoBlock.vue';
import LandingPage from './components/LandingPage.vue';
import { navGroups, snippets } from './data/docsData';

const { showToast } = useToast();

/* ============ 框架版本 & 主题 & 路由状态 ============ */
const viewMode = ref('home'); // 'home' | 'docs'
const frameworkMode = ref('vue');
const theme = ref('grid');
const currentPage = ref('overview');
const searchQuery = ref('');
const sidebarOpen = ref(false);

const flatPages = computed(() => navGroups.flatMap((g) => g.items));

const filteredGroups = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  if (!q) return navGroups;
  return navGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        `${item.label} ${item.sub} ${item.keywords}`.toLowerCase().includes(q)
      )
    }))
    .filter((g) => g.items.length > 0);
});

const currentIdx = computed(() => flatPages.value.findIndex((p) => p.id === currentPage.value));
const prevPage = computed(() => (currentIdx.value > 0 ? flatPages.value[currentIdx.value - 1] : null));
const nextPage = computed(() =>
  currentIdx.value >= 0 && currentIdx.value < flatPages.value.length - 1
    ? flatPages.value[currentIdx.value + 1]
    : null
);

function goHome() {
  viewMode.value = 'home';
  sidebarOpen.value = false;
  if (location.hash && location.hash !== '#home') {
    history.replaceState(null, '', '#home');
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function switchPage(pageId) {
  if (!flatPages.value.some((p) => p.id === pageId)) return;
  viewMode.value = 'docs';
  currentPage.value = pageId;
  sidebarOpen.value = false;
  if (location.hash !== `#${pageId}`) {
    history.replaceState(null, '', `#${pageId}`);
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* ============ 在线调参 CSS 变量 ============ */
const blur = ref(10);
const bgAlpha = ref(0.05);
const rimSize = ref(2);
const rimAlpha = ref(0.5);

const liveCssText = computed(() => {
  const bg = Number(bgAlpha.value).toFixed(2);
  const rim = Number(rimAlpha.value).toFixed(2);
  return `.liquid-glass {
  background: rgba(255, 255, 255, ${bg});
  backdrop-filter: blur(${blur.value}px);
  -webkit-backdrop-filter: blur(${blur.value}px);
  box-shadow:
    inset ${rimSize.value}px ${rimSize.value}px ${rimSize.value}px rgba(255, 255, 255, ${rim}),
    inset -${rimSize.value}px -${rimSize.value}px ${rimSize.value}px rgba(255, 255, 255, ${rim});
  transition: all 0.3s ease;
}`;
});

function applyCssVars() {
  const root = document.documentElement;
  const bg = Number(bgAlpha.value).toFixed(2);
  const rim = Number(rimAlpha.value).toFixed(2);
  root.style.setProperty('--lg-blur', `${blur.value}px`);
  root.style.setProperty('--lg-bg', `rgba(255, 255, 255, ${bg})`);
  root.style.setProperty('--lg-rim-size', `${rimSize.value}px`);
  root.style.setProperty('--lg-rim-blur', `${rimSize.value}px`);
  root.style.setProperty('--lg-rim-color', `rgba(255, 255, 255, ${rim})`);
}

watch([blur, bgAlpha, rimSize, rimAlpha], applyCssVars, { immediate: true });

function setTheme(nextTheme) {
  theme.value = nextTheme;
  document.body.setAttribute('data-theme', nextTheme);
  if (nextTheme === 'light') {
    bgAlpha.value = 0.42;
    rimAlpha.value = 0.85;
  } else {
    bgAlpha.value = 0.05;
    rimAlpha.value = 0.5;
  }
}

function resetTuner() {
  blur.value = 10;
  bgAlpha.value = theme.value === 'light' ? 0.42 : 0.05;
  rimSize.value = 2;
  rimAlpha.value = theme.value === 'light' ? 0.85 : 0.5;
  showToast('已恢复默认液态玻璃参数', 'info');
}

async function copyText(text, msg = '已复制到剪贴板') {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
  showToast(msg, 'success');
}

/* ============ 基础组件 Demo 状态 ============ */
const heroKeyword = ref('');
const demoKeyword = ref('');
const compactKeyword = ref('');
const searchActive = ref(false);

const formInput = ref('');
const formTextarea = ref('');
const formCount = ref(5);
const switchSync = ref(true);
const switchNotify = ref(false);

const basicModalOpen = ref(false);
const formModalOpen = ref(false);
const projectName = ref('');
const projectDesc = ref('');
const modalAutoSync = ref(true);

function handleCreateWorkspace() {
  const name = projectName.value.trim() || '未命名项目';
  formModalOpen.value = false;
  showToast(`已创建工作空间：${name}`, 'success');
  projectName.value = '';
  projectDesc.value = '';
}

const actionMenuItems = [
  { label: '新建项目', value: 'create', icon: PlusCircleOutlined },
  { label: '导出数据报表', value: 'export', icon: ExportOutlined },
  { label: '复制分享链接', value: 'share', icon: LinkOutlined },
  { divider: true },
  { label: '删除项目', value: 'delete', icon: DeleteOutlined, danger: true }
];

function onActionSelect(item) {
  if (item.value === 'delete') showToast('已移入回收站', 'error');
  else showToast(`已执行：${item.label}`, 'info');
}

const selectedEnv = ref('生产环境');
const envItems = [
  { label: '生产环境 (Production)', value: '生产环境', icon: RocketOutlined },
  { label: '预发环境 (Staging)', value: '预发环境', icon: ExperimentOutlined },
  { label: '测试环境 (Testing)', value: '测试环境', icon: ToolOutlined },
  { label: '本地开发 (Local)', value: '本地开发', icon: LaptopOutlined }
];

const activeTab = ref('overview');
const tabItems = [
  { label: '数据概览', value: 'overview' },
  { label: '操作记录', value: 'activity' },
  { label: '权限配置', value: 'settings' }
];

const progressValue = ref(74);
function randomizeProgress() {
  progressValue.value = Math.floor(Math.random() * 75) + 20;
}

const activeDock = ref('home');
const dockItems = [
  { value: 'home', label: '首页总览', icon: HomeOutlined },
  { value: 'search', label: '全局搜索', icon: SearchOutlined },
  { value: 'apps', label: '应用模块', icon: AppstoreOutlined },
  { value: 'bell', label: '消息通知', icon: BellOutlined }
];

/* ============ 管理后台增强组件 Demo 状态 ============ */
const adminMenuKey = ref('dashboard');
const adminMenuCollapsed = ref(false);
const adminMenuItems = [
  { value: 'dashboard', label: '数据看板', icon: DashboardOutlined },
  { value: 'users', label: '用户权限', icon: TeamOutlined },
  { value: 'cluster', label: '集群节点', icon: ClusterOutlined },
  { value: 'audit', label: '审计日志', icon: FileSearchOutlined },
  { value: 'settings', label: '系统设置', icon: SettingOutlined }
];

const breadcrumbItems = [
  { label: '控制台首页' },
  { label: '基础设施' },
  { label: '集群节点管理' }
];

const paginationPage = ref(2);
const currentStep = ref(1);
const stepItems = [
  { title: '基本信息', description: '填写应用与环境' },
  { title: '权限分配', description: '配置角色与配额' },
  { title: '发布上线', description: '校验并完成部署' }
];

const selectedRole = ref('admin');
const roleOptions = [
  { label: '超级管理员 (Admin)', value: 'admin' },
  { label: '运营编辑 (Editor)', value: 'editor' },
  { label: '研发工程师 (Developer)', value: 'dev' },
  { label: '审计专员 (Auditor)', value: 'auditor' },
  { label: '只读访客 (Viewer)', value: 'viewer' }
];

const checkedPerms = ref(['read', 'export']);
const permOptions = [
  { label: '查看数据报表', value: 'read' },
  { label: '编辑业务配置', value: 'write' },
  { label: '导出明细文件', value: 'export' },
  { label: '高危操作审批', value: 'approve' }
];

const selectedPeriod = ref('week');
const periodOptions = [
  { label: '今日', value: 'today' },
  { label: '本周', value: 'week' },
  { label: '本月', value: 'month' },
  { label: '本季度', value: 'quarter' }
];

const pickedDate = ref('2026-12-02');

/* 表格 + 抽屉详情联动 */
const tableColumns = [
  { key: 'name', title: '服务节点' },
  { key: 'region', title: '可用区' },
  { key: 'qps', title: '实时 QPS', sortable: true },
  { key: 'status', title: '运行状态' },
  { key: 'actions', title: '操作' }
];

const allNodes = ref([
  { id: 1, name: 'api-gateway-01', region: '华东-上海 A', qps: 4820, status: '运行中', owner: '林澈', cpu: '42%' },
  { id: 2, name: 'auth-center-02', region: '华东-上海 B', qps: 2150, status: '运行中', owner: '陈默', cpu: '29%' },
  { id: 3, name: 'billing-worker-01', region: '华北-北京 A', qps: 980, status: '扩容中', owner: '苏晴', cpu: '76%' },
  { id: 4, name: 'search-index-03', region: '华南-深圳 A', qps: 3640, status: '运行中', owner: '周宇', cpu: '58%' },
  { id: 5, name: 'notify-queue-01', region: '华东-上海 A', qps: 1420, status: '运行中', owner: '林澈', cpu: '31%' },
  { id: 6, name: 'report-batch-02', region: '华北-北京 B', qps: 540, status: '低负载', owner: '陈默', cpu: '14%' }
]);
const tablePage = ref(1);
const tablePageSize = 4;
const pagedNodes = computed(() => {
  const start = (tablePage.value - 1) * tablePageSize;
  return allNodes.value.slice(start, start + tablePageSize);
});

const drawerOpen = ref(false);
const drawerPlacement = ref('right');
const activeNode = ref(allNodes.value[0]);

function inspectNode(row) {
  activeNode.value = { ...row };
  drawerPlacement.value = 'right';
  drawerOpen.value = true;
}

function removeNode(id) {
  allNodes.value = allNodes.value.filter((n) => n.id !== id);
  showToast('已将该节点下线移除', 'success');
}

const tagList = ref([
  { label: 'Vue 3.5', color: 'blue' },
  { label: '生产集群', color: 'green' },
  { label: '高优先级', color: 'amber' },
  { label: '需复核', color: 'red' }
]);

const timelineLogs = [
  { title: '发布 v2.4.0 生产版本至全量节点', time: '2026-12-02 11:30 · 林澈', color: 'green' },
  { title: '完成灰度流量切流 (50% → 100%)', time: '2026-12-02 10:15 · 陈默' },
  { title: '触发自动扩容策略 (+2 实例)', time: '2026-12-02 09:42 · 系统自动', color: 'amber' }
];

onMounted(() => {
  const hash = location.hash.replace('#', '');
  if (hash && hash !== 'home' && flatPages.value.some((p) => p.id === hash)) {
    viewMode.value = 'docs';
    currentPage.value = hash;
  }
});
</script>

<template>
  <LgToastContainer />

  <!-- 顶部导航栏 -->
  <header class="doc-header">
    <div class="doc-header__left">
      <button
        v-if="viewMode === 'docs'"
        class="doc-mobile-btn"
        type="button"
        aria-label="打开组件菜单"
        @click="sidebarOpen = !sidebarOpen"
      >
        <MenuOutlined />
      </button>
      <a class="doc-logo" href="#home" @click.prevent="goHome">
        <span class="doc-logo__mark">LG</span>
        <span>Liquid Glass UI</span>
      </a>

      <nav class="top-nav-links" aria-label="主导航">
        <button
          type="button"
          class="top-nav-link"
          :class="{ 'is-active': viewMode === 'home' }"
          @click="goHome"
        >
          首页
        </button>
        <button
          type="button"
          class="top-nav-link"
          :class="{ 'is-active': viewMode === 'docs' && currentPage !== 'playground' }"
          @click="switchPage('overview')"
        >
          组件文档
        </button>
      </nav>

      <!-- 组件版本选择：默认 Vue 3 (setup)，可选 HTML + CSS -->
      <div class="framework-switch" role="group" aria-label="组件版本选择">
        <button
          type="button"
          class="framework-btn"
          :class="{ 'is-selected': frameworkMode === 'vue' }"
          @click="frameworkMode = 'vue'"
        >
          Vue {{ vueVersion }} (setup)
        </button>
        <button
          type="button"
          class="framework-btn is-css"
          :class="{ 'is-selected': frameworkMode === 'html' }"
          @click="frameworkMode = 'html'"
        >
          HTML + CSS
        </button>
      </div>

      <span class="doc-version" :class="{ 'doc-version--css': frameworkMode === 'html' }">
        {{ frameworkMode === 'vue' ? 'Vue 3 Setup 默认' : '纯 CSS 零依赖' }}
      </span>
    </div>

    <div class="doc-header__right">
      <div class="theme-group" role="group" aria-label="切换预览背景">
        <button class="theme-btn" :class="{ 'is-selected': theme === 'grid' }" type="button" @click="setTheme('grid')">深邃网格</button>
        <button class="theme-btn" :class="{ 'is-selected': theme === 'aurora' }" type="button" @click="setTheme('aurora')">深海极光</button>
        <button class="theme-btn" :class="{ 'is-selected': theme === 'prism' }" type="button" @click="setTheme('prism')">暗夜棱镜</button>
        <button class="theme-btn" :class="{ 'is-selected': theme === 'light' }" type="button" @click="setTheme('light')">浅色模式</button>
      </div>
      <button class="header-action" type="button" style="display: inline-flex; align-items: center; gap: 6px;" @click="switchPage('playground')">
        <SlidersOutlined /> 在线调参
      </button>
      <a
        href="https://github.com/likeyun/liKeYun-Liquid-Glass-UI"
        target="_blank"
        rel="noopener noreferrer"
        class="header-action"
        style="display: inline-flex; align-items: center; gap: 6px; text-decoration: none;"
        aria-label="GitHub 仓库"
      >
        <GithubOutlined /> GitHub
      </a>
    </div>
  </header>

  <LandingPage
    v-if="viewMode === 'home'"
    :vue-version="vueVersion"
    :framework-mode="frameworkMode"
    @navigate-doc="switchPage"
    @set-mode="frameworkMode = $event"
    @copy-text="copyText"
  />

  <div v-else class="doc-layout">
    <!-- 左侧组件目录侧边栏 -->
    <aside class="doc-sidebar" :class="{ 'is-open': sidebarOpen }">
      <div class="sidebar-search">
        <input v-model="searchQuery" type="text" placeholder="搜索组件（如 Table / Drawer）" aria-label="搜索组件" />
      </div>
      <nav class="sidebar-nav" aria-label="组件目录">
        <div v-for="group in filteredGroups" :key="group.title" class="nav-group">
          <div class="nav-group__title">{{ group.title }}</div>
          <button
            v-for="item in group.items"
            :key="item.id"
            type="button"
            class="nav-item"
            :class="{ 'is-active': currentPage === item.id }"
            @click="switchPage(item.id)"
          >
            <span>{{ item.label }}</span>
            <span class="nav-item__sub">{{ item.sub }}</span>
          </button>
        </div>
      </nav>
    </aside>

    <!-- 右侧文档主区域 -->
    <main class="doc-main">
      <div class="doc-content">
        <!-- ==================== 1. 组件总览 Overview ==================== -->
        <article v-show="currentPage === 'overview'">
          <div class="page-header">
            <h1 class="page-header__title">
              组件总览
              <span class="page-header__en">Overview · 30+ 后台组件</span>
              <span class="doc-version">{{ frameworkMode === 'vue' ? `Vue ${vueVersion} · <script setup>` : 'HTML + CSS' }}</span>
            </h1>
            <p class="page-header__desc">
              参考 Ant Design 管理后台组件体系打造，涵盖表格、分页、抽屉、选择器、日期选择、步骤条、统计看板、侧边菜单、气泡确认等 30+ 高频组件。默认提供最新 Vue {{ vueVersion }} <code>&lt;script setup&gt;</code> 封装，并可随时切换纯 HTML + CSS 用法。
            </p>
          </div>

          <h2 class="doc-h2">管理后台核心组合预览</h2>
          <DemoBlock
            title="搜索栏 + 圆形快捷入口"
            description="顶部可切换「Vue 3 (setup)」与「HTML + CSS」代码模式；左侧菜单包含全套后台数据录入、展示、导航与反馈组件。"
            :framework-mode="frameworkMode"
            :vue-code="snippets.overview.vue"
            :html-code="snippets.overview.html"
            stage-style="justify-content: space-between; padding: 38px 28px;"
            @copied="showToast($event, 'success')"
          >
            <LgSearchBar
              v-model="heroKeyword"
              placeholder="请输入关键字或命令搜索"
              button-text="搜索"
              style="flex: 1 1 420px; max-width: 500px; min-height: 82px;"
              @search="(v) => showToast(v ? `正在检索：${v}` : '请输入搜索内容', v ? 'success' : 'warning')"
            />
            <div style="display: flex; gap: 18px; flex-wrap: wrap;">
              <LgOrbButton label="数据看板" @click="switchPage('statistic')">
                <template #icon>
                  <svg viewBox="0 0 64 64" fill="none">
                    <path d="M16 20L34 12L50 18V44L32 52L16 46V20Z" fill="#329cff" />
                    <path d="M16 20L34 12L50 18L32 26L16 20Z" fill="#8ee3ff" />
                    <path d="M32 26L50 18V44L32 52V26Z" fill="#0d66e8" fill-opacity="0.5" />
                  </svg>
                </template>
              </LgOrbButton>
              <LgOrbButton label="节点表格" @click="switchPage('table')">
                <template #icon>
                  <svg viewBox="0 0 64 64" fill="none">
                    <ellipse cx="32" cy="33" rx="19" ry="21" transform="rotate(-10 32 33)" fill="#2db4ff" />
                    <ellipse cx="30" cy="33" rx="14" ry="16" transform="rotate(-10 30 33)" fill="#e8fbff" />
                    <path d="M30 22V33L37 37" stroke="#0b6eff" stroke-width="3.2" stroke-linecap="round" />
                  </svg>
                </template>
              </LgOrbButton>
              <LgOrbButton label="表单抽屉" @click="switchPage('drawer')">
                <template #icon>
                  <svg viewBox="0 0 64 64" fill="none">
                    <rect x="14" y="16" width="36" height="32" rx="8" fill="#2c9eff" />
                    <circle cx="27" cy="29" r="5" fill="#fff" />
                    <path d="M20 41C20 37.5 23 35.5 27 35.5C31 35.5 34 37.5 34 41" fill="#fff" />
                    <rect x="37" y="26" width="8" height="3" rx="1.5" fill="#dff8ff" />
                    <rect x="37" y="33" width="8" height="3" rx="1.5" fill="#dff8ff" />
                  </svg>
                </template>
              </LgOrbButton>
            </div>
          </DemoBlock>

          <h2 class="doc-h2">后台高频组件直达</h2>
          <div class="overview-grid">
            <button class="overview-card" type="button" @click="switchPage('table')">
              <span class="overview-card__tag">数据展示</span>
              <div class="overview-card__title">Table 表格 + 分页</div>
              <div class="overview-card__desc">支持列排序、自定义操作插槽、气泡删除与抽屉详情联动。</div>
            </button>
            <button class="overview-card" type="button" @click="switchPage('drawer')">
              <span class="overview-card__tag">反馈浮层</span>
              <div class="overview-card__title">Drawer 侧边抽屉</div>
              <div class="overview-card__desc">后台详情查看与表单编辑标配，支持左/右方向滑出。</div>
            </button>
            <button class="overview-card" type="button" @click="switchPage('select')">
              <span class="overview-card__tag">数据录入</span>
              <div class="overview-card__title">Select &amp; DatePicker</div>
              <div class="overview-card__desc">带实时搜索过滤、一键清空的选择器与日历日期选择器。</div>
            </button>
            <button class="overview-card" type="button" @click="switchPage('statistic')">
              <span class="overview-card__tag">数据展示</span>
              <div class="overview-card__title">Statistic 统计看板</div>
              <div class="overview-card__desc">Dashboard 核心 KPI 指标卡，自带前缀后缀与环比趋势。</div>
            </button>
            <button class="overview-card" type="button" @click="switchPage('menu')">
              <span class="overview-card__tag">布局导航</span>
              <div class="overview-card__title">Menu &amp; Breadcrumb</div>
              <div class="overview-card__desc">可折叠侧边导航菜单与胶囊面包屑路径指示。</div>
            </button>
            <button class="overview-card" type="button" @click="switchPage('popconfirm')">
              <span class="overview-card__tag">反馈浮层</span>
              <div class="overview-card__title">Popconfirm &amp; Alert</div>
              <div class="overview-card__desc">原地气泡二次确认与 4 种语义警告横幅。</div>
            </button>
          </div>
        </article>

        <!-- ==================== 2. 在线调参 Playground ==================== -->
        <article v-show="currentPage === 'playground'">
          <div class="page-header">
            <h1 class="page-header__title">在线调参器 <span class="page-header__en">Playground</span></h1>
            <p class="page-header__desc">实时拖动下方 CSS 变量，文档站内所有 Vue 组件与纯 CSS 元素都会同步响应变化。</p>
          </div>
          <div class="demo-box">
            <div class="demo-stage demo-stage--col">
              <div class="stage-row">
                <LgGlass variant="card" style="padding: 20px 24px; flex: 1 1 240px;">
                  <div style="font-weight: 600; margin-bottom: 6px;">实时预览卡片</div>
                  <div style="font-size: 13px; opacity: 0.82;">拖动下方滑块即时观察模糊半径、通透度与边缘高光变化。</div>
                </LgGlass>
                <LgOrbButton label="实时预览"><template #icon><BgColorsOutlined style="font-size: 24px;" /></template></LgOrbButton>
                <LgGlass tag="button" variant="pill" interactive class="glass-btn-sm">胶囊按钮</LgGlass>
              </div>
            </div>
            <div style="padding: 24px;">
              <div class="playground-grid">
                <div>
                  <div class="control-group">
                    <div class="control-label"><span>背景模糊半径 <code class="inline-code">--lg-blur</code></span><code>{{ blur }}px</code></div>
                    <input v-model.number="blur" type="range" min="0" max="24" step="1" />
                  </div>
                  <div class="control-group">
                    <div class="control-label"><span>底色白透明度 <code class="inline-code">--lg-bg</code></span><code>{{ Number(bgAlpha).toFixed(2) }}</code></div>
                    <input v-model.number="bgAlpha" type="range" min="0" max="0.45" step="0.01" />
                  </div>
                  <div class="control-group">
                    <div class="control-label"><span>边缘高光厚度 <code class="inline-code">--lg-rim-size</code></span><code>{{ rimSize }}px</code></div>
                    <input v-model.number="rimSize" type="range" min="0.5" max="4" step="0.5" />
                  </div>
                  <div class="control-group">
                    <div class="control-label"><span>边缘高光亮度 <code class="inline-code">--lg-rim-color</code></span><code>{{ Number(rimAlpha).toFixed(2) }}</code></div>
                    <input v-model.number="rimAlpha" type="range" min="0.1" max="0.95" step="0.05" />
                  </div>
                  <div style="display: flex; gap: 10px; margin-top: 18px;">
                    <LgGelButton size="sm" @click="copyText(liveCssText, '自定义液态玻璃 CSS 已复制')">复制当前 CSS</LgGelButton>
                    <button class="header-action" type="button" style="height: 40px; padding: 0 16px;" @click="resetTuner">恢复默认参数</button>
                  </div>
                </div>
                <div class="demo-code" style="border: 1px solid var(--doc-border); border-radius: 10px;">
                  <pre>{{ liveCssText }}</pre>
                </div>
              </div>
            </div>
          </div>
        </article>

        <!-- ==================== 通用与特征组件 ==================== -->
        <article v-show="currentPage === 'glass-card'">
          <div class="page-header">
            <h1 class="page-header__title">通用液态容器 <span class="page-header__en">LgGlass</span></h1>
            <p class="page-header__desc">基础容器组件，支持任意标签渲染（<code>tag</code>）与形状变体（<code>variant</code>）。</p>
          </div>
          <DemoBlock title="形状与交互原子组合" description="支持 card / pill / circle 形态以及 interactive 悬停动效。" stage-style="align-items: stretch;" :framework-mode="frameworkMode" :vue-code="snippets.glassCard.vue" :html-code="snippets.glassCard.html" @copied="showToast($event, 'success')">
            <LgGlass variant="card" style="padding: 22px; flex: 1 1 220px;"><div style="font-weight: 600; margin-bottom: 6px;">variant="card"</div><div style="font-size: 13px; opacity: 0.82;">20px 圆角卡片容器，适合仪表盘面板。</div></LgGlass>
            <LgGlass variant="card" interactive style="padding: 22px; flex: 1 1 220px;"><div style="font-weight: 600; margin-bottom: 6px;">+ interactive</div><div style="font-size: 13px; opacity: 0.82;">悬停时自动提亮并轻微放大 1.05 倍。</div></LgGlass>
            <LgGlass variant="circle" interactive style="width: 96px; height: 96px; display: flex; align-items: center; justify-content: center; font-size: 13px; flex-shrink: 0;">circle</LgGlass>
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'gel-button'">
          <div class="page-header">
            <h1 class="page-header__title">高光凝胶按钮 <span class="page-header__en">LgGelButton</span></h1>
            <p class="page-header__desc">双色对角内阴影营造立体凝胶质感，内置主色蓝与危险红两种主题。</p>
          </div>
          <DemoBlock title="主按钮与次按钮组合" description="支持 danger 与 size='sm' 属性。" :framework-mode="frameworkMode" :vue-code="snippets.gelButton.vue" :html-code="snippets.gelButton.html" @copied="showToast($event, 'success')">
            <LgGelButton @click="showToast('点击了主操作按钮', 'success')">确认提交</LgGelButton>
            <LgGelButton danger @click="showToast('点击了危险警示按钮', 'error')">删除确认</LgGelButton>
            <LgGelButton size="sm" @click="showToast('点击了中小号按钮')">中小号按钮</LgGelButton>
            <LgGlass tag="button" variant="pill" interactive class="glass-btn-sm">透明液态次按钮</LgGlass>
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'search-bar'">
          <div class="page-header">
            <h1 class="page-header__title">液态搜索栏 <span class="page-header__en">LgSearchBar</span></h1>
            <p class="page-header__desc">大尺寸胶囊液态玻璃搜索栏，支持 Vue 3 <code>v-model</code> 双向绑定、紧凑模式与激活展开态。</p>
          </div>
          <DemoBlock title="标准尺寸 & 激活展开态" description="通过 :active 控制 .is-active 展开态。" stage-class="demo-stage--col" :framework-mode="frameworkMode" :vue-code="snippets.searchBarBasic.vue" :html-code="snippets.searchBarBasic.html" @copied="showToast($event, 'success')">
            <LgSearchBar v-model="demoKeyword" :active="searchActive" placeholder="请输入关键字搜索" button-text="搜索" @search="(v) => showToast(v ? `已触发检索：${v}` : '已触发搜索事件', 'success')" />
            <div><LgGlass tag="button" variant="pill" interactive class="glass-btn-sm" @click="searchActive = !searchActive">{{ searchActive ? '恢复液态玻璃态' : '切换 .is-active 展开态（纯白卡片）' }}</LgGlass></div>
          </DemoBlock>
          <DemoBlock title="紧凑胶囊搜索栏" description="传入 compact 属性收束为 56px 高度。" :framework-mode="frameworkMode" :vue-code="snippets.searchBarCompact.vue" :html-code="snippets.searchBarCompact.html" @copied="showToast($event, 'success')">
            <LgSearchBar v-model="compactKeyword" compact placeholder="适合顶部导航栏或表格工具栏..." style="max-width: 480px;" />
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'orb-button'">
          <div class="page-header">
            <h1 class="page-header__title">圆形快捷入口 <span class="page-header__en">LgOrbButton</span></h1>
            <p class="page-header__desc">圆形液态玻璃快捷按钮，悬停时平滑放大 1.05 倍并提亮。</p>
          </div>
          <DemoBlock title="标准尺寸 (96px) 与大号 (114px)" description="通过 size='lg' 切换大号版本。" stage-style="gap: 28px;" :framework-mode="frameworkMode" :vue-code="snippets.orbButton.vue" :html-code="snippets.orbButton.html" @copied="showToast($event, 'success')">
            <LgOrbButton label="新建文档" @click="showToast('点击了「新建文档」')"><template #icon><svg viewBox="0 0 64 64" fill="none"><path d="M16 20L34 12L50 18V44L32 52L16 46V20Z" fill="#329cff" /><path d="M16 20L34 12L50 18L32 26L16 20Z" fill="#8ee3ff" /></svg></template></LgOrbButton>
            <LgOrbButton label="定时任务" @click="showToast('点击了「定时任务」')"><template #icon><svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="33" rx="19" ry="21" transform="rotate(-10 32 33)" fill="#2db4ff" /><ellipse cx="30" cy="33" rx="14" ry="16" transform="rotate(-10 30 33)" fill="#e8fbff" /><path d="M30 22V33L37 37" stroke="#0b6eff" stroke-width="3.2" stroke-linecap="round" /></svg></template></LgOrbButton>
            <LgOrbButton label="大号 114px" size="lg" @click="showToast('点击了大号入口')"><template #icon><svg viewBox="0 0 64 64" fill="none"><rect x="16" y="22" width="32" height="28" rx="6" fill="#2c9eff" /><path d="M13 24L18 14H46L51 24C48 28 43 28 40 24C37 28 27 28 24 24C21 28 16 28 13 24Z" fill="#d4f6ff" /></svg></template></LgOrbButton>
          </DemoBlock>
        </article>

        <!-- ==================== 布局与导航 ==================== -->
        <article v-show="currentPage === 'menu'">
          <div class="page-header">
            <h1 class="page-header__title">侧边菜单 <span class="page-header__en">LgMenu</span></h1>
            <p class="page-header__desc">管理后台左侧导航栏，支持 <code>v-model</code> 选中高亮与 <code>collapsed</code> 图标收起模式。</p>
          </div>
          <DemoBlock title="可折叠管理后台菜单" description="点击开关切换图标收起模式，点击菜单项切换激活状态。" stage-class="demo-stage--col" :framework-mode="frameworkMode" :vue-code="snippets.menu.vue" :html-code="snippets.menu.html" @copied="showToast($event, 'success')">
            <div class="stage-row">
              <LgSwitch v-model="adminMenuCollapsed" label="收起侧边菜单 (collapsed)" />
              <LgTag color="blue">当前选中：{{ adminMenuKey }}</LgTag>
            </div>
            <LgMenu v-model="adminMenuKey" :items="adminMenuItems" :collapsed="adminMenuCollapsed" />
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'breadcrumb'">
          <div class="page-header">
            <h1 class="page-header__title">面包屑 <span class="page-header__en">LgBreadcrumb</span></h1>
            <p class="page-header__desc">显示当前后台页面在系统层级结构中的位置，支持点击上级返回。</p>
          </div>
          <DemoBlock title="胶囊面包屑导航" description="支持自定义 separator 分隔符与 @navigate 点击事件。" :framework-mode="frameworkMode" :vue-code="snippets.breadcrumb.vue" :html-code="snippets.breadcrumb.html" @copied="showToast($event, 'success')">
            <LgBreadcrumb :items="breadcrumbItems" @navigate="(item) => showToast(`返回：${item.label}`)" />
            <LgBreadcrumb :items="breadcrumbItems" separator="›" @navigate="(item) => showToast(`返回：${item.label}`)" />
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'pagination'">
          <div class="page-header">
            <h1 class="page-header__title">分页器 <span class="page-header__en">LgPagination</span></h1>
            <p class="page-header__desc">配合后台表格使用的分页导航，通过 <code>v-model:current</code> 同步当前页码。</p>
          </div>
          <DemoBlock title="基础分页与总条数" :description="`当前第 ${paginationPage} 页。`" :framework-mode="frameworkMode" :vue-code="snippets.pagination.vue" :html-code="snippets.pagination.html" @copied="showToast($event, 'success')">
            <LgPagination v-model:current="paginationPage" :total="56" :page-size="10" />
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'steps'">
          <div class="page-header">
            <h1 class="page-header__title">步骤条 <span class="page-header__en">LgSteps</span></h1>
            <p class="page-header__desc">引导用户按流程完成后台多步向导表单或发布流。</p>
          </div>
          <DemoBlock title="可交互步骤向导" description="点击步骤节点或下方按钮即可切换当前进度。" stage-class="demo-stage--col" :framework-mode="frameworkMode" :vue-code="snippets.steps.vue" :html-code="snippets.steps.html" @copied="showToast($event, 'success')">
            <LgSteps v-model:current="currentStep" :items="stepItems" />
            <div class="stage-row">
              <LgGlass tag="button" variant="pill" interactive class="glass-btn-sm" @click="currentStep = Math.max(0, currentStep - 1)">上一步</LgGlass>
              <LgGelButton size="sm" @click="currentStep = Math.min(2, currentStep + 1)">下一步</LgGelButton>
            </div>
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'tabs'">
          <div class="page-header">
            <h1 class="page-header__title">分段选项卡 <span class="page-header__en">LgTabs</span></h1>
            <p class="page-header__desc">胶囊分段控制器样式，通过 <code>v-model</code> 绑定当前选中项。</p>
          </div>
          <DemoBlock title="分段切换示例" description="传入 items 数组与 v-model 即可快速构建响应式切换面板。" stage-class="demo-stage--col" :framework-mode="frameworkMode" :vue-code="snippets.tabs.vue" :html-code="snippets.tabs.html" @copied="showToast($event, 'success')">
            <div><LgTabs v-model="activeTab" :items="tabItems" /></div>
            <LgGlass variant="card" class="stage-tab-panel">
              <template v-if="activeTab === 'overview'">实时指标：<strong>服务运行正常</strong> · 当前在线节点 18 个，平均响应耗时 24ms。</template>
              <template v-else-if="activeTab === 'activity'">操作记录：今天 10:24 管理员更新了主题配置；09:40 发布了 v1.0 样式资源包。</template>
              <template v-else>权限配置：当前工作空间已开启只读预览与团队成员协同编辑权限。</template>
            </LgGlass>
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'dock'">
          <div class="page-header">
            <h1 class="page-header__title">悬浮工具栏 <span class="page-header__en">LgDock</span></h1>
            <p class="page-header__desc">类桌面 Dock 的胶囊悬浮导航栏，支持 <code>v-model</code> 选中态与悬浮气泡提示。</p>
          </div>
          <DemoBlock title="Dock + Tooltip 组合" description="悬停图标查看上浮放大与气泡提示。" stage-class="demo-stage--center" stage-style="padding: 56px 28px 40px;" :framework-mode="frameworkMode" :vue-code="snippets.dock.vue" :html-code="snippets.dock.html" @copied="showToast($event, 'success')">
            <LgDock v-model="activeDock" :items="dockItems" />
          </DemoBlock>
        </article>

        <!-- ==================== 数据录入 ==================== -->
        <article v-show="currentPage === 'form-controls'">
          <div class="page-header">
            <h1 class="page-header__title">输入与开关 <span class="page-header__en">Input / Textarea / InputNumber / Switch</span></h1>
            <p class="page-header__desc">管理后台全套基础输入组件：单行输入、字数统计文本域、数字步进器与开关。</p>
          </div>
          <DemoBlock title="表单基础输入控件" description="全部基于 Vue 3 defineModel() 封装，直接支持 v-model。" stage-class="demo-stage--col" :framework-mode="frameworkMode" :vue-code="snippets.formControls.vue" :html-code="snippets.formControls.html" @copied="showToast($event, 'success')">
            <div class="form-field">
              <label>单行输入 (.lg-input)</label>
              <LgInput v-model="formInput" placeholder="请输入项目名称..." />
            </div>
            <div class="form-field">
              <label>多行文本域 (.lg-textarea，带字数统计)</label>
              <LgTextarea v-model="formTextarea" :maxlength="120" placeholder="请输入详细备注说明..." />
            </div>
            <div class="stage-row">
              <div>
                <div style="font-size: 12.5px; opacity: 0.85; margin-bottom: 6px;">副本数 (.lg-input-number)</div>
                <LgInputNumber v-model="formCount" :min="1" :max="99" />
              </div>
              <LgSwitch v-model="switchSync" label="启用实时同步" />
              <LgSwitch v-model="switchNotify" label="接收告警邮件" />
            </div>
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'select'">
          <div class="page-header">
            <h1 class="page-header__title">选择器 <span class="page-header__en">LgSelect</span></h1>
            <p class="page-header__desc">表单下拉选择框，支持实时输入关键字过滤选项与一键清空。</p>
          </div>
          <DemoBlock title="带搜索与清空的选择器" :description="`当前选中值：${selectedRole || '未选择'}`" stage-class="demo-stage--tall" :framework-mode="frameworkMode" :vue-code="snippets.select.vue" :html-code="snippets.select.html" @copied="showToast($event, 'success')">
            <LgSelect v-model="selectedRole" :options="roleOptions" placeholder="请选择角色权限" />
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'choice'">
          <div class="page-header">
            <h1 class="page-header__title">单选与复选 <span class="page-header__en">LgCheckboxGroup &amp; LgRadioGroup</span></h1>
            <p class="page-header__desc">液态玻璃复选框组、单选框组以及 AntD 风格的按钮式单选切换器。</p>
          </div>
          <DemoBlock title="复选框组 & 单选按钮组" :description="`已勾选权限：${checkedPerms.join(', ') || '无'}；统计周期：${selectedPeriod}`" stage-class="demo-stage--col" :framework-mode="frameworkMode" :vue-code="snippets.choice.vue" :html-code="snippets.choice.html" @copied="showToast($event, 'success')">
            <LgCheckboxGroup v-model="checkedPerms" :options="permOptions" />
            <LgRadioGroup v-model="selectedPeriod" :options="periodOptions" />
            <LgRadioGroup v-model="selectedPeriod" :options="periodOptions" button />
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'datepicker'">
          <div class="page-header">
            <h1 class="page-header__title">日期选择 <span class="page-header__en">LgDatePicker</span></h1>
            <p class="page-header__desc">悬浮日历选择面板，支持月份切换、今日标记、清空及 ISO 日期双向绑定。</p>
          </div>
          <DemoBlock title="基础日期选择器" :description="`当前选择日期：${pickedDate || '未选择'}`" stage-style="min-height: 350px; align-items: flex-start;" :framework-mode="frameworkMode" :vue-code="snippets.datepicker.vue" :html-code="snippets.datepicker.html" @copied="showToast($event, 'success')">
            <LgDatePicker v-model="pickedDate" placeholder="请选择生效日期" />
          </DemoBlock>
        </article>

        <!-- ==================== 数据展示 ==================== -->
        <article v-show="currentPage === 'table'">
          <div class="page-header">
            <h1 class="page-header__title">数据表格 <span class="page-header__en">LgTable + LgPagination</span></h1>
            <p class="page-header__desc">管理后台最核心的数据列表组件，支持列排序、自定义单元格插槽、Tag 状态标签、Popconfirm 二次确认删除及 Drawer 抽屉详情联动。</p>
          </div>
          <DemoBlock title="后台集群节点管理表格" description="点击「实时 QPS」列头可升降序排序；点击「详情」滑出抽屉；点击「下线」弹出气泡确认。" stage-class="demo-stage--col" :framework-mode="frameworkMode" :vue-code="snippets.table.vue" :html-code="snippets.table.html" @copied="showToast($event, 'success')">
            <LgTable :columns="tableColumns" :data="pagedNodes">
              <template #cell-status="{ value }">
                <LgTag :color="value === '运行中' ? 'green' : value === '扩容中' ? 'amber' : 'blue'">{{ value }}</LgTag>
              </template>
              <template #cell-actions="{ row }">
                <div style="display: inline-flex; gap: 8px; align-items: center;">
                  <button type="button" class="lg-popconfirm__btn lg-popconfirm__btn--primary" @click="inspectNode(row)">详情</button>
                  <LgPopconfirm :title="`确认下线节点 ${row.name} 吗？`" @confirm="removeNode(row.id)">
                    <button type="button" class="lg-popconfirm__btn">下线</button>
                  </LgPopconfirm>
                </div>
              </template>
            </LgTable>
            <div style="display: flex; justify-content: flex-end;">
              <LgPagination v-model:current="tablePage" :total="allNodes.length" :page-size="tablePageSize" />
            </div>
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'statistic'">
          <div class="page-header">
            <h1 class="page-header__title">统计数值 <span class="page-header__en">LgStatistic</span></h1>
            <p class="page-header__desc">Dashboard 顶部 KPI 指标卡片，支持前缀、后缀与涨跌趋势指示。</p>
          </div>
          <DemoBlock title="后台 KPI 指标看板" description="结合 Grid 栅格即可组成高通透数据概览卡片。" :framework-mode="frameworkMode" :vue-code="snippets.statistic.vue" :html-code="snippets.statistic.html" @copied="showToast($event, 'success')">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 16px; width: 100%;">
              <LgStatistic title="今日活跃用户" value="28,490" trend="up" trend-text="较昨日 +12.4%"><template #extra><LgTag color="green">实时</LgTag></template></LgStatistic>
              <LgStatistic title="本月营收总额" prefix="¥" value="184,920" trend="up" trend-text="环比 +8.1%" />
              <LgStatistic title="平均响应耗时" value="24" suffix="ms" trend="down" trend-text="较上周优化 6ms" />
            </div>
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'descriptions'">
          <div class="page-header">
            <h1 class="page-header__title">描述列表 <span class="page-header__en">LgDescriptions</span></h1>
            <p class="page-header__desc">以响应式网格成组展示只读键值对详情，常用于详情页或 Drawer 抽屉内。</p>
          </div>
          <DemoBlock title="实例基础信息详情" description="自动适配容器宽度排列键值对。" :framework-mode="frameworkMode" :vue-code="snippets.descriptions.vue" :html-code="snippets.descriptions.html" @copied="showToast($event, 'success')">
            <LgDescriptions
              style="width: 100%;"
              :items="[
                { label: '实例 ID', value: 'srv-prod-0921' },
                { label: '所属地域', value: '华东-上海可用区 B' },
                { label: '负责人', value: '林澈 / 平台架构组' },
                { label: '运行时长', value: '48 天 16 小时' },
                { label: '当前镜像', value: 'v2.4.0-alpine' },
                { label: '创建时间', value: '2026-11-18 14:20:00' }
              ]"
            />
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'tag-avatar'">
          <div class="page-header">
            <h1 class="page-header__title">标签与头像 <span class="page-header__en">LgTag &amp; LgAvatar</span></h1>
            <p class="page-header__desc">语义色彩状态标签（支持可关闭）与叠加立体高光的成员头像及头像组。</p>
          </div>
          <DemoBlock title="语义标签 & 头像组" description="点击标签右侧 × 可触发关闭移除事件。" stage-class="demo-stage--col" :framework-mode="frameworkMode" :vue-code="snippets.tagAvatar.vue" :html-code="snippets.tagAvatar.html" @copied="showToast($event, 'success')">
            <div class="stage-row">
              <LgTag v-for="(t, i) in tagList" :key="t.label" :color="t.color" closable @close="tagList.splice(i, 1)">{{ t.label }}</LgTag>
              <button v-if="tagList.length < 4" type="button" class="lg-popconfirm__btn" @click="tagList = [{ label: 'Vue 3.5', color: 'blue' }, { label: '生产集群', color: 'green' }, { label: '高优先级', color: 'amber' }, { label: '需复核', color: 'red' }]">重置标签</button>
            </div>
            <div class="stage-row">
              <LgAvatar text="SM" size="sm" />
              <LgAvatar text="MD" />
              <LgAvatar text="LG" size="lg" />
              <div class="lg-avatar-group">
                <LgAvatar text="林" />
                <LgAvatar text="陈" />
                <LgAvatar text="苏" />
                <LgAvatar text="+5" />
              </div>
            </div>
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'timeline'">
          <div class="page-header">
            <h1 class="page-header__title">时间轴 <span class="page-header__en">LgTimeline</span></h1>
            <p class="page-header__desc">垂直展示时间流信息，适合后台发布记录、操作审计与审批轨迹。</p>
          </div>
          <DemoBlock title="发布与操作审计日志" description="支持配置节点颜色状态点。" :framework-mode="frameworkMode" :vue-code="snippets.timeline.vue" :html-code="snippets.timeline.html" @copied="showToast($event, 'success')">
            <LgTimeline :items="timelineLogs" />
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'data-display'">
          <div class="page-header">
            <h1 class="page-header__title">进度条与徽章 <span class="page-header__en">LgProgress &amp; LgBadge</span></h1>
            <p class="page-header__desc">展示任务进度与轻量状态徽章。</p>
          </div>
          <DemoBlock title="液态进度条 & 状态徽章" description="传入 :value (0~100) 平滑过渡进度条宽度。" stage-class="demo-stage--col" :framework-mode="frameworkMode" :vue-code="snippets.dataDisplay.vue" :html-code="snippets.dataDisplay.html" @copied="showToast($event, 'success')">
            <div style="width: 100%; max-width: 520px;">
              <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 8px;"><span>资源构建进度</span><span>{{ progressValue }}%</span></div>
              <LgProgress :value="progressValue" />
            </div>
            <div class="stage-row">
              <LgGlass tag="button" variant="pill" interactive class="glass-btn-sm" @click="randomizeProgress">随机更新进度</LgGlass>
              <LgBadge>运行正常</LgBadge>
              <LgBadge variant="blue">处理中 · 12 项</LgBadge>
              <LgBadge variant="amber">待审核 · 3 项</LgBadge>
            </div>
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'empty'">
          <div class="page-header">
            <h1 class="page-header__title">空状态 <span class="page-header__en">LgEmpty</span></h1>
            <p class="page-header__desc">无数据或无搜索结果时的优雅液态玻璃占位提示，支持底部操作按钮插槽。</p>
          </div>
          <DemoBlock title="空数据占位" description="可自定义 icon 与 description 文案。" :framework-mode="frameworkMode" :vue-code="snippets.empty.vue" :html-code="snippets.empty.html" @copied="showToast($event, 'success')">
            <LgEmpty description="当前筛选条件下暂无匹配记录">
              <LgGelButton size="sm" @click="showToast('已重置筛选条件', 'info')">重置筛选条件</LgGelButton>
            </LgEmpty>
          </DemoBlock>
        </article>

        <!-- ==================== 反馈与浮层 ==================== -->
        <article v-show="currentPage === 'modal'">
          <div class="page-header">
            <h1 class="page-header__title">弹窗 <span class="page-header__en">LgModal</span></h1>
            <p class="page-header__desc">使用 Vue <code>&lt;Teleport to="body"&gt;</code> 挂载的浮层液态玻璃对话框。</p>
          </div>
          <DemoBlock title="基础确认弹窗 & 表单弹窗" description="支持点击虚化遮罩或按 Esc 自动关闭。" :framework-mode="frameworkMode" :vue-code="snippets.modal.vue" :html-code="snippets.modal.html" @copied="showToast($event, 'success')">
            <LgGelButton size="sm" @click="basicModalOpen = true">打开基础确认弹窗</LgGelButton>
            <LgGlass tag="button" variant="pill" interactive class="glass-btn-sm" @click="formModalOpen = true">打开表单弹窗</LgGlass>
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'drawer'">
          <div class="page-header">
            <h1 class="page-header__title">抽屉 <span class="page-header__en">LgDrawer</span></h1>
            <p class="page-header__desc">从屏幕边缘滑出的浮层面板，管理后台最常用于详情展示、表单编辑与配置侧栏。</p>
          </div>
          <DemoBlock title="左/右方向滑出抽屉" description="通过 placement='left' | 'right' 控制滑出方向，内置头尾插槽与 Esc 关闭。" :framework-mode="frameworkMode" :vue-code="snippets.drawer.vue" :html-code="snippets.drawer.html" @copied="showToast($event, 'success')">
            <LgGelButton size="sm" @click="drawerPlacement = 'right'; drawerOpen = true">打开右侧抽屉</LgGelButton>
            <LgGlass tag="button" variant="pill" interactive class="glass-btn-sm" @click="drawerPlacement = 'left'; drawerOpen = true">打开左侧抽屉</LgGlass>
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'dropdown'">
          <div class="page-header">
            <h1 class="page-header__title">下拉菜单 <span class="page-header__en">LgDropdown</span></h1>
            <p class="page-header__desc">支持数据驱动 <code>:items</code> 与插槽自定义，内置点击外部与 Esc 自动收起。</p>
          </div>
          <DemoBlock title="操作菜单 & 选择器" description="使用 v-model 双向绑定选中值，支持 divider 分隔线与 danger 危险项。" stage-class="demo-stage--tall" :framework-mode="frameworkMode" :vue-code="snippets.dropdown.vue" :html-code="snippets.dropdown.html" @copied="showToast($event, 'success')">
            <LgDropdown label="快捷操作菜单" :items="actionMenuItems" @select="onActionSelect" />
            <LgDropdown v-model="selectedEnv" :items="envItems" :label="`部署环境：${selectedEnv}`" @select="(i) => showToast(`已切换环境：${i.value}`, 'success')" />
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'popconfirm'">
          <div class="page-header">
            <h1 class="page-header__title">气泡确认框 <span class="page-header__en">LgPopconfirm</span></h1>
            <p class="page-header__desc">点击删除、重置等敏感按钮时在目标元素上方弹出轻量二次确认气泡，比全屏 Modal 更轻巧。</p>
          </div>
          <DemoBlock title="删除操作二次确认" description="点击危险按钮触发确认气泡，支持 @confirm 与 @cancel 事件。" stage-class="demo-stage--center" stage-style="padding-top: 96px;" :framework-mode="frameworkMode" :vue-code="snippets.popconfirm.vue" :html-code="snippets.popconfirm.html" @copied="showToast($event, 'success')">
            <LgPopconfirm title="确定删除这条配置吗？删除后不可恢复。" @confirm="showToast('已确认删除配置', 'success')" @cancel="showToast('已取消操作', 'info')">
              <LgGelButton danger size="sm">删除配置</LgGelButton>
            </LgPopconfirm>
            <LgPopconfirm title="确认立即重启服务实例吗？" @confirm="showToast('正在执行实例重启...', 'warning')">
              <LgGlass tag="button" variant="pill" interactive class="glass-btn-sm">重启实例</LgGlass>
            </LgPopconfirm>
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'alert'">
          <div class="page-header">
            <h1 class="page-header__title">警告提示 <span class="page-header__en">LgAlert</span></h1>
            <p class="page-header__desc">页面内静态展现的提示横幅，支持 info / success / warning / error 四种类型及关闭按钮。</p>
          </div>
          <DemoBlock title="4 种语义提示横幅" description="第一条启用了 closable 可关闭。" stage-class="demo-stage--col" :framework-mode="frameworkMode" :vue-code="snippets.alert.vue" :html-code="snippets.alert.html" @copied="showToast($event, 'success')">
            <LgAlert type="info" title="系统公告" description="今晚 23:00 将进行例行集群平滑升级，期间服务无感知切换。" closable />
            <LgAlert type="success" title="部署成功" description="所有实例健康检查已通过，当前版本已全量生效。" />
            <LgAlert type="warning" title="配额预警" description="当前 API 调用量已达本月上限的 85%，请及时扩容。" />
            <LgAlert type="error" title="连接超时" description="节点 node-04 心跳检测异常，请前往节点列表排查。" />
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'toast'">
          <div class="page-header">
            <h1 class="page-header__title">轻提示 <span class="page-header__en">useToast / LgToastContainer</span></h1>
            <p class="page-header__desc">通过 <code>useToast()</code> 组合式函数触发右上角悬浮液态气泡通知。</p>
          </div>
          <DemoBlock title="触发不同状态通知" description="支持 success / info / warning / error 4 种状态。" :framework-mode="frameworkMode" :vue-code="snippets.toast.vue" :html-code="snippets.toast.html" @copied="showToast($event, 'success')">
            <LgGlass tag="button" variant="pill" interactive class="glass-btn-sm" @click="showToast('操作成功：样式已应用', 'success')">成功 Toast</LgGlass>
            <LgGlass tag="button" variant="pill" interactive class="glass-btn-sm" @click="showToast('系统提示：支持顶部一键切换 Vue / CSS', 'info')">信息 Toast</LgGlass>
            <LgGlass tag="button" variant="pill" interactive class="glass-btn-sm" @click="showToast('注意：深色或高对比背景折射质感更佳', 'warning')">警告 Toast</LgGlass>
            <LgGlass tag="button" variant="pill" interactive class="glass-btn-sm" @click="showToast('演示错误提示：输入格式不正确', 'error')">错误 Toast</LgGlass>
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'tooltip'">
          <div class="page-header">
            <h1 class="page-header__title">悬浮提示 <span class="page-header__en">LgTooltip</span></h1>
            <p class="page-header__desc">纯 CSS 渲染气泡提示，Vue 版本封装为 <code>&lt;LgTooltip text="..."&gt;</code>。</p>
          </div>
          <DemoBlock title="纯 CSS 悬浮气泡" description="鼠标悬停或键盘聚焦内部元素时自动显示。" stage-class="demo-stage--center" stage-style="padding-top: 56px;" :framework-mode="frameworkMode" :vue-code="snippets.tooltip.vue" :html-code="snippets.tooltip.html" @copied="showToast($event, 'success')">
            <LgTooltip text="纯 CSS 液态提示，无需 JS"><LgGlass tag="button" variant="pill" interactive class="glass-btn-sm">悬停查看提示</LgGlass></LgTooltip>
            <LgTooltip text="支持任意按钮、图标或文字元素"><LgGelButton size="sm">悬停主按钮</LgGelButton></LgTooltip>
          </DemoBlock>
        </article>

        <article v-show="currentPage === 'spin'">
          <div class="page-header">
            <h1 class="page-header__title">加载与骨架屏 <span class="page-header__en">LgSpin</span></h1>
            <p class="page-header__desc">数据请求等待态：提供环形加载指示器与流光骨架屏占位两种形态。</p>
          </div>
          <DemoBlock title="加载旋转器 & 流光骨架屏" description="传入 skeleton 属性即可切换为骨架屏占位模式。" stage-class="demo-stage--col" :framework-mode="frameworkMode" :vue-code="snippets.spin.vue" :html-code="snippets.spin.html" @copied="showToast($event, 'success')">
            <LgSpin text="正在同步集群状态..." />
            <LgGlass variant="card" style="padding: 18px; width: 100%; max-width: 460px;">
              <LgSpin skeleton />
            </LgGlass>
          </DemoBlock>
        </article>

        <!-- 底部上下页导航 -->
        <nav class="doc-pager" aria-label="组件上下页切换">
          <button class="pager-btn" type="button" :hidden="!prevPage" @click="prevPage && switchPage(prevPage.id)">← {{ prevPage?.label }}</button>
          <button class="pager-btn" type="button" :hidden="!nextPage" @click="nextPage && switchPage(nextPage.id)">{{ nextPage?.label }} →</button>
        </nav>
      </div>
    </main>
  </div>

  <!-- 全局 Modal 1：基础确认弹窗 -->
  <LgModal v-model:open="basicModalOpen" title="液态玻璃确认弹窗">
    该弹窗使用 Vue 3 <code>&lt;script setup&gt;</code> 与 <code>defineModel('open')</code> 驱动，结合 <code>--lg-overlay-bg</code> 变量在深浅主题下均保持通透清晰。
    <template #footer="{ close }">
      <LgGlass tag="button" variant="pill" interactive class="glass-btn-sm" @click="close">取消</LgGlass>
      <LgGelButton size="sm" @click="close(); showToast('已确认弹窗操作', 'success')">确认使用</LgGelButton>
    </template>
  </LgModal>

  <!-- 全局 Modal 2：表单弹窗 -->
  <LgModal v-model:open="formModalOpen" title="新建工作空间">
    <form @submit.prevent="handleCreateWorkspace">
      <div class="form-field" style="max-width: 100%;">
        <label for="modalProjectName">项目名称</label>
        <LgInput id="modalProjectName" v-model="projectName" placeholder="例如：Design System v2" required />
      </div>
      <div class="form-field" style="max-width: 100%;">
        <label for="modalProjectDesc">简介描述</label>
        <LgInput id="modalProjectDesc" v-model="projectDesc" placeholder="输入项目用途或团队说明" required />
      </div>
      <LgSwitch v-model="modalAutoSync" label="开启团队成员自动同步" style="margin-top: 4px;" />
      <div class="lg-modal__footer" style="margin-top: 22px;">
        <LgGlass tag="button" variant="pill" interactive class="glass-btn-sm" @click="formModalOpen = false">取消</LgGlass>
        <LgGelButton size="sm" type="submit">立即创建</LgGelButton>
      </div>
    </form>
  </LgModal>

  <!-- 全局 Drawer：节点详情与配置抽屉 -->
  <LgDrawer v-model:open="drawerOpen" :placement="drawerPlacement" :title="`节点详情 · ${activeNode.name}`">
    <LgDescriptions
      style="margin-bottom: 18px;"
      :items="[
        { label: '节点名称', value: activeNode.name },
        { label: '所属可用区', value: activeNode.region },
        { label: '当前 QPS', value: String(activeNode.qps) },
        { label: 'CPU 使用率', value: activeNode.cpu },
        { label: '负责人', value: activeNode.owner },
        { label: '状态', value: activeNode.status }
      ]"
    />
    <div class="form-field" style="max-width: 100%;">
      <label>节点备注</label>
      <LgTextarea v-model="formTextarea" placeholder="可输入节点运维备注信息..." />
    </div>
    <template #footer="{ close }">
      <LgGlass tag="button" variant="pill" interactive class="glass-btn-sm" @click="close">关闭</LgGlass>
      <LgGelButton size="sm" @click="close(); showToast(`已保存 ${activeNode.name} 配置`, 'success')">保存配置</LgGelButton>
    </template>
  </LgDrawer>
</template>
