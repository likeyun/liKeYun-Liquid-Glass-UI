<script setup>
defineProps({
  text: {
    type: String,
    default: '加载中...'
  },
  skeleton: {
    type: Boolean,
    default: false
  }
});
</script>

<template>
  <div v-if="skeleton" style="display: flex; flex-direction: column; gap: 10px; width: 100%;">
    <div class="lg-skeleton" style="width: 45%;" />
    <div class="lg-skeleton" style="width: 92%;" />
    <div class="lg-skeleton" style="width: 72%;" />
  </div>
  <div v-else class="lg-spin" role="status">
    <span class="lg-spin__ring" aria-hidden="true" />
    <span>{{ text }}</span>
  </div>
</template>
