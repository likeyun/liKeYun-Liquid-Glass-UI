<script setup>
defineProps({
  variant: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'blue', 'amber'].includes(v)
  }
});
</script>

<template>
  <span
    class="lg-badge"
    :class="variant !== 'default' ? `lg-badge--${variant}` : ''"
  >
    <span class="lg-badge__dot" />
    <slot />
  </span>
</template>
