<script setup>
const active = defineModel({ type: [String, Number], default: '' });

defineProps({
  items: {
    type: Array,
    default: () => []
  },
  collapsed: {
    type: Boolean,
    default: false
  }
});
</script>

<template>
  <nav class="lg-menu" :class="{ 'is-collapsed': collapsed }" aria-label="侧边菜单">
    <button
      v-for="item in items"
      :key="item.value"
      type="button"
      class="lg-menu__item"
      :class="{ 'is-active': active === item.value }"
      :title="collapsed ? item.label : undefined"
      @click="active = item.value"
    >
      <span v-if="item.icon" style="flex-shrink: 0; display: inline-flex; align-items: center; font-size: 15px;">
        <component :is="item.icon" v-if="typeof item.icon !== 'string'" />
        <template v-else>{{ item.icon }}</template>
      </span>
      <span v-if="!collapsed" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">{{ item.label }}</span>
    </button>
  </nav>
</template>
