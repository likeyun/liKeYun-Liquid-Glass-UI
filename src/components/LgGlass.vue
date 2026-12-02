<script setup>
defineProps({
  variant: {
    type: String,
    default: 'card',
    validator: (v) => ['card', 'pill', 'circle', 'default'].includes(v)
  },
  interactive: {
    type: Boolean,
    default: false
  },
  light: {
    type: Boolean,
    default: false
  },
  tag: {
    type: String,
    default: 'div'
  }
});
</script>

<template>
  <component
    :is="tag"
    class="lg-glass"
    :class="[
      variant !== 'default' ? `lg-glass--${variant}` : '',
      {
        'lg-glass--interactive': interactive,
        'lg-glass--light': light
      }
    ]"
  >
    <slot />
  </component>
</template>
