<script setup>
defineProps({
  items: {
    type: Array,
    default: () => []
  },
  separator: {
    type: String,
    default: '/'
  }
});

const emit = defineEmits(['navigate']);
</script>

<template>
  <nav class="lg-breadcrumb" aria-label="面包屑导航">
    <template v-for="(item, idx) in items" :key="item.label">
      <span v-if="idx > 0" class="lg-breadcrumb__sep">{{ separator }}</span>
      <span
        class="lg-breadcrumb__item"
        :class="{ 'is-current': idx === items.length - 1 }"
        @click="idx < items.length - 1 && emit('navigate', item, idx)"
      >
        {{ item.label }}
      </span>
    </template>
  </nav>
</template>
