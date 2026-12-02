<script setup>
defineProps({
  items: {
    type: Array,
    default: () => []
  }
});
</script>

<template>
  <div class="lg-timeline">
    <div v-for="(item, idx) in items" :key="idx" class="lg-timeline__item">
      <span
        class="lg-timeline__dot"
        :class="item.color ? `lg-timeline__dot--${item.color}` : ''"
      />
      <div style="font-size: 13.5px; font-weight: 600;">{{ item.title }}</div>
      <div v-if="item.time" style="font-size: 12px; opacity: 0.68; margin-top: 2px;">{{ item.time }}</div>
    </div>
  </div>
</template>
