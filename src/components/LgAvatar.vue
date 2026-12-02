<script setup>
defineProps({
  text: {
    type: String,
    default: 'U'
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg'].includes(v)
  }
});
</script>

<template>
  <span class="lg-avatar" :class="size !== 'md' ? `lg-avatar--${size}` : ''">
    <slot>{{ text }}</slot>
  </span>
</template>
