<script setup>
defineProps({
  label: {
    type: String,
    default: ''
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['md', 'lg'].includes(v)
  }
});
</script>

<template>
  <button
    type="button"
    class="lg-orb-btn"
    :class="{ 'lg-orb-btn--lg': size === 'lg' }"
  >
    <span class="lg-orb-btn__icon" aria-hidden="true">
      <slot name="icon" />
    </span>
    <span class="lg-orb-btn__label">
      <slot>{{ label }}</slot>
    </span>
  </button>
</template>
