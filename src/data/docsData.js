export const navGroups = [
  {
    title: '开始使用',
    items: [
      { id: 'overview', label: '组件总览', sub: 'Overview', keywords: '概览 首页 快速开始 vue html overview' },
      { id: 'playground', label: '在线调参器', sub: 'Playground', keywords: '在线调参 主题 变量 playground css' }
    ]
  },
  {
    title: '通用与特征',
    items: [
      { id: 'glass-card', label: '通用液态容器', sub: 'Glass', keywords: '通用容器 卡片 胶囊 玻璃 glass card' },
      { id: 'gel-button', label: '高光凝胶按钮', sub: 'GelButton', keywords: '主按钮 凝胶按钮 button gel' },
      { id: 'search-bar', label: '液态搜索栏', sub: 'SearchBar', keywords: '搜索栏 全局检索 search bar' },
      { id: 'orb-button', label: '圆形快捷入口', sub: 'OrbButton', keywords: '圆形按钮 快捷入口 orb circle' }
    ]
  },
  {
    title: '布局与导航',
    items: [
      { id: 'menu', label: '侧边菜单', sub: 'Menu', keywords: '侧边栏 菜单 折叠 导航 menu sidebar' },
      { id: 'breadcrumb', label: '面包屑', sub: 'Breadcrumb', keywords: '面包屑 路径 导航 breadcrumb' },
      { id: 'pagination', label: '分页器', sub: 'Pagination', keywords: '分页 页码 表格分页 pagination' },
      { id: 'steps', label: '步骤条', sub: 'Steps', keywords: '步骤条 流程 向导 steps' },
      { id: 'tabs', label: '分段选项卡', sub: 'Tabs', keywords: '选项卡 分段控制器 tabs segmented' },
      { id: 'dock', label: '悬浮工具栏', sub: 'Dock', keywords: '悬浮工具栏 dock toolbar' }
    ]
  },
  {
    title: '数据录入',
    items: [
      { id: 'form-controls', label: '输入与开关', sub: 'Input / Switch / Textarea', keywords: '表单 输入框 开关 文本域 数字 input switch textarea number' },
      { id: 'select', label: '选择器', sub: 'Select', keywords: '选择器 搜索 下拉选择 select' },
      { id: 'choice', label: '单选与复选', sub: 'Checkbox / Radio', keywords: '单选 复选 按钮组 checkbox radio' },
      { id: 'datepicker', label: '日期选择', sub: 'DatePicker', keywords: '日期 日历 选择器 datepicker calendar' }
    ]
  },
  {
    title: '数据展示',
    items: [
      { id: 'table', label: '数据表格', sub: 'Table', keywords: '表格 列表 排序 管理后台 table' },
      { id: 'statistic', label: '统计数值', sub: 'Statistic', keywords: '统计 看板 指标 kpi statistic' },
      { id: 'descriptions', label: '描述列表', sub: 'Descriptions', keywords: '详情 描述 键值对 descriptions' },
      { id: 'tag-avatar', label: '标签与头像', sub: 'Tag / Avatar', keywords: '标签 头像 群组 tag avatar' },
      { id: 'timeline', label: '时间轴', sub: 'Timeline', keywords: '时间轴 日志 流程 timeline' },
      { id: 'data-display', label: '进度条与徽章', sub: 'Progress / Badge', keywords: '进度条 徽章 状态 progress badge' },
      { id: 'empty', label: '空状态', sub: 'Empty', keywords: '空状态 无数据 empty' }
    ]
  },
  {
    title: '反馈与浮层',
    items: [
      { id: 'modal', label: '弹窗', sub: 'Modal', keywords: '弹窗 对话框 modal dialog' },
      { id: 'drawer', label: '抽屉', sub: 'Drawer', keywords: '抽屉 侧滑 表单 drawer' },
      { id: 'dropdown', label: '下拉菜单', sub: 'Dropdown', keywords: '下拉菜单 操作菜单 dropdown menu' },
      { id: 'popconfirm', label: '气泡确认框', sub: 'Popconfirm', keywords: '气泡确认 删除确认 popconfirm' },
      { id: 'alert', label: '警告提示', sub: 'Alert', keywords: '警告 提示横幅 alert' },
      { id: 'toast', label: '轻提示', sub: 'Toast', keywords: '轻提示 通知 消息 toast message' },
      { id: 'tooltip', label: '悬浮提示', sub: 'Tooltip', keywords: '悬浮提示 文字提示 tooltip' },
      { id: 'spin', label: '加载与骨架屏', sub: 'Spin / Skeleton', keywords: '加载 loading 骨架屏 spin skeleton' }
    ]
  }
];

