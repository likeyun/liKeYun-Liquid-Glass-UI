<script setup>
defineProps({
  color: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'blue', 'green', 'amber', 'red'].includes(v)
  },
  closable: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close']);
</script>

<template>
  <span class="lg-tag" :class="color !== 'default' ? `lg-tag--${color}` : ''">
    <slot />
    <button
      v-if="closable"
      type="button"
      class="lg-tag__close"
      aria-label="移除标签"
      @click="emit('close')"
    >
      &times;
    </button>
  </span>
</template>
