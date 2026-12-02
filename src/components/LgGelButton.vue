<script setup>
defineProps({
  danger: {
    type: Boolean,
    default: false
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md'].includes(v)
  },
  type: {
    type: String,
    default: 'button'
  }
});
</script>

<template>
  <button
    :type="type"
    class="lg-gel-btn"
    :class="{ 'lg-gel-btn--danger': danger }"
    :style="size === 'sm' ? 'height: 40px; min-width: auto; padding: 0 20px; font-size: 14px;' : undefined"
  >
    <slot />
  </button>
</template>