export const snippets = {
  overview: {
    vue: `<script setup>
import { ref } from 'vue';
import { LgSearchBar, LgOrbButton, useToast } from './components';

const keyword = ref('');
const { showToast } = useToast();
<\/script>

<template>
  <LgSearchBar v-model="keyword" @search="showToast('搜索：' + $event, 'success')" />
  <LgOrbButton label="工作台" @click="showToast('进入工作台')">
    <template #icon><!-- SVG 图标 --></template>
  </LgOrbButton>
</template>`,
    html: `<link rel="stylesheet" href="./liquid-glass.css" />

<div class="lg-glass lg-glass--card" style="padding: 24px;">
  液态玻璃卡片内容
</div>`
  },
  searchBarBasic: {
    vue: `<script setup>
import { ref } from 'vue';
import { LgSearchBar, LgGlass } from './components';

const keyword = ref('');
const isActive = ref(false);
<\/script>

<template>
  <LgSearchBar v-model="keyword" :active="isActive" placeholder="请输入关键字搜索" />
  <LgGlass tag="button" variant="pill" interactive @click="isActive = !isActive">切换展开态</LgGlass>
</template>`,
    html: `<div class="lg-search-bar">
  <span class="lg-search-bar__icon">...</span>
  <input class="lg-search-bar__input" type="text" placeholder="请输入关键字搜索" />
  <button class="lg-gel-btn" type="button">搜索</button>
</div>`
  },
  searchBarCompact: {
    vue: `<script setup>
import { ref } from 'vue';
import { LgSearchBar } from './components';
const query = ref('');
<\/script>
<template>
  <LgSearchBar v-model="query" compact placeholder="适合顶部导航栏或卡片内嵌..." />
</template>`,
    html: `<div class="lg-search-bar lg-search-bar--compact">
  <span class="lg-search-bar__icon">...</span>
  <input class="lg-search-bar__input" type="text" placeholder="请输入关键字..." />
  <button class="lg-gel-btn" type="button">搜索</button>
</div>`
  },
  orbButton: {
    vue: `<script setup>
import { LgOrbButton } from './components';
<\/script>
<template>
  <LgOrbButton label="新建文档"><template #icon>...</template></LgOrbButton>
  <LgOrbButton label="大号 114px" size="lg"><template #icon>...</template></LgOrbButton>
</template>`,
    html: `<button class="lg-orb-btn" type="button">
  <span class="lg-orb-btn__icon">...</span>
  <span class="lg-orb-btn__label">工作台</span>
</button>`
  },
  gelButton: {
    vue: `<script setup>
import { LgGelButton, LgGlass } from './components';
<\/script>
<template>
  <LgGelButton>确认提交</LgGelButton>
  <LgGelButton danger>删除确认</LgGelButton>
  <LgGelButton size="sm">中小号按钮</LgGelButton>
  <LgGlass tag="button" variant="pill" interactive>透明次按钮</LgGlass>
</template>`,
    html: `<button class="lg-gel-btn" type="button">确认提交</button>
<button class="lg-gel-btn lg-gel-btn--danger" type="button">删除确认</button>`
  },
  glassCard: {
    vue: `<script setup>
import { LgGlass } from './components';
<\/script>
<template>
  <LgGlass variant="card" style="padding: 22px;">普通液态卡片</LgGlass>
  <LgGlass variant="card" interactive style="padding: 22px;">可悬停卡片</LgGlass>
  <LgGlass variant="circle" interactive style="width: 96px; height: 96px;">circle</LgGlass>
</template>`,
    html: `<div class="lg-glass lg-glass--card" style="padding: 22px;">普通液态卡片</div>
<div class="lg-glass lg-glass--card lg-glass--interactive" style="padding: 22px;">可悬停卡片</div>`
  },
  menu: {
    vue: `<script setup>
import { ref } from 'vue';
import { DashboardOutlined, TeamOutlined, ClusterOutlined, SettingOutlined } from '@ant-design/icons-vue';
import { LgMenu, LgSwitch } from './components';

const activeKey = ref('dashboard');
const collapsed = ref(false);
const menuItems = [
  { value: 'dashboard', label: '数据看板', icon: DashboardOutlined },
  { value: 'users', label: '用户管理', icon: TeamOutlined },
  { value: 'cluster', label: '集群节点', icon: ClusterOutlined },
  { value: 'settings', label: '系统设置', icon: SettingOutlined }
];
<\/script>

<template>
  <LgSwitch v-model="collapsed" label="折叠菜单" />
  <LgMenu v-model="activeKey" :items="menuItems" :collapsed="collapsed" />
</template>`,
    html: `<nav class="lg-menu">
  <button class="lg-menu__item is-active" type="button">数据看板</button>
  <button class="lg-menu__item" type="button">用户管理</button>
</nav>`
  },
  breadcrumb: {
    vue: `<script setup>
import { LgBreadcrumb } from './components';
const items = [{ label: '首页' }, { label: '系统管理' }, { label: '角色权限' }];
<\/script>
<template>
  <LgBreadcrumb :items="items" />
</template>`,
    html: `<nav class="lg-breadcrumb">
  <span class="lg-breadcrumb__item">首页</span>
  <span class="lg-breadcrumb__sep">/</span>
  <span class="lg-breadcrumb__item is-current">角色权限</span>
</nav>`
  },
  pagination: {
    vue: `<script setup>
import { ref } from 'vue';
import { LgPagination } from './components';
const page = ref(2);
<\/script>
<template>
  <LgPagination v-model:current="page" :total="56" :page-size="10" />
</template>`,
    html: `<nav class="lg-pagination">
  <span class="lg-pagination__total">共 56 条</span>
  <button class="lg-pagination__btn">上一页</button>
  <button class="lg-pagination__btn is-active">1</button>
  <button class="lg-pagination__btn">2</button>
  <button class="lg-pagination__btn">下一页</button>
</nav>`
  },
  steps: {
    vue: `<script setup>
import { ref } from 'vue';
import { LgSteps } from './components';

const step = ref(1);
const stepItems = [
  { title: '基本信息', description: '填写项目基础配置' },
  { title: '权限分配', description: '选择成员与角色' },
  { title: '发布上线', description: '校验并完成创建' }
];
<\/script>
<template>
  <LgSteps v-model:current="step" :items="stepItems" />
</template>`,
    html: `<div class="lg-steps">
  <div class="lg-step is-done"><span class="lg-step__dot">✓</span><span>基本信息</span><span class="lg-step__line"></span></div>
  <div class="lg-step is-active"><span class="lg-step__dot">2</span><span>权限分配</span></div>
</div>`
  },
  tabs: {
    vue: `<script setup>
import { ref } from 'vue';
import { LgTabs } from './components';
const currentTab = ref('overview');
const tabItems = [
  { label: '数据概览', value: 'overview' },
  { label: '操作记录', value: 'activity' },
  { label: '权限配置', value: 'settings' }
];
<\/script>
<template>
  <LgTabs v-model="currentTab" :items="tabItems" />
</template>`,
    html: `<div class="lg-tabs" role="tablist">
  <button class="lg-tabs__item is-active" role="tab">数据概览</button>
  <button class="lg-tabs__item" role="tab">操作记录</button>
</div>`
  },
  dock: {
    vue: `<script setup>
import { ref } from 'vue';
import { LgDock } from './components';
const activeDock = ref('home');
<\/script>
<template>
  <LgDock v-model="activeDock" :items="dockItems" />
</template>`,
    html: `<div class="lg-dock" role="toolbar">
  <span class="lg-tooltip" data-tooltip="首页总览"><button class="lg-dock__btn is-active">...</button></span>
</div>`
  },
  formControls: {
    vue: `<script setup>
import { ref } from 'vue';
import { LgInput, LgTextarea, LgInputNumber, LgSwitch } from './components';

const name = ref('');
const remark = ref('');
const count = ref(5);
const autoSync = ref(true);
<\/script>

<template>
  <LgInput v-model="name" placeholder="请输入项目名称..." />
  <LgTextarea v-model="remark" :maxlength="120" placeholder="请输入备注说明..." />
  <LgInputNumber v-model="count" :min="1" :max="99" />
  <LgSwitch v-model="autoSync" label="启用实时同步" />
</template>`,
    html: `<input class="lg-input" type="text" placeholder="请输入内容..." />
<div class="lg-textarea-wrap"><textarea class="lg-input lg-textarea"></textarea></div>
<div class="lg-input-number"><button class="lg-input-number__btn">-</button><input class="lg-input-number__field" value="5" /><button class="lg-input-number__btn">+</button></div>`
  },
  select: {
    vue: `<script setup>
import { ref } from 'vue';
import { LgSelect } from './components';

const role = ref('admin');
const options = [
  { label: '超级管理员 (Admin)', value: 'admin' },
  { label: '运营编辑 (Editor)', value: 'editor' },
  { label: '只读访客 (Viewer)', value: 'viewer' }
];
<\/script>
<template>
  <LgSelect v-model="role" :options="options" placeholder="请选择角色权限" />
</template>`,
    html: `<div class="lg-select is-open">
  <div class="lg-select__control">超级管理员 (Admin)</div>
  <div class="lg-select__panel">...</div>
</div>`
  },
  choice: {
    vue: `<script setup>
import { ref } from 'vue';
import { LgCheckboxGroup, LgRadioGroup } from './components';

const perms = ref(['read', 'export']);
const period = ref('week');
<\/script>
<template>
  <LgCheckboxGroup v-model="perms" :options="permOptions" />
  <LgRadioGroup v-model="period" :options="periodOptions" />
  <LgRadioGroup v-model="period" :options="periodOptions" button />
</template>`,
    html: `<label class="lg-choice lg-choice--checkbox"><input type="checkbox" checked /><span class="lg-choice__box"></span><span>查看报表</span></label>
<div class="lg-radio-buttons"><button class="lg-radio-buttons__item is-active">本周</button><button class="lg-radio-buttons__item">本月</button></div>`
  },
  datepicker: {
    vue: `<script setup>
import { ref } from 'vue';
import { LgDatePicker } from './components';

const date = ref('2026-12-02');
<\/script>
<template>
  <LgDatePicker v-model="date" placeholder="请选择生效日期" />
</template>`,
    html: `<div class="lg-datepicker is-open">
  <div class="lg-select__control">2026-12-02</div>
  <div class="lg-datepicker__panel">...</div>
</div>`
  },
  table: {
    vue: `<script setup>
import { ref } from 'vue';
import { LgTable, LgPagination, LgTag, LgPopconfirm, LgGelButton } from './components';

const page = ref(1);
const columns = [
  { key: 'name', title: '服务节点' },
  { key: 'qps', title: 'QPS', sortable: true },
  { key: 'status', title: '状态' },
  { key: 'actions', title: '操作' }
];
<\/script>
<template>
  <LgTable :columns="columns" :data="rows">
    <template #cell-status="{ value }">
      <LgTag :color="value === '运行中' ? 'green' : 'amber'">{{ value }}</LgTag>
    </template>
    <template #cell-actions="{ row }">
      <LgPopconfirm title="确认下线该节点吗？" @confirm="removeRow(row.id)">
        <button class="lg-popconfirm__btn">下线</button>
      </LgPopconfirm>
    </template>
  </LgTable>
  <LgPagination v-model:current="page" :total="24" :page-size="4" />
</template>`,
    html: `<div class="lg-table-wrap">
  <table class="lg-table">
    <thead><tr><th>服务节点</th><th>QPS</th><th>状态</th></tr></thead>
    <tbody><tr><td>api-gateway-01</td><td>4,820</td><td><span class="lg-tag lg-tag--green">运行中</span></td></tr></tbody>
  </table>
</div>`
  },
  statistic: {
    vue: `<script setup>
import { LgStatistic } from './components';
<\/script>
<template>
  <LgStatistic title="今日活跃用户" value="28,490" trend="up" trend-text="较昨日 +12.4%" />
  <LgStatistic title="本月营收总额" prefix="¥" value="184,920" trend="up" trend-text="环比 +8.1%" />
  <LgStatistic title="平均响应耗时" value="24" suffix="ms" trend="down" trend-text="较上周优化 6ms" />
</template>`,
    html: `<div class="lg-stat-card">
  <div class="lg-stat-card__title">今日活跃用户</div>
  <div class="lg-stat-card__value">28,490</div>
  <div class="lg-stat-card__trend is-up">▲ 较昨日 +12.4%</div>
</div>`
  },
  descriptions: {
    vue: `<script setup>
import { LgDescriptions } from './components';
const info = [
  { label: '实例 ID', value: 'srv-prod-0921' },
  { label: '所属地域', value: '华东-上海可用区 B' },
  { label: '负责人', value: '林澈 / 平台架构组' },
  { label: '创建时间', value: '2026-11-18 14:20:00' }
];
<\/script>
<template>
  <LgDescriptions :items="info" />
</template>`,
    html: `<div class="lg-descriptions">
  <div class="lg-descriptions__item">
    <span class="lg-descriptions__label">实例 ID</span>
    <span class="lg-descriptions__value">srv-prod-0921</span>
  </div>
</div>`
  },
  tagAvatar: {
    vue: `<script setup>
import { LgTag, LgAvatar } from './components';
<\/script>
<template>
  <LgTag color="blue">默认标签</LgTag>
  <LgTag color="green" closable>已发布</LgTag>
  <LgTag color="amber">待审核</LgTag>
  <LgTag color="red">异常告警</LgTag>

  <div class="lg-avatar-group">
    <LgAvatar text="AL" />
    <LgAvatar text="ZM" />
    <LgAvatar text="+5" />
  </div>
</template>`,
    html: `<span class="lg-tag lg-tag--green">已发布</span>
<div class="lg-avatar-group">
  <span class="lg-avatar">AL</span>
  <span class="lg-avatar">ZM</span>
</div>`
  },
  timeline: {
    vue: `<script setup>
import { LgTimeline } from './components';
const logs = [
  { title: '发布 v2.4.0 生产版本', time: '2026-12-02 11:30', color: 'green' },
  { title: '完成灰度流量切流 (50%)', time: '2026-12-02 10:15' },
  { title: '自动化回归测试通过', time: '2026-12-02 09:42', color: 'amber' }
];
<\/script>
<template>
  <LgTimeline :items="logs" />
</template>`,
    html: `<div class="lg-timeline">
  <div class="lg-timeline__item">
    <span class="lg-timeline__dot lg-timeline__dot--green"></span>
    <div>发布 v2.4.0 生产版本</div>
  </div>
</div>`
  },
  dataDisplay: {
    vue: `<script setup>
import { ref } from 'vue';
import { LgProgress, LgBadge } from './components';
const percent = ref(74);
<\/script>
<template>
  <LgProgress :value="percent" />
  <LgBadge>运行正常</LgBadge>
  <LgBadge variant="blue">处理中 · 12 项</LgBadge>
  <LgBadge variant="amber">待审核 · 3 项</LgBadge>
</template>`,
    html: `<div class="lg-progress"><div class="lg-progress__fill" style="width: 74%;"></div></div>`
  },
  empty: {
    vue: `<script setup>
import { LgEmpty, LgGelButton } from './components';
<\/script>
<template>
  <LgEmpty description="当前筛选条件下暂无匹配记录">
    <LgGelButton size="sm">重置筛选条件</LgGelButton>
  </LgEmpty>
</template>`,
    html: `<div class="lg-empty">
  <div class="lg-empty__icon"><svg viewBox="0 0 64 64" width="32" height="32">...</svg></div>
  <div class="lg-empty__text">当前筛选条件下暂无匹配记录</div>
</div>`
  },
  modal: {
    vue: `<script setup>
import { ref } from 'vue';
import { LgModal, LgGelButton, LgGlass, LgInput } from './components';
const open = ref(false);
const projectName = ref('');
<\/script>
<template>
  <LgGelButton size="sm" @click="open = true">打开弹窗</LgGelButton>
  <LgModal v-model:open="open" title="新建工作空间">
    <LgInput v-model="projectName" placeholder="例如：Design System v2" />
    <template #footer="{ close }">
      <LgGlass tag="button" variant="pill" interactive @click="close">取消</LgGlass>
      <LgGelButton size="sm" @click="close">立即创建</LgGelButton>
    </template>
  </LgModal>
</template>`,
    html: `<div class="lg-modal-backdrop is-open" role="dialog" aria-modal="true">
  <div class="lg-modal">...</div>
</div>`
  },
  drawer: {
    vue: `<script setup>
import { ref } from 'vue';
import { LgDrawer, LgGelButton, LgGlass, LgDescriptions } from './components';

const open = ref(false);
<\/script>
<template>
  <LgGelButton size="sm" @click="open = true">打开右侧抽屉</LgGelButton>
  <LgDrawer v-model:open="open" title="节点配置详情">
    <LgDescriptions :items="detailItems" />
    <template #footer="{ close }">
      <LgGlass tag="button" variant="pill" interactive @click="close">关闭</LgGlass>
      <LgGelButton size="sm" @click="close">保存配置</LgGelButton>
    </template>
  </LgDrawer>
</template>`,
    html: `<div class="lg-drawer-backdrop is-open">
  <aside class="lg-drawer">
    <div class="lg-drawer__header"><h3 class="lg-drawer__title">节点配置详情</h3></div>
    <div class="lg-drawer__body">...</div>
  </aside>
</div>`
  },
  dropdown: {
    vue: `<script setup>
import { ref } from 'vue';
import { LgDropdown } from './components';
const env = ref('生产环境');
<\/script>
<template>
  <LgDropdown v-model="env" :items="envItems" :label="\`部署环境：\${env}\`" />
</template>`,
    html: `<div class="lg-dropdown is-open">...</div>`
  },
  popconfirm: {
    vue: `<script setup>
import { LgPopconfirm, LgGelButton } from './components';
<\/script>
<template>
  <LgPopconfirm title="确定删除这条配置吗？删除后不可恢复。" @confirm="onDelete">
    <LgGelButton danger size="sm">删除配置</LgGelButton>
  </LgPopconfirm>
</template>`,
    html: `<div class="lg-popconfirm is-open">
  <button class="lg-gel-btn lg-gel-btn--danger">删除配置</button>
  <div class="lg-popconfirm__popover">...</div>
</div>`
  },
  alert: {
    vue: `<script setup>
import { LgAlert } from './components';
<\/script>
<template>
  <LgAlert type="info" title="系统公告" description="今晚 23:00 将进行例行集群平滑升级。" closable />
  <LgAlert type="success" title="部署成功" description="所有实例健康检查已通过。" />
  <LgAlert type="warning" title="配额预警" description="当前 API 调用量已达本月上限 85%。" />
  <LgAlert type="error" title="连接超时" description="节点 node-04 心跳检测异常，请及时排查。" />
</template>`,
    html: `<div class="lg-alert lg-alert--info">
  <span class="lg-alert__icon">i</span>
  <div class="lg-alert__content">
    <div class="lg-alert__title">系统公告</div>
    <div class="lg-alert__desc">今晚 23:00 将进行例行集群升级。</div>
  </div>
</div>`
  },
  toast: {
    vue: `<script setup>
import { LgGlass, LgToastContainer, useToast } from './components';
const { showToast } = useToast();
<\/script>
<template>
  <LgToastContainer />
  <LgGlass tag="button" variant="pill" interactive @click="showToast('操作成功', 'success')">成功 Toast</LgGlass>
</template>`,
    html: `<div class="lg-toast-container"><div class="lg-toast lg-toast--success">...</div></div>`
  },
  tooltip: {
    vue: `<script setup>
import { LgTooltip, LgGlass } from './components';
<\/script>
<template>
  <LgTooltip text="纯 CSS 液态提示，无需 JS">
    <LgGlass tag="button" variant="pill" interactive>悬停查看提示</LgGlass>
  </LgTooltip>
</template>`,
    html: `<span class="lg-tooltip" data-tooltip="纯 CSS 液态提示，无需 JS">...</span>`
  },
  spin: {
    vue: `<script setup>
import { LgSpin } from './components';
<\/script>
<template>
  <LgSpin text="正在同步集群状态..." />
  <LgSpin skeleton />
</template>`,
    html: `<div class="lg-spin"><span class="lg-spin__ring"></span><span>正在加载...</span></div>
<div class="lg-skeleton" style="width: 80%;"></div>`
  }
};
