<script setup>
defineProps({
  text: {
    type: String,
    required: true
  }
});
</script>

<template>
  <span class="lg-tooltip" :data-tooltip="text">
    <slot />
  </span>
</template>
