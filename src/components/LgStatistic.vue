<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  prefix: {
    type: String,
    default: ''
  },
  suffix: {
    type: String,
    default: ''
  },
  trend: {
    type: String,
    default: '',
    validator: (v) => ['', 'up', 'down'].includes(v)
  },
  trendText: {
    type: String,
    default: ''
  }
});
</script>

<template>
  <div class="lg-stat-card">
    <div class="lg-stat-card__title">
      <span>{{ title }}</span>
      <slot name="extra" />
    </div>
    <div class="lg-stat-card__value">
      <span v-if="prefix" style="font-size: 0.72em; opacity: 0.8; margin-right: 2px;">{{ prefix }}</span>
      <span>{{ value }}</span>
      <span v-if="suffix" style="font-size: 0.56em; opacity: 0.78; margin-left: 4px;">{{ suffix }}</span>
    </div>
    <div v-if="trendText" class="lg-stat-card__trend" :class="trend ? `is-${trend}` : ''">
      <span v-if="trend === 'up'">▲</span>
      <span v-else-if="trend === 'down'">▼</span>
      <span>{{ trendText }}</span>
    </div>
  </div>
</template>
