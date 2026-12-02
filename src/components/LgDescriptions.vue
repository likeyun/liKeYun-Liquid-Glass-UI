<script setup>
defineProps({
  items: {
    type: Array,
    default: () => []
  }
});
</script>

<template>
  <div class="lg-descriptions">
    <div v-for="item in items" :key="item.label" class="lg-descriptions__item">
      <span class="lg-descriptions__label">{{ item.label }}</span>
      <span class="lg-descriptions__value">{{ item.value }}</span>
    </div>
  </div>
</template>
