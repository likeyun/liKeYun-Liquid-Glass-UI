<script setup>
defineProps({
  value: {
    type: Number,
    default: 0
  }
});
</script>

<template>
  <div class="lg-progress" role="progressbar" :aria-valuenow="value" aria-valuemin="0" aria-valuemax="100">
    <div
      class="lg-progress__fill"
      :style="{ width: `${Math.min(100, Math.max(0, value))}%` }"
    />
  </div>
</template>
